import type { MainTabId } from '../types/app';

interface RtsGamesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectGameTab: (tab: MainTabId) => void;
}

const GAME_BUTTONS: { tab: MainTabId; label: string; icon: string; color: string }[] = [
  { tab: 'debrief', label: 'Debrief Dilemma', icon: '📋', color: '#ccff00' },
  { tab: 'safari', label: 'DYR7 Safari', icon: '🚐', color: '#fb923c' },
  { tab: 'cart', label: 'SWA is Here!', icon: '🛒', color: '#4ade80' },
  { tab: 'tetris', label: 'Tetris is Not a Verb!', icon: '🧩', color: '#c084fc' },
];

export function RtsGamesModal({
  isOpen,
  onClose,
  onSelectGameTab,
}: RtsGamesModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="RTS Games"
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
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <strong style={{ fontSize: '1.05rem', color: '#4ade80' }}>
            🎮 RTS GAMES
          </strong>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#e2e8f0',
              fontSize: '1.2rem',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>

        {GAME_BUTTONS.map((game) => (
          <button
            key={game.tab}
            type="button"
            onClick={() => {
              onSelectGameTab(game.tab);
              onClose();
            }}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 14px',
              borderRadius: 10,
              border: `1.5px solid ${game.color}`,
              backgroundColor: '#050608',
              color: game.color,
              fontWeight: 800,
              fontSize: '0.95rem',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span aria-hidden="true">{game.icon}</span>
            <span>{game.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  unreadCount?: number;
}

export function NotificationsModal({
  isOpen,
  onClose,
  unreadCount = 0,
}: NotificationsModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Notifications"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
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
          backgroundColor: '#141418',
          border: '1px solid #2e2e38',
          borderRadius: 12,
          padding: 16,
          color: '#f8fafc',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <strong style={{ color: '#facc15' }}>Notifications</strong>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#f8fafc',
              fontSize: '1.15rem',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#e4e4e7' }}>
          {unreadCount > 0
            ? `You have ${unreadCount} unread notification.`
            : 'No new notifications.'}
        </p>
      </div>
    </div>
  );
}