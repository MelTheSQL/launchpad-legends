import { useRef, useState, type ReactNode } from 'react';
import type { LangCode } from '../types/app';

export type HeaderQuickAction =
  | 'auth'
  | 'qr'
  | 'chat'
  | 'gallery'
  | 'notifications';

export interface NavStripItem {
  id: string;
  label: string;
}

interface AppHeaderProps {
  lang: LangCode;
  userName?: string | null;
  isOnline?: boolean;
  unreadNotifications?: number;
  activeNavId?: string;
  navItems?: NavStripItem[];
  onSelectNav?: (id: string) => void;
  onToggleMenu?: () => void;
  onQuickAction?: (action: HeaderQuickAction) => void;
  rightSlot?: ReactNode;
}

const DEFAULT_NAV_ITEMS: NavStripItem[] = [
  { id: 'directory', label: 'Home' },
  { id: 'vsa_entry', label: 'VSA' },
  { id: 'info', label: 'Info Tabs' },
  { id: 'debrief', label: 'Debrief Dilemma' },
];

const WELCOME_PREFIX: Record<LangCode, string> = {
  en: 'Welcome,',
  es: 'Bienvenido/a,',
  fr: 'Bienvenue,',
  ht: 'Byenveni,',
  hi: 'स्वागत है,',
  ur: 'خوش آمدید،',
};

const NOT_LOGGED_IN_LABELS: Record<LangCode, string> = {
  en: 'Not Logged In',
  es: 'Sin sesión iniciada',
  fr: 'Non connecté(e)',
  ht: 'Pa konekte',
  hi: 'लॉग इन नहीं है',
  ur: 'لاگ ان نہیں ہے',
};

const AUTH_BUTTON_LABELS: Record<LangCode, { login: string; account: string }> = {
  en: { login: 'Log In / Create Account', account: 'Account & Profile' },
  es: { login: 'Iniciar sesión / Crear cuenta', account: 'Cuenta y perfil' },
  fr: { login: 'Connexion / Créer un compte', account: 'Compte et profil' },
  ht: { login: 'Konekte / Kreye kont', account: 'Kont ak pwofil' },
  hi: 'लॉग इन / खाता बनाएं' as never,
  ur: 'لاگ ان / اکاؤنٹ بنائیں' as never,
};

function getAuthTooltip(lang: LangCode, isLoggedIn: boolean): string {
  if (lang === 'hi') {
    return isLoggedIn ? 'खाता और प्रोफ़ाइल' : 'लॉग इन / खाता बनाएं';
  }
  if (lang === 'ur') {
    return isLoggedIn ? 'اکاؤنٹ اور پروفائل' : 'لاگ ان / اکاؤنٹ بنائیں';
  }
  const entry = AUTH_BUTTON_LABELS[lang] || AUTH_BUTTON_LABELS.en;
  return isLoggedIn ? entry.account : entry.login;
}

function BlackSafetyVestGraphic() {
  return (
    <svg
      width="44"
      height="42"
      viewBox="0 0 64 60"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <path
        d="M18 6 L25 6 L32 18 L39 6 L46 6 L54 16 L50 54 L14 54 L10 16 Z"
        fill="#111318"
        stroke="#2b303c"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="32" y1="18" x2="32" y2="54" stroke="#3f4654" strokeWidth="1.5" />
      <rect x="19" y="8" width="5" height="26" fill="#facc15" />
      <rect x="20.5" y="8" width="2" height="26" fill="#e2e8f0" />
      <rect x="40" y="8" width="5" height="26" fill="#facc15" />
      <rect x="41.5" y="8" width="2" height="26" fill="#e2e8f0" />
      <rect x="13" y="34" width="38" height="5" fill="#facc15" />
      <rect x="13" y="35.5" width="38" height="2" fill="#e2e8f0" />
      <rect x="14" y="44" width="36" height="5" fill="#facc15" />
      <rect x="14" y="45.5" width="36" height="2" fill="#e2e8f0" />
    </svg>
  );
}

