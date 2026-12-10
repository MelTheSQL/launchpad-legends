import { useState } from 'react';
import type { LangCode } from '../types/app';
import {
  ATTRIBUTIONS_BTN_LABELS,
  DOWNLOAD_APP_BTN_LABELS,
} from '../data/infoModals';

export type FooterNavTab = 'home' | 'van_vin' | 'tbd' | 'settings' | 'db';

interface AppFooterProps {
  lang: LangCode;
  activeTab?: FooterNavTab;
  proxyOperational?: boolean;
  versionLabel?: string;
  onSelectTab?: (tab: FooterNavTab) => void;
  onGoHome: () => void;
  onOpenAddVehicleModal: () => void;
  onOpenVanVinModal?: () => void;
  onOpenTbdAction?: () => void;
  onOpenViewProfileModal: () => void;
  onOpenLeaderboardModal: () => void;
  onOpenDownloadModal: () => void;
  onOpenDbModal: () => void;
  onOpenAttributionsModal: () => void;
}

const PROXY_STATUS_LABELS: Record<LangCode, { ok: string; down: string }> = {
  en: { ok: 'TiDB Proxy Operational', down: 'TiDB Proxy Offline' },
  es: { ok: 'Proxy TiDB Operativo', down: 'Proxy TiDB Desconectado' },
  fr: { ok: 'Proxy TiDB Opérationnel', down: 'Proxy TiDB Hors ligne' },
  ht: { ok: 'Proxy TiDB Aktif', down: 'Proxy TiDB Dekonekte' },
  hi: { ok: 'TiDB प्रॉक्सी सक्रिय', down: 'TiDB प्रॉक्सी बंद' },
  ur: { ok: 'TiDB پراکسی فعال', down: 'TiDB پراکسی آف لائن' },
};

const ADD_VEHICLE_LABELS: Record<LangCode, string> = {
  en: 'Add Vehicle',
  es: 'Agregar vehículo',
  fr: 'Ajouter un véhicule',
  ht: 'Ajoute machin',
  hi: 'वाहन जोड़ें',
  ur: 'گاڑی شامل کریں',
};

const VAN_VIN_LABELS: Record<LangCode, string> = {
  en: 'Log Van + Partial VIN',
  es: 'Registrar furgón y VIN parcial',
  fr: 'Enregistrer fourgon + VIN partiel',
  ht: 'Anrejistre kamyonèt + VIN pasyèl',
  hi: 'वैन + आंशिक VIN दर्ज करें',
  ur: 'وین + جزوی VIN درج کریں',
};

const VIEW_PROFILE_LABELS: Record<LangCode, string> = {
  en: 'View Profile',
  es: 'Ver perfil',
  fr: 'Voir le profil',
  ht: 'Gade pwofil',
  hi: 'प्रोफ़ाइल देखें',
  ur: 'پروفائل دیکھیں',
};

const LEADERBOARD_LABELS: Record<LangCode, string> = {
  en: 'RTS Games Leaderboard',
  es: 'Tabla de clasificación RTS',
  fr: 'Classement des jeux RTS',
  ht: 'Klasman Jwèt RTS',
  hi: 'RTS लीडरबोर्ड',
  ur: 'RTS لیڈر بورڈ',
};

