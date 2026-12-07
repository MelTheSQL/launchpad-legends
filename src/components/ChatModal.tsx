// src/components/ChatModal.tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChatMessage,
  TeammateOption,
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

export interface CurrentUser {
  employeeID?: string;
  EmployeeID?: string;
  name?: string;
  Name?: string;
  preferred_name?: string;
  role?: string;
  Role?: string;
  tier?: string;
  isTrustedPA?: boolean;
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
}

const TRUSTED_PA_IDS = new Set(['talha', 'ashif', 'richard']); // Add exact EmployeeIDs if different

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
}) => {
  const currentEmpId = String(currentUser?.employeeID || currentUser?.EmployeeID || '')
    .trim()
    .toLowerCase();
  const currentDisplayName = String(
    currentUser?.preferred_name || currentUser?.name || currentUser?.Name || 'RTS Associate'
  ).trim();

  // Access Gate: T1 employees + the 3 trusted PAs
  const hasChatAccess = useMemo(() => {
    if (!currentEmpId) return false;
    const roleStr = String(currentUser?.role || currentUser?.Role || currentUser?.tier || '')
      .trim()
      .toUpperCase();
    const firstName = currentDisplayName.split(' ')[0].toLowerCase();
    const isT1 = roleStr === 'T1' || roleStr.includes('TIER 1') || roleStr === 'ASSOCIATE';
    const isTrustedPA =
      Boolean(currentUser?.isTrustedPA) ||
      TRUSTED_PA_IDS.has(currentEmpId) ||
      TRUSTED_PA_IDS.has(firstName);
    return isT1 || isTrustedPA;
  }, [currentEmpId, currentUser, currentDisplayName]);

  const [chatTab, setChatTab] = useState<'GROUP' | 'DM'>(initialTab);
  const [teammates, setTeammates] = useState<TeammateOption[]>([]);
  const [activeDMUser, setActiveDMUser] = useState<string>(initialDMUser);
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

  // Sync external navigation triggers (e.g., clicking a notification)
  useEffect(() => {
    if (isOpen) {
      setChatTab(initialTab);
      if (initialDMUser) setActiveDMUser(initialDMUser);
    }
  }, [isOpen, initialTab, initialDMUser]);

  // Load teammates & initial feed when opened with access
  useEffect(() => {
    if (!isOpen || !hasChatAccess) return;

    fetchTeammates().then(setTeammates).catch(console.error);

    if (chatTab === 'GROUP') {
      fetchGroupMessages().then(setGroupMsgs).catch(console.error);
    } else if (activeDMUser) {
      fetchPrivateMessages(currentEmpId, activeDMUser).then(setDmMsgs).catch(console.error);
    }
  }, [isOpen, hasChatAccess, chatTab, activeDMUser, currentEmpId]);

  // 10s polling while open on GROUP tab
  useEffect(() => {
    if (!isOpen || !hasChatAccess || chatTab !== 'GROUP') return;
    const timer = setInterval(async () => {
      try {
        const fresh = await fetchGroupMessages();
        setGroupMsgs((prev) => {
          if (
            fresh.length !== prev.length ||
            (fresh[fresh.length - 1]?.id !== prev[prev.length - 1]?.id)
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

  if (!isOpen) return null;

  const isDM = chatTab === 'DM';
  const activeMsgs = isDM ? dmMsgs : groupMsgs;

  // Localized UI labels (with Hindi typo fixed)
  const chatUI: Record<string, { empty: string; you: string }> = {
    en: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'No private messages yet. Start the conversation!'
          : t.chatEmptyDMSelect || 'Select a teammate above to start a DM.'
        : t.chatEmptyGroup || 'No messages yet. Start the conversation!',
      you: t.chatYou || 'You',
    },
    es: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || '¡No hay mensajes privados aún. Inicia la conversación!'
          : t.chatEmptyDMSelect || 'Selecciona un compañero arriba para iniciar un MD.'
        : t.chatEmptyGroup || '¡No hay mensajes aún. Inicia la conversación!',
      you: t.chatYou || 'Tú',
    },
    fr: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'Pas encore de messages privés. Commencez la conversation !'
          : t.chatEmptyDMSelect || 'Sélectionnez un coéquipier ci-dessus pour démarrer un MP.'
        : t.chatEmptyGroup || 'Pas encore de messages. Commencez la conversation !',
      you: t.chatYou || 'Vous',
    },
    ht: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'Poko gen mesaj prive. Kòmanse konvèsasyon an!'
          : t.chatEmptyDMSelect || 'Chwazi yon koekipye anwo a pou kòmanse yon DM.'
        : t.chatEmptyGroup || 'Poko gen mesaj. Kòmanse konvèsasyon an!',
      you: t.chatYou || 'Ou menm',
    },
    hi: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'अभी तक कोई निजी संदेश नहीं। बातचीत शुरू करें!'
          : t.chatEmptyDMSelect || 'DM शुरू करने के लिए ऊपर किसी साथी को चुनें।'
        : t.chatEmptyGroup || 'अभी तक कोई संदेश नहीं। बातचीत शुरू करें!',
      you: t.chatYou || 'आप',
    },
    ur: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'ابھی تک کوئی نجی پیغام نہیں۔ گفتگو شروع کریں!'
          : t.chatEmptyDMSelect || 'DM شروع کرنے کے لیے اوپر کسی ساتھی کو منتخب کریں۔'
        : t.chatEmptyGroup || 'ابھی تک کوئی پیغام نہیں۔ گفتگو شروع کریں!',
      you: t.chatYou || 'آپ',
    },
  };
  const labels = chatUI[selectedLang] || chatUI.en;

  const playSendAudio = () => {
    if (!enableSound) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioCtx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, audioCtx.currentTime + 0.08);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.08);
      osc.stop(audioCtx.currentTime + 0.08);
    } catch {}
  };

  const handleTabSwitch = async (nextTab: 'GROUP' | 'DM') => {
    setChatTab(nextTab);
    setChatTranslations({});
    if (nextTab === 'DM') {
      const target = activeDMUser || teammates[0]?.EmployeeID || '';
      if (target) {
        setActiveDMUser(target);
        const rows = await fetchPrivateMessages(currentEmpId, target);
        setDmMsgs(rows);
      }
    } else {
      const rows = await fetchGroupMessages();
      setGroupMsgs(rows);
    }
  };

  const handleSelectDMUser = async (empId: string) => {
    setActiveDMUser(empId);
    setChatTranslations({});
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
      const sid = String(m.sender_id || '').trim().toLowerCase();
      return sid !== currentEmpId && m.message && !/<img\b/i.test(m.message);
    });
    if (incoming.length === 0) return;

    const lastIncoming = incoming[incoming.length - 1];
    const sampleKey =
      (isDM ? 'dm_' : 'grp_') + (lastIncoming.id || lastIncoming.message.slice(0, 20));

    // Toggle back to original if already translated to targetLang
    if (chatTranslations[sampleKey]?.lang === selectedLang) {
      setChatTranslations({});
      return;
    }

    setIsTranslating(true);
    try {
      const nextCache = { ...chatTranslations };
      await Promise.all(
        incoming.slice(-10).map(async (m) => {
          const key = (isDM ? 'dm_' : 'grp_') + (m.id || m.message.slice(0, 20));
          if (nextCache[key]?.lang === selectedLang) return;
          const tr = await translateTextMyMemory(m.message, selectedLang);
          if (tr) nextCache[key] = { text: tr, lang: selectedLang };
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
      .find((m) => String(m.sender_id || '').trim().toLowerCase() === currentEmpId);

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

      // Escape user text safely before combining with trusted Cloudinary <img> tag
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
    } catch (err: any) {
      setStatusBanner(err?.message || 'Failed to send message.');
    } finally {
      setIsSending(false);
    }
  };

  const hasActiveTranslations = Object.keys(chatTranslations).length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#0d0e11] text-zinc-100 shadow-2xl">
        {/* Header + Caution Stripe */}
        <div className="relative px-4 pt-3 pb-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black tracking-wider text-white">RTS TEAM CHAT</h2>
            <button
              onClick={onClose}
              aria-label="Close chat"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-500 text-xs font-bold text-zinc-200 hover:bg-zinc-800"
            >
              ✕
            </button>
          </div>
          <div
            className="mt-2 h-2 w-full rounded-full"
            style={{
              background:
                'repeating-linear-gradient(-45deg, #d9f99d, #d9f99d 8px, #27272a 8px, #27272a 16px)',
            }}
          />
        </div>

        {/* ACCESS DENIED VIEW (Non-T1 / Unauthenticated / Non-Trusted PA) */}
        {!hasChatAccess ? (
          <div className="m-3 flex h-[390px] flex-col rounded-xl border border-zinc-900 bg-black p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-amber-400">
                Access Denied - Log in or Create an Account
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuthModal();
                }}
                title="Log in or Create an Account"
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-amber-400 text-amber-400 transition hover:bg-amber-400/10"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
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
          <div className="p-3 pt-1">
            {/* Mode Switcher + Clear Chat */}
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-xs font-extrabold tracking-wide text-amber-400">
                <label className="flex cursor-pointer items-center gap-1.5">
                  <input
                    type="radio"
                    name="chatMode"
                    checked={chatTab === 'GROUP'}
                    onChange={() => handleTabSwitch('GROUP')}
                    className="accent-lime-300"
                  />
                  GROUP CHAT
                </label>
                <label className="flex cursor-pointer items-center gap-1.5">
                  <input
                    type="radio"
                    name="chatMode"
                    checked={chatTab === 'DM'}
                    onChange={() => handleTabSwitch('DM')}
                    className="accent-lime-300"
                  />
                  PRIVATE MESSAGE
                </label>
              </div>

              {isDM && (
                <button
                  type="button"
                  onClick={handleClearConvo}
                  disabled={!activeDMUser}
                  className="rounded-lg border border-orange-500/70 bg-orange-950/30 px-2.5 py-1 text-xs font-semibold text-orange-400 hover:bg-orange-900/40 disabled:opacity-40"
                >
                  {t.chatBtnClear || 'Clear Chat'}
                </button>
              )}
            </div>

            {/* Teammate Selector (DM mode only) */}
            {isDM && (
              <select
                value={activeDMUser}
                onChange={(e) => handleSelectDMUser(e.target.value)}
                className="mb-2 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 focus:border-lime-400 focus:outline-none"
              >
                <option value="">Select a teammate...</option>
                {teammates
                  .filter((emp) => emp.EmployeeID.toLowerCase() !== currentEmpId)
                  .map((emp) => (
                    <option key={emp.EmployeeID} value={emp.EmployeeID}>
                      {emp.Name}
                    </option>
                  ))}
              </select>
            )}

            {/* Chat Feed Window */}
            {activeMsgs.length === 0 ? (
              <div className="flex h-[295px] items-center justify-center rounded-xl border border-zinc-800 bg-[#121316] p-5 text-center text-xs text-slate-400">
                {labels.empty}
              </div>
            ) : (
              <div
                id="chatLogBox"
                style={{
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(217, 249, 157, 0.05) 0%, #111215 70%)',
                }}
                className="flex h-[295px] flex-col-reverse gap-3 overflow-y-auto overscroll-contain scroll-smooth rounded-xl border border-zinc-800 p-3"
              >
                {activeMsgs
                  .slice()
                  .reverse()
                  .map((msg) => {
                    const senderId = String(msg.sender_id || '').trim().toLowerCase();
                    const isMe = senderId === currentEmpId && currentEmpId !== '';
                    const displayName = msg.sender_name || msg.sender_id || 'RTS Associate';
                    const initial = displayName.charAt(0).toUpperCase();
                    const rawText = msg.message || '';
                    const key = (isDM ? 'dm_' : 'grp_') + (msg.id || rawText.slice(0, 20));
                    const cachedEntry =
                      chatTranslations[key]?.lang === selectedLang ? chatTranslations[key] : null;
                    const shownText = cachedEntry ? cachedEntry.text : rawText;

                    if (isMe) {
                      return (
                        <div
                          key={msg.id}
                          className="flex max-w-[82%] flex-col items-end self-end"
                        >
                          <div className="mb-1 pr-1 text-[10px] font-semibold text-zinc-500">
                            {labels.you} • {msg.msg_time || ''}
                          </div>
                          <div
                            style={{
                              background: 'linear-gradient(135deg, #36451e 0%, #2b3618 100%)',
                              borderLeft: '5px solid #d9f99d',
                            }}
                            className="rounded-[10px_10px_4px_10px] border border-lime-600 px-3 pt-2 pb-1.5 text-[13px] leading-snug break-words text-zinc-100 shadow-md"
                          >
                            <div dangerouslySetInnerHTML={{ __html: rawText }} />
                            <div className="mt-0.5 text-right text-[10px] font-extrabold tracking-tighter text-lime-300">
                              ✓✓
                            </div>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={msg.id}
                        className="flex max-w-[86%] items-end gap-2 self-start"
                      >
                        {msg.avatar_url ? (
                          <img
                            src={msg.avatar_url}
                            alt={displayName}
                            className="h-[30px] w-[30px] shrink-0 rounded-full border border-zinc-700 object-cover"
                          />
                        ) : (
                          <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border border-zinc-600 bg-zinc-800 text-xs font-extrabold text-zinc-200">
                            {initial}
                          </div>
                        )}
                        <div className="flex flex-col">
                          <div className="mb-1 flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-bold text-zinc-300">
                              {displayName}
                            </span>
                            {senderId && (
                              <span className="rounded-full border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 font-mono text-[9px] font-bold text-lime-300">
                                {senderId}
                              </span>
                            )}
                            <span className="text-[10px] text-zinc-500">
                              {msg.msg_time || ''}
                            </span>
                          </div>
                          <div className="rounded-[10px_10px_10px_4px] border border-zinc-800 bg-[#1e2025] px-3 py-2 text-[13px] leading-snug break-words text-zinc-100 shadow">
                            <span dangerouslySetInnerHTML={{ __html: shownText }} />
                            {cachedEntry && (
                              <span className="ml-1 text-[10px] font-bold text-sky-400">🌐</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {/* Translate & Unsend Action Row */}
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleTranslateChat}
                disabled={isTranslating}
                className="rounded-lg border border-emerald-500/60 bg-emerald-950/20 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-900/30"
              >
                {isTranslating
                  ? '...'
                  : hasActiveTranslations
                  ? t.showOriginalBtn || '🌐 Original'
                  : '🌐 Translate'}
              </button>

              <button
                type="button"
                onClick={handleUnsendLastMessage}
                className="rounded-lg border border-orange-500/70 bg-orange-950/20 px-3 py-1.5 text-xs font-semibold text-orange-400 hover:bg-orange-900/30"
              >
                {t.chatLastMsg || 'Last Message ✕'}
              </button>
            </div>

            {/* Optional Photo Attachment Bar */}
            {showFilePicker && (
              <div className="mt-2 flex items-center justify-between rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="text-xs text-zinc-300 file:mr-2 file:rounded file:border-0 file:bg-lime-300 file:px-2 file:py-1 file:text-xs file:font-bold file:text-black"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    setShowFilePicker(false);
                  }}
                  className="ml-2 text-zinc-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
            )}

            {statusBanner && (
              <div className="mt-1.5 text-[11px] font-medium text-red-400">{statusBanner}</div>
            )}

            {/* Composer Bar */}
            <form onSubmit={handleSend} className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowFilePicker((v) => !v)}
                title="Attach photo"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lime-300 hover:bg-zinc-800"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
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
                placeholder={isDM ? 'Send a private message...' : 'Message RTS team...'}
                className="h-10 flex-1 rounded-xl border border-lime-300/70 bg-black px-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-lime-300 focus:outline-none"
              />

              <button
                type="submit"
                disabled={isSending || (!inputText.trim() && !selectedFile)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d9f99d] text-base font-black text-black transition hover:bg-lime-300 disabled:opacity-40"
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