export function AppHeader({
  lang,
  userName,
  isOnline = true,
  unreadNotifications = 0,
  activeNavId = 'info',
  navItems = DEFAULT_NAV_ITEMS,
  onSelectNav,
  onToggleMenu,
  onQuickAction,
  rightSlot,
}: AppHeaderProps) {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [hoveredTabId, setHoveredTabId] = useState<string | null>(null);

  const trimmedName = userName?.trim() || '';
  const isLoggedIn = trimmedName.length > 0;
  const authLabel = getAuthTooltip(lang, isLoggedIn);

  const scrollStrip = (delta: number) => {
    stripRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 900,
        backgroundColor: '#000000',
        color: '#f8fafc',
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        borderBottom: '1px solid #4a4a4a',
      }}
    >
      {/* Top Brand Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          padding: '12px 16px',
          borderBottom: '1px solid #4a4a4a',
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 5L11 12L4 19H9L16 12L9 5H4Z" fill="#3b82f6" />
          <path
            d="M12 5L19 12L12 19H16L22 12L16 5H12Z"
            fill="#2563eb"
            fillOpacity="0.85"
          />
        </svg>
        <span
          style={{
            fontSize: '1.1rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#f8fafc',
          }}
        >
          LAUNCHPAD LEGENDS
        </span>
      </div>

      {/* Menu + Quick Action Icons Row */}
      <div
        style={{
          padding: '10px 14px 12px',
          backgroundColor: '#09090b',
          borderBottom: '1px solid #4a4a4a',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          {/* Black Vest with Silver Stripes & Yellow Accents + Overlapping MENU */}
          <button
            type="button"
            onClick={onToggleMenu}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '4px 10px 4px 2px',
              borderRadius: 10,
              border: 'none',
              background: 'transparent',
              color: '#ffffff',
              cursor: 'pointer',
            }}
          >
            <BlackSafetyVestGraphic />
            <span
              style={{
                marginLeft: -8,
                fontSize: '1.05rem',
                fontWeight: 900,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: '#ffffff',
                textShadow: '0 1px 4px rgba(0, 0, 0, 0.95)',
              }}
            >
              MENU
            </span>
          </button>

          {/* Quick Icons Group */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              flexWrap: 'wrap',
            }}
          >
            {/* Login / Account Icon */}
            <button
              type="button"
              aria-label={authLabel}
              title={authLabel}
              onClick={() => onQuickAction?.('auth')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#facc15',
                cursor: 'pointer',
                padding: 4,
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9.5" cy="7.5" r="3.5" />
                <path d="M3.5 19.5c0-3.2 2.7-5.5 6-5.5 1.3 0 2.5.4 3.4 1.1" />
                <path d="M15.5 12.5l4.5 1.8v4.2c0 2.6-2 4.3-4.5 5-2.5-.7-4.5-2.4-4.5-5v-4.2l4.5-1.8z" />
              </svg>
            </button>

            {/* QR / Scanner */}
            <button
              type="button"
              aria-label="QR Code"
              title="QR Code"
              onClick={() => onQuickAction?.('qr')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#facc15',
                cursor: 'pointer',
                padding: 4,
                display: 'inline-flex',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" rx="1.2" />
                <rect x="14" y="3" width="7" height="7" rx="1.2" />
                <rect x="3" y="14" width="7" height="7" rx="1.2" />
                <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 19h2v2h-2zM19 14h2v2h-2z" />
              </svg>
            </button>

            {/* Chat / Smiley Bubble */}
            <button
              type="button"
              aria-label="Messages"
              title="Messages"
              onClick={() => onQuickAction?.('chat')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#facc15',
                cursor: 'pointer',
                padding: 4,
                display: 'inline-flex',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                <circle cx="9.5" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
                <circle cx="14.5" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
                <path d="M9.2 14c.8 1.1 1.8 1.6 2.8 1.6s2-.5 2.8-1.6" />
              </svg>
            </button>

            {/* Gallery / Add Photo */}
            <button
              type="button"
              aria-label="Gallery Upload"
              title="Gallery Upload"
              onClick={() => onQuickAction?.('gallery')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#facc15',
                cursor: 'pointer',
                padding: 4,
                display: 'inline-flex',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="15" height="15" rx="2" />
                <circle cx="8" cy="9" r="1.3" />
                <path d="M4.5 17.5l4.5-4.5 3 3 2.5-2.5 3.5 4" />
                <path d="M19 6v6M16 9h6" />
              </svg>
            </button>

            {/* Bell / Notification Counter */}
            <button
              type="button"
              aria-label="Notifications"
              title="Notifications"
              onClick={() => onQuickAction?.('notifications')}
              style={{
               background: 'transparent',
               border: 'none',
               color: unreadNotifications > 0 ? '#f87171' : '#facc15',
               cursor: 'pointer',
               padding: '4px 2px',
               display: 'inline-flex',
               alignItems: 'center',
               gap: 6,
        }}
   >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                <path d="M3.5 5.5A8.5 8.5 0 0 1 6 3.5M20.5 5.5A8.5 8.5 0 0 0 18 3.5" />
              </svg>
              {unreadNotifications > 0 && (
                <span
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: '#f8fafc',
                    lineHeight: 1,
                  }}
                >
                  {unreadNotifications}
                </span>
              )}
            </button>

            {rightSlot}
          </div>
        </div>

        {/* Auth Status Line */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginTop: 8,
            paddingLeft: 6,
            fontSize: '0.95rem',
            fontWeight: 700,
            color: isLoggedIn ? '#22c55e' : '#ef4444',
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              background: isLoggedIn
                ? 'radial-gradient(circle at 35% 35%, #86efac, #16a34a)'
                : 'radial-gradient(circle at 35% 35%, #fca5a5, #dc2626)',
              boxShadow: isLoggedIn
                ? '0 0 8px rgba(34, 197, 94, 0.65)'
                : '0 0 8px rgba(239, 68, 68, 0.65)',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span>
            {isLoggedIn
              ? `${WELCOME_PREFIX[lang] || WELCOME_PREFIX.en} ${trimmedName}${!isOnline ? ' (Offline)' : ''}`
              : NOT_LOGGED_IN_LABELS[lang] || NOT_LOGGED_IN_LABELS.en}
          </span>
        </div>
      </div>

      {/* mainTabs Strip with ToolJet Styles (#09090b header, #4a4a4a divider, #d9f99d unselected, #ffffff selected, #1B1F24 hover, #bd10e0 accent) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#09090b',
          borderBottom: '1px solid #4a4a4a',
        }}
      >
        <button
          type="button"
          aria-label="Scroll tabs left"
          onClick={() => scrollStrip(-180)}
          style={{
            background: 'transparent',
            border: 'none',
            borderRight: '1px solid #4a4a4a',
            color: '#e2e8f0',
            padding: '10px 12px',
            fontSize: '1.15rem',
            fontWeight: 700,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          &lsaquo;
        </button>

        <div
          ref={stripRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            flex: 1,
          }}
        >
          {navItems.map((item) => {
            const isActive = activeNavId === item.id;
            const isHovered = hoveredTabId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNav?.(item.id)}
                onMouseEnter={() => setHoveredTabId(item.id)}
                onMouseLeave={() =>
                  setHoveredTabId((prev) => (prev === item.id ? null : prev))
                }
                style={{
                  backgroundColor: isHovered ? '#1B1F24' : 'transparent',
                  border: 'none',
                  borderRight: '1px solid #4a4a4a',
                  padding: '10px 18px',
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  color: isActive ? '#ffffff' : '#d9f99d',
                  borderBottom: isActive
                    ? '3px solid #bd10e0'
                    : '3px solid transparent',
                  transition: 'background-color 0.15s ease',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Scroll tabs right"
          onClick={() => scrollStrip(180)}
          style={{
            background: 'transparent',
            border: 'none',
            borderLeft: '1px solid #4a4a4a',
            color: '#e2e8f0',
            padding: '10px 12px',
            fontSize: '1.15rem',
            fontWeight: 700,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          &rsaquo;
        </button>
      </div>
    </header>
  );
}