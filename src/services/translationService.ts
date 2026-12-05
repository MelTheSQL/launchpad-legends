import type {
  ChatMessageItem,
  LangCode,
  TranslatedChatEntry,
  TranslatedNotifEntry,
} from '../types/app';

export async function translateNotificationText(params: {
  id?: string | number;
  title?: string;
  body?: string;
  targetLang: LangCode;
  notifTranslations: Record<string, TranslatedNotifEntry>;
}): Promise<Record<string, TranslatedNotifEntry>> {
  const { id, title = '', body = '', targetLang, notifTranslations } = params;
  if (!id || (!title && !body) || targetLang === 'en') {
    return notifTranslations;
  }

  const key = String(id);
  const cache: Record<string, TranslatedNotifEntry> = { ...notifTranslations };

  if (cache[key]) {
    delete cache[key];
    return cache;
  }

  const translateStr = async (str: string): Promise<string> => {
    if (!str) return '';
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        str
      )}&langpair=en|${encodeURIComponent(targetLang)}`
    );
    const data = await res.json();
    return data?.responseData?.translatedText || str;
  };

  try {
    const [tTitle, tBody] = await Promise.all([
      translateStr(title),
      translateStr(body),
    ]);
    cache[key] = { title: tTitle, body: tBody };
  } catch (e) {
    console.error('Notification translate error:', e);
  }

  return cache;
}

export async function translateChatMessages(params: {
  targetLang: LangCode;
  isDM: boolean;
  currentEmpId?: string;
  messages: ChatMessageItem[];
  chatTranslations: Record<string, TranslatedChatEntry>;
  onLoadingChange?: (loading: boolean) => void;
}): Promise<Record<string, TranslatedChatEntry>> {
  const {
    targetLang,
    isDM,
    currentEmpId: rawEmpId,
    messages,
    chatTranslations,
    onLoadingChange,
  } = params;

  const fallbackEmp =
    import.meta.env.VITE_DEFAULT_EMP_ID || 'xmelinqu';
  const currentEmpId = String(rawEmpId || fallbackEmp)
    .trim()
    .toLowerCase();

  const incoming = messages.filter((m) => {
    const sid = String(m.sender_id || '')
      .trim()
      .toLowerCase();
    return (
      sid !== currentEmpId &&
      Boolean(m.message) &&
      !/<img\b/i.test(String(m.message))
    );
  });

  if (incoming.length === 0) return chatTranslations;

  const cache: Record<string, TranslatedChatEntry> = { ...chatTranslations };
  const lastMsg = incoming[incoming.length - 1];
  const sampleKey =
    (isDM ? 'dm_' : 'grp_') +
    (lastMsg.id ?? String(lastMsg.message || '').slice(0, 20));

  if (cache[sampleKey]?.lang === targetLang) {
    return {};
  }

  onLoadingChange?.(true);
  try {
    const srcLang = targetLang === 'en' ? 'es' : 'en';
    await Promise.all(
      incoming.slice(-10).map(async (m) => {
        const msgText = String(m.message || '');
        const key =
          (isDM ? 'dm_' : 'grp_') + (m.id ?? msgText.slice(0, 20));
        if (cache[key]?.lang === targetLang) return;

        const res = await fetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
            msgText
          )}&langpair=${srcLang}|${encodeURIComponent(targetLang)}`
        );
        const data = await res.json();
        const tr = data?.responseData?.translatedText;
        if (tr) {
          cache[key] = { text: tr, lang: targetLang };
        }
      })
    );
    return cache;
  } finally {
    onLoadingChange?.(false);
  }
}