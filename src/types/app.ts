export type LangCode = 'en' | 'es' | 'fr' | 'ht' | 'hi' | 'ur';

export interface ChatMessageItem {
  id?: string | number;
  sender_id?: string;
  message?: string;
  [key: string]: unknown;
}

export interface TranslatedChatEntry {
  text: string;
  lang: LangCode;
}

export interface TranslatedNotifEntry {
  title: string;
  body: string;
}

export interface PsGuideBundle {
  fixes: string;
  triage: string;
  sortation: string;
  sal: string;
  psTop: string;
  hero?: string;
  bottomWall?: string;
}

export interface DebriefGuideBundle {
  general: string;
  layout: string;
  induct: string;
  labels: string;
  receive: string;
  scrub: string;
}