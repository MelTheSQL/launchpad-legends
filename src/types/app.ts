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

export type MainTabId =
  | 'directory'
  | 'vsa_entry'
  | 'info'
  | 'debrief'
  | 'safari'
  | 'belt'
  | 'cart'
  | 'tetris';

  export type InfoTabId = 'bags' | 'debrief' | 'vsa' | 'hazmat' | 'ps' | 'crets';

export type QuickSearchCategoryId =
  | 'long-island'
  | 'acronyms'
  | 'team'
  | 'leaders'
  | 'grounded'
  | 'attributions';

export interface SearchEntry {
  id: string;
  category:
    | 'vehicle'
    | 'dsp'
    | 'leadership'
    | 'employee'
    | 'general'
    | 'node'
    | 'acronym';
  title: string;
  subtitle?: string;
  meta?: string;
  email?: string;
  hasProfile?: boolean;
  profileId?: string;
  details?: Record<string, string>;
  tags?: string[];
}

export interface QrTabItem {
  id: string;
  label: string;
  html: string;
}

