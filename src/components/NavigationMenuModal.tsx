import type { LangCode, MainTabId } from '../types/app';

export type NavMenuModalTarget = 'rts_games' | 'account' | 'settings';

interface NavigationMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LangCode;
  isLoggedIn: boolean;
  onNavigateTab: (tab: MainTabId) => void;
  onOpenModal: (target: NavMenuModalTarget) => void;
  onLogout: () => void;
}

const LABELS: Record<
  LangCode,
  {
    title: string;
    home: string;
    vsa: string;
    knowledge: string;
    games: string;
    account: string;
    settings: string;
    logout: string;
  }
> = {
  en: {
    title: 'NAVIGATION MENU',
    home: 'HOME & SEARCH',
    vsa: 'VSA LOG & ADD VEHICLE',
    knowledge: 'KNOWLEDGE IS POWER',
    games: 'RTS GAMES',
    account: 'ACCOUNT',
    settings: 'LANGUAGE & SETTINGS',
    logout: 'LOG OUT',
  },
  es: {
    title: 'MENÚ DE NAVEGACIÓN',
    home: 'INICIO Y BÚSQUEDA',
    vsa: 'REGISTRO VSA Y AGREGAR VEHÍCULO',
    knowledge: 'EL CONOCIMIENTO ES PODER',
    games: 'JUEGOS RTS',
    account: 'CUENTA',
    settings: 'IDIOMA Y AJUSTES',
    logout: 'CERRAR SESIÓN',
  },
  fr: {
    title: 'MENU DE NAVIGATION',
    home: 'ACCUEIL ET RECHERCHE',
    vsa: 'JOURNAL VSA ET AJOUTER VÉHICULE',
    knowledge: 'LE SAVOIR EST UNE FORCE',
    games: 'JEUX RTS',
    account: 'COMPTE',
    settings: 'LANGUE ET PARAMÈTRES',
    logout: 'DÉCONNEXION',
  },
  ht: {
    title: 'MENI NAVIGASYON',
    home: 'AKÈY AK RECHÈCH',
    vsa: 'JOU VSA AK AJOUTE MACHIN',
    knowledge: 'KONESANS SE POUVWA',
    games: 'JWÈT RTS',
    account: 'KONT',
    settings: 'LANG AK PARAMÈT',
    logout: 'DEKONEKTE',
  },
  hi: {
    title: 'नेविगेशन मेनू',
    home: 'होम और खोज',
    vsa: 'VSA लॉग और वाहन जोड़ें',
    knowledge: 'ज्ञान ही शक्ति है',
    games: 'RTS गेम्स',
    account: 'अकाउंट',
    settings: 'भाषा और सेटिंग्स',
    logout: 'लॉग आउट',
  },
  ur: {
    title: 'نیویگیشن مینو',
    home: 'ہوم اور تلاش',
    vsa: 'VSA لاگ اور گاڑی شامل کریں',
    knowledge: 'علم طاقت ہے',
    games: 'RTS گیمز',
    account: 'اکاؤنٹ',
    settings: 'زبان اور سیٹنگز',
    logout: 'لاگ آؤٹ',
  },
};

export function NavigationMenuModal({
  isOpen,
  onClose,
  lang,
  isLoggedIn,
  onNavigateTab,
  onOpenModal,
  onLogout,
}: NavigationMenuModalProps) {
  if (!isOpen) return null;
  const copy = LABELS[lang] || LABELS.en;

  const btnStyle = (accentColor: string, borderColor: string) => ({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: '13px 16px',
    borderRadius: 10,
    backgroundColor: '#050608',
    border: `1.5px solid ${borderColor}`,
    color: accentColor,
    fontSize: '0.96rem',
    fontWeight: 900,
    letterSpacing: '0.04em',
    cursor: 'pointer',
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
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
          maxWidth: 420,
          backgroundColor: '#121317',
          border: '1px solid #2b2f3a',
          borderRadius: 12,
          padding: '18px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 4,
          }}
        >
          <span style={{ width: 24 }} />
          <h2
            style={{
              margin: 0,
              fontSize: '1.1rem',
              fontWeight: 900,
              letterSpacing: '0.05em',
              color: '#f8fafc',
            }}
          >
            {copy.title}
          </h2>
          <button
            type="button"
            aria-label="Close navigation menu"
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

        {/* 1. HOME & SEARCH */}
        <button
          type="button"
          onClick={() => {
            onNavigateTab('directory');
            onClose();
          }}
          style={btnStyle('#facc15', '#eab308')}
        >
          <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>🏠</span>
          <span>{copy.home}</span>
        </button>

        {/* 2. VSA LOG & ADD VEHICLE */}
        <button
          type="button"
          onClick={() => {
            onNavigateTab('vsa_entry');
            onClose();
          }}
          style={btnStyle('#38bdf8', '#0284c7')}
        >
          <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>🚚</span>
          <span>{copy.vsa}</span>
        </button>

        {/* 3. KNOWLEDGE IS POWER -> Info Tabs */}
        <button
          type="button"
          onClick={() => {
            onNavigateTab('info');
            onClose();
          }}
          style={btnStyle('#c084fc', '#9333ea')}
        >
          <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>🧠</span>
          <span>{copy.knowledge}</span>
        </button>

        {/* 4. RTS GAMES */}
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenModal('rts_games');
          }}
          style={btnStyle('#4ade80', '#16a34a')}
        >
          <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>🎮</span>
          <span>{copy.games}</span>
        </button>

        {/* 5. ACCOUNT */}
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenModal('account');
          }}
          style={btnStyle('#fb923c', '#ea580c')}
        >
          <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>👤</span>
          <span>{copy.account}</span>
        </button>

        {/* 6. LANGUAGE & SETTINGS -> Same modal as Footer Settings icon */}
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenModal('settings');
          }}
          style={btnStyle('#facc15', '#eab308')}
        >
          <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>⚙️</span>
          <span>{copy.settings}</span>
        </button>

        {/* 7. LOG OUT */}
        {isLoggedIn && (
          <button
            type="button"
            onClick={() => {
              onLogout();
              onClose();
            }}
            style={btnStyle('#f87171', '#ef4444')}
          >
            <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>↪</span>
            <span>{copy.logout}</span>
          </button>
        )}
      </div>
    </div>
  );
}