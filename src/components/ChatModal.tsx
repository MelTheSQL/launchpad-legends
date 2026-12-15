import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  clearPrivateThread,
  deleteChatMessage,
  fetchGroupMessages,
  fetchPrivateMessages,
  fetchTeammates,
  insertGroupMessage,
  insertPrivateMessage,
  notifyGroupMentions,
  notifyNewDirectMessage,
  translateTextMyMemory,
  uploadChatPhotoToCloudinary,
} from '../services/chatAndNotifApi';
import type { ChatMessage, TeammateOption } from '../services/chatAndNotifApi';

export interface CurrentUser {
  employeeID?: string;
  employeeId?: string;
  EmployeeID?: string;
  empId?: string;
  name?: string;
  Name?: string;
  firstName?: string;
  username?: string;
  preferred_name?: string;
  role?: string;
  Role?: string;
  tier?: string;
  isTrustedPA?: boolean;
}

export type DisplayNameMode = 'firstName' | 'username';

export function resolveDisplayName(
  mode: DisplayNameMode | undefined,
  person: {
    firstName?: string | null;
    name?: string | null;
    username?: string | null;
    preferredName?: string | null;
    employeeId?: string | null;
  }
): string {
  const firstFromFullName = (person.firstName || person.name || '')
    .trim()
    .split(/\s+/)[0];
  const fallbackFirst =
    firstFromFullName ||
    (person.preferredName || '').trim() ||
    (person.employeeId || '').trim() ||
    'RTS Associate';
  const chosenUser = (person.username || '').trim();

  if (mode === 'username') {
    return chosenUser || fallbackFirst;
  }
  return fallbackFirst;
}

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: CurrentUser | null;
  onOpenAuthModal: () => void;
  selectedLang: string;
  enableSound: boolean;
  t?: Record<string, string>;
  initialTab?: 'GROUP' | 'DM';
  initialDMUser?: string;
  displayNameMode?: DisplayNameMode;
}

const TRUSTED_PA_IDS = new Set(['talha', 'ashif', 'richard']);

function parseChatPayload(raw: string): { imageUrl: string | null; text: string } {
  const imgMatch = raw.match(/<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i);
  const candidateUrl = imgMatch?.[1]?.trim() || '';
  const isSafeCloudinaryUrl = /^https:\/\/res\.cloudinary\.com\//i.test(
    candidateUrl
  );

  const withoutImg = raw.replace(/<img\b[^>]*>/gi, '').trim();
  const decodedText = withoutImg
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

  return {
    imageUrl: isSafeCloudinaryUrl ? candidateUrl : null,
    text: decodedText,
  };
}

