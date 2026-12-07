import { useEffect, useState } from 'react';
import type { LangCode } from '../types/app';
import { getDictionary } from '../data/dictionary';

export interface SettingsUserContext {
  employeeId?: string;
  username?: string;
  firstName?: string;
  name?: string;
}

export interface AppSettingsState {
  enableTeamChat: boolean;
  requireFaceId: boolean;
  lightMode: boolean;
  gameSoundEffects: boolean;
  phoneVibration: boolean;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LangCode;
  onChangeLang: (nextLang: LangCode) => void;
  settings: AppSettingsState;
  onChangeSettings: (
    updater: (prev: AppSettingsState) => AppSettingsState
  ) => void;
  user: SettingsUserContext | null;
  onShowAlert?: (
    severity: 'info' | 'warning' | 'error' | 'success',
    message: string
  ) => void;
}

const LANG_DROPDOWN_OPTIONS: { code: LangCode; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'ht', label: 'Kreyòl Ayisyen' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ur', label: 'اردو' },
];

export function SettingsModal({
  isOpen,
  onClose,
  lang,
  onChangeLang,
  settings,
  onChangeSettings,
  user,
  onShowAlert,
}: SettingsModalProps) {
  const [bannerNotice, setBannerNotice] = useState<{
    severity: 'info' | 'warning' | 'error' | 'success';
    text: string;
  } | null>(null);
  const [isBioBusy, setIsBioBusy] = useState(false);

  const t = getDictionary(lang) as unknown as Record<string, string>;

  const empId = String(
    user?.employeeId || user?.username || ''
  )
    .trim()
    .toLowerCase();
  const displayName = String(
    user?.name || user?.firstName || empId || 'RTS Team Member'
  ).trim();

  const notify = (
    severity: 'info' | 'warning' | 'error' | 'success',
    message: string
  ) => {
    setBannerNotice({ severity, text: message });
    onShowAlert?.(severity, message);
  };

  const persistSettings = (
    nextSettings: AppSettingsState,
    nextLang: LangCode
  ) => {
    const theme = nextSettings.lightMode ? 'light' : 'dark';
    const groupChat = nextSettings.enableTeamChat !== false;
    const sound = nextSettings.gameSoundEffects !== false;
    const haptics = nextSettings.phoneVibration !== false;

    window.localStorage.setItem('ll_theme', theme);
    window.localStorage.setItem('ll_lang', nextLang);
    window.localStorage.setItem('ll_chat', String(groupChat));
    window.localStorage.setItem('ll_sound', String(sound));
    window.localStorage.setItem('ll_haptics', String(haptics));
  };

  // Sync bioToggle default state when modal opens or user changes
  useEffect(() => {
    if (!isOpen) return;
    setBannerNotice(null);
    if (!empId) return;
    const savedBioEnabled =
      window.localStorage.getItem(`bio_enabled_${empId}`) === 'true';
    onChangeSettings((prev) =>
      prev.requireFaceId === savedBioEnabled
        ? prev
        : { ...prev, requireFaceId: savedBioEnabled }
    );
  }, [isOpen, empId, onChangeSettings]);

  if (!isOpen) return null;

  // registerBiometrics query logic
  const runRegisterBiometrics = async (): Promise<boolean> => {
    if (!window.PublicKeyCredential) {
      notify(
        'error',
        'Biometrics are not supported on this device/browser.'
      );
      return false;
    }

    if (!user || !empId) {
      notify('warning', 'Please sign in to register biometrics.');
      return false;
    }

    try {
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);
      const userId = new TextEncoder().encode(empId);

      const credential = await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: 'Launchpad Legends' },
          user: {
            id: userId,
            name: empId,
            displayName,
          },
          pubKeyCredParams: [
            { alg: -7, type: 'public-key' },
            { alg: -257, type: 'public-key' },
          ],
          authenticatorSelection: {
            authenticatorAttachment: 'platform',
            userVerification: 'required',
          },
          timeout: 60000,
        },
      });

      if (credential) {
        window.localStorage.setItem(`bio_cred_${empId}`, credential.id);
        window.localStorage.setItem(`bio_enabled_${empId}`, 'true');
        window.localStorage.setItem('last_bio_empId', empId);
        onChangeSettings((prev) => {
          const updated = { ...prev, requireFaceId: true };
          persistSettings(updated, lang);
          return updated;
        });
        notify(
          'success',
          'Face ID / Biometrics registered for this device!'
        );
        return true;
      }
      return false;
    } catch (err) {
      console.error('Biometric registration error:', err);
      notify('error', 'Biometric registration failed or canceled.');
      return false;
    }
  };

  // handleBioToggle logic
  const handleBioToggleChange = async (nextEnabled: boolean) => {
    if (isBioBusy) return;

    if (!user || !empId) {
      notify('warning', 'Please sign in first to configure Face ID.');
      onChangeSettings((prev) => {
        const updated = { ...prev, requireFaceId: false };
        persistSettings(updated, lang);
        return updated;
      });
      return;
    }

    setIsBioBusy(true);
    try {
      if (nextEnabled) {
        window.localStorage.setItem(`bio_enabled_${empId}`, 'true');
        window.localStorage.setItem('last_bio_empId', empId);
        onChangeSettings((prev) => {
          const updated = { ...prev, requireFaceId: true };
          persistSettings(updated, lang);
          return updated;
        });

        await runRegisterBiometrics();

        if (!window.localStorage.getItem(`bio_cred_${empId}`)) {
          window.localStorage.removeItem(`bio_enabled_${empId}`);
          onChangeSettings((prev) => {
            const updated = { ...prev, requireFaceId: false };
            persistSettings(updated, lang);
            return updated;
          });
        }
      } else {
        window.localStorage.removeItem(`bio_cred_${empId}`);
        window.localStorage.removeItem(`bio_enabled_${empId}`);
        onChangeSettings((prev) => {
          const updated = { ...prev, requireFaceId: false };
          persistSettings(updated, lang);
          return updated;
        });
        notify('info', 'Face ID / Biometrics disabled on this device.');
      }
    } finally {
      setIsBioBusy(false);
    }
  };

  // btnBiometrics click handler
  const handleBtnBiometricsClick = async () => {
    if (isBioBusy) return;
    setIsBioBusy(true);
    try {
      const ok = await runRegisterBiometrics();
      if (!ok && !window.localStorage.getItem(`bio_cred_${empId}`)) {
        window.localStorage.removeItem(`bio_enabled_${empId}`);
        onChangeSettings((prev) => {
          const updated = { ...prev, requireFaceId: false };
          persistSettings(updated, lang);
          return updated;
        });
      }
    } finally {
      setIsBioBusy(false);
    }
  };

  // Generic toggle handler + saveSettings
  const handleToggleRow = (key: keyof AppSettingsState) => {
    const nextValue = !settings[key];
    if (key === 'requireFaceId') {
      void handleBioToggleChange(nextValue);
      return;
    }
    onChangeSettings((prev) => {
      const updated = { ...prev, [key]: nextValue };
      persistSettings(updated, lang);
      return updated;
    });
  };

  // Language selection dropdown runs changeLanguage (dictionary) and saveSettings
  const handleLangSelect = (nextLang: LangCode) => {
    const nextDict = getDictionary(nextLang);
    void nextDict;
    onChangeLang(nextLang);
    persistSettings(settings, nextLang);
  };

  // btnSupport mailto handler
  const handleSupportClick = () => {
    const subjectEmpId = empId || 'Guest';
    const subject = encodeURIComponent(`RTS App Feedback (${subjectEmpId})`);
    const mailtoUrl = `mailto:launchpadlegends.feedback@gmail.com?subject=${subject}`;
    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
  };

  const toggles: { key: keyof AppSettingsState; label: string }[] = [
    {
      key: 'enableTeamChat',
      label: t.enableTeamChat || 'Enable Team Chat',
    },
    {
      key: 'requireFaceId',
      label: t.requireFaceId || 'Require FaceID',
    },
    {
      key: 'lightMode',
      label: t.switchToLightMode || 'Switch to Light Mode',
    },
    {
      key: 'gameSoundEffects',
      label: t.gameSoundEffects || 'Game Sound Effects',
    },
    {
      key: 'phoneVibration',
      label: t.phoneVibration || 'Phone Vibration',
    },
  ];

  const enableBiometricsLabel =
    t.enableFaceId || t.btnBiometrics || 'Enable Face ID';
  const supportLabel = t.setFeedbackBug || 'Feedback/Bug Report';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.settingsTitle || 'Settings'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.84)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 430,
          backgroundColor: '#121317',
          border: '1px solid #2b2f3a',
          borderRadius: 12,
          padding: '18px 18px 22px',
          color: '#f8fafc',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: '1.15rem',
              fontWeight: 900,
              letterSpacing: '0.04em',
              color: '#facc15',
            }}
          >
            {t.settingsHeading || 'SETTINGS'}
          </h2>
          <button
            type="button"
            aria-label="Close settings"
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#e2e8f0',
              fontSize: '1.25rem',
              fontWeight: 700,
              cursor: 'pointer',
              padding: 2,
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>

        {bannerNotice && (
          <div
            role="status"
            style={{
              marginBottom: 14,
              padding: '9px 12px',
              borderRadius: 8,
              fontSize: '0.84rem',
              fontWeight: 600,
              backgroundColor:
                bannerNotice.severity === 'error'
                  ? 'rgba(239, 68, 68, 0.16)'
                  : bannerNotice.severity === 'warning'
                    ? 'rgba(245, 158, 11, 0.16)'
                    : bannerNotice.severity === 'success'
                      ? 'rgba(34, 197, 94, 0.16)'
                      : 'rgba(59, 130, 246, 0.16)',
              border: `1px solid ${
                bannerNotice.severity === 'error'
                  ? '#ef4444'
                  : bannerNotice.severity === 'warning'
                    ? '#f59e0b'
                    : bannerNotice.severity === 'success'
                      ? '#22c55e'
                      : '#3b82f6'
              }`,
              color: '#f8fafc',
            }}
          >
            {bannerNotice.text}
          </div>
        )}

        {/* Language Dropdown */}
        <div style={{ marginBottom: 20 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              backgroundColor: '#25262c',
              border: '1px solid #3a3d48',
              borderRadius: 10,
              padding: '8px 12px',
            }}
          >
            <span aria-hidden="true" style={{ fontSize: '1.1rem' }}>
              🌐
            </span>
            <select
              aria-label="Select Language"
              value={lang}
              onChange={(e) => handleLangSelect(e.target.value as LangCode)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#f8fafc',
                fontSize: '0.96rem',
                fontWeight: 600,
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {LANG_DROPDOWN_OPTIONS.map((opt) => (
                <option
                  key={opt.code}
                  value={opt.code}
                  style={{ backgroundColor: '#18191e', color: '#f8fafc' }}
                >
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Toggle Rows */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            marginBottom: 24,
          }}
        >
          {toggles.map(({ key, label }) => {
            const active = settings[key];
            return (
              <button
                key={key}
                type="button"
                role="switch"
                aria-checked={active}
                disabled={key === 'requireFaceId' && isBioBusy}
                onClick={() => handleToggleRow(key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  cursor: key === 'requireFaceId' && isBioBusy ? 'wait' : 'pointer',
                  textAlign: 'left',
                  color: '#f8fafc',
                }}
              >
                <span
                  style={{
                    width: 44,
                    height: 24,
                    borderRadius: 999,
                    backgroundColor: active ? '#eab308' : '#71717a',
                    position: 'relative',
                    transition: 'background-color 0.15s ease',
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      backgroundColor: '#09090b',
                      position: 'absolute',
                      top: 3,
                      left: active ? 23 : 3,
                      transition: 'left 0.15s ease',
                    }}
                  />
                </span>
                <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button
            type="button"
            disabled={isBioBusy}
            onClick={handleBtnBiometricsClick}
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: 10,
              border: 'none',
              backgroundColor: '#22c55e',
              color: '#050608',
              fontSize: '0.96rem',
              fontWeight: 800,
              cursor: isBioBusy ? 'wait' : 'pointer',
            }}
          >
            {enableBiometricsLabel}
          </button>

          <button
            type="button"
            onClick={handleSupportClick}
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: 10,
              border: 'none',
              backgroundColor: '#eab308',
              color: '#050608',
              fontSize: '0.96rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              cursor: 'pointer',
            }}
          >
            <span aria-hidden="true">🐞</span>
            <span>{supportLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}