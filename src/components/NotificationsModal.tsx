// src/components/NotificationsModal.tsx
import React, { useState } from 'react';
import {
  AppNotification,
  markNotificationRead,
  translateTextMyMemory,
} from '../services/chatAndNotifApi';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onRefreshNotifications: () => Promise<void>;
  selectedLang: string;
  onOpenPostComments: (postId: number) => void;
  onOpenChatFromNotification: (opts: { tab: 'GROUP' | 'DM'; senderEmpId?: string }) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onRefreshNotifications,
  selectedLang,
  onOpenPostComments,
  onOpenChatFromNotification,
}) => {
  const [notifTranslations, setNotifTranslations] = useState<
    Record<number, { title: string; body: string }>
  >({});
  const [translatingId, setTranslatingId] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleTranslate = async (e: React.MouseEvent, notif: AppNotification) => {
    e.stopPropagation();
    const id = notif.notification_id;
    if (!id || selectedLang === 'en') return;

    if (notifTranslations[id]) {
      const next = { ...notifTranslations };
      delete next[id];
      setNotifTranslations(next);
      return;
    }

    setTranslatingId(id);
    try {
      const [tTitle, tBody] = await Promise.all([
        notif.title ? translateTextMyMemory(notif.title, selectedLang) : Promise.resolve(''),
        notif.body ? translateTextMyMemory(notif.body, selectedLang) : Promise.resolve(''),
      ]);
      setNotifTranslations((prev) => ({ ...prev, [id]: { title: tTitle, body: tBody } }));
    } finally {
      setTranslatingId(null);
    }
  };

  const handleRowClick = async (row: AppNotification) => {
    if (Number(row.is_unread) === 1 && row.reference_type !== 'system') {
      await markNotificationRead(Number(row.notification_id));
      await onRefreshNotifications();
    }

    onClose();

    if (row.reference_type === 'post') {
      onOpenPostComments(Number(row.reference_id));
    } else if (row.reference_type === 'dm') {
      onOpenChatFromNotification({
        tab: 'DM',
        senderEmpId: String(row.actor_employee_id || '').trim().toLowerCase(),
      });
    } else if (row.reference_type === 'group_chat') {
      onOpenChatFromNotification({ tab: 'GROUP' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-[#121316] text-zinc-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
          <h2 className="text-base font-extrabold tracking-wide text-lime-200">NOTIFICATIONS</h2>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-600 text-xs text-zinc-300 hover:bg-zinc-800"
          >
            ✕
          </button>
        </div>

        <div className="max-h-96 space-y-2 overflow-y-auto p-3">
          {notifications.length === 0 ? (
            <div className="py-10 text-center text-xs text-zinc-400">No notifications yet.</div>
          ) : (
            notifications.map((n) => {
              const tr = notifTranslations[n.notification_id];
              const unread = Number(n.is_unread) === 1;
              return (
                <div
                  key={n.notification_id}
                  onClick={() => handleRowClick(n)}
                  className={`cursor-pointer rounded-lg border p-3 transition ${
                    unread
                      ? 'border-lime-500/50 bg-lime-950/20 hover:bg-lime-950/30'
                      : 'border-zinc-800 bg-zinc-900/70 hover:bg-zinc-800/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-bold text-zinc-100">
                      {unread && (
                        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-red-500" />
                      )}
                      {tr ? tr.title : n.title}
                    </div>
                    {selectedLang !== 'en' && (
                      <button
                        type="button"
                        onClick={(e) => handleTranslate(e, n)}
                        className="rounded border border-sky-500/40 px-1.5 py-0.5 text-[10px] font-semibold text-sky-400 hover:bg-sky-500/10"
                      >
                        {translatingId === n.notification_id ? '...' : tr ? 'Original' : '🌐'}
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{tr ? tr.body : n.body}</p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};