import React, { useEffect, useState } from 'react';
import {
  clearAllNotifications,
  deleteNotification,
  markAnnouncementsSeen,
  markNotificationRead,
  translateTextMyMemory,
} from '../services/chatAndNotifApi';
import type { AppNotification } from '../services/chatAndNotifApi';

export interface LoadPopupBroadcast {
  id: string;
  title: string;
  body: string;
  popUpOnLoad: boolean;
}

const POPUP_BROADCAST_STORAGE_KEY = 'll_load_popup_broadcast';
const DISMISSED_POPUP_ID_KEY = 'll_dismissed_popup_broadcast_id';

export function getSavedLoadPopupBroadcast(): LoadPopupBroadcast | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(POPUP_BROADCAST_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LoadPopupBroadcast;
    if (!parsed?.popUpOnLoad || (!parsed.title && !parsed.body)) return null;

    const dismissedId = window.localStorage.getItem(DISMISSED_POPUP_ID_KEY);
    if (dismissedId && dismissedId === parsed.id) return null;

    return parsed;
  } catch {
    return null;
  }
}

export function saveLoadPopupBroadcast(
  title: string,
  body: string,
  popUpOnLoad: boolean
): void {
  if (typeof window === 'undefined') return;
  try {
    if (!popUpOnLoad || (!title.trim() && !body.trim())) {
      window.localStorage.removeItem(POPUP_BROADCAST_STORAGE_KEY);
      return;
    }
    const id = `${Date.now()}-${title.trim().slice(0, 24)}`;
    const payload: LoadPopupBroadcast = {
      id,
      title: title.trim(),
      body: body.trim(),
      popUpOnLoad: true,
    };
    window.localStorage.setItem(
      POPUP_BROADCAST_STORAGE_KEY,
      JSON.stringify(payload)
    );
    window.localStorage.removeItem(DISMISSED_POPUP_ID_KEY);
  } catch {
    // ignore storage errors
  }
}

export function dismissLoadPopupBroadcast(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DISMISSED_POPUP_ID_KEY, id);
  } catch {
    // ignore storage errors
  }
}

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onRefreshNotifications: () => Promise<void>;
  selectedLang: string;
  currentEmpId?: string;
  isAdminUser?: boolean;
  broadcastTitle?: string;
  broadcastBody?: string;
  isSendingBroadcast?: boolean;
  onChangeBroadcastTitle?: (val: string) => void;
  onChangeBroadcastBody?: (val: string) => void;
  onSendBroadcast?: (popUpOnLoad: boolean) => Promise<void> | void;
  onOpenPostComments: (postId: number) => void;
  onOpenChatFromNotification: (opts: {
    tab: 'GROUP' | 'DM';
    senderEmpId?: string;
  }) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onRefreshNotifications,
  selectedLang,
  currentEmpId = 'xmelinqu',
  isAdminUser = false,
  broadcastTitle = '',
  broadcastBody = '',
  isSendingBroadcast = false,
  onChangeBroadcastTitle,
  onChangeBroadcastBody,
  onSendBroadcast,
  onOpenPostComments,
  onOpenChatFromNotification,
}) => {
  const [notifTranslations, setNotifTranslations] = useState<
    Record<number, { title: string; body: string }>
  >({});
  const [translatingId, setTranslatingId] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [isClearingAll, setIsClearingAll] = useState<boolean>(false);
  const [popUpOnLoad, setPopUpOnLoad] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const targetLang = selectedLang && selectedLang !== 'en' ? selectedLang : 'es';

  const handleTranslate = async (
    e: React.MouseEvent,
    notif: AppNotification
  ) => {
    e.stopPropagation();
    const id = notif.notification_id;
    if (!id) return;

    if (notifTranslations[id]) {
      const next = { ...notifTranslations };
      delete next[id];
      setNotifTranslations(next);
      return;
    }

    setTranslatingId(id);
    try {
      const [tTitle, tBody] = await Promise.all([
        notif.title
          ? translateTextMyMemory(notif.title, targetLang)
          : Promise.resolve(''),
        notif.body
          ? translateTextMyMemory(notif.body, targetLang)
          : Promise.resolve(''),
      ]);
      setNotifTranslations((prev) => ({
        ...prev,
        [id]: { title: tTitle, body: tBody },
      }));
    } finally {
      setTranslatingId(null);
    }
  };

  const handleDeleteOne = async (
    e: React.MouseEvent,
    notif: AppNotification
  ) => {
    e.stopPropagation();
    const id = Number(notif.notification_id);
    if (!id) return;

    setBusyId(id);
    try {
      await deleteNotification(id);
      setNotifTranslations((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      await onRefreshNotifications();
    } finally {
      setBusyId(null);
    }
  };

  const handleClearAll = async () => {
    if (notifications.length === 0 || isClearingAll) return;
    setIsClearingAll(true);
    try {
      await clearAllNotifications(currentEmpId);
      setNotifTranslations({});
      await onRefreshNotifications();
    } finally {
      setIsClearingAll(false);
    }
  };

  const handleRowClick = async (row: AppNotification) => {
    const id = Number(row.notification_id);
    const isAnnouncement =
      String(row.target_employee_id || '').trim().toUpperCase() === 'ALL' ||
      String(row.type || '').trim().toLowerCase() === 'announcement';

    if (Number(row.is_unread) === 1 && (id || isAnnouncement)) {
      setBusyId(id || -1);
      try {
        if (isAnnouncement) {
          await markAnnouncementsSeen(currentEmpId);
        } else if (id) {
          await markNotificationRead(id);
        }
        await onRefreshNotifications();
      } finally {
        setBusyId(null);
      }
    }

    if (row.reference_type === 'post') {
      onClose();
      onOpenPostComments(Number(row.reference_id));
    } else if (row.reference_type === 'dm') {
      onClose();
      onOpenChatFromNotification({
        tab: 'DM',
        senderEmpId: String(row.actor_employee_id || '')
          .trim()
          .toLowerCase(),
      });
    } else if (row.reference_type === 'group_chat') {
      onClose();
      onOpenChatFromNotification({ tab: 'GROUP' });
    }
  };

  const handleBroadcastSubmit = async () => {
    if (!onSendBroadcast || isSendingBroadcast) return;
    saveLoadPopupBroadcast(broadcastTitle, broadcastBody, popUpOnLoad);
    await onSendBroadcast(popUpOnLoad);
    setPopUpOnLoad(false);
  };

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
        zIndex: 10005,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        padding: 16,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 468,
          borderRadius: 12,
          border: '1px solid #27272a',
          backgroundColor: '#121316',
          color: '#f4f4f5',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            borderBottom: '1px solid #27272a',
            padding: '12px 16px',
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: '0.95rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              color: '#d9f99d',
            }}
          >
            NOTIFICATIONS
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {notifications.length > 0 && (
              <button
                type="button"
                disabled={isClearingAll}
                onClick={() => {
                  void handleClearAll();
                }}
                style={{
                  borderRadius: 6,
                  border: '1px solid rgba(248, 113, 113, 0.45)',
                  backgroundColor: 'rgba(127, 29, 29, 0.25)',
                  padding: '4px 8px',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: '#fca5a5',
                  cursor: 'pointer',
                }}
              >
                {isClearingAll ? 'Clearing...' : 'Clear All'}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Notifications"
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                border: '1px solid #52525b',
                backgroundColor: 'transparent',
                color: '#d4d4d8',
                fontSize: '0.75rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✕
            </button>
          </div>
        </div>

        <div
          style={{
            maxHeight: 360,
            overflowY: 'auto',
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {notifications.length === 0 ? (
            <div
              style={{
                padding: '32px 12px',
                textAlign: 'center',
                fontSize: '0.78rem',
                color: '#a1a1aa',
              }}
            >
              No notifications yet.
            </div>
          ) : (
            notifications.map((n) => {
              const tr = notifTranslations[n.notification_id];
              const unread = Number(n.is_unread) === 1;
              const isBusy =
                translatingId === n.notification_id ||
                busyId === n.notification_id;

              return (
                <div
                  key={n.notification_id}
                  onClick={() => void handleRowClick(n)}
                  style={{
                    cursor: 'pointer',
                    borderRadius: 8,
                    border: unread
                      ? '1px solid rgba(132, 204, 22, 0.5)'
                      : '1px solid #27272a',
                    backgroundColor: unread
                      ? 'rgba(26, 46, 5, 0.35)'
                      : 'rgba(24, 24, 27, 0.7)',
                    padding: 12,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: '#f4f4f5',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      {unread && (
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: '#ef4444',
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <span>{tr ? tr.title : n.title}</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        flexShrink: 0,
                      }}
                    >
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={(e) => void handleTranslate(e, n)}
                        title="Translate notification"
                        style={{
                          borderRadius: 4,
                          border: '1px solid rgba(56, 189, 248, 0.4)',
                          backgroundColor: 'transparent',
                          padding: '2px 6px',
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          color: '#38bdf8',
                          cursor: 'pointer',
                        }}
                      >
                        {translatingId === n.notification_id
                          ? '...'
                          : tr
                            ? 'Original'
                            : '🌐'}
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={(e) => void handleDeleteOne(e, n)}
                        title="Delete notification"
                        aria-label="Delete notification"
                        style={{
                          borderRadius: 4,
                          border: '1px solid rgba(248, 113, 113, 0.4)',
                          backgroundColor: 'transparent',
                          padding: '2px 6px',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color: '#f87171',
                          cursor: 'pointer',
                        }}
                      >
                        {busyId === n.notification_id ? '...' : '🗑'}
                      </button>
                    </div>
                  </div>

                  <p
                    style={{
                      margin: '4px 0 0',
                      fontSize: '0.76rem',
                      color: '#a1a1aa',
                    }}
                  >
                    {tr ? tr.body : n.body}
                  </p>
                </div>
              );
            })
          )}
        </div>

        {isAdminUser && onSendBroadcast && (
          <div
            style={{
              borderTop: '1px solid #27272a',
              backgroundColor: '#0c0d10',
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div
              style={{
                fontSize: '0.76rem',
                fontWeight: 800,
                color: '#facc15',
              }}
            >
              Admin Broadcast (All Users)
            </div>

            <input
              type="text"
              value={broadcastTitle}
              onChange={(e) => onChangeBroadcastTitle?.(e.target.value)}
              placeholder="Announcement title..."
              style={{
                padding: '7px 10px',
                borderRadius: 8,
                border: '1px solid #3f3f46',
                backgroundColor: '#14151a',
                color: '#f8fafc',
                fontSize: '0.8rem',
              }}
            />

            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={broadcastBody}
                onChange={(e) => onChangeBroadcastBody?.(e.target.value)}
                placeholder="Message body..."
                style={{
                  flex: 1,
                  padding: '7px 10px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#14151a',
                  color: '#f8fafc',
                  fontSize: '0.8rem',
                }}
              />
              <button
                type="button"
                disabled={isSendingBroadcast}
                onClick={() => {
                  void handleBroadcastSubmit();
                }}
                style={{
                  padding: '7px 14px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                {isSendingBroadcast ? '...' : 'Post'}
              </button>
            </div>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.74rem',
                color: '#cbd5e1',
                cursor: 'pointer',
                userSelect: 'none',
              }}
            >
              <input
                type="checkbox"
                checked={popUpOnLoad}
                onChange={(e) => setPopUpOnLoad(e.target.checked)}
              />
              <span>Pop up on app load for users</span>
            </label>
          </div>
        )}
      </div>
    </div>
  );
};