export function AppFooter({
  lang,
  activeTab = 'home',
  proxyOperational = true,
  versionLabel = 'v1.0.0',
  onSelectTab,
  onGoHome,
  onOpenAddVehicleModal,
  onOpenVanVinModal,
  onOpenTbdAction,
  onOpenViewProfileModal,
  onOpenLeaderboardModal,
  onOpenDownloadModal,
  onOpenDbModal,
  onOpenAttributionsModal,
}: AppFooterProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const statusCopy = PROXY_STATUS_LABELS[lang] || PROXY_STATUS_LABELS.en;
  const addVehicleLabel = ADD_VEHICLE_LABELS[lang] || ADD_VEHICLE_LABELS.en;
  const vanVinLabel = VAN_VIN_LABELS[lang] || VAN_VIN_LABELS.en;
  const viewProfileLabel = VIEW_PROFILE_LABELS[lang] || VIEW_PROFILE_LABELS.en;
  const leaderboardLabel = LEADERBOARD_LABELS[lang] || LEADERBOARD_LABELS.en;
  const downloadLabel =
    DOWNLOAD_APP_BTN_LABELS[lang] || DOWNLOAD_APP_BTN_LABELS.en;
  const attributionsLabel =
    ATTRIBUTIONS_BTN_LABELS[lang] || ATTRIBUTIONS_BTN_LABELS.en;

  const iconColor = (tab: FooterNavTab) =>
    activeTab === tab ? '#fde047' : '#eab308';

  const handleOpenVanVin = () => {
    onSelectTab?.('van_vin');
    if (onOpenVanVinModal) {
      onOpenVanVinModal();
    } else {
      onOpenTbdAction?.();
    }
  };

  if (isCollapsed) {
    return (
      <footer
        style={{
          position: 'sticky',
          bottom: 8,
          zIndex: 900,
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '0 10px',
          pointerEvents: 'none',
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <button
          type="button"
          onClick={() => setIsCollapsed(false)}
          aria-label="Expand footer"
          title="Expand footer"
          style={{
            pointerEvents: 'auto',
            backgroundColor: '#0b0d12',
            border: '1px solid #334155',
            borderRadius: 999,
            color: '#eab308',
            fontSize: '0.76rem',
            fontWeight: 700,
            padding: '6px 12px',
            cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.55)',
          }}
        >
          ▲ Bar
        </button>
      </footer>
    );
  }

  return (
    <footer
      style={{
        position: 'sticky',
        bottom: 0,
        zIndex: 900,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        marginTop: 10,
        padding: '6px 8px 8px',
        backgroundColor: '#0d0d0d',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Primary Icon Bar */}
      <div
        style={{
          backgroundColor: '#040507',
          border: '1px solid #23272f',
          borderRadius: 12,
          padding: '9px 10px',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
            alignItems: 'center',
            justifyItems: 'center',
            gap: 4,
          }}
        >
          {/* 1. Home -> Opens Directory / Home Tab */}
          <button
            type="button"
            aria-label="Home"
            title="Home"
            onClick={() => {
              onSelectTab?.('home');
              onGoHome();
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: iconColor('home'),
              cursor: 'pointer',
              padding: 4,
              display: 'inline-flex',
            }}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
            </svg>
          </button>

          {/* 2. Truck Icon -> Opens Add Vehicle / VSA */}
          <button
            type="button"
            aria-label={addVehicleLabel}
            title={addVehicleLabel}
            onClick={onOpenAddVehicleModal}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#eab308',
              cursor: 'pointer',
              padding: 4,
              display: 'inline-flex',
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 7h12v10H2z" />
              <path d="M14 10h4l3 3v4h-7v-7z" />
              <circle cx="6.5" cy="18" r="2" />
              <circle cx="17.5" cy="18" r="2" />
            </svg>
          </button>

          {/* 3. Van + Partial VIN Quick-Log (replaces TBD) */}
          <button
            type="button"
            aria-label={vanVinLabel}
            title={vanVinLabel}
            onClick={handleOpenVanVin}
            style={{
              background:
                activeTab === 'van_vin'
                  ? 'rgba(234, 179, 8, 0.16)'
                  : 'transparent',
              border: '1px solid rgba(234, 179, 8, 0.5)',
              borderRadius: 7,
              color: iconColor('van_vin'),
              cursor: 'pointer',
              padding: '3px 5px',
              fontSize: '0.64rem',
              fontWeight: 800,
              letterSpacing: '0.02em',
              lineHeight: 1.1,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            VIN+
          </button>

          {/* 4. Profile Card -> Opens modalViewProfile */}
          <button
            type="button"
            aria-label={viewProfileLabel}
            title={viewProfileLabel}
            onClick={onOpenViewProfileModal}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#eab308',
              cursor: 'pointer',
              padding: 4,
              display: 'inline-flex',
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="16" rx="2.5" />
              <circle cx="9.5" cy="10.5" r="2.2" />
              <path d="M5.8 17.5c.9-1.7 2.2-2.5 3.7-2.5s2.8.8 3.7 2.5" />
              <path d="M14.5 10h4M14.5 13.5h4" />
            </svg>
          </button>

          {/* 5. Trophy / Leaderboard -> Opens Leaderboard Modal */}
          <button
            type="button"
            aria-label={leaderboardLabel}
            title={leaderboardLabel}
            onClick={onOpenLeaderboardModal}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#eab308',
              cursor: 'pointer',
              padding: 4,
              display: 'inline-flex',
            }}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 4h12v6a6 6 0 0 1-12 0V4z" />
              <path d="M6 6H4a2 2 0 0 0 0 4h2M18 6h2a2 2 0 0 1 0 4h-2" />
              <path d="M12 16v4M8 20h8" />
            </svg>
          </button>

          {/* 6. Settings */}
          <button
            type="button"
            aria-label="Settings"
            title="Settings"
            onClick={() => onSelectTab?.('settings')}
            style={{
              background: 'transparent',
              border: 'none',
              color: iconColor('settings'),
              cursor: 'pointer',
              padding: 4,
              display: 'inline-flex',
            }}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>

          {/* 7. Database + Heart */}
          <button
            type="button"
            aria-label="Database Preview"
            title="Database Preview"
            onClick={() => {
              onSelectTab?.('db');
              onOpenDbModal();
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: iconColor('db'),
              cursor: 'pointer',
              padding: 4,
              display: 'inline-flex',
              position: 'relative',
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <ellipse cx="10.5" cy="5.5" rx="7" ry="2.5" />
              <path d="M3.5 5.5v12c0 1.4 3.1 2.5 7 2.5" />
              <path d="M17.5 5.5v5.5" />
              <path d="M3.5 11.5c0 1.4 3.1 2.5 7 2.5" />
              <path d="M17.2 20.5s-3.7-2.3-3.7-4.8a2 2 0 0 1 3.7-1.1 2 2 0 0 1 3.7 1.1c0 2.5-3.7 4.8-3.7 4.8z" />
            </svg>
          </button>
        </div>

        {/* Collapse button so games & info tabs have full height */}
        <button
          type="button"
          onClick={() => setIsCollapsed(true)}
          aria-label="Collapse footer"
          title="Collapse footer"
          style={{
            background: '#141418',
            border: '1px solid #2a2f3a',
            borderRadius: 7,
            color: '#94a3b8',
            cursor: 'pointer',
            padding: '4px 7px',
            fontSize: '0.72rem',
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          ▼
        </button>
      </div>

      {/* Status & Version Bar + Download the App + Attributions & Licenses */}
      <div
        style={{
          backgroundColor: '#040507',
          border: '1px solid #1e222a',
          borderRadius: 12,
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.8rem',
            flexWrap: 'wrap',
            minWidth: 0,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: proxyOperational ? '#22c55e' : '#ef4444',
              boxShadow: proxyOperational
                ? '0 0 8px rgba(34, 197, 94, 0.7)'
                : '0 0 8px rgba(239, 68, 68, 0.7)',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span style={{ color: '#e2e8f0', fontWeight: 600 }}>
            {proxyOperational ? statusCopy.ok : statusCopy.down}
          </span>
          <span style={{ color: '#64748b' }}>&bull;</span>
          <span style={{ color: '#94a3b8' }}>{versionLabel}</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={onOpenDownloadModal}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#eab308',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            {downloadLabel}
          </button>

          <button
            type="button"
            onClick={onOpenAttributionsModal}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#eab308',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            {attributionsLabel}
          </button>
        </div>
      </div>
    </footer>
  );
}