function playSendChime(enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const winWithWebkit = window as Window & {
      webkitAudioContext?: typeof AudioContext;
    };
    const AudioCtx = window.AudioContext ?? winWithWebkit.webkitAudioContext;
    if (!AudioCtx) return;

    const audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.08);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
    osc.onended = () => {
      void audioCtx.close();
    };
  } catch {
    // Ignore autoplay / AudioContext errors
  }
}

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onOpenAuthModal,
  selectedLang = 'en',
  enableSound = true,
  t = {},
  initialTab = 'GROUP',
  initialDMUser = '',
  displayNameMode = 'firstName',
}) => {
  const currentEmpId = String(
    currentUser?.employeeID ||
      currentUser?.employeeId ||
      currentUser?.EmployeeID ||
      currentUser?.empId ||
      ''
  )
    .trim()
    .toLowerCase();

  const currentDisplayName = useMemo(() => {
    if (!currentUser) return 'RTS Associate';
    return resolveDisplayName(displayNameMode, {
      firstName: currentUser.firstName,
      name: currentUser.name || currentUser.Name,
      username: currentUser.username,
      preferredName: currentUser.preferred_name,
      employeeId: currentEmpId,
    });
  }, [currentUser, displayNameMode, currentEmpId]);

  const hasChatAccess = useMemo(() => {
    if (!currentEmpId) return false;
    const roleStr = String(
      currentUser?.role || currentUser?.Role || currentUser?.tier || ''
    )
      .trim()
      .toUpperCase();
    const firstName = String(
      currentUser?.firstName ||
        currentUser?.name ||
        currentUser?.Name ||
        currentDisplayName
    )
      .trim()
      .split(/\s+/)[0]
      .toLowerCase();
    const isT1 =
      !roleStr ||
      roleStr === 'T1' ||
      roleStr.includes('TIER 1') ||
      roleStr.includes('TIER1') ||
      roleStr.includes('ASSOCIATE') ||
      roleStr.includes('USER') ||
      roleStr.includes('MEMBER');
    const isTrustedPA =
      Boolean(currentUser?.isTrustedPA) ||
      TRUSTED_PA_IDS.has(currentEmpId) ||
      TRUSTED_PA_IDS.has(firstName);
    return isT1 || isTrustedPA;
  }, [currentEmpId, currentUser, currentDisplayName]);

  const [chatTab, setChatTab] = useState<'GROUP' | 'DM'>(initialTab || 'GROUP');
  const [teammates, setTeammates] = useState<TeammateOption[]>([]);
  const [activeDMUser, setActiveDMUser] = useState<string>('');
  const [groupMsgs, setGroupMsgs] = useState<ChatMessage[]>([]);
  const [dmMsgs, setDmMsgs] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showFilePicker, setShowFilePicker] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [chatTranslations, setChatTranslations] = useState<
    Record<string, { text: string; lang: string }>
  >({});
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setChatTab(initialTab || 'GROUP');
    setActiveDMUser(initialDMUser ? initialDMUser.trim() : '');
    setStatusBanner(null);
  }, [isOpen, initialTab, initialDMUser]);

  useEffect(() => {
    if (!isOpen || !hasChatAccess) return;

    fetchTeammates().then(setTeammates).catch(console.error);

    if (chatTab === 'GROUP') {
      fetchGroupMessages().then(setGroupMsgs).catch(console.error);
    } else if (activeDMUser) {
      fetchPrivateMessages(currentEmpId, activeDMUser)
        .then(setDmMsgs)
        .catch(console.error);
    } else {
      setDmMsgs([]);
    }
  }, [isOpen, hasChatAccess, chatTab, activeDMUser, currentEmpId]);

  useEffect(() => {
    if (!isOpen || !hasChatAccess || chatTab !== 'GROUP') return;
    const timer = setInterval(async () => {
      try {
        const fresh = await fetchGroupMessages();
        setGroupMsgs((prev) => {
          if (
            fresh.length !== prev.length ||
            fresh[fresh.length - 1]?.id !== prev[prev.length - 1]?.id
          ) {
            return fresh;
          }
          return prev;
        });
      } catch (err) {
        console.error('Group chat polling error:', err);
      }
    }, 10000);

    return () => clearInterval(timer);
  }, [isOpen, hasChatAccess, chatTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isDM = chatTab === 'DM';
  const activeMsgs = isDM ? dmMsgs : groupMsgs;

  const chatUI: Record<string, { empty: string; you: string }> = {
    en: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg ||
            'No private messages yet. Start the conversation!'
          : t.chatEmptyDMSelect ||
            'Select a teammate above to start a DM.'
        : t.chatEmptyGroup || 'No messages yet. Start the conversation!',
      you: t.chatYou || 'You',
    },
    es: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg ||
            '¡No hay mensajes privados aún. Inicia la conversación!'
          : t.chatEmptyDMSelect ||
            'Selecciona un compañero arriba para iniciar un MD.'
        : t.chatEmptyGroup || '¡No hay mensajes aún. Inicia la conversación!',
      you: t.chatYou || 'Tú',
    },
    fr: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg ||
            'Pas encore de messages privés. Commencez la conversation !'
          : t.chatEmptyDMSelect ||
            'Sélectionnez un coéquipier ci-dessus pour démarrer un MP.'
        : t.chatEmptyGroup || 'Pas encore de messages. Commencez la conversation !',
      you: t.chatYou || 'Vous',
    },
    ht: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg ||
            'Poko gen mesaj prive. Kòmanse konvèsasyon an!'
          : t.chatEmptyDMSelect ||
            'Chwazi yon koekipye anwo a pou kòmanse yon DM.'
        : t.chatEmptyGroup || 'Poko gen mesaj. Kòmanse konvèsasyon an!',
      you: t.chatYou || 'Ou menm',
    },
    hi: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg ||
            'अभी तक कोई निजी संदेश नहीं। बातचीत शुरू करें!'
          : t.chatEmptyDMSelect ||
            'DM शुरू करने के लिए ऊपर किसी साथी को चुनें।'
        : t.chatEmptyGroup || 'अभी तक कोई संदेश नहीं। बातचीत शुरू करें!',
      you: t.chatYou || 'आप',
    },
    ur: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg ||
            'ابھی تک کوئی نجی پیغام نہیں۔ گفتگو شروع کریں!'
          : t.chatEmptyDMSelect ||
            'DM شروع کرنے کے لیے اوپر کسی ساتھی کو منتخب کریں۔'
        : t.chatEmptyGroup || 'ابھی تک کوئی پیغام نہیں۔ گفتگو شروع کریں!',
      you: t.chatYou || 'آپ',
    },
  };
  const labels = chatUI[selectedLang] || chatUI.en;

  const playSendAudio = () => {
    playSendChime(enableSound);
  };

  const handleTabSwitch = async (nextTab: 'GROUP' | 'DM') => {
    setChatTab(nextTab);
    setChatTranslations({});
    setStatusBanner(null);
    if (nextTab === 'DM') {
      setActiveDMUser('');
      setDmMsgs([]);
    } else {
      const rows = await fetchGroupMessages();
      setGroupMsgs(rows);
    }
  };

  const handleSelectDMUser = async (empId: string) => {
    setActiveDMUser(empId);
    setChatTranslations({});
    setStatusBanner(null);
    if (!empId) {
      setDmMsgs([]);
      return;
    }
    const rows = await fetchPrivateMessages(currentEmpId, empId);
    setDmMsgs(rows);
  };

  const handleClearConvo = async () => {
    if (!activeDMUser) return;
    await clearPrivateThread(currentEmpId, activeDMUser);
    const rows = await fetchPrivateMessages(currentEmpId, activeDMUser);
    setDmMsgs(rows);
  };

  const handleTranslateChat = async () => {
    const incoming = activeMsgs.filter((m) => {
      const sid = String(m.sender_id || '')
        .trim()
        .toLowerCase();
      return sid !== currentEmpId && m.message && !/<img\b/i.test(m.message);
    });
    if (incoming.length === 0) return;

    const targetLang =
      selectedLang && selectedLang !== 'en' ? selectedLang : 'es';
    const lastIncoming = incoming[incoming.length - 1];
    const sampleKey =
      (isDM ? 'dm_' : 'grp_') +
      (lastIncoming.id || lastIncoming.message.slice(0, 20));

    if (chatTranslations[sampleKey]?.lang === targetLang) {
      setChatTranslations({});
      return;
    }

    setIsTranslating(true);
    try {
      const nextCache = { ...chatTranslations };
      await Promise.all(
        incoming.slice(-10).map(async (m) => {
          const key =
            (isDM ? 'dm_' : 'grp_') + (m.id || m.message.slice(0, 20));
          if (nextCache[key]?.lang === targetLang) return;
          const tr = await translateTextMyMemory(m.message, targetLang);
          if (tr) nextCache[key] = { text: tr, lang: targetLang };
        })
      );
      setChatTranslations(nextCache);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleUnsendLastMessage = async () => {
    const myLastMsg = activeMsgs
      .slice()
      .reverse()
      .find(
        (m) =>
          String(m.sender_id || '')
            .trim()
            .toLowerCase() === currentEmpId
      );

    if (!myLastMsg?.id) return;
    await deleteChatMessage(myLastMsg.id, isDM);

    if (isDM && activeDMUser) {
      setDmMsgs(await fetchPrivateMessages(currentEmpId, activeDMUser));
    } else {
      setGroupMsgs(await fetchGroupMessages());
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const rawText = inputText.trim();
    if ((!rawText && !selectedFile) || isSending) return;
    if (isDM && !activeDMUser) {
      setStatusBanner('Select a teammate first.');
      return;
    }

    setIsSending(true);
    setStatusBanner(null);

    try {
      let uploadedUrl = '';
      if (selectedFile) {
        uploadedUrl = await uploadChatPhotoToCloudinary(selectedFile);
      }

      const escapedCaption = rawText
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      const imgHtml = uploadedUrl
        ? `<img src="${uploadedUrl}" alt="chat attachment" style="max-width:100%; max-height:190px; border-radius:8px; display:block;${
            escapedCaption ? ' margin-bottom:6px;' : ''
          }" />`
        : '';

      const finalPayload = `${imgHtml}${escapedCaption}`;

      playSendAudio();

      if (isDM) {
        await insertPrivateMessage(currentEmpId, activeDMUser, finalPayload);
        await notifyNewDirectMessage(currentEmpId, activeDMUser, rawText);
        setDmMsgs(await fetchPrivateMessages(currentEmpId, activeDMUser));
      } else {
        await insertGroupMessage(currentEmpId, currentDisplayName, finalPayload);
        await notifyGroupMentions(currentEmpId, rawText);
        setGroupMsgs(await fetchGroupMessages());
      }

      setInputText('');
      setSelectedFile(null);
      setShowFilePicker(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: unknown) {
      setStatusBanner(
        err instanceof Error ? err.message : 'Failed to send message.'
      );
    } finally {
      setIsSending(false);
    }
  };
  const EXCLUDED_CHAT_IDS = new Set(['ahmedyal']);
  const activeTransLang =
    selectedLang && selectedLang !== 'en' ? selectedLang : 'es';
  const hasActiveTranslations = Object.values(chatTranslations).some(
    (entry) => entry.lang === activeTransLang
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="RTS Team Chat"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10004,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.82)',
        padding: 14,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 460,
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          borderRadius: 16,
          border: '1px solid #27272a',
          backgroundColor: '#0d0e11',
          color: '#f4f4f5',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85)',
        }}
      >
        {/* Header + Caution Stripe */}
        <div style={{ padding: '12px 16px 10px', flexShrink: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: '1.1rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#ffffff',
              }}
            >
              RTS TEAM CHAT
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chat"
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                border: '1px solid #71717a',
                backgroundColor: 'transparent',
                color: '#e4e4e7',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✕
            </button>
          </div>
          <div
            style={{
              marginTop: 8,
              height: 8,
              width: '100%',
              borderRadius: 999,
              background:
                'repeating-linear-gradient(-45deg, #d9f99d, #d9f99d 8px, #27272a 8px, #27272a 16px)',
            }}
          />
        </div>

        {/* ACCESS DENIED VIEW */}
        {!hasChatAccess ? (
          <div
            style={{
              margin: '0 12px 12px',
              height: 360,
              borderRadius: 12,
              border: '1px solid #18181b',
              backgroundColor: '#000000',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <span
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  color: '#facc15',
                }}
              >
                Access Denied - Log in or Create an Account
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuthModal();
                }}
                title="Log in or Create an Account"
                style={{
                  width: 36,
                  height: 36,
                  flexShrink: 0,
                  borderRadius: '50%',
                  border: '2px solid #facc15',
                  backgroundColor: 'transparent',
                  color: '#facc15',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              </button>
            </div>
          </div>
        ) : (
          /* AUTHORIZED TEAM CHAT VIEW */
          <div
            style={{
              padding: '0 12px 12px',
              overflowY: 'auto',
              flex: 1,
            }}
          >
            {/* Mode Switcher + Clear Chat */}
            <div
              style={{
                marginBottom: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  color: '#facc15',
                }}
              >
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="radio"
                    name="chatMode"
                    checked={chatTab === 'GROUP'}
                    onChange={() => {
                      void handleTabSwitch('GROUP');
                    }}
                    style={{ accentColor: '#bef264' }}
                  />
                  GROUP CHAT
                </label>
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="radio"
                    name="chatMode"
                    checked={chatTab === 'DM'}
                    onChange={() => {
                      void handleTabSwitch('DM');
                    }}
                    style={{ accentColor: '#bef264' }}
                  />
                  PRIVATE MESSAGE
                </label>
              </div>

              {isDM && (
                <button
                  type="button"
                  onClick={() => {
                    void handleClearConvo();
                  }}
                  disabled={!activeDMUser}
                  style={{
                    borderRadius: 8,
                    border: '1px solid rgba(249, 115, 22, 0.7)',
                    backgroundColor: 'rgba(67, 20, 7, 0.35)',
                    padding: '4px 10px',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    color: '#fb923c',
                    cursor: activeDMUser ? 'pointer' : 'not-allowed',
                    opacity: activeDMUser ? 1 : 0.4,
                  }}
                >
                  {t.chatBtnClear || 'Clear Chat'}
                </button>
              )}
            </div>

            {/* Teammate Selector (DM mode only) */}
            {isDM && (
              <select
                value={activeDMUser}
                onChange={(e) => {
                  void handleSelectDMUser(e.target.value);
                }}
                style={{
                  width: '100%',
                  marginBottom: 8,
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f4f4f5',
                  padding: '8px 12px',
                  fontSize: '0.78rem',
                  boxSizing: 'border-box',
                }}
              >
                <option value="">Select a teammate...</option>
               
                  {teammates
                  .filter((emp) => {
                   const id = emp.EmployeeID.toLowerCase();
                   return id !== currentEmpId && !EXCLUDED_CHAT_IDS.has(id);
                  })
                  .map((emp) => (
                    <option key={emp.EmployeeID} value={emp.EmployeeID}>
                      {emp.Name}
                    </option>
                  ))}
              </select>
            )}

            {/* Chat Feed Window */}
            {activeMsgs.length === 0 ? (
              <div
                style={{
                  height: 295,
                  borderRadius: 12,
                  border: '1px solid #27272a',
                  backgroundColor: '#121316',
                  padding: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontSize: '0.78rem',
                  color: '#94a3b8',
                }}
              >
                {labels.empty}
              </div>
            ) : (
              <div
                id="chatLogBox"
                style={{
                  height: 295,
                  overflowY: 'auto',
                  overscrollBehavior: 'contain',
                  scrollBehavior: 'smooth',
                  borderRadius: 12,
                  border: '1px solid #27272a',
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column-reverse',
                  gap: 12,
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(217, 249, 157, 0.05) 0%, #111215 70%)',
                }}
              >
                {activeMsgs
                  .slice()
                  .reverse()
                  .map((msg) => {
                    const senderId = String(msg.sender_id || '')
                      .trim()
                      .toLowerCase();
                    const isMe = senderId === currentEmpId && currentEmpId !== '';
                    const msgRecord = msg as ChatMessage & {
                      username?: string;
                      first_name?: string;
                    };
                    const displayName = isMe
                      ? currentDisplayName
                      : resolveDisplayName(displayNameMode, {
                          name: msg.sender_name,
                          firstName: msgRecord.first_name,
                          username: msgRecord.username,
                          employeeId: msg.sender_id,
                        });
                    const initial = displayName.charAt(0).toUpperCase();
                    const rawText = msg.message || '';
                    const key =
                      (isDM ? 'dm_' : 'grp_') +
                      (msg.id || rawText.slice(0, 20));
                    const cachedEntry =
                      chatTranslations[key]?.lang === activeTransLang
                        ? chatTranslations[key]
                        : null;
                    const { imageUrl, text: shownText } = parseChatPayload(
                      cachedEntry ? cachedEntry.text : rawText
                    );

                    if (isMe) {
                      return (
                        <div
                          key={msg.id}
                          style={{
                            maxWidth: '82%',
                            alignSelf: 'flex-end',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-end',
                          }}
                        >
                          <div
                            style={{
                              marginBottom: 4,
                              paddingRight: 4,
                              fontSize: '0.62rem',
                              fontWeight: 600,
                              color: '#71717a',
                            }}
                          >
                            {labels.you} ({currentDisplayName}) •{' '}
                            {msg.msg_time || ''}
                          </div>
                          <div
                            style={{
                              borderRadius: '10px 10px 4px 10px',
                              border: '1px solid #65a30d',
                              borderLeft: '5px solid #d9f99d',
                              background:
                                'linear-gradient(135deg, #36451e 0%, #2b3618 100%)',
                              padding: '8px 12px 6px',
                              fontSize: '0.81rem',
                              lineHeight: 1.35,
                              wordBreak: 'break-word',
                              color: '#f4f4f5',
                              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.35)',
                            }}
                          >
                            {imageUrl && (
                              <img
                                src={imageUrl}
                                alt="chat attachment"
                                style={{
                                  display: 'block',
                                  maxHeight: 190,
                                  maxWidth: '100%',
                                  borderRadius: 8,
                                  marginBottom: shownText ? 6 : 0,
                                }}
                              />
                            )}
                            {shownText && <span>{shownText}</span>}
                            <div
                              style={{
                                marginTop: 2,
                                textAlign: 'right',
                                fontSize: '0.62rem',
                                fontWeight: 800,
                                letterSpacing: '-0.04em',
                                color: '#bef264',
                              }}
                            >
                              ✓✓
                            </div>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={msg.id}
                        style={{
                          maxWidth: '86%',
                          alignSelf: 'flex-start',
                          display: 'flex',
                          alignItems: 'flex-end',
                          gap: 8,
                        }}
                      >
                        {msg.avatar_url ? (
                          <img
                            src={msg.avatar_url}
                            alt={displayName}
                            style={{
                              width: 30,
                              height: 30,
                              flexShrink: 0,
                              borderRadius: '50%',
                              border: '1px solid #3f3f46',
                              objectFit: 'cover',
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: 30,
                              height: 30,
                              flexShrink: 0,
                              borderRadius: '50%',
                              border: '1px solid #52525b',
                              backgroundColor: '#27272a',
                              color: '#e4e4e7',
                              fontSize: '0.75rem',
                              fontWeight: 800,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {initial}
                          </div>
                        )}
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <div
                            style={{
                              marginBottom: 4,
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: 6,
                            }}
                          >
                            <span
                              style={{
                                fontSize: '0.68rem',
                                fontWeight: 700,
                                color: '#d4d4d8',
                              }}
                            >
                              {displayName}
                            </span>
                            {senderId && (
                              <span
                                style={{
                                  borderRadius: 999,
                                  border: '1px solid #3f3f46',
                                  backgroundColor: '#27272a',
                                  padding: '1px 6px',
                                  fontFamily: 'monospace',
                                  fontSize: '0.58rem',
                                  fontWeight: 700,
                                  color: '#bef264',
                                }}
                              >
                                {senderId}
                              </span>
                            )}
                            <span
                              style={{
                                fontSize: '0.62rem',
                                color: '#71717a',
                              }}
                            >
                              {msg.msg_time || ''}
                            </span>
                          </div>
                          <div
                            style={{
                              borderRadius: '10px 10px 10px 4px',
                              border: '1px solid #27272a',
                              backgroundColor: '#1e2025',
                              padding: '8px 12px',
                              fontSize: '0.81rem',
                              lineHeight: 1.35,
                              wordBreak: 'break-word',
                              color: '#f4f4f5',
                              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.35)',
                            }}
                          >
                            {imageUrl && (
                              <img
                                src={imageUrl}
                                alt="chat attachment"
                                style={{
                                  display: 'block',
                                  maxHeight: 190,
                                  maxWidth: '100%',
                                  borderRadius: 8,
                                  marginBottom: shownText ? 6 : 0,
                                }}
                              />
                            )}
                            {shownText && <span>{shownText}</span>}
                            {cachedEntry && (
                              <span
                                style={{
                                  marginLeft: 4,
                                  fontSize: '0.65rem',
                                  fontWeight: 700,
                                  color: '#38bdf8',
                                }}
                              >
                                🌐
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {/* Translate & Unsend Action Row */}
            <div
              style={{
                marginTop: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  void handleTranslateChat();
                }}
                disabled={isTranslating}
                style={{
                  borderRadius: 8,
                  border: '1px solid rgba(16, 185, 129, 0.6)',
                  backgroundColor: 'rgba(6, 78, 59, 0.25)',
                  padding: '6px 12px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#34d399',
                  cursor: 'pointer',
                }}
              >
                {isTranslating
                  ? '...'
                  : hasActiveTranslations
                    ? t.showOriginalBtn || '🌐 Original'
                    : '🌐 Translate'}
              </button>

              <button
                type="button"
                onClick={() => {
                  void handleUnsendLastMessage();
                }}
                style={{
                  borderRadius: 8,
                  border: '1px solid rgba(249, 115, 22, 0.7)',
                  backgroundColor: 'rgba(67, 20, 7, 0.25)',
                  padding: '6px 12px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#fb923c',
                  cursor: 'pointer',
                }}
              >
                {t.chatLastMsg || 'Last Message ✕'}
              </button>
            </div>

            {/* Optional Photo Attachment Bar */}
            {showFilePicker && (
              <div
                style={{
                  marginTop: 8,
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  padding: '6px 10px',
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  style={{ color: '#d4d4d8', fontSize: '0.75rem' }}
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    setShowFilePicker(false);
                  }}
                  style={{
                    marginLeft: 8,
                    background: 'transparent',
                    border: 'none',
                    color: '#a1a1aa',
                    cursor: 'pointer',
                  }}
                >
                  ✕
                </button>
              </div>
            )}

            {statusBanner && (
              <div
                style={{
                  marginTop: 6,
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  color: '#f87171',
                }}
              >
                {statusBanner}
              </div>
            )}

            {/* Composer Bar */}
            <form
              onSubmit={(e) => {
                void handleSend(e);
              }}
              style={{
                marginTop: 8,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <button
                type="button"
                onClick={() => setShowFilePicker((v) => !v)}
                title="Attach photo"
                style={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#bef264',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z"
                  />
                </svg>
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  isDM ? 'Send a private message...' : 'Message RTS team...'
                }
                style={{
                  flex: 1,
                  height: 40,
                  borderRadius: 12,
                  border: '1px solid rgba(190, 242, 100, 0.7)',
                  backgroundColor: '#000000',
                  color: '#f4f4f5',
                  padding: '0 12px',
                  fontSize: '0.78rem',
                  outline: 'none',
                }}
              />

              <button
                type="submit"
                disabled={isSending || (!inputText.trim() && !selectedFile)}
                style={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  borderRadius: 12,
                  border: 'none',
                  backgroundColor: '#d9f99d',
                  color: '#000000',
                  fontSize: '1rem',
                  fontWeight: 900,
                  cursor:
                    isSending || (!inputText.trim() && !selectedFile)
                      ? 'not-allowed'
                      : 'pointer',
                  opacity:
                    isSending || (!inputText.trim() && !selectedFile) ? 0.4 : 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                &gt;
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};