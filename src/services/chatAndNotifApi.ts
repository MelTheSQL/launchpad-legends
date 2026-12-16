// src/services/chatAndNotifApi.ts
const TIDB_PROXY_URL = import.meta.env.VITE_TIDB_PROXY_URL || '/api/query';
const CLOUDINARY_UPLOAD_URL = 'https://api.cloudinary.com/v1_1/MelTheSQL/image/upload';
const CLOUDINARY_PRESET = 'lpl_images';

export interface ChatMessage {
  id: number;
  sender_id: string;
  sender_name: string;
  avatar_url: string;
  receiver_id?: string;
  message: string;
  msg_time: string;
}

export interface TeammateOption {
  EmployeeID: string;
  Name: string;
  Role?: string;
}

export interface AppNotification {
  notification_id: number;
  target_employee_id: string;
  actor_employee_id: string;
  type: string;
  title: string;
  body: string;
  reference_type: 'post' | 'dm' | 'group_chat' | 'system' | string;
  reference_id: number;
  is_unread: number;
  created_at?: string;
}

async function runSql<T = any>(statement: string): Promise<T[]> {
  const res = await fetch(TIDB_PROXY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ statement }),
  });
  if (!res.ok) throw new Error(`SQL request failed: ${res.status}`);
  const json = await res.json();
  if (Array.isArray(json)) return json;
  if (Array.isArray(json?.data)) return json.data;
  if (Array.isArray(json?.rows)) return json.rows;
  if (Array.isArray(json?.result)) return json.result;
  return [];
}

const esc = (val: string) => String(val || '').replace(/'/g, "''");

// --- NOTIFICATIONS ---

export async function fetchNotifications(empId: string): Promise<AppNotification[]> {
  const cleanId = esc(empId.trim().toLowerCase());
  if (!cleanId) return [];
  return runSql<AppNotification>(`
    SELECT notification_id, target_employee_id, actor_employee_id, type, title, body,
           reference_type, reference_id, is_unread, created_at
    FROM notifications
    WHERE LOWER(TRIM(target_employee_id)) = '${cleanId}' OR reference_type = 'system'
    ORDER BY notification_id DESC
    LIMIT 30;
  `);
}

export async function markNotificationRead(notificationId: number): Promise<void> {
  if (!notificationId) return;
  await runSql(`
    UPDATE notifications
    SET is_unread = 0
    WHERE notification_id = ${Number(notificationId)};
  `);
}

export async function notifyGroupMentions(
  senderId: string,
  plainText: string,
  groupChatId = 0
): Promise<void> {
  const cleanSender = esc(senderId.trim().toLowerCase());
  const cleanBody = esc(plainText.trim().slice(0, 100));
  const fullLower = esc(plainText.trim().toLowerCase());
  if (!cleanSender || !fullLower.includes('@')) return;

  await runSql(`
    INSERT INTO notifications (target_employee_id, actor_employee_id, type, title, body, reference_type, reference_id)
    SELECT DISTINCT
      LOWER(u.employee_id),
      '${cleanSender}',
      'mention',
      'You were mentioned in group chat',
      '${cleanBody}',
      'group_chat',
      ${Number(groupChatId) || 0}
    FROM user_profiles u
    WHERE LOWER(u.employee_id) != '${cleanSender}'
      AND (
        '${fullLower}' LIKE CONCAT('%@', LOWER(u.employee_id), '%')
        OR (
          u.preferred_name IS NOT NULL
          AND u.preferred_name != ''
          AND '${fullLower}' LIKE CONCAT('%@', LOWER(REPLACE(u.preferred_name, ' ', '')), '%')
        )
      );
  `);
}

export async function notifyNewDirectMessage(
  senderId: string,
  recipientId: string,
  plainText: string,
  threadId = 0
): Promise<void> {
  const cleanSender = esc(senderId.trim().toLowerCase());
  const cleanRecipient = esc(recipientId.trim().toLowerCase());
  const cleanBody = esc((plainText.trim() || 'Sent an attachment').slice(0, 100));

  if (!cleanRecipient || cleanRecipient === cleanSender) return;

  await runSql(`
    INSERT INTO notifications (target_employee_id, actor_employee_id, type, title, body, reference_type, reference_id)
    VALUES (
      '${cleanRecipient}',
      '${cleanSender}',
      'dm',
      'New private message',
      '${cleanBody}',
      'dm',
      ${Number(threadId) || 0}
    );
  `);
}

export async function deleteNotification(notificationId: number): Promise<void> {
  if (!notificationId) return;
  await runSql(`
    DELETE FROM notifications
    WHERE notification_id = ${Number(notificationId)};
  `);
}

export async function clearAllNotifications(empId: string): Promise<void> {
  const cleanId = esc(empId.trim().toLowerCase());
  if (!cleanId) return;
  await runSql(`
    DELETE FROM notifications
    WHERE LOWER(TRIM(target_employee_id)) = '${cleanId}';
  `);
}

// --- CHAT QUERIES ---

export async function fetchTeammates(): Promise<TeammateOption[]> {
  return runSql<TeammateOption>(`
    SELECT EmployeeID, Name, Role
    FROM Employees
    WHERE TRIM(COALESCE(EmployeeID, '')) != ''
      AND (
        UPPER(TRIM(COALESCE(Role, ''))) = 'T1'
        OR LOWER(TRIM(EmployeeID)) IN ('afarabbi', 'talhmasr', 'morrjric')
      )
      AND LOWER(TRIM(EmployeeID)) != 'ahmedyal'
    ORDER BY Name ASC;
  `);
}

export async function fetchGroupMessages(): Promise<ChatMessage[]> {
  return runSql<ChatMessage>(`
    SELECT
      g.id,
      g.sender_id,
      COALESCE(NULLIF(TRIM(u.preferred_name), ''), NULLIF(TRIM(e.Name), ''), NULLIF(TRIM(g.sender_name), ''), g.sender_id) AS sender_name,
      COALESCE(NULLIF(TRIM(u.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), '') AS avatar_url,
      g.message,
      DATE_FORMAT(CONVERT_TZ(g.created_at, '+00:00', '-05:00'), '%h:%i %p') AS msg_time
    FROM group_messages g
    LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(g.sender_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4)
    LEFT JOIN user_profiles u ON CONVERT(LOWER(TRIM(g.sender_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(u.employee_id)) USING utf8mb4)
    WHERE TRIM(COALESCE(g.message, '')) != ''
    ORDER BY g.id ASC
    LIMIT 50;
  `);
}

export async function markAnnouncementsSeen(empId: string): Promise<void> {
  const cleanId = esc(empId.trim().toLowerCase());
  if (!cleanId) return;
  await runSql(`
    INSERT INTO user_profiles (employee_id, last_seen_announcements)
    VALUES ('${cleanId}', NOW())
    ON DUPLICATE KEY UPDATE last_seen_announcements = NOW();
  `);
}

export async function fetchPrivateMessages(
  currentEmpId: string,
  otherEmpId: string
): Promise<ChatMessage[]> {
  const me = esc(currentEmpId.trim().toLowerCase());
  const them = esc(otherEmpId.trim().toLowerCase());
  if (!me || !them) return [];

  return runSql<ChatMessage>(`
    SELECT
      m.id,
      m.sender_id,
      COALESCE(NULLIF(TRIM(u.preferred_name), ''), NULLIF(TRIM(e.Name), ''), NULLIF(TRIM(a.Name), ''), m.sender_id) AS sender_name,
      COALESCE(NULLIF(TRIM(u.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), '') AS avatar_url,
      m.receiver_id,
      m.message,
      DATE_FORMAT(CONVERT_TZ(m.created_at, '+00:00', '-05:00'), '%h:%i %p') AS msg_time
    FROM private_messages m
    LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(m.sender_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4)
    LEFT JOIN app_users a ON CONVERT(LOWER(TRIM(m.sender_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(a.EmployeeID)) USING utf8mb4)
    LEFT JOIN user_profiles u ON CONVERT(LOWER(TRIM(m.sender_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(u.employee_id)) USING utf8mb4)
    WHERE (LOWER(TRIM(m.sender_id)) = '${me}' AND LOWER(TRIM(m.receiver_id)) = '${them}')
       OR (LOWER(TRIM(m.sender_id)) = '${them}' AND LOWER(TRIM(m.receiver_id)) = '${me}')
    ORDER BY m.id ASC
    LIMIT 50;
  `);
}

export async function insertGroupMessage(
  senderId: string,
  senderName: string,
  htmlMessage: string
): Promise<void> {
  const cleanId = esc(senderId.trim().toLowerCase());
  const cleanName = esc((senderName || 'RTS Associate').trim());
  const cleanMsg = esc(htmlMessage.trim());
  if (!cleanId || !cleanMsg) return;

  await runSql(`
    INSERT INTO group_messages (sender_id, sender_name, message)
    VALUES ('${cleanId}', '${cleanName}', '${cleanMsg}');
  `);
}

export async function insertPrivateMessage(
  senderId: string,
  receiverId: string,
  htmlMessage: string
): Promise<void> {
  const cleanSender = esc(senderId.trim().toLowerCase());
  const cleanReceiver = esc(receiverId.trim().toLowerCase());
  const cleanMsg = esc(htmlMessage.trim());
  if (!cleanSender || !cleanReceiver || !cleanMsg) return;

  await runSql(`
    INSERT INTO private_messages (sender_id, receiver_id, message)
    VALUES ('${cleanSender}', '${cleanReceiver}', '${cleanMsg}');
  `);
}

export async function deleteChatMessage(id: number, isDM: boolean): Promise<void> {
  if (!id) return;
  const table = isDM ? 'private_messages' : 'group_messages';
  await runSql(`DELETE FROM ${table} WHERE id = ${Number(id)};`);
}

export async function clearPrivateThread(currentEmpId: string, otherEmpId: string): Promise<void> {
  const me = esc(currentEmpId.trim().toLowerCase());
  const them = esc(otherEmpId.trim().toLowerCase());
  if (!me || !them) return;

  await runSql(`
    DELETE FROM private_messages
    WHERE (LOWER(TRIM(sender_id)) = '${me}' AND LOWER(TRIM(receiver_id)) = '${them}')
       OR (LOWER(TRIM(sender_id)) = '${them}' AND LOWER(TRIM(receiver_id)) = '${me}');
  `);
}

export async function uploadChatPhotoToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_PRESET);

  const res = await fetch(CLOUDINARY_UPLOAD_URL, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error('Cloudinary upload failed');
  const data = await res.json();
  if (!data?.secure_url) throw new Error('No secure_url returned');
  return data.secure_url;
}

export async function translateTextMyMemory(text: string, targetLang: string): Promise<string> {
  const srcLang = targetLang === 'en' ? 'es' : 'en';
  const res = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${srcLang}|${encodeURIComponent(targetLang)}`
  );
  const data = await res.json();
  return data?.responseData?.translatedText || text;
}