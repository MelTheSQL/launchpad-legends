import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LangCode, MainTabId } from './types/app';
import { dictionary, getDictionary } from './data/dictionary';
import { InfoTabsSection } from './components/InfoTabsSection';
import { QrCodesModal } from './components/QrCodesModal';
import { AppHeader, type HeaderQuickAction } from './components/AppHeader';
import { AppFooter, type FooterNavTab } from './components/AppFooter';
import { InfoModals, type ActiveInfoModal } from './components/InfoModals';
import type { DbPreviewStats } from './data/infoModals';
import {
  NavigationMenuModal,
  type NavMenuModalTarget,
} from './components/NavigationMenuModal';
import {
  SettingsModal,
  type AppSettingsState,
} from './components/SettingsModal';
import {
  ManageAccountModal,
  type AccountUser,
} from './components/ManageAccountModal';
import { RtsGamesModal } from './components/RtsGamesModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { VsaTabSection } from './components/VsaTabSection';

// src/hooks/useSkitteringRoach.ts
export function triggerSkitteringRoach() {
  const bug = document.createElement('div');
  bug.innerText = '🪳';
  bug.style.position = 'fixed';
  bug.style.top = `${15 + Math.floor(Math.random() * 35)}%`;
  bug.style.left = '8%';
  bug.style.fontSize = '24px';
  bug.style.zIndex = '9999';
  bug.style.transition = 'all 1.5s linear';
  bug.style.transform = 'rotate(45deg)';
  bug.style.pointerEvents = 'none';

  document.body.appendChild(bug);

  setTimeout(() => {
    bug.style.top = `${55 + Math.floor(Math.random() * 30)}%`;
    bug.style.left = '88%';
    bug.style.opacity = '0';
  }, 50);

  setTimeout(() => {
    bug.remove();
  }, 1600);
}

export function useSkitteringRoach(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const interval = setInterval(() => {
      if (Math.random() < 0.25) {
        triggerSkitteringRoach();
      }
    }, 45000);

    return () => clearInterval(interval);
  }, [enabled]);
}

const DOUBLE_RAINBOW_URL =
  'https://res.cloudinary.com/melthesql/image/upload/double_rainbow.jpg';

const PLACEHOLDER_VAN =
  'https://res.cloudinary.com/melthesql/image/upload/placeholder_van.jpg';
const PLACEHOLDER_EMP =
  'https://res.cloudinary.com/melthesql/image/upload/placeholder_employee.jpg';
const FEEDBACK_EMAIL = 'launchpadlegends.feedback@gmail.com';
const EQ_TEST_URL =
  'https://testyourself.psychtests.com/testid/Emotional-Intelligence-Test';

const PROXY_BASE = 'https://tidb-proxy.vercel.app';
const PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || `${PROXY_BASE}/api/query`;
const SEND_EMAIL_URL = `${PROXY_BASE}/api/send-email`;

const CLOUDINARY_UPLOAD_URL =
  'https://api.cloudinary.com/v1_1/MelTheSQL/image/upload';
const CLOUDINARY_UPLOAD_PRESET = 'lpl_images';

const UNSPLASH_ACCESS_KEY =
  import.meta.env.VITE_UNSPLASH_ACCESS_KEY ||
  'iKse-g6Djb3hGvE6QHEOz0NK4GvJkG0DHFurl6gCDzs';

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const ADMIN_EMPLOYEE_IDS = ['xmelinqu'];
const TRUSTED_PA_FIRST_NAMES = ['talha', 'ashif', 'richard'];

type ProfileThemeKey = 'neon' | 'purple' | 'emerald' | 'amber';
type DisplayNameMode = 'firstName' | 'username';

interface ThemePalette {
  isLight: boolean;
  appBg: string;
  surfaceBg: string;
  elevatedBg: string;
  steelBg: string;
  inputBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderSubtle: string;
  borderStark: string;
  accentAmber: string;
  accentBadgeBlue: string;
  badgeTextOnBlue: string;
}

function getThemePalette(isLight: boolean): ThemePalette {
  if (isLight) {
    return {
      isLight: true,
      appBg: '#e8dfc8',
      surfaceBg: '#f6f1e5',
      elevatedBg: '#efe9da',
      steelBg: '#ddd6c7',
      inputBg: '#fcfaf5',
      textPrimary: '#111317',
      textSecondary: '#1f242d',
      textMuted: '#4b5563',
      borderSubtle: '#b8b0a0',
      borderStark: '#111317',
      accentAmber: '#eab308',
      accentBadgeBlue: '#60a5fa',
      badgeTextOnBlue: '#111317',
    };
  }
  return {
    isLight: false,
    appBg: '#050608',
    surfaceBg: '#0b0d12',
    elevatedBg: '#141418',
    steelBg: '#18181b',
    inputBg: '#0b0d12',
    textPrimary: '#f8fafc',
    textSecondary: '#cbd5e1',
    textMuted: '#94a3b8',
    borderSubtle: '#262b36',
    borderStark: '#334155',
    accentAmber: '#eab308',
    accentBadgeBlue: '#38bdf8',
    badgeTextOnBlue: '#050608',
  };
}

const PROFILE_THEMES: Record<
  ProfileThemeKey,
  {
    label: string;
    accent: string;
    border: string;
    text: string;
    defaultBanner: string;
  }
> = {
  neon: {
    label: 'Cyber Neon',
    accent: '#00f2fe',
    border: '#00c6ff',
    text: '#000000',
    defaultBanner:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
  purple: {
    label: 'Purple Haze',
    accent: '#a855f7',
    border: '#9333ea',
    text: '#ffffff',
    defaultBanner:
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80',
  },
  emerald: {
    label: 'Green Mile',
    accent: '#10b981',
    border: '#059669',
    text: '#ffffff',
    defaultBanner:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
  },
  amber: {
    label: 'Avery Day is the Same',
    accent: '#ffee00',
    border: '#eab308',
    text: '#000000',
    defaultBanner:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
  },
};

const HISTORY_OPTIONS: { label: string; value: string; caption?: string }[] = [
  { label: 'UTR Permanent', value: 'utrperm' },
  { label: 'UTR Flex', value: 'flex' },
  { label: 'UTR Seasonal', value: 'seasonal' },
  { label: 'Cycle 0', value: 'c0' },
  { label: 'DAB8', value: 'shirley', caption: 'Shirley' },
  { label: 'DBU3', value: 'carleplace', caption: 'Carle Place' },
  { label: 'DYR3', value: 'westhampton', caption: 'Westhampton' },
  { label: 'DNY4', value: 'bethpage', caption: 'Bethpage' },
  { label: 'ROC1', value: 'rochester1', caption: 'Rochester' },
  { label: 'XROC DBF1', value: 'rochester2', caption: 'Rochester' },
  { label: 'BUF9 BUF5', value: 'buffalo', caption: 'Buffalo' },
  { label: 'DYY9', value: 'syosset', caption: 'Syosset' },
  { label: 'VNY5', value: 'melville', caption: 'Melville' },
  { label: 'Clear All', value: 'clear' },
];

const TRAINING_OPTIONS: { label: string; value: string }[] = [
  { label: 'Stow', value: 'stow' },
  { label: 'Induct', value: 'induct' },
  { label: 'Waterspider', value: 'waterspider' },
  { label: 'Problem Solve', value: 'ps' },
  { label: 'HAZMAT', value: 'hazmat' },
  { label: 'Debrief', value: 'debrief' },
  { label: 'VSA', value: 'vsa' },
  { label: 'TDR', value: 'tdr' },
  { label: 'Learning Ambassador', value: 'la' },
  { label: 'Safety Team', value: 'safety' },
  { label: 'Process Assistant', value: 'pa' },
  { label: 'Yard', value: 'yard' },
  { label: 'Driver Trainer', value: 'drivertr' },
  { label: 'Manager', value: 'manager' },
  { label: 'Clear All', value: 'clear' },
];

const SKILL_OPTIONS: { label: string; value: string; caption?: string }[] = [
  { label: 'Stow Champ', value: 'stowch' },
  { label: 'Induct Champ', value: 'inductch' },
  { label: 'Pick Champ', value: 'pickch' },
  { label: 'Unload Champ', value: 'unloadch' },
  { label: 'P2B Champ', value: 'p2bch', caption: 'Pick to Buffer' },
  { label: 'Divert Champ', value: 'divertch' },
  { label: 'Problem Solve Veteran', value: 'psv' },
  { label: 'Problem Solve Team', value: 'ps' },
  { label: 'Straighten', value: 'straighten' },
  { label: 'Divert', value: 'divert' },
  { label: 'Induct', value: 'induct' },
  { label: 'Oversize', value: 'ov' },
  { label: 'Unload', value: 'unload' },
  { label: 'Pick to Buffer', value: 'p2b' },
  { label: 'Push', value: 'push' },
  { label: 'Same Day', value: 'sameday' },
  { label: 'Pick & Stage', value: 'pickstage' },
  { label: 'Waterspider', value: 'waterspider' },
  { label: 'Stow', value: 'stow' },
  { label: 'Trailers', value: 'trailers' },
  { label: 'Driver', value: 'driver' },
  { label: 'Driver Trainer', value: 'drivertr' },
  { label: 'Safety Team', value: 'safety' },
  { label: 'Learning Ambassador', value: 'la' },
  { label: 'Process Assistant', value: 'pa' },
  { label: 'Clear All', value: 'clear' },
];

const REV_PRONOUNS: Record<string, string> = {
  'He/Him': 'hehim',
  'She/Her': 'sheher',
  'They/Them': 'theythem',
};

const REV_HISTORY: Record<string, string> = {
  'UTR Permanent': 'utrperm',
  'UTR Flex': 'flex',
  'UTR Seasonal': 'seasonal',
  'Cycle 0': 'c0',
  DAB8: 'shirley',
  DBU3: 'carleplace',
  DYR3: 'westhampton',
  DNY4: 'bethpage',
  ROC1: 'rochester1',
  'XROC DBF1': 'rochester2',
  'BUF9 BUF5': 'buffalo',
  DYY9: 'syosset',
  VNY5: 'melville',
};

const REV_TRAININGS: Record<string, string> = {
  Stow: 'stow',
  Induct: 'induct',
  Waterspider: 'waterspider',
  'Problem Solve': 'ps',
  HAZMAT: 'hazmat',
  Debrief: 'debrief',
  VSA: 'vsa',
  TDR: 'tdr',
  'Learning Ambassador': 'la',
  'Safety Team': 'safety',
  'Process Assistant': 'pa',
  Yard: 'yard',
  'Driver Trainer': 'drivertr',
  Manager: 'manager',
};

const REV_SKILLS: Record<string, string> = {
  'Stow Champ': 'stowch',
  'Induct Champ': 'inductch',
  'Pick Champ': 'pickch',
  'Unload Champ': 'unloadch',
  'P2B Champ': 'p2bch',
  'Divert Champ': 'divertch',
  'Problem Solve Veteran': 'psv',
  'Problem Solve Team': 'ps',
  Straighten: 'straighten',
  Divert: 'divert',
  Induct: 'induct',
  Oversize: 'ov',
  Unload: 'unload',
  'Pick to Buffer': 'p2b',
  Push: 'push',
  'Same Day': 'sameday',
  'Pick & Stage': 'pickstage',
  Waterspider: 'waterspider',
  Stow: 'stow',
  Trailers: 'trailers',
  Driver: 'driver',
  'Driver Trainer': 'drivertr',
  'Safety Team': 'safety',
  'Learning Ambassador': 'la',
  'Process Assistant': 'pa',
};

const HISTORY_MAP: Record<string, string> = {
  utrperm: 'UTR Permanent',
  flex: 'UTR Flex',
  seasonal: 'UTR Seasonal',
  c0: 'Cycle 0',
  shirley: 'DAB8',
  carleplace: 'DBU3',
  westhampton: 'DYR3',
  bethpage: 'DNY4',
  rochester1: 'ROC1',
  rochester2: 'XROC DBF1',
  buffalo: 'BUF9 BUF5',
  syosset: 'DYY9',
  melville: 'VNY5',
};

const TRAINING_MAP: Record<string, string> = {
  stow: 'Stow',
  induct: 'Induct',
  waterspider: 'Waterspider',
  ps: 'Problem Solve',
  hazmat: 'HAZMAT',
  debrief: 'Debrief',
  vsa: 'VSA',
  tdr: 'TDR',
  la: 'Learning Ambassador',
  safety: 'Safety Team',
  pa: 'Process Assistant',
  yard: 'Yard',
  drivertr: 'Driver Trainer',
  manager: 'Manager',
};

const SKILL_MAP: Record<string, string> = {
  stowch: 'Stow Champ',
  inductch: 'Induct Champ',
  pickch: 'Pick Champ',
  unloadch: 'Unload Champ',
  p2bch: 'P2B Champ',
  divertch: 'Divert Champ',
  psv: 'Problem Solve Veteran',
  ps: 'Problem Solve Team',
  straighten: 'Straighten',
  divert: 'Divert',
  induct: 'Induct',
  ov: 'Oversize',
  unload: 'Unload',
  p2b: 'Pick to Buffer',
  push: 'Push',
  sameday: 'Same Day',
  pickstage: 'Pick & Stage',
  waterspider: 'Waterspider',
  stow: 'Stow',
  trailers: 'Trailers',
  driver: 'Driver',
  drivertr: 'Driver Trainer',
  safety: 'Safety Team',
  la: 'Learning Ambassador',
  pa: 'Process Assistant',
};

const PRONOUN_MAP: Record<string, string> = {
  hehim: 'He/Him',
  sheher: 'She/Her',
  theythem: 'They/Them',
  na: "I'd Rather Not",
};

interface MultiDropdownOption {
  label: string;
  value: string;
  caption?: string;
}

function MultiSelectDropdown({
  label,
  helperText,
  placeholder,
  options,
  selectedKeys,
  onChangeKeys,
  otherText,
  onChangeOtherText,
  otherPlaceholder,
}: {
  label: string;
  helperText: string;
  placeholder: string;
  options: MultiDropdownOption[];
  selectedKeys: string[];
  onChangeKeys: (next: string[]) => void;
  otherText: string;
  onChangeOtherText: (next: string) => void;
  otherPlaceholder: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const regularOptions = options.filter((o) => o.value !== 'clear');
  const clearOption = options.find((o) => o.value === 'clear') || {
    label: 'Clear All',
    value: 'clear',
  };

  const toggleItem = (val: string) => {
    if (val === 'clear') {
      onChangeKeys(selectedKeys.includes('clear') ? [] : ['clear']);
      return;
    }
    const base = selectedKeys.filter((k) => k !== 'clear');
    if (base.includes(val)) {
      onChangeKeys(base.filter((k) => k !== val));
    } else {
      onChangeKeys([...base, val]);
    }
  };

  const activeChips = selectedKeys.filter((k) => k !== 'clear');

  const getOptionDisplay = (val: string) => {
    if (val === 'other') return 'Other';
    const found = regularOptions.find((o) => o.value === val);
    if (!found) return val;
    return found.caption ? `${found.label} (${found.caption})` : found.label;
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        position: 'relative',
      }}
    >
      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}>
        {label}
      </span>
      <span
        style={{ fontSize: '0.76rem', color: '#94a3b8', fontStyle: 'italic' }}
      >
        {helperText}
      </span>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        style={{
          width: '100%',
          padding: '9px 12px',
          borderRadius: 8,
          border: isOpen ? '1.5px solid #eab308' : '1px solid #3f3f46',
          backgroundColor: '#18181b',
          color: '#f8fafc',
          fontSize: '0.86rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          cursor: 'pointer',
          boxSizing: 'border-box',
          textAlign: 'left',
        }}
      >
        <span
          style={{
            color: selectedKeys.includes('clear')
              ? '#fca5a5'
              : activeChips.length > 0
                ? '#f8fafc'
                : '#94a3b8',
            fontWeight: activeChips.length > 0 ? 600 : 400,
          }}
        >
          {selectedKeys.includes('clear')
            ? 'Clear All selected (will clear on save)'
            : activeChips.length > 0
              ? `${activeChips.length} selected`
              : placeholder}
        </span>
        <span style={{ color: '#eab308', fontSize: '0.78rem' }}>
          {isOpen ? '▲' : '▼'}
        </span>
      </button>

      {activeChips.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {activeChips.map((val) => {
            const isOther = val === 'other';
            return (
              <span
                key={val}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '3px 8px',
                  borderRadius: 999,
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  backgroundColor: isOther
                    ? 'rgba(56, 189, 248, 0.18)'
                    : 'rgba(234, 179, 8, 0.18)',
                  color: isOther ? '#7dd3fc' : '#fde047',
                  border: isOther
                    ? '1px dashed #38bdf8'
                    : '1px solid rgba(234, 179, 8, 0.5)',
                }}
              >
                <span>{getOptionDisplay(val)}</span>
                <button
                  type="button"
                  onClick={() => toggleItem(val)}
                  aria-label={`Remove ${getOptionDisplay(val)}`}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    padding: 0,
                    fontWeight: 900,
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </span>
            );
          })}
        </div>
      )}

      {isOpen && (
        <div
          style={{
            backgroundColor: '#111318',
            border: '1px solid #3f3f46',
            borderRadius: 8,
            padding: 8,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            maxHeight: 240,
            overflowY: 'auto',
          }}
        >
          {regularOptions.map((opt) => {
            const checked = selectedKeys.includes(opt.value);
            return (
              <label
                key={opt.value}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 8px',
                  borderRadius: 6,
                  cursor: 'pointer',
                  backgroundColor: checked
                    ? 'rgba(234, 179, 8, 0.12)'
                    : 'transparent',
                  color: checked ? '#fde047' : '#e2e8f0',
                  fontSize: '0.82rem',
                }}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(opt.value)}
                />
                <span>
                  {opt.label}
                  {opt.caption ? ` (${opt.caption})` : ''}
                </span>
              </label>
            );
          })}

          <div
            style={{
              marginTop: 6,
              paddingTop: 8,
              borderTop: '1px dashed #475569',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 8px',
                borderRadius: 6,
                cursor: 'pointer',
                backgroundColor: selectedKeys.includes('other')
                  ? 'rgba(56, 189, 248, 0.16)'
                  : 'rgba(15, 23, 42, 0.85)',
                border: '1px dashed #38bdf8',
                color: '#7dd3fc',
                fontWeight: 700,
                fontSize: '0.82rem',
              }}
            >
              <input
                type="checkbox"
                checked={selectedKeys.includes('other')}
                onChange={() => toggleItem('other')}
              />
              <span>+ Other (Custom entry)</span>
            </label>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 8px',
                borderRadius: 6,
                cursor: 'pointer',
                backgroundColor: selectedKeys.includes('clear')
                  ? 'rgba(239, 68, 68, 0.22)'
                  : 'rgba(69, 10, 10, 0.35)',
                border: '1px solid rgba(248, 113, 113, 0.55)',
                color: '#fca5a5',
                fontWeight: 800,
                fontSize: '0.82rem',
              }}
            >
              <input
                type="checkbox"
                checked={selectedKeys.includes('clear')}
                onChange={() => toggleItem('clear')}
              />
              <span>🗑 {clearOption.label}</span>
            </label>
          </div>
        </div>
      )}

      {selectedKeys.includes('other') && !selectedKeys.includes('clear') && (
        <input
          type="text"
          value={otherText}
          onChange={(e) => onChangeOtherText(e.target.value)}
          placeholder={otherPlaceholder}
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: 8,
            border: '1px dashed #38bdf8',
            backgroundColor: '#141418',
            color: '#f8fafc',
            fontSize: '0.84rem',
            boxSizing: 'border-box',
          }}
        />
      )}
    </div>
  );
}

function mapToKeys(
  rawStr: string | null,
  revMap: Record<string, string>
): string[] {
  const items = String(rawStr || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const mapped = items.map((label) => revMap[label]).filter(Boolean);
  const hasCustom = items.some((label) => !revMap[label]);
  return hasCustom ? [...mapped, 'other'] : mapped;
}

function extractCustomValues(
  rawStr: string | null,
  revMap: Record<string, string>
): string {
  const items = String(rawStr || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return items.filter((label) => !revMap[label]).join(', ');
}

function resolveMulti(
  vals: string[],
  mapObj: Record<string, string>,
  otherText: string
): { text: string; forceClear: boolean } {
  if (vals.some((v) => v.toLowerCase() === 'clear')) {
    return { text: '', forceClear: true };
  }
  const labels = vals
    .filter((v) => v.toLowerCase() !== 'other' && v.toLowerCase() !== 'clear')
    .map((v) => mapObj[v] || v);
  if (otherText) {
    otherText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((s) => labels.push(s));
  }
  return {
    text: [...new Set(labels)].join(', ').replace(/'/g, "''"),
    forceClear: false,
  };
}

interface LiveSearchResult {
  id: string;
  entityType: string;
  identifier: string;
  title: string;
  previewLines: string[];
  detailLines: string[];
  imageUrl: string;
  email: string | null;
  hasProfile: boolean;
}

interface AssociateProfileData {
  employee_id: string;
  display_name: string;
  preferred_name: string | null;
  title: string;
  department: string;
  pronouns: string | null;
  status_message: string | null;
  bio: string | null;
  skills: string | null;
  trainings: string | null;
  shift_history: string | null;
  avatar_url: string;
  banner_url: string | null;
  card_theme: string | null;
  hire_date: string | null;
}

interface UnsplashPhotoOption {
  id: string;
  thumb: string;
  full: string;
  alt: string;
}

interface StoredSession {
  employeeID: string;
  name: string;
  username: string;
  photoURL?: string;
  email?: string;
  expiresAt: number;
}

interface NotificationRow {
  notification_id: number;
  type: string;
  title: string;
  body: string;
  reference_type?: string | null;
  reference_id?: number | string | null;
  actor_employee_id?: string | null;
  created_at: string;
  actor_name: string;
  is_unread: number | boolean;
}

interface DbChatMessageRow {
  id: number;
  sender_id: string;
  sender_name: string;
  avatar_url: string;
  receiver_id?: string;
  message: string;
  msg_time: string;
}

interface RosterEmployeeOption {
  EmployeeID: string;
  Name: string;
  Role?: string;
}

function isAllowedDmRecipient(
  emp: RosterEmployeeOption,
  trustedPaIds: string[]
): boolean {
  const empId = String(emp.EmployeeID || '')
    .trim()
    .toLowerCase();
  const name = String(emp.Name || '')
    .trim()
    .toLowerCase();
  const role = String(emp.Role || '')
    .trim()
    .toLowerCase();

  const isTrustedPa =
    trustedPaIds.includes(empId) ||
    TRUSTED_PA_FIRST_NAMES.some(
      (firstName) =>
        name === firstName ||
        name.startsWith(`${firstName} `) ||
        empId === firstName
    );

  const isT1 =
    role === 't1' ||
    role.includes('tier 1') ||
    role.includes('tier-1') ||
    role === 'associate' ||
    /\bt1\b/.test(role);

  return isT1 || isTrustedPa;
}

const QUICK_SEARCH_BUTTONS: {
  id: string;
  label: string;
  icon: string;
  searchQuery: string;
}[] = [
  { id: 'sites', label: 'Long Island Sites', icon: '📍', searchQuery: 'Long Island' },
  { id: 'terms', label: 'Terms & Acronyms', icon: '📖', searchQuery: 'ALL_ACRONYMS' },
  { id: 'team', label: 'The Team', icon: '🦺', searchQuery: 'OUR_TEAM' },
  { id: 'leaders', label: 'Our Fearless Leaders', icon: '🤠', searchQuery: 'OUR_LEADERS' },
  { id: 'grounded', label: 'Grounded / Deactivated Vans', icon: '🚐', searchQuery: 'BENCH_VANS' },
];

const RANDOM_DB_QUERIES: { key: string; label: string; sql: string }[] = [
  {
    key: 'vehicles',
    label: 'Vehicles',
    sql: 'SELECT VIN, VanNumber, DSP, Make, Model, Year, Status FROM Vehicles ORDER BY RAND() LIMIT 8;',
  },
  {
    key: 'acronyms',
    label: 'Acronyms',
    sql: 'SELECT Term, FullName, Definition FROM Acronyms ORDER BY RAND() LIMIT 8;',
  },
  {
    key: 'nodes',
    label: 'Nodes',
    sql: 'SELECT Site, Type, Location, Area, StationManager FROM Nodes ORDER BY RAND() LIMIT 8;',
  },
  {
    key: 'dsp',
    label: 'DSP',
    sql: 'SELECT ID, Name, USDOT, Site, Manager FROM DSP ORDER BY RAND() LIMIT 8;',
  },
  {
    key: 'employees',
    label: 'Employees',
    sql: 'SELECT EmployeeID, Name, Role, Shift, Schedule FROM Employees ORDER BY RAND() LIMIT 8;',
  },
];

const DEBRIEF_SCENARIOS = [
  {
    prompt: 'A driver returns with 6 unscanned missort packages and a cracked tote on Cluster C.',
    options: [
      { label: 'Scan missorts to RTS/Problem Solve & log tote damage', points: 100, ok: true },
      { label: 'Toss them in a random rack without scanning', points: 0, ok: false },
    ],
    feedback: 'Scanning missorts + logging damaged totes keeps inventory clean and prevents downstream ghosts.',
  },
  {
    prompt: 'A van returns with a grounded defect flag from earlier loadout.',
    options: [
      { label: 'Verify grounded status & route to fleet/VSA', points: 100, ok: true },
      { label: 'Clear the flag so it can roll next cycle', points: 0, ok: false },
    ],
    feedback: 'Grounded vehicles stay parked until cleared through proper safety/fleet checks.',
  },
  {
    prompt: 'You spot a leaking/damaged parcel at debrief return.',
    options: [
      { label: 'Isolate safely & follow HAZMAT / PS escalation', points: 100, ok: true },
      { label: 'Bag it quickly and put it on a regular cart', points: 0, ok: false },
    ],
    feedback: 'Isolating potential HAZMAT/leaks first protects everyone on the floor.',
  },
];

const SAFARI_SPOTTINGS = [
  { name: 'Wild Cart Train', tag: 'Steel Carts', points: 80 },
  { name: 'Mystery Oversize #408', tag: 'OV Box', points: 90 },
  { name: 'Double Rainbow Over Yard', tag: 'DYR7 Sky', points: 150 },
  { name: 'Unlabeled Jiffy in the Wild', tag: 'Debrief Find', points: 75 },
];

const GALLERY_ITEMS = [
  {
    title: 'Double Rainbow at DYR7',
    caption: 'Launchpad sky view over Holbrook',
    url: DOUBLE_RAINBOW_URL,
  },
  {
    title: 'Fleet Van Reference',
    caption: 'Delivery van visual placeholder',
    url: PLACEHOLDER_VAN,
  },
  {
    title: 'Team Member Card',
    caption: 'Associate badge & roster avatar',
    url: PLACEHOLDER_EMP,
  },
];

function formatNotifTimestamp(rawDate: string | null | undefined): string {
  if (!rawDate) return '';
  const d = new Date(String(rawDate).replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return String(rawDate);
  return d.toLocaleString('en-US', {
    timeZone: 'America/New_York',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function makeNodeSvg(siteCode: string): string {
  const safeSite = encodeURIComponent(siteCode || 'NODE');
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" rx="12" fill="%2318181b"/><rect x="6" y="6" width="228" height="148" rx="9" fill="none" stroke="%23eab308" stroke-opacity="0.5" stroke-width="2"/><path d="M120 34c-13.2 0-24 10.8-24 24 0 18 24 42 24 42s24-24 24-42c0-13.2-10.8-24-24-24zm0 32.5a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17z" fill="%23eab308"/><text x="120" y="124" fill="%23f4f4f5" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">${safeSite}</text><text x="120" y="142" fill="%23a1a1aa" font-family="sans-serif" font-size="10" text-anchor="middle">FACILITY NODE</text></svg>`;
}

function resolveEntityImage(entityType: string, rawInput: unknown): string {
  const type = String(entityType || '').trim();
  const rawUrl = rawInput ? String(rawInput).trim() : '';

  if (rawUrl === 'placeholder_van.jpg') return PLACEHOLDER_VAN;
  if (rawUrl === 'placeholder_employee.jpg') return PLACEHOLDER_EMP;

  if (rawUrl.startsWith('node_street:')) {
    const [site] = rawUrl.replace('node_street:', '').split('|');
    return makeNodeSvg(site);
  }

  if (rawUrl.startsWith('svg_node:')) {
    return makeNodeSvg(rawUrl.replace('svg_node:', ''));
  }

  if (rawUrl.startsWith('svg_dsp:')) {
    const [code, dot] = rawUrl.replace('svg_dsp:', '').split('|');
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" rx="12" fill="%2318181b"/><rect x="6" y="6" width="228" height="148" rx="9" fill="none" stroke="%23eab308" stroke-width="2"/><text x="120" y="34" fill="%23eab308" font-family="sans-serif" font-size="11" font-weight="bold" letter-spacing="2" text-anchor="middle">DELIVERY PARTNER</text><text x="120" y="86" fill="%23ffffff" font-family="sans-serif" font-size="34" font-weight="900" letter-spacing="3" text-anchor="middle">${encodeURIComponent(code || 'DSP')}</text><rect x="46" y="108" width="148" height="26" rx="6" fill="%2327272a"/><text x="120" y="125" fill="%23eab308" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">USDOT: ${encodeURIComponent(dot || 'N/A')}</text></svg>`;
  }

  if (rawUrl.startsWith('svg_acronym:')) {
    const term = encodeURIComponent(rawUrl.replace('svg_acronym:', ''));
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" rx="12" fill="%2318181b"/><rect x="6" y="6" width="228" height="148" rx="9" fill="none" stroke="%2338bdf8" stroke-opacity="0.5" stroke-width="2"/><text x="120" y="88" fill="%2338bdf8" font-family="sans-serif" font-size="30" font-weight="900" text-anchor="middle">${term}</text><text x="120" y="132" fill="%23a1a1aa" font-family="sans-serif" font-size="11" text-anchor="middle">RTS ACRONYM</text></svg>`;
  }

  if (!rawUrl || rawUrl === 'null' || rawUrl === 'undefined' || rawUrl === 'N/A') {
    if (type === 'Vehicle') return PLACEHOLDER_VAN;
    if (type === 'Employee' || type === 'Leadership') return PLACEHOLDER_EMP;
    return '';
  }

  if (
    rawUrl.startsWith('http://') ||
    rawUrl.startsWith('https://') ||
    rawUrl.startsWith('data:image/')
  ) {
    return rawUrl;
  }

  let clean = rawUrl.replace(/(\.jpg|\.png)+$/i, '');
  clean =
    type === 'Vehicle'
      ? clean
          .replace(/mercedes[-\s]*benz/gi, 'mercedes_benz')
          .replace(/[\s-]+/g, '_')
          .toLowerCase()
      : clean.replace(/[\s-]+/g, '_');
  const ext = rawUrl.toLowerCase().endsWith('.png') ? '.png' : '.jpg';
  return `https://res.cloudinary.com/melthesql/image/upload/${clean}${ext}`;
}

function resolveAvatarUrl(raw: unknown): string {
  const val = String(raw || '').trim();
  if (
    !val ||
    val === 'null' ||
    val === 'undefined' ||
    val === 'placeholder_employee.jpg'
  ) {
    return PLACEHOLDER_EMP;
  }
  if (
    val.startsWith('http://') ||
    val.startsWith('https://') ||
    val.startsWith('data:image/')
  ) {
    return val;
  }
  const clean = val.replace(/(\.jpg|\.png)+$/i, '').replace(/[\s-]+/g, '_');
  const ext = val.toLowerCase().endsWith('.png') ? '.png' : '.jpg';
  return `https://res.cloudinary.com/melthesql/image/upload/${clean}${ext}`;
}

function parseBadgeList(val: string | null | undefined): string[] {
  if (!val) return [];
  return String(val)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function formatProfileTenureBadge(rawDate: string | null | undefined): string {
  const clean = String(rawDate || '').trim().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(clean)) return '';
  const [y, m, d] = clean.split('-').map(Number);
  const start = new Date(y, m - 1, d);
  const now = new Date();
  if (Number.isNaN(start.getTime()) || start > now) return `Hired ${clean}`;

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} yr${years === 1 ? '' : 's'}`);
  if (months > 0) parts.push(`${months} mo${months === 1 ? '' : 's'}`);
  if (years === 0 && days > 0) parts.push(`${days} day${days === 1 ? '' : 's'}`);
  const tenureStr = parts.length > 0 ? parts.join(', ') : 'Started today';
  return `Hired ${clean} • ${tenureStr}`;
}

function decodeHtmlLines(raw: unknown): string[] {
  if (!raw) return [];
  return String(raw)
    .split(/<br\s*\/?>/i)
    .map((line) =>
      line
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/<[^>]+>/g, '')
        .trim()
    )
    .filter(Boolean);
}

function formatTenure(hireDateStr: string | null): string | null {
  if (!hireDateStr || hireDateStr.toUpperCase() === 'N/A') return null;
  const match = hireDateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  const start = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date(hireDateStr);
  if (Number.isNaN(start.getTime())) return null;

  const now = new Date();
  let months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months -= 1;
  if (months < 0) return null;

  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  if (years === 0) return `${remMonths} month${remMonths === 1 ? '' : 's'}`;
  return `${years} year${years === 1 ? '' : 's'}, ${remMonths} month${remMonths === 1 ? '' : 's'}`;
}

function withTenureLine(lines: string[]): string[] {
  const output: string[] = [];
  for (const line of lines) {
    output.push(line);
    if (line.toLowerCase().startsWith('hire date:')) {
      const rawDate = line.slice('hire date:'.length).trim();
      const tenure = formatTenure(rawDate);
      if (tenure) {
        output.push(`Tenure: ${tenure}`);
      }
    }
  }
  return output;
}

function buildUnifiedSearchSql(rawTerm: string): string {
  const searchTerm = rawTerm.trim().replace(/'/g, "''");
  const upperTerm = searchTerm.toUpperCase();

  return `
    SELECT
      CONVERT('Acronym' USING utf8mb4) AS entity_type,
      CONVERT(Term USING utf8mb4) AS identifier,
      CONVERT(CONCAT(Term, ' — ', FullName) USING utf8mb4) AS title,
      CONVERT(LEFT(IFNULL(Definition, ''), 95) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT('Term: ', Term, '<br>Full Name: ', IFNULL(FullName, 'N/A'), '<br>Definition: ', IFNULL(Definition, 'N/A'), IF(Context IS NOT NULL AND Context != '', CONCAT('<br>Context: ', Context), '')) USING utf8mb4) AS details,
      CONVERT(CONCAT('svg_acronym:', IFNULL(Term, 'ABC')) USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      0 AS has_profile
    FROM Acronyms
    WHERE '${upperTerm}' = 'ALL_ACRONYMS'
       OR LOWER(Term) LIKE LOWER('%${searchTerm}%')
       OR LOWER(FullName) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Definition) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('Node' USING utf8mb4) AS entity_type,
      CONVERT(Site USING utf8mb4) AS identifier,
      CONVERT(CONCAT(Site, ' • ', IFNULL(Location, 'Facility')) USING utf8mb4) AS title,
      CONVERT(CONCAT('Location: ', IFNULL(Location, 'N/A'), ' &nbsp;|&nbsp; Type: ', IFNULL(Type, 'N/A')) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'Site Code: ', IFNULL(Site, 'N/A'),
        '<br>Type: ', IFNULL(Type, 'N/A'),
        '<br>Location: ', IFNULL(Location, 'N/A'),
        '<br>Address: ', IFNULL(Address, 'N/A'),
        '<br>Area: ', IFNULL(Area, 'N/A'),
        '<br>Station Manager: ', IFNULL(StationManager, 'N/A')
      ) USING utf8mb4) AS details,
      CONVERT(
        CASE
          WHEN PhotoURL IS NOT NULL AND TRIM(PhotoURL) != '' AND PhotoURL != 'placeholder_van.jpg' THEN PhotoURL
          WHEN Address IS NOT NULL AND TRIM(Address) != '' THEN CONCAT('node_street:', IFNULL(Site, 'NODE'), '|', TRIM(Address))
          ELSE CONCAT('svg_node:', IFNULL(Site, 'NODE'))
        END
      USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      0 AS has_profile
    FROM Nodes
    WHERE LOWER(Site) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Type) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Location) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Address) LIKE LOWER('%${searchTerm}%')
       OR LOWER(County) LIKE LOWER('%${searchTerm}%')
       OR LOWER(Area) LIKE LOWER('%${searchTerm}%')
       OR LOWER(StationManager) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('Vehicle' USING utf8mb4) AS entity_type,
      CONVERT(v.VIN USING utf8mb4) AS identifier,
      CONVERT(CONCAT(IFNULL(v.VanNumber, 'Unknown Van'), ' (', IFNULL(v.DSP, 'Unassigned DSP'), ')') USING utf8mb4) AS title,
      CONVERT(CONCAT('VIN: ', IFNULL(v.VIN, 'N/A'), '<br>DSP: ', IFNULL(v.DSP, 'N/A')) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'VIN: ', IFNULL(v.VIN, 'N/A'), '<br>',
        'DSP: ', IFNULL(v.DSP, 'N/A'), '<br>',
        IFNULL(CAST(v.Year AS CHAR), ''), ' ', IFNULL(v.Make, ''), ' ', IFNULL(v.Model, ''), '<br>',
        'Status: ', IFNULL(v.Status, 'N/A'),
        '<br>Last VSA Audit: ', IFNULL(vsa.last_audit, 'None on record'),
        IF(v.Description IS NOT NULL AND v.Description != '', CONCAT('<br>Specs: ', v.Description), '')
      ) USING utf8mb4) AS details,
      CONVERT(CASE
        WHEN LOWER(TRIM(IFNULL(v.Color, ''))) NOT IN ('white', 'blue') THEN 'placeholder_van.jpg'
        ELSE LOWER(REPLACE(CONCAT(IFNULL(v.Make, ''), '_', IFNULL(v.Model, ''), '_', IFNULL(CAST(v.Year AS CHAR), ''), '_', IFNULL(v.Color, ''), '.jpg'), ' ', '_'))
      END USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      0 AS has_profile
    FROM Vehicles v
    LEFT JOIN (
      SELECT VIN, DATE_FORMAT(MAX(Date), '%Y-%m-%d') AS last_audit
      FROM VSA
      GROUP BY VIN
    ) vsa ON CONVERT(v.VIN USING utf8mb4) = CONVERT(vsa.VIN USING utf8mb4)
    WHERE ('${upperTerm}' = 'BENCH_VANS' AND UPPER(IFNULL(v.Status, '')) IN ('GROUNDED', 'DEACTIVATED'))
       OR LOWER(v.VIN) LIKE LOWER('%${searchTerm}%')
       OR LOWER(v.VanNumber) LIKE LOWER('%${searchTerm}%')
       OR LOWER(v.Make) LIKE LOWER('%${searchTerm}%')
       OR LOWER(v.Model) LIKE LOWER('%${searchTerm}%')
       OR LOWER(v.DSP) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('DSP' USING utf8mb4) AS entity_type,
      CONVERT(ID USING utf8mb4) AS identifier,
      CONVERT(CONCAT(Name, ' (', ID, ')') USING utf8mb4) AS title,
      CONVERT(CONCAT('DSP Code: ', IFNULL(ID, 'N/A'), ' &nbsp;|&nbsp; USDOT: ', IFNULL(CAST(USDOT AS CHAR), 'N/A')) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'DSP ID: ', IFNULL(ID, 'N/A'),
        '<br>Company Name: ', IFNULL(Name, 'N/A'),
        '<br>USDOT: ', IFNULL(CAST(USDOT AS CHAR), 'N/A'),
        '<br>Site: ', IFNULL(Site, 'N/A'),
        '<br>Contact: ', IFNULL(Contact, 'N/A'),
        '<br>Manager: ', IFNULL(Manager, 'N/A')
      ) USING utf8mb4) AS details,
      CONVERT(CONCAT('svg_dsp:', IFNULL(ID, 'DSP'), '|', IFNULL(CAST(USDOT AS CHAR), 'N/A')) USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      0 AS has_profile
    FROM DSP
    WHERE LOWER(Name) LIKE LOWER('%${searchTerm}%')
       OR LOWER(ID) LIKE LOWER('%${searchTerm}%')
       OR LOWER(CAST(USDOT AS CHAR)) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('Leadership' USING utf8mb4) AS entity_type,
      CONVERT(l.EmployeeID USING utf8mb4) AS identifier,
      CONVERT(l.Name USING utf8mb4) AS title,
      CONVERT(CONCAT('ID: ', IFNULL(l.EmployeeID, 'N/A'), ' &nbsp;|&nbsp; Rank: ', IFNULL(l.Level, IFNULL(l.Title, 'Leadership'))) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'Employee ID: ', IFNULL(l.EmployeeID, 'N/A'),
        '<br>Title: ', IFNULL(l.Title, 'N/A'),
        '<br>Level / Rank: ', IFNULL(l.Level, 'N/A'),
        '<br>Hire Date: ', IFNULL(CAST(e.HireDate AS CHAR), 'N/A'),
        '<br>Skills/Experience: ', IFNULL(e.Skills, 'N/A'),
        '<br>History: ', IFNULL(e.History, 'N/A'),
        '<br>Schedule: ', IFNULL(l.Schedule, IFNULL(e.Schedule, 'N/A')),
        '<br>Shift: ', IFNULL(l.Shift, IFNULL(e.Shift, 'N/A'))
      ) USING utf8mb4) AS details,
      CONVERT(COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), 'placeholder_employee.jpg') USING utf8mb4) AS image_url,
      CONVERT(l.Email USING utf8mb4) AS email,
      CASE WHEN up.employee_id IS NOT NULL THEN 1 ELSE 0 END AS has_profile
    FROM Leadership l
    LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4)
    LEFT JOIN user_profiles up ON CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4)
    WHERE ('${upperTerm}' = 'OUR_LEADERS' AND LOWER(IFNULL(l.Shift, '')) IN ('rts', 'loadout'))
       OR LOWER(l.Name) LIKE LOWER('%${searchTerm}%')
       OR LOWER(l.EmployeeID) LIKE LOWER('${searchTerm}%')
       OR LOWER(l.Title) LIKE LOWER('%${searchTerm}%')

    UNION ALL

    SELECT
      CONVERT('Employee' USING utf8mb4) AS entity_type,
      CONVERT(e.EmployeeID USING utf8mb4) AS identifier,
      CONVERT(e.Name USING utf8mb4) AS title,
      CONVERT(CONCAT('ID: ', IFNULL(e.EmployeeID, 'N/A'), ' &nbsp;|&nbsp; Rank: ', IFNULL(e.Role, 'Associate')) USING utf8mb4) AS preview_details,
      CONVERT(CONCAT(
        'Employee ID: ', IFNULL(e.EmployeeID, 'N/A'),
        '<br>Role / Rank: ', IFNULL(e.Role, 'N/A'),
        '<br>Hire Date: ', IFNULL(CAST(e.HireDate AS CHAR), 'N/A'),
        '<br>Skills/Experience: ', IFNULL(e.Skills, 'N/A'),
        '<br>History: ', IFNULL(e.History, 'N/A'),
        '<br>Schedule: ', IFNULL(e.Schedule, 'N/A'),
        '<br>Shift: ', IFNULL(e.Shift, 'N/A'),
        '<br>Direct Manager: ', IFNULL(e.ManagerID, 'N/A')
      ) USING utf8mb4) AS details,
      CONVERT(COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), 'placeholder_employee.jpg') USING utf8mb4) AS image_url,
      CAST(NULL AS CHAR) AS email,
      CASE WHEN up.employee_id IS NOT NULL THEN 1 ELSE 0 END AS has_profile
    FROM Employees e
    LEFT JOIN Leadership l ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4)
    LEFT JOIN user_profiles up ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4)
    WHERE l.EmployeeID IS NULL
      AND (
        ('${upperTerm}' = 'OUR_TEAM' AND LOWER(IFNULL(e.Role, '')) LIKE '%t1%')
        OR LOWER(e.Name) LIKE LOWER('%${searchTerm}%')
        OR LOWER(e.EmployeeID) LIKE LOWER('${searchTerm}%')
        OR LOWER(e.Role) LIKE LOWER('%${searchTerm}%')
      );
  `.trim();
}

function buildAssociateProfileSql(rawTargetId: string): string {
  const targetId = String(rawTargetId || 'xmelinqu')
    .trim()
    .replace(/'/g, "''");

  return `
    SELECT
      COALESCE(up.employee_id, e.EmployeeID, l.EmployeeID, '${targetId}') AS employee_id,
      COALESCE(
        NULLIF(TRIM(up.preferred_name), ''),
        NULLIF(TRIM(au.Name), ''),
        SUBSTRING_INDEX(NULLIF(TRIM(e.Name), ''), ' ', 1),
        SUBSTRING_INDEX(NULLIF(TRIM(l.Name), ''), ' ', 1),
        '${targetId}'
      ) AS display_name,
      up.preferred_name,
      COALESCE(NULLIF(TRIM(up.title), ''), NULLIF(TRIM(l.Title), ''), NULLIF(TRIM(e.Role), ''), 'RTS Team Member') AS title,
      COALESCE(NULLIF(TRIM(up.department), ''), NULLIF(TRIM(l.Shift), ''), NULLIF(TRIM(e.Shift), ''), 'RTS') AS department,
      up.pronouns,
      up.status_message,
      up.bio,
      up.skills,
      up.trainings,
      up.shift_history,
      COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), 'placeholder_employee.jpg') AS avatar_url,
      up.banner_url,
      up.card_theme,
      e.HireDate AS hire_date
    FROM (SELECT '${targetId}' AS target_id) req
    LEFT JOIN user_profiles up ON CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
    LEFT JOIN app_users au ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
    LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
    LEFT JOIN Leadership l ON CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4);
  `.trim();
}

function buildQuotes(displayName: string): string[] {
  return [
    '"Are you feeling stressed and overwhelmed?"',
    '"Buy XRP!!"',
    `"Are you ok? ${displayName}... You ok?"`,
    '"Go to G. ...Which cluster - A?? Go to G, please. ...Which cluster - H?? I said G, as in George. ...Copy, heading to Charlie."',
    '"Team, good afternoon..."',
    '"Whole Foods is here!"',
    '"I\'m not even sure if birds are real. No, I\'m serious..."',
    '"RTS stands for Ready to Sit, right?"',
    '"The RTS app is virtually open."',
    '"Collateral (noun) - an asset pledged as security for a loan; (adjective) - secondary, indirect, or side-by-side"',
    '"We\'re being radio butt-dialed..."',
    '"Sweedom!"',
    '"Cluster E is virtualized! (Mel screams in the distance)"',
    '"I don\'t have an ego -Charlene"',
    '"I don\'t do cats!"',
    '"How\'s bags on C? .....You mean the cluster you\'re in with me?"',
  ];
}

function getInitialSettings(): AppSettingsState {
  try {
    const raw = window.localStorage.getItem('ll_settings');
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppSettingsState>;
      return {
        enableTeamChat:
          typeof parsed.enableTeamChat === 'boolean'
            ? parsed.enableTeamChat
            : true,
        requireFaceId:
          typeof parsed.requireFaceId === 'boolean'
            ? parsed.requireFaceId
            : false,
        lightMode:
          typeof parsed.lightMode === 'boolean' ? parsed.lightMode : false,
        gameSoundEffects:
          typeof parsed.gameSoundEffects === 'boolean'
            ? parsed.gameSoundEffects
            : true,
        phoneVibration:
          typeof parsed.phoneVibration === 'boolean'
            ? parsed.phoneVibration
            : true,
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    enableTeamChat: true,
    requireFaceId: false,
    lightMode: false,
    gameSoundEffects: true,
    phoneVibration: true,
  };
}

function getInitialSessionUser(): AccountUser | null {
  try {
    const sessionRaw = window.localStorage.getItem('launchpad_session');
    if (sessionRaw) {
      const session = JSON.parse(sessionRaw) as StoredSession;
      if (
        session?.employeeID &&
        (!session.expiresAt || session.expiresAt > Date.now())
      ) {
        return {
          employeeId: session.employeeID,
          firstName: session.name || session.employeeID,
          username: session.username || session.name || session.employeeID,
          email: session.email || '',
          photoUrl: session.photoURL || '',
        };
      }
    }
    const raw = window.localStorage.getItem('ll_current_user');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AccountUser;
    return parsed?.firstName || parsed?.username || parsed?.employeeId
      ? parsed
      : null;
  } catch {
    return null;
  }
}

function base64UrlToUint8Array(base64Url: string): Uint8Array {
  const padding = '='.repeat((4 - (base64Url.length % 4)) % 4);
  const base64 = (base64Url + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  return Uint8Array.from(rawData, (c) => c.charCodeAt(0));
}

export function App() {
  const [lang, setLang] = useState<LangCode>(() => {
    const saved =
      typeof window !== 'undefined'
        ? window.localStorage.getItem('ll_lang') ||
          window.localStorage.getItem('app_lang')
        : null;
    return (saved as LangCode) || 'en';
  });

  const [displayNameMode, setDisplayNameMode] = useState<DisplayNameMode>(() => {
    const saved =
      typeof window !== 'undefined'
        ? window.localStorage.getItem('ll_display_name_mode')
        : null;
    return saved === 'username' ? 'username' : 'firstName';
  });

  const [settings, setSettings] = useState<AppSettingsState>(getInitialSettings);

  // Enable global skittering roach gag across all screens/modals
  useSkitteringRoach(true);

  const [activeTab, setActiveTab] = useState<MainTabId>('directory');
  const [footerTab, setFooterTab] = useState<FooterNavTab>('home');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [quoteIndex, setQuoteIndex] = useState<number>(() => {
    const quotes = buildQuotes('Mel');
    return new Date().getMinutes() % quotes.length;
  });

  const [dbSearchResults, setDbSearchResults] = useState<LiveSearchResult[]>([]);
  const [isSearchingDb, setIsSearchingDb] = useState<boolean>(false);
  const [dbSearchError, setDbSearchError] = useState<string | null>(null);
  const [expandedResultId, setExpandedResultId] = useState<string | null>(null);

  // Random DB Query state for Database Modal
  const [selectedRandomTableKey, setSelectedRandomTableKey] = useState<string>('vehicles');
  const [randomQueryLabel, setRandomQueryLabel] = useState<string>('Vehicles');
  const [randomQuerySql, setRandomQuerySql] = useState<string>('');
  const [randomQueryRows, setRandomQueryRows] = useState<Record<string, unknown>[]>([]);
  const [randomQueryError, setRandomQueryError] = useState<string | null>(null);
  const [isRunningRandomQuery, setIsRunningRandomQuery] = useState<boolean>(false);
  const [isRandomQueryExpanded, setIsRandomQueryExpanded] = useState<boolean>(true);

  // Mini-game states
  const [debriefStep, setDebriefStep] = useState<number>(0);
  const [debriefScore, setDebriefScore] = useState<number>(0);
  const [debriefFeedback, setDebriefFeedback] = useState<string | null>(null);

  const [safariScore, setSafariScore] = useState<number>(0);
  const [spottedIds, setSpottedIds] = useState<string[]>([]);

  const [swaPalletsSorted, setSwaPalletsSorted] = useState<number>(0);
  const [swaTargetZone, setSwaTargetZone] = useState<'SWA' | 'MISSORT'>('SWA');

  const [tetrisClears, setTetrisClears] = useState<number>(0);
  const [tetrisNotes, setTetrisNotes] = useState<string>(
    'Reminder: Tetris is a noun/game, not a verb for cramming oversize boxes!'
  );

  // Gallery & RTS Team Chat modals
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatTab, setChatTab] = useState<'GROUP' | 'DM'>('GROUP');
  const [teammates, setTeammates] = useState<RosterEmployeeOption[]>([]);
  const [activeDMUser, setActiveDMUser] = useState<string>('');
  const [groupChatFeed, setGroupChatFeed] = useState<DbChatMessageRow[]>([]);
  const [privateChatFeed, setPrivateChatFeed] = useState<DbChatMessageRow[]>([]);
  const [chatInput, setChatInput] = useState<string>('');
  const [showChatFilePicker, setShowChatFilePicker] = useState<boolean>(false);
  const [chatFile, setChatFile] = useState<File | null>(null);
  const [isSendingChat, setIsSendingChat] = useState<boolean>(false);
  const [isTranslatingChat, setIsTranslatingChat] = useState<boolean>(false);
  const [chatTranslations, setChatTranslations] = useState<
    Record<string, { text: string; lang: string }>
  >({});
  const [currentUserRole, setCurrentUserRole] = useState<string>('');
  const [trustedPaIds, setTrustedPaIds] = useState<string[]>([]);
  const chatFileInputRef = useRef<HTMLInputElement | null>(null);

  // Notifications state
  const [notifications, setNotifications] = useState<NotificationRow[]>([]);
  const [isLoadingNotifications, setIsLoadingNotifications] = useState<boolean>(false);
  const [notificationError, setNotificationError] = useState<string | null>(null);
  const [broadcastTitle, setBroadcastTitle] = useState<string>('');
  const [broadcastBody, setBroadcastBody] = useState<string>('');
  const [isSendingBroadcast, setIsSendingBroadcast] = useState<boolean>(false);
  const [isUpdatingNotifications, setIsUpdatingNotifications] = useState<boolean>(false);
  const [notifTranslations, setNotifTranslations] = useState<
    Record<number, { title: string; body: string }>
  >({});
  const [translatingNotifId, setTranslatingNotifId] = useState<number | null>(null);

  // Associate Profile modal state
  const [associateProfile, setAssociateProfile] =
    useState<AssociateProfileData | null>(null);
  const [selectedProfileId, setSelectedProfileId] = useState<string>('xmelinqu');
  const [isLoadingProfile, setIsLoadingProfile] = useState<boolean>(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [isAssociateProfileOpen, setIsAssociateProfileOpen] =
    useState<boolean>(false);

  // Customization & status controls inside modalViewProfile
  const [showCustomizeDrawer, setShowCustomizeDrawer] = useState<boolean>(false);
  const [statusInput, setStatusInput] = useState<string>('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState<boolean>(false);
  const [profileBannerMessage, setProfileBannerMessage] = useState<string | null>(
    null
  );
  const [selectedThemeKey, setSelectedThemeKey] =
    useState<ProfileThemeKey>('amber');
  const [selectedBannerUrl, setSelectedBannerUrl] = useState<string>('');
  const [bannerFileBase64, setBannerFileBase64] = useState<string>('');
  const [bannerFileName, setBannerFileName] = useState<string>('');
  const [isUploadingBanner, setIsUploadingBanner] = useState<boolean>(false);
  const [unsplashQuery, setUnsplashQuery] = useState<string>('');
  const [unsplashResults, setUnsplashResults] = useState<UnsplashPhotoOption[]>(
    []
  );
  const [isSearchingUnsplash, setIsSearchingUnsplash] =
    useState<boolean>(false);

  // modalProfile editor state
  const [isProfileEditorOpen, setIsProfileEditorOpen] =
    useState<boolean>(false);
  const [editorAlert, setEditorAlert] = useState<{
    type: 'success' | 'warning' | 'error';
    message: string;
  } | null>(null);
  const [isSavingPhotoOnly, setIsSavingPhotoOnly] = useState<boolean>(false);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState<boolean>(false);

  const [photoFileBase64, setPhotoFileBase64] = useState<string>('');
  const [photoFileName, setPhotoFileName] = useState<string>('');
  const [preferredNameInput, setPreferredNameInput] = useState<string>('');
  const [pronounsValue, setPronounsValue] = useState<string>('clear');
  const [otherPronounsInput, setOtherPronounsInput] = useState<string>('');
  const [hireDateInput, setHireDateInput] = useState<string>('');
  const [selectedHistoryKeys, setSelectedHistoryKeys] = useState<string[]>([]);
  const [otherHistoryInput, setOtherHistoryInput] = useState<string>('');
  const [selectedTrainingKeys, setSelectedTrainingKeys] = useState<string[]>([]);
  const [otherTrainingInput, setOtherTrainingInput] = useState<string>('');
  const [selectedSkillKeys, setSelectedSkillKeys] = useState<string[]>([]);
  const [otherSkillInput, setOtherSkillInput] = useState<string>('');
  const [bioStoryInput, setBioStoryInput] = useState<string>('');

  // Login / Create Account / Verify Email / Forgot Password / Set New PIN modal state
  const [currentUser, setCurrentUser] = useState<AccountUser | null>(
    getInitialSessionUser
  );
  const [toastMessage, setToastMessage] = useState<{
    type: 'success' | 'warning' | 'error';
    text: string;
  } | null>(null);

  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');

  // Log In tab fields
  const [loginEmployeeId, setLoginEmployeeId] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [showLoginPassword, setShowLoginPassword] = useState<boolean>(false);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [isBiometricLoggingIn, setIsBiometricLoggingIn] =
    useState<boolean>(false);

  // Create Account tab fields
  const [regEmployeeId, setRegEmployeeId] = useState<string>('');
  const [regPassword, setRegPassword] = useState<string>('');
  const [regConfirmPassword, setRegConfirmPassword] = useState<string>('');
  const [regFirstName, setRegFirstName] = useState<string>('');
  const [regEmail, setRegEmail] = useState<string>('');
  const [regUsername, setRegUsername] = useState<string>('');
  const [isRegistering, setIsRegistering] = useState<boolean>(false);

  // Email verification modal state
  const [isVerifyEmailOpen, setIsVerifyEmailOpen] = useState<boolean>(false);
  const [generatedCodeState, setGeneratedCodeState] = useState<string>('');
  const [pendingVerifyEmpId, setPendingVerifyEmpId] = useState<string>('');
  const [pendingVerifyEmail, setPendingVerifyEmail] = useState<string>('');
  const [pendingVerifyName, setPendingVerifyName] = useState<string>('');
  const [pendingVerifyUsername, setPendingVerifyUsername] = useState<string>('');
  const [verificationCodeInput, setVerificationCodeInput] = useState<string>('');
  const [isVerifyingEmail, setIsVerifyingEmail] = useState<boolean>(false);
  const [isResendingCode, setIsResendingCode] = useState<boolean>(false);

  // Forgot Password & Set New PIN modal state
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] =
    useState<boolean>(false);
  const [resetEmailInput, setResetEmailInput] = useState<string>('');
  const [resetEmailState, setResetEmailState] = useState<string>('');
  const [resetCodeState, setResetCodeState] = useState<string>('');
  const [isSendingResetCode, setIsSendingResetCode] = useState<boolean>(false);

  const [isSetNewPinOpen, setIsSetNewPinOpen] = useState<boolean>(false);
  const [resetCodeEntry, setResetCodeEntry] = useState<string>('');
  const [newPinInput, setNewPinInput] = useState<string>('');
  const [confirmNewPinInput, setConfirmNewPinInput] = useState<string>('');
  const [isSavingNewPin, setIsSavingNewPin] = useState<boolean>(false);

  // Modals
  const [isNavMenuOpen, setIsNavMenuOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isManageAccountOpen, setIsManageAccountOpen] =
    useState<boolean>(false);
  const [isRtsGamesOpen, setIsRtsGamesOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState<boolean>(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState<boolean>(false);
  const [activeInfoModal, setActiveInfoModal] = useState<ActiveInfoModal>(null);

  const [dbStats] = useState<DbPreviewStats>({});
  const [proxyOperational, setProxyOperational] = useState<boolean>(true);

  const palette = useMemo(
    () => getThemePalette(Boolean(settings.lightMode)),
    [settings.lightMode]
  );

  const activeActorId = useMemo(
    () =>
      String(currentUser?.employeeId || '')
        .trim()
        .toLowerCase(),
    [currentUser?.employeeId]
  );

  const isAdminUser = useMemo(
    () => ADMIN_EMPLOYEE_IDS.includes(activeActorId),
    [activeActorId]
  );

  // Only logged-in T1 employees and the 3 trusted PAs (matched by exact EmployeeID from Employees)
  const hasChatAccess = useMemo(() => {
    if (!activeActorId) return false;
    const isTrustedPa = trustedPaIds.includes(activeActorId);
    const normalizedRole = currentUserRole.trim().toUpperCase();
    const isT1 =
      normalizedRole === 'T1' ||
      normalizedRole.includes('TIER 1') ||
      normalizedRole === 'ASSOCIATE';
    return isT1 || isTrustedPa;
  }, [activeActorId, currentUserRole, trustedPaIds]);

  const unreadNotifCount = useMemo(
    () =>
      notifications.filter(
        (n) => n.is_unread === 1 || n.is_unread === true
      ).length,
    [notifications]
  );

  const showToast = useCallback(
    (type: 'success' | 'warning' | 'error', text: string) => {
      setToastMessage({ type, text });
    },
    []
  );

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    window.localStorage.setItem('app_lang', lang);
    window.localStorage.setItem('ll_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    window.localStorage.setItem('ll_display_name_mode', displayNameMode);
  }, [displayNameMode]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      settings.lightMode ? 'light' : 'dark'
    );
  }, [settings.lightMode]);

  // Hide only orphaned floating elements outside <footer> while keeping footer controls intact
  useEffect(() => {
    const pruneStrayCornerControls = () => {
      const candidates = Array.from(
        document.querySelectorAll('body > div:not(#root)')
      );
      for (const el of candidates) {
        if (el.closest('footer')) continue;
        const style = window.getComputedStyle(el);
        if (style.position !== 'fixed') continue;
        const rect = el.getBoundingClientRect();
        const isBottomLeft =
          rect.bottom >= window.innerHeight - 90 && rect.left < 240;
        const text = (el.textContent || '').trim();
        if (
          isBottomLeft &&
          (text === 'Download the App' ||
            text === 'Attributions & Licenses' ||
            (rect.width <= 72 && rect.height <= 72))
        ) {
          (el as HTMLElement).style.display = 'none';
        }
      }
    };

    pruneStrayCornerControls();
    const observer = new MutationObserver(pruneStrayCornerControls);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!currentUser?.employeeId) return;
    const bumpSession = () => {
      try {
        const raw = window.localStorage.getItem('launchpad_session');
        if (!raw) return;
        const parsed = JSON.parse(raw) as StoredSession;
        if (parsed?.employeeID) {
          parsed.expiresAt = Date.now() + SESSION_TTL_MS;
          window.localStorage.setItem('launchpad_session', JSON.stringify(parsed));
        }
      } catch {
        // ignore storage errors
      }
    };
    window.addEventListener('pointerdown', bumpSession, { passive: true });
    window.addEventListener('keydown', bumpSession, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', bumpSession);
      window.removeEventListener('keydown', bumpSession);
    };
  }, [currentUser?.employeeId]);

  const activeHeaderName = useMemo(() => {
    if (!currentUser) return null;
    if (displayNameMode === 'username') {
      return (
        currentUser.username ||
        currentUser.firstName ||
        currentUser.employeeId ||
        null
      );
    }
    return (
      currentUser.firstName ||
      currentUser.username ||
      currentUser.employeeId ||
      null
    );
  }, [currentUser, displayNameMode]);

  const displayName = useMemo(() => {
    if (!currentUser) return 'Mel';
    const raw =
      displayNameMode === 'username'
        ? currentUser.username || currentUser.firstName || 'Mel'
        : currentUser.firstName || currentUser.username || 'Mel';
    return String(raw).trim().split(' ')[0] || 'Mel';
  }, [currentUser, displayNameMode]);

  const quotes = useMemo(() => buildQuotes(displayName), [displayName]);
  const activeQuote = quotes[quoteIndex % quotes.length] || quotes[0];

  const t = dictionary[lang] || dictionary.en;
  const dictExtra = getDictionary(lang) as unknown as Record<string, string>;
  const trimmedQuery = searchTerm.trim();

  const openFeedbackMailto = (contextLabel?: string) => {
    const actor =
      currentUser?.employeeId || currentUser?.username || 'Guest';
    const subject = encodeURIComponent(
      `RTS App Feedback (${actor})${contextLabel ? ` - ${contextLabel}` : ''}`
    );
    window.open(`mailto:${FEEDBACK_EMAIL}?subject=${subject}`, '_blank');
  };

  const runSqlStatement = useCallback(async (statement: string) => {
    const res = await fetch(PROXY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ statement }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.details || data?.error || `HTTP ${res.status}`);
    }
    return Array.isArray(data)
      ? data
      : Array.isArray(data?.rows)
        ? data.rows
        : Array.isArray(data?.data)
          ? data.data
          : [];
  }, []);

  // Resolve exact EmployeeIDs for Talha, Ashif, and Richard + current user's Role from Employees
  useEffect(() => {
    let active = true;
    const loadRosterAccess = async () => {
      try {
        const paSql = `
          SELECT LOWER(TRIM(EmployeeID)) AS emp_id
          FROM Employees
          WHERE TRIM(COALESCE(EmployeeID, '')) != ''
            AND (
              LOWER(TRIM(Name)) LIKE 'talha%'
              OR LOWER(TRIM(Name)) LIKE 'ashif%'
              OR LOWER(TRIM(Name)) LIKE 'richard%'
              OR LOWER(TRIM(EmployeeID)) IN (${TRUSTED_PA_FIRST_NAMES.map((n) => `'${n}'`).join(', ')})
            );
        `;
        const paRows = (await runSqlStatement(paSql)) as Record<string, unknown>[];
        if (active) {
          const ids = paRows
            .map((r) => String(r.emp_id || '').trim().toLowerCase())
            .filter(Boolean);
          setTrustedPaIds(Array.from(new Set(ids)));
        }

        if (activeActorId) {
          const safeActor = activeActorId.replace(/'/g, "''");
          const roleSql = `
            SELECT Role
            FROM Employees
            WHERE LOWER(TRIM(EmployeeID)) = '${safeActor}'
            LIMIT 1;
          `;
          const roleRows = (await runSqlStatement(roleSql)) as Record<string, unknown>[];
          if (active) {
            setCurrentUserRole(String(roleRows[0]?.Role || ''));
          }
        } else if (active) {
          setCurrentUserRole('');
        }
      } catch (err) {
        console.warn('Roster role/PA lookup skipped/failed:', err);
      }
    };
    void loadRosterAccess();
    return () => {
      active = false;
    };
  }, [activeActorId, runSqlStatement]);

  const fetchTeammatesRoster = useCallback(async () => {
    try {
      const rows = (await runSqlStatement(`
        SELECT EmployeeID, Name, Role
        FROM Employees
        WHERE TRIM(COALESCE(EmployeeID, '')) != ''
          AND (
            UPPER(TRIM(COALESCE(Role, ''))) IN ('T1', 'TIER 1', 'TIER-1', 'ASSOCIATE')
            OR LOWER(TRIM(COALESCE(Role, ''))) LIKE '%t1%'
            OR LOWER(TRIM(COALESCE(Name, ''))) LIKE 'talha%'
            OR LOWER(TRIM(COALESCE(Name, ''))) LIKE 'ashif%'
            OR LOWER(TRIM(COALESCE(Name, ''))) LIKE 'richard%'
            OR LOWER(TRIM(COALESCE(EmployeeID, ''))) IN ('talha', 'ashif', 'richard')
          )
        ORDER BY Name ASC;
      `)) as RosterEmployeeOption[];
      setTeammates(
        rows.filter((emp) => isAllowedDmRecipient(emp, trustedPaIds))
      );
    } catch (err) {
      console.error('Failed to load teammates roster:', err);
    }
  }, [runSqlStatement, trustedPaIds]);

  const fetchGroupMessagesList = useCallback(async () => {
    try {
      const rows = (await runSqlStatement(`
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
      `)) as DbChatMessageRow[];
      setGroupChatFeed(rows);
      return rows;
    } catch (err) {
      console.error('Failed to load group messages:', err);
      return [];
    }
  }, [runSqlStatement]);

  const fetchPrivateMessagesList = useCallback(
    async (targetDmId?: string) => {
      const me = activeActorId.replace(/'/g, "''");
      const them = String(targetDmId || activeDMUser || '')
        .trim()
        .toLowerCase()
        .replace(/'/g, "''");

      if (!me || !them) {
        const emptyRows = (await runSqlStatement(
          'SELECT id, sender_id, \'\' AS sender_name, \'\' AS avatar_url, receiver_id, message, \'\' AS msg_time FROM private_messages WHERE 1=0;'
        )) as DbChatMessageRow[];
        setPrivateChatFeed(emptyRows);
        return emptyRows;
      }

      try {
        const rows = (await runSqlStatement(`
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
        `)) as DbChatMessageRow[];
        setPrivateChatFeed(rows);
        return rows;
      } catch (err) {
        console.error('Failed to load private messages:', err);
        return [];
      }
    },
    [activeActorId, activeDMUser, runSqlStatement]
  );

  const fetchNotifications = useCallback(async () => {
    const safeActor = (activeActorId || 'xmelinqu').replace(/'/g, "''");
    setIsLoadingNotifications(true);
    setNotificationError(null);

    try {
      const sql = `
        SELECT
          n.notification_id,
          n.type,
          n.title,
          n.body,
          n.reference_type,
          n.reference_id,
          n.actor_employee_id,
          n.created_at,
          COALESCE(u.preferred_name, e.Name, u.full_name, n.actor_employee_id, 'System') AS actor_name,
          CASE
            WHEN n.is_read = 1 THEN 0
            WHEN n.target_employee_id = 'ALL' THEN (
              n.created_at > COALESCE(
                (SELECT last_seen_announcements FROM user_profiles WHERE LOWER(employee_id) = '${safeActor}' LIMIT 1),
                '2020-01-01 00:00:00'
              )
            )
            ELSE 1
          END AS is_unread
        FROM notifications n
        LEFT JOIN user_profiles u ON LOWER(n.actor_employee_id) = LOWER(u.employee_id)
        LEFT JOIN Employees e ON LOWER(n.actor_employee_id) = LOWER(e.EmployeeID)
        WHERE LOWER(n.target_employee_id) = '${safeActor}'
           OR n.target_employee_id = 'ALL'
        ORDER BY n.created_at DESC
        LIMIT 30;
      `;
      const rows = await runSqlStatement(sql);
      setNotifications(rows as NotificationRow[]);
      setProxyOperational(true);
    } catch (err) {
      setNotificationError(
        err instanceof Error ? err.message : 'Unable to load notifications'
      );
    } finally {
      setIsLoadingNotifications(false);
    }
  }, [activeActorId, runSqlStatement]);

  // App-start bootstrap: group messages, private messages, notifications, and teammates
  useEffect(() => {
    void fetchGroupMessagesList();
    void fetchPrivateMessagesList();
    void fetchNotifications();
    void fetchTeammatesRoster();
  }, [
    fetchGroupMessagesList,
    fetchPrivateMessagesList,
    fetchNotifications,
    fetchTeammatesRoster,
  ]);

  // 10-second polling for Group Chat while chat modal is open on GROUP tab
  useEffect(() => {
    if (!isChatOpen || !hasChatAccess || !settings.enableTeamChat || chatTab !== 'GROUP') {
      return;
    }

    const timer = window.setInterval(async () => {
      try {
        const fresh = await fetchGroupMessagesList();
        setGroupChatFeed((prev) => {
          if (
            fresh.length !== prev.length ||
            (fresh[0] && prev[0] && fresh[0].id !== prev[0].id) ||
            (fresh[fresh.length - 1] &&
              prev[prev.length - 1] &&
              fresh[fresh.length - 1].id !== prev[prev.length - 1].id)
          ) {
            return fresh;
          }
          return prev;
        });
      } catch (err) {
        console.error('Group chat polling error:', err);
      }
    }, 10000);

    return () => window.clearInterval(timer);
  }, [isChatOpen, hasChatAccess, settings.enableTeamChat, chatTab, fetchGroupMessagesList]);

  const handleSendAdminBroadcast = async () => {
    if (!isAdminUser) {
      showToast('warning', 'Admin broadcast is restricted to admin accounts.');
      return;
    }
    const title = broadcastTitle.trim();
    const body = broadcastBody.trim();
    if (!title && !body) {
      showToast('warning', 'Enter a broadcast title or message first.');
      return;
    }

    setIsSendingBroadcast(true);
    try {
      const safeActor = (activeActorId || 'xmelinqu').replace(/'/g, "''");
      const safeTitle = title.replace(/'/g, "''");
      const safeBody = body.replace(/'/g, "''");
      await runSqlStatement(`
        INSERT INTO notifications (target_employee_id, actor_employee_id, type, title, body, reference_type, reference_id)
        VALUES ('ALL', '${safeActor}', 'announcement', '${safeTitle}', '${safeBody}', 'system', 0);
      `);
      setBroadcastTitle('');
      setBroadcastBody('');
      await fetchNotifications();
      showToast('success', 'Broadcast posted to all users!');
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Failed to send broadcast'
      );
    } finally {
      setIsSendingBroadcast(false);
    }
  };

  const handleMarkSingleNotificationRead = async (notificationId: number) => {
    if (!notificationId) return;
    setIsUpdatingNotifications(true);
    try {
      await runSqlStatement(
        `UPDATE notifications SET is_read = 1 WHERE notification_id = ${Number(notificationId)};`
      );
      await fetchNotifications();
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Could not mark notification read'
      );
    } finally {
      setIsUpdatingNotifications(false);
    }
  };

  const handleDeleteSingleNotification = async (notificationId: number) => {
    if (!notificationId) return;
    setIsUpdatingNotifications(true);
    try {
      await runSqlStatement(
        `DELETE FROM notifications WHERE notification_id = ${Number(notificationId)};`
      );
      await fetchNotifications();
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Could not delete notification'
      );
    } finally {
      setIsUpdatingNotifications(false);
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    const safeActor = (activeActorId || 'xmelinqu').replace(/'/g, "''");
    setIsUpdatingNotifications(true);
    try {
      await runSqlStatement(
        `UPDATE notifications SET is_read = 1 WHERE LOWER(target_employee_id) = '${safeActor}' AND is_read = 0;`
      );
      await runSqlStatement(`
        UPDATE user_profiles
        SET last_seen_announcements = NOW()
        WHERE LOWER(employee_id) = '${safeActor}';
      `).catch(() => undefined);
      await fetchNotifications();
      showToast('success', 'Marked notifications as read.');
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Failed to mark all as read'
      );
    } finally {
      setIsUpdatingNotifications(false);
    }
  };

  const handleClearAllNotifications = async () => {
    const safeActor = (activeActorId || 'xmelinqu').replace(/'/g, "''");
    const allClause = isAdminUser ? " OR target_employee_id = 'ALL'" : '';
    setIsUpdatingNotifications(true);
    try {
      await runSqlStatement(
        `DELETE FROM notifications WHERE LOWER(target_employee_id) = '${safeActor}'${allClause};`
      );
      await fetchNotifications();
      showToast('success', 'Notifications cleared.');
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Failed to clear notifications'
      );
    } finally {
      setIsUpdatingNotifications(false);
    }
  };

  const translateWithMyMemory = async (text: string, targetLang: string) => {
    if (!text) return '';
    const srcLang = targetLang === 'en' ? 'es' : 'en';
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${srcLang}|${encodeURIComponent(targetLang)}`
    );
    const data = await res.json();
    return data?.responseData?.translatedText || text;
  };

  const handleTranslateNotificationRow = async (
    e: React.MouseEvent,
    notif: NotificationRow
  ) => {
    e.stopPropagation();
    const id = notif.notification_id;
    if (!id || lang === 'en') return;

    if (notifTranslations[id]) {
      const next = { ...notifTranslations };
      delete next[id];
      setNotifTranslations(next);
      return;
    }

    setTranslatingNotifId(id);
    try {
      const [tTitle, tBody] = await Promise.all([
        notif.title ? translateWithMyMemory(notif.title, lang) : Promise.resolve(''),
        notif.body ? translateWithMyMemory(notif.body, lang) : Promise.resolve(''),
      ]);
      setNotifTranslations((prev) => ({
        ...prev,
        [id]: { title: tTitle, body: tBody },
      }));
    } catch (err) {
      console.error('Notification translate error:', err);
    } finally {
      setTranslatingNotifId(null);
    }
  };

  const handleNotificationRowClick = async (row: NotificationRow) => {
    const isUnread = row.is_unread === 1 || row.is_unread === true;
    if (isUnread && row.reference_type !== 'system') {
      await runSqlStatement(
        `UPDATE notifications SET is_read = 1 WHERE notification_id = ${Number(row.notification_id)};`
      ).catch(() => undefined);
      await fetchNotifications();
    }

    setIsNotificationsOpen(false);

    if (row.reference_type === 'post') {
      setActiveTab('info');
      showToast('info' as 'success', `Opening post #${row.reference_id || ''}`);
    } else if (row.reference_type === 'dm') {
      if (!settings.enableTeamChat) {
        showToast('warning', 'Team Chat is turned off in Settings.');
        return;
      }
      const senderId = String(row.actor_employee_id || '')
        .trim()
        .toLowerCase();
      setChatTab('DM');
      if (senderId) {
        setActiveDMUser(senderId);
        void fetchPrivateMessagesList(senderId);
      }
      setIsChatOpen(true);
    } else if (row.reference_type === 'group_chat') {
      if (!settings.enableTeamChat) {
        showToast('warning', 'Team Chat is turned off in Settings.');
        return;
      }
      setChatTab('GROUP');
      void fetchGroupMessagesList();
      setIsChatOpen(true);
    }
  };

  // --- RTS TEAM CHAT HANDLERS ---

  const playSendAudio = () => {
    if (!settings.gameSoundEffects) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const audioCtx = new AudioCtx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, audioCtx.currentTime + 0.08);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.08);
      osc.stop(audioCtx.currentTime + 0.08);
    } catch {
      // ignore audio context restrictions
    }
  };

  const handleChatTabSwitch = async (nextTab: 'GROUP' | 'DM') => {
    setChatTab(nextTab);
    setChatTranslations({});
    if (nextTab === 'DM') {
      await fetchTeammatesRoster();
      if (activeDMUser) {
        await fetchPrivateMessagesList(activeDMUser);
      } else {
        setPrivateChatFeed([]);
      }
    } else {
      await fetchGroupMessagesList();
    }
  };

  const handleSelectDMTeammate = async (empId: string) => {
    setActiveDMUser(empId);
    setChatTranslations({});
    await fetchPrivateMessagesList(empId);
  };

  const handleClearPrivateConversation = async () => {
    if (!activeActorId || !activeDMUser) return;
    const me = activeActorId.replace(/'/g, "''");
    const them = activeDMUser.trim().toLowerCase().replace(/'/g, "''");
    await runSqlStatement(`
      DELETE FROM private_messages
      WHERE (LOWER(TRIM(sender_id)) = '${me}' AND LOWER(TRIM(receiver_id)) = '${them}')
         OR (LOWER(TRIM(sender_id)) = '${them}' AND LOWER(TRIM(receiver_id)) = '${me}');
    `);
    await fetchPrivateMessagesList(activeDMUser);
  };

  const handleTranslateChatMessages = async () => {
    const isDM = chatTab === 'DM';
    const msgs = isDM ? privateChatFeed : groupChatFeed;
    const incoming = msgs.filter((m) => {
      const sid = String(m.sender_id || '').trim().toLowerCase();
      return sid !== activeActorId && m.message && !/<img\b/i.test(m.message);
    });
    if (incoming.length === 0) return;

    const lastIncoming = incoming[incoming.length - 1];
    const sampleKey =
      (isDM ? 'dm_' : 'grp_') +
      (lastIncoming.id || lastIncoming.message.slice(0, 20));

    if (chatTranslations[sampleKey]?.lang === lang) {
      setChatTranslations({});
      return;
    }

    setIsTranslatingChat(true);
    try {
      const nextCache = { ...chatTranslations };
      await Promise.all(
        incoming.slice(-10).map(async (m) => {
          const key = (isDM ? 'dm_' : 'grp_') + (m.id || m.message.slice(0, 20));
          if (nextCache[key]?.lang === lang) return;
          const tr = await translateWithMyMemory(m.message, lang);
          if (tr) nextCache[key] = { text: tr, lang };
        })
      );
      setChatTranslations(nextCache);
    } finally {
      setIsTranslatingChat(false);
    }
  };

  const handleUnsendMyLastMessage = async () => {
    if (!activeActorId) return;
    const isDM = chatTab === 'DM';
    const currentList = isDM
      ? await fetchPrivateMessagesList(activeDMUser)
      : await fetchGroupMessagesList();

    const myLastMsg = currentList
      .slice()
      .reverse()
      .find((m) => String(m.sender_id || '').trim().toLowerCase() === activeActorId);

    if (!myLastMsg?.id) {
      showToast('warning', 'No recent message found in active thread.');
      return;
    }

    const table = isDM ? 'private_messages' : 'group_messages';
    await runSqlStatement(`DELETE FROM ${table} WHERE id = ${Number(myLastMsg.id)};`);

    if (isDM) {
      await fetchPrivateMessagesList(activeDMUser);
    } else {
      await fetchGroupMessagesList();
    }
  };

  const handleDispatchChatMessage = async () => {
    if (!activeActorId || !hasChatAccess || isSendingChat) return;
    const isDM = chatTab === 'DM';
    const rawText = chatInput.trim();
    if (!rawText && !chatFile) return;

    setIsSendingChat(true);
    try {
      let uploadedUrl = '';
      if (chatFile) {
        const reader = new FileReader();
        const dataUri = await new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(String(reader.result || ''));
          reader.onerror = () => reject(new Error('Could not read selected file'));
          reader.readAsDataURL(chatFile);
        });

        const res = await fetch(CLOUDINARY_UPLOAD_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            file: dataUri,
            upload_preset: CLOUDINARY_UPLOAD_PRESET,
          }),
        });
        const uploadJson = await res.json();
        uploadedUrl = String(
          uploadJson?.secure_url || uploadJson?.data?.secure_url || ''
        );
        if (!res.ok || !uploadedUrl) {
          showToast('error', 'Could not get image URL from Cloudinary.');
          return;
        }
      }

      const escapedText = rawText
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      const imgHtml = uploadedUrl
        ? `<img src="${uploadedUrl}" style="max-width:100%; max-height:190px; border-radius:8px; display:block;${
            escapedText ? ' margin-bottom:6px;' : ''
          }" />`
        : '';
      const finalMessage = `${imgHtml}${escapedText}`;

      playSendAudio();

      const safeSenderId = activeActorId.replace(/'/g, "''");
      const safeSenderName = String(
        currentUser?.firstName || currentUser?.username || 'RTS Associate'
      )
        .trim()
        .replace(/'/g, "''");
      const safeMsg = finalMessage.trim().replace(/'/g, "''");
      const safePreview = rawText.slice(0, 100).replace(/'/g, "''");

      if (isDM) {
        const safeRecipient = String(activeDMUser || '')
          .trim()
          .toLowerCase()
          .replace(/'/g, "''");
        if (!safeRecipient) return;

        await runSqlStatement(`
          INSERT INTO private_messages (sender_id, receiver_id, message)
          VALUES ('${safeSenderId}', '${safeRecipient}', '${safeMsg}');
        `);

        if (safeRecipient !== safeSenderId) {
          await runSqlStatement(`
            INSERT INTO notifications (target_employee_id, actor_employee_id, type, title, body, reference_type, reference_id)
            VALUES ('${safeRecipient}', '${safeSenderId}', 'dm', 'New private message', '${safePreview || 'Attachment'}', 'dm', 0);
          `).catch(() => undefined);
        }

        await fetchPrivateMessagesList(activeDMUser);
      } else {
        await runSqlStatement(`
          INSERT INTO group_messages (sender_id, sender_name, message)
          VALUES ('${safeSenderId}', '${safeSenderName}', '${safeMsg}');
        `);

        if (rawText.includes('@')) {
          const safeLower = rawText.toLowerCase().replace(/'/g, "''");
          await runSqlStatement(`
            INSERT INTO notifications (target_employee_id, actor_employee_id, type, title, body, reference_type, reference_id)
            SELECT DISTINCT
              LOWER(u.employee_id),
              '${safeSenderId}',
              'mention',
              'You were mentioned in group chat',
              '${safePreview}',
              'group_chat',
              0
            FROM user_profiles u
            WHERE LOWER(u.employee_id) != '${safeSenderId}'
              AND (
                '${safeLower}' LIKE CONCAT('%@', LOWER(u.employee_id), '%')
                OR (
                  u.preferred_name IS NOT NULL
                  AND u.preferred_name != ''
                  AND '${safeLower}' LIKE CONCAT('%@', LOWER(REPLACE(u.preferred_name, ' ', '')), '%')
                )
              );
          `).catch(() => undefined);
        }

        await fetchGroupMessagesList();
      }

      setChatInput('');
      setChatFile(null);
      setShowChatFilePicker(false);
      if (chatFileInputRef.current) chatFileInputRef.current.value = '';
    } catch (err) {
      console.error('Dispatch chat error:', err);
      showToast('error', 'Failed to send chat message.');
    } finally {
      setIsSendingChat(false);
    }
  };

  const runRandomDbQuery = useCallback(
    async (tableKey?: string, randomPick = false) => {
      const pick = randomPick
        ? RANDOM_DB_QUERIES[Math.floor(Math.random() * RANDOM_DB_QUERIES.length)] ||
          RANDOM_DB_QUERIES[0]
        : RANDOM_DB_QUERIES.find((q) => q.key === (tableKey || selectedRandomTableKey)) ||
          RANDOM_DB_QUERIES[0];

      setSelectedRandomTableKey(pick.key);
      setRandomQueryLabel(pick.label);
      setRandomQuerySql(pick.sql);
      setRandomQueryError(null);
      setIsRunningRandomQuery(true);
      setIsRandomQueryExpanded(true);

      try {
        const rows = await runSqlStatement(pick.sql);
        setRandomQueryRows(rows as Record<string, unknown>[]);
        setProxyOperational(true);
      } catch (err) {
        setRandomQueryRows([]);
        setRandomQueryError(
          err instanceof Error ? err.message : 'Unable to run query'
        );
      } finally {
        setIsRunningRandomQuery(false);
      }
    },
    [runSqlStatement, selectedRandomTableKey]
  );

  const saveSettings = useCallback(
    async (
      nextSettings: AppSettingsState,
      nextLang: LangCode = lang,
      nextDisplayNameMode: DisplayNameMode = displayNameMode,
      notify = false
    ) => {
      setSettings(nextSettings);
      setLang(nextLang);
      setDisplayNameMode(nextDisplayNameMode);

      try {
        window.localStorage.setItem('ll_settings', JSON.stringify(nextSettings));
        window.localStorage.setItem('ll_lang', nextLang);
        window.localStorage.setItem('app_lang', nextLang);
        window.localStorage.setItem('ll_display_name_mode', nextDisplayNameMode);
      } catch {
        // ignore storage errors
      }

      const empId = String(currentUser?.employeeId || '').trim();
      if (empId) {
        const safeEmpId = empId.replace(/'/g, "''");
        const safeLang = String(nextLang).replace(/'/g, "''");
        const safeTheme = nextSettings.lightMode ? 'light' : 'dark';
        const bioFlag = nextSettings.requireFaceId ? 1 : 0;

        try {
          await runSqlStatement(`
            UPDATE app_users
            SET preferred_lang = '${safeLang}',
                biometrics_enabled = ${bioFlag}
            WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeEmpId}'));
          `);
        } catch (err) {
          console.warn('TiDB app_users settings sync skipped/failed:', err);
        }

        try {
          await runSqlStatement(`
            INSERT INTO user_profiles (employee_id, email, card_theme)
            SELECT
              '${safeEmpId}',
              COALESCE(
                (SELECT NULLIF(TRIM(Email), '') FROM app_users WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeEmpId}')) USING utf8mb4) LIMIT 1),
                ''
              ),
              '${safeTheme}'
            ON DUPLICATE KEY UPDATE
              card_theme = '${safeTheme}';
          `);
        } catch (err) {
          console.warn('TiDB user_profiles theme sync skipped/failed:', err);
        }
      }

      if (notify) {
        showToast('success', 'Settings saved.');
      }
    },
    [currentUser?.employeeId, displayNameMode, lang, runSqlStatement, showToast]
  );

  const unwrapRows = (raw: unknown): Record<string, unknown>[] => {
    if (Array.isArray(raw)) return raw as Record<string, unknown>[];
    if (raw && typeof raw === 'object') {
      const obj = raw as Record<string, unknown>;
      if (Array.isArray(obj.data)) return obj.data as Record<string, unknown>[];
      if (
        obj.data &&
        typeof obj.data === 'object' &&
        Array.isArray((obj.data as Record<string, unknown>).data)
      ) {
        return (obj.data as Record<string, unknown>).data as Record<
          string,
          unknown
        >[];
      }
      for (const key of Object.keys(obj)) {
        if (Array.isArray(obj[key])) {
          return obj[key] as Record<string, unknown>[];
        }
      }
      if (obj.EmployeeID) return [obj];
    }
    return [];
  };

  const persistSessionUser = (
    row: Record<string, unknown>,
    fallbackEmpId: string
  ) => {
    const empId = String(row.EmployeeID || fallbackEmpId).trim();
    const rawName = String(
      row.real_name || row.preferred_name || row.Name || empId
    ).trim();
    const workName = rawName.split(/\s+/)[0] || empId;
    const handle = String(row.Username || workName).trim();
    const photoURL = String(row.PhotoURL || '').trim();
    const email = String(row.email || row.Email || '').trim();

    const sessionData: StoredSession = {
      employeeID: empId,
      name: workName,
      username: handle,
      photoURL,
      email,
      expiresAt: Date.now() + SESSION_TTL_MS,
    };

    window.localStorage.setItem(
      'launchpad_session',
      JSON.stringify(sessionData)
    );

    const accountUser: AccountUser = {
      employeeId: empId,
      firstName: workName,
      username: handle,
      email,
      photoUrl: photoURL,
    };
    setCurrentUser(accountUser);
    window.localStorage.setItem('ll_current_user', JSON.stringify(accountUser));

    const greetingName =
      displayNameMode === 'username' ? handle || workName : workName;
    return { workName, greetingName, empId };
  };

  const syncUserPatchToStorage = (patch: Partial<AccountUser>) => {
    setCurrentUser((prev) => {
      const next = prev ? { ...prev, ...patch } : null;
      if (next) {
        window.localStorage.setItem('ll_current_user', JSON.stringify(next));
        try {
          const rawSession = window.localStorage.getItem('launchpad_session');
          if (rawSession) {
            const parsed = JSON.parse(rawSession) as StoredSession;
            window.localStorage.setItem(
              'launchpad_session',
              JSON.stringify({
                ...parsed,
                name: next.firstName || parsed.name,
                username: next.username || parsed.username,
                email: next.email ?? parsed.email,
              })
            );
          }
        } catch {
          // ignore storage parse error
        }
      }
      return next;
    });
  };

  const sendVerificationCodeEmail = async (
    to: string,
    code: string,
    name = 'RTS Team Member'
  ) => {
    const res = await fetch(SEND_EMAIL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, code, name }),
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
  };

  const handleLoginSubmit = async () => {
    const empId = loginEmployeeId.trim();
    const pass = loginPassword.trim();

    if (!empId || !pass) {
      showToast('warning', 'Please enter your Employee ID and Password.');
      return;
    }

    setIsLoggingIn(true);
    try {
      const safeId = empId.replace(/'/g, "''");
      const safePass = pass.replace(/'/g, "''");

      const sql = `
        SELECT
          au.EmployeeID,
          COALESCE(
            NULLIF(TRIM(up.preferred_name), ''),
            CASE
              WHEN NULLIF(TRIM(au.Name), '') IS NOT NULL
               AND LOWER(TRIM(au.Name)) != LOWER(TRIM(au.EmployeeID))
              THEN TRIM(au.Name)
              ELSE NULL
            END,
            NULLIF(TRIM(e.Name), ''),
            NULLIF(TRIM(l.Name), ''),
            au.EmployeeID
          ) AS real_name,
          COALESCE(
            NULLIF(TRIM(au.Username), ''),
            NULLIF(TRIM(up.preferred_name), ''),
            au.EmployeeID
          ) AS Username,
          au.email AS email,
          COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), '') AS PhotoURL
        FROM app_users au
        LEFT JOIN Employees e
          ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4)
        LEFT JOIN Leadership l
          ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4)
        LEFT JOIN user_profiles up
          ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4)
        WHERE CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeId}')) USING utf8mb4)
          AND au.password_hash = '${safePass}'
        LIMIT 1;
      `;
      const rawRes = await runSqlStatement(sql);
      const userList = unwrapRows(rawRes);
      const user = userList.length > 0 ? userList[0] : null;

      if (!user || !user.EmployeeID) {
        showToast('error', 'Invalid Employee ID or Password.');
        return;
      }

      const { greetingName } = persistSessionUser(user, empId);
      setLoginPassword('');
      setIsLoginModalOpen(false);
      showToast('success', `Welcome back, ${greetingName}!`);
    } catch (err) {
      console.error('Login Execution Error:', err);
      const detail = err instanceof Error ? err.message : '';
      showToast(
        'error',
        detail ? `Auth error: ${detail}` : 'Authentication service unavailable.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLoginWithBiometrics = async () => {
    if (!window.PublicKeyCredential) {
      showToast(
        'error',
        dictExtra.bioUnsupported || 'Biometrics not supported on this device.'
      );
      return;
    }

    const rawInput = (
      loginEmployeeId ||
      window.localStorage.getItem('last_bio_empId') ||
      ''
    ).trim();
    const empId = rawInput.toLowerCase();

    if (!empId) {
      showToast(
        'warning',
        dictExtra.bioEnterEmpId ||
          'Please enter your Employee ID first to use Face ID.'
      );
      return;
    }

    const storedCredId = window.localStorage.getItem(`bio_cred_${empId}`);
    if (!storedCredId) {
      showToast(
        'warning',
        dictExtra.bioNotFound ||
          'No Face ID found on this device for that Employee ID. Sign in with PIN and enable it in Account Settings.'
      );
      return;
    }

    setIsBiometricLoggingIn(true);
    try {
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);

      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge,
          allowCredentials: [
            {
              id: base64UrlToUint8Array(storedCredId),
              type: 'public-key',
            },
          ],
          userVerification: 'required',
          timeout: 60000,
        },
      });

      if (assertion) {
        window.localStorage.setItem('last_bio_empId', empId);
        const safeId = empId.replace(/'/g, "''");
        const sql = `
          SELECT
            au.EmployeeID,
            COALESCE(
              NULLIF(TRIM(up.preferred_name), ''),
              CASE
                WHEN NULLIF(TRIM(au.Name), '') IS NOT NULL
                 AND LOWER(TRIM(au.Name)) != LOWER(TRIM(au.EmployeeID))
                THEN TRIM(au.Name)
                ELSE NULL
              END,
              NULLIF(TRIM(e.Name), ''),
              NULLIF(TRIM(l.Name), ''),
              au.EmployeeID
            ) AS real_name,
            COALESCE(
              NULLIF(TRIM(au.Username), ''),
              NULLIF(TRIM(up.preferred_name), ''),
              au.EmployeeID
            ) AS Username,
            au.email AS email,
            COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), '') AS PhotoURL
          FROM app_users au
          LEFT JOIN Employees e
            ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4)
          LEFT JOIN Leadership l
            ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4)
          LEFT JOIN user_profiles up
            ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4)
          WHERE CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeId}')) USING utf8mb4)
          LIMIT 1;
        `;
        const rawRes = await runSqlStatement(sql);
        const rows = unwrapRows(rawRes);
        const user = rows.length > 0 ? rows[0] : null;

        if (user && user.EmployeeID) {
          const { greetingName } = persistSessionUser(user, empId);
          setLoginPassword('');
          setIsLoginModalOpen(false);
          showToast('success', `Welcome back, ${greetingName}!`);
        } else {
          showToast(
            'error',
            dictExtra.bioProfileError ||
              'Could not load user profile after Face ID check.'
          );
        }
      }
    } catch (err) {
      console.error('Face ID login error:', err);
      showToast(
        'error',
        dictExtra.bioFailed || 'Face ID authentication failed or canceled.'
      );
    } finally {
      setIsBiometricLoggingIn(false);
    }
  };

  const handleSendResetCode = async () => {
    const email = resetEmailInput.trim();

    if (!email) {
      showToast('warning', 'Please enter your registered email address.');
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    setResetEmailState(email);
    setResetCodeState(code);
    setIsSendingResetCode(true);

    try {
      await sendVerificationCodeEmail(email, code, 'RTS Team Member');
      showToast('success', 'Verification code sent to your email!');
      setIsForgotPasswordOpen(false);
      setResetCodeEntry('');
      setNewPinInput('');
      setConfirmNewPinInput('');
      setIsSetNewPinOpen(true);
    } catch (err) {
      console.error('Email send failed:', err);
      showToast('error', 'Failed to send reset code.');
    } finally {
      setIsSendingResetCode(false);
    }
  };

  const handleSaveNewPin = async () => {
    const email = resetEmailState.trim();
    const newPin = newPinInput.trim();

    if (!resetCodeEntry.trim() || resetCodeEntry.trim() !== resetCodeState) {
      showToast('error', 'Invalid verification code.');
      return;
    }
    if (!email || !newPin) {
      await runSqlStatement('SELECT 1 WHERE 1=0;');
      showToast('warning', 'Please enter a valid email and new PIN.');
      return;
    }
    if (newPin.length < 4) {
      showToast('warning', 'PIN / Passcode must be at least 4 characters.');
      return;
    }
    if (newPin !== confirmNewPinInput.trim()) {
      showToast('error', 'Passwords do not match!');
      return;
    }

    setIsSavingNewPin(true);
    try {
      const safeEmail = email.replace(/'/g, "''");
      const safePin = newPin.replace(/'/g, "''");
      const sql = `
        UPDATE app_users
        SET password_hash = '${safePin}'
        WHERE LOWER(TRIM(email)) = LOWER(TRIM('${safeEmail}'));
      `;
      await runSqlStatement(sql);
      setIsSetNewPinOpen(false);
      setIsLoginModalOpen(true);
      setAuthTab('login');
      showToast('success', 'Password / PIN updated! Please log in.');
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Failed to update password/PIN'
      );
    } finally {
      setIsSavingNewPin(false);
    }
  };

  const handleRegisterSubmit = async () => {
    const pass = regPassword.trim();
    const confirm = regConfirmPassword.trim();
    const empId = regEmployeeId.trim();
    const email = regEmail.trim().toLowerCase();
    const firstName = regFirstName.trim();
    const handle = regUsername.trim();

    if (!empId || !email || !pass) {
      showToast('error', 'Please fill in Employee ID, Email, and Password.');
      return;
    }

    if (pass !== confirm) {
      showToast('error', 'Passwords do not match!');
      return;
    }

    if (handle && !/^[a-zA-Z0-9_ -]{2,20}$/.test(handle)) {
      showToast('warning', '2-20 characters max (no special characters)');
      return;
    }

    setIsRegistering(true);
    try {
      const safeId = empId.replace(/'/g, "''");
      const safePass = pass.replace(/'/g, "''");
      const safeEmail = email.replace(/'/g, "''");
      const safeName = (firstName || empId).replace(/'/g, "''");
      const safeUsername = (
        handle ||
        safeName.split(/\s+/)[0] ||
        empId
      ).replace(/'/g, "''");

      const existingRows = unwrapRows(
        await runSqlStatement(
          `SELECT EmployeeID FROM app_users WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeId}')) LIMIT 1;`
        )
      );
      if (existingRows.length > 0) {
        showToast(
          'error',
          `An account with Employee ID "${empId}" already exists. Please log in instead.`
        );
        return;
      }

      const code = String(Math.floor(100000 + Math.random() * 900000));
      const safeCode = code.replace(/'/g, "''");

      await runSqlStatement(`
        INSERT INTO app_users (EmployeeID, Name, Username, email, password_hash, verification_code, is_verified)
        VALUES ('${safeId}', '${safeName}', '${safeUsername}', '${safeEmail}', '${safePass}', '${safeCode}', 0);
      `);

      setGeneratedCodeState(code);
      setPendingVerifyEmpId(empId);
      setPendingVerifyEmail(email);
      setPendingVerifyName(firstName || empId);
      setPendingVerifyUsername(handle || firstName || empId);
      setVerificationCodeInput('');

      await sendVerificationCodeEmail(email, code, firstName || 'RTS Team Member');

      setIsLoginModalOpen(false);
      setIsVerifyEmailOpen(true);
      showToast('success', 'Verification code sent! Check your email.');
    } catch (err) {
      console.error('Registration failed:', err);
      showToast(
        'error',
        err instanceof Error ? err.message : 'Unable to create account'
      );
    } finally {
      setIsRegistering(false);
    }
  };

  const handleResendVerificationCode = async () => {
    const targetEmail = (pendingVerifyEmail || regEmail || '').trim();
    const targetEmpId = (pendingVerifyEmpId || regEmployeeId || '').trim();
    if (!targetEmail || !targetEmpId) {
      showToast('warning', 'Missing email or Employee ID to resend code.');
      return;
    }

    setIsResendingCode(true);
    try {
      const newCode = String(Math.floor(100000 + Math.random() * 900000));
      const safeCode = newCode.replace(/'/g, "''");
      const safeId = targetEmpId.replace(/'/g, "''");

      await runSqlStatement(`
        UPDATE app_users
        SET verification_code = '${safeCode}'
        WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeId}'));
      `);

      setGeneratedCodeState(newCode);
      await sendVerificationCodeEmail(
        targetEmail,
        newCode,
        pendingVerifyName || 'RTS Team Member'
      );
      showToast('success', 'A new verification code has been sent to your email.');
    } catch (err) {
      console.error('Resend code error:', err);
      showToast('error', 'Failed to resend verification code.');
    } finally {
      setIsResendingCode(false);
    }
  };

  const handleVerifyEmail = async () => {
    const MASTER_KEY = '999999';
    const enteredCode = verificationCodeInput.trim();
    const empId = (pendingVerifyEmpId || regEmployeeId || '').trim();
    const actualCode = String(generatedCodeState || '');

    if (!enteredCode) {
      showToast('error', 'Please enter your verification code.');
      return;
    }

    if (enteredCode !== actualCode && enteredCode !== MASTER_KEY) {
      showToast(
        'error',
        'Invalid code. Please try again or use supervisor key.'
      );
      return;
    }

    setIsVerifyingEmail(true);
    try {
      const safeId = empId.replace(/'/g, "''");

      await runSqlStatement(`
        UPDATE app_users
        SET is_verified = 1
        WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeId}'));
      `);

      const rows = unwrapRows(
        await runSqlStatement(`
          SELECT EmployeeID, Name, Username, email, is_verified
          FROM app_users
          WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeId}'))
          LIMIT 1;
        `)
      );
      const dbUser = rows[0] || {};
      const resolvedName = String(
        pendingVerifyName || dbUser.Name || empId || 'RTS Team Member'
      ).trim();
      const resolvedUsername = String(
        pendingVerifyUsername ||
          dbUser.Username ||
          resolvedName.split(/\s+/)[0] ||
          empId
      ).trim();

      const { greetingName } = persistSessionUser(
        {
          EmployeeID: dbUser.EmployeeID || empId,
          real_name: resolvedName,
          Username: resolvedUsername,
          email: dbUser.email || pendingVerifyEmail,
        },
        empId
      );

      setRegPassword('');
      setRegConfirmPassword('');
      setVerificationCodeInput('');
      setIsVerifyEmailOpen(false);
      setIsLoginModalOpen(false);
      showToast('success', `Account verified! Welcome, ${greetingName}!`);
    } catch (err) {
      console.error('Email verification error:', err);
      showToast('error', 'Could not complete email verification.');
    } finally {
      setIsVerifyingEmail(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    window.localStorage.removeItem('ll_current_user');
    window.localStorage.removeItem('launchpad_session');
    setIsLoginModalOpen(false);
    showToast('success', 'You are now logged out');
  };

  const fetchAssociateProfile = async (
    targetEmployeeId: string,
    openModal = true
  ) => {
    const empId = String(
      targetEmployeeId || currentUser?.employeeId || 'xmelinqu'
    ).trim();
    setSelectedProfileId(empId);
    setIsLoadingProfile(true);
    setProfileError(null);
    setProfileBannerMessage(null);
    if (openModal) {
      setIsAssociateProfileOpen(true);
    }

    try {
      const sql = buildAssociateProfileSql(empId);
      const rows = await runSqlStatement(sql);
      const row = (rows[0] || {}) as Record<string, unknown>;

      const dbTheme = String(row.card_theme || '').trim().toLowerCase();
      const validTheme: ProfileThemeKey =
        dbTheme === 'neon' ||
        dbTheme === 'purple' ||
        dbTheme === 'emerald' ||
        dbTheme === 'amber'
          ? dbTheme
          : 'amber';

      const dbBanner =
        row.banner_url && String(row.banner_url).trim() !== ''
          ? String(row.banner_url).trim()
          : '';

      const mappedProfile: AssociateProfileData = {
        employee_id: String(row.employee_id || empId),
        display_name: String(row.display_name || empId),
        preferred_name: row.preferred_name ? String(row.preferred_name) : null,
        title: String(row.title || 'RTS Team Member'),
        department: String(row.department || 'RTS'),
        pronouns: row.pronouns ? String(row.pronouns) : null,
        status_message: row.status_message ? String(row.status_message) : null,
        bio: row.bio ? String(row.bio) : null,
        skills: row.skills ? String(row.skills) : null,
        trainings: row.trainings ? String(row.trainings) : null,
        shift_history: row.shift_history ? String(row.shift_history) : null,
        avatar_url: resolveAvatarUrl(
          row.avatar_url || 'placeholder_employee.jpg'
        ),
        banner_url: dbBanner || null,
        card_theme: validTheme,
        hire_date: row.hire_date ? String(row.hire_date) : null,
      };

      setAssociateProfile(mappedProfile);
      setSelectedThemeKey(validTheme);
      setSelectedBannerUrl(dbBanner);
      setStatusInput(mappedProfile.status_message || '');
      return mappedProfile;
    } catch (err) {
      setProfileError(
        err instanceof Error ? err.message : 'Unable to load associate profile'
      );
      return null;
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const handleGetProfile = async (targetEmployeeId?: string) => {
    const targetId = String(
      targetEmployeeId || currentUser?.employeeId || 'xmelinqu'
    ).trim();
    setIsProfileEditorOpen(false);
    await fetchAssociateProfile(targetId, true);
  };

  const handleUpdateStatusOnly = async () => {
    const empId = String(
      currentUser?.employeeId ||
        currentUser?.username ||
        associateProfile?.employee_id ||
        ''
    )
      .trim()
      .replace(/'/g, "''");
    if (!empId) return;

    const newStatus = statusInput.trim().replace(/'/g, "''");
    setIsUpdatingStatus(true);
    setProfileBannerMessage(null);

    try {
      const sql = `
        INSERT INTO user_profiles (employee_id, email, status_message)
        SELECT
          '${empId}',
          COALESCE(
            (SELECT NULLIF(TRIM(Email), '') FROM app_users WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4) LIMIT 1),
            (SELECT NULLIF(TRIM(Email), '') FROM Leadership WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4) LIMIT 1),
            ''
          ),
          '${newStatus}'
        ON DUPLICATE KEY UPDATE
          status_message = '${newStatus}';
      `;
      await runSqlStatement(sql);
      await fetchAssociateProfile(empId, true);
      setProfileBannerMessage('Status updated!');
    } catch (err) {
      setProfileBannerMessage(
        err instanceof Error ? err.message : 'Failed to update status'
      );
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleSearchUnsplashBanners = async (queryOverride?: string) => {
    const q = (queryOverride ?? unsplashQuery).trim();
    if (!q) return;
    setIsSearchingUnsplash(true);
    setProfileBannerMessage(null);

    try {
      const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&per_page=8&orientation=landscape`;
      const res = await fetch(url, {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.errors?.[0] || `Unsplash HTTP ${res.status}`);
      }
      const results = Array.isArray(data?.results) ? data.results : [];
      setUnsplashResults(
        results.map((item: Record<string, unknown>) => {
          const urls = (item.urls || {}) as Record<string, unknown>;
          return {
            id: String(item.id || Math.random()),
            thumb: String(urls.small || urls.regular || ''),
            full: String(urls.regular || urls.full || ''),
            alt: String(item.alt_description || q),
          };
        })
      );
    } catch (err) {
      setProfileBannerMessage(
        err instanceof Error ? err.message : 'Unable to search Unsplash'
      );
    } finally {
      setIsSearchingUnsplash(false);
    }
  };

  const persistBannerUrlToDb = async (
    empId: string,
    bannerUrl: string | null
  ) => {
    const safeEmpId = empId.trim().replace(/'/g, "''");
    const safeBanner =
      bannerUrl && bannerUrl.trim() !== ''
        ? `'${bannerUrl.trim().replace(/'/g, "''")}'`
        : 'NULL';
    const sql = `
      INSERT INTO user_profiles (employee_id, email, banner_url)
      SELECT
        '${safeEmpId}',
        COALESCE(
          (SELECT NULLIF(TRIM(Email), '') FROM app_users WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeEmpId}')) USING utf8mb4) LIMIT 1),
          (SELECT NULLIF(TRIM(Email), '') FROM Leadership WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeEmpId}')) USING utf8mb4) LIMIT 1),
          ''
        ),
        ${safeBanner}
      ON DUPLICATE KEY UPDATE
        banner_url = ${safeBanner};
    `;
    await runSqlStatement(sql);
  };

  const handleUploadCustomBanner = async () => {
    const empId = String(
      currentUser?.employeeId ||
        currentUser?.username ||
        associateProfile?.employee_id ||
        'xmelinqu'
    ).trim();

    setIsUploadingBanner(true);
    setProfileBannerMessage(null);

    try {
      let finalUrl = selectedBannerUrl.trim();

      if (bannerFileBase64) {
        const filePayload = bannerFileBase64.startsWith('data:')
          ? bannerFileBase64
          : `data:image/jpeg;base64,${bannerFileBase64}`;

        const res = await fetch(CLOUDINARY_UPLOAD_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            file: filePayload,
            upload_preset: CLOUDINARY_UPLOAD_PRESET,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data?.secure_url) {
          throw new Error(data?.error?.message || 'Banner upload failed');
        }
        finalUrl = String(data.secure_url);
        setSelectedBannerUrl(finalUrl);
        setBannerFileBase64('');
        setBannerFileName('');
      }

      if (!finalUrl) {
        throw new Error(
          'Select a banner image file or pick an Unsplash banner first.'
        );
      }

      await persistBannerUrlToDb(empId, finalUrl);
      await fetchAssociateProfile(empId, true);
      setProfileBannerMessage('Banner updated!');
    } catch (err) {
      setProfileBannerMessage(
        err instanceof Error ? err.message : 'Failed to update banner'
      );
    } finally {
      setIsUploadingBanner(false);
    }
  };

  const handleResetBanner = async () => {
    const empId = String(
      currentUser?.employeeId ||
        currentUser?.username ||
        associateProfile?.employee_id ||
        'xmelinqu'
    ).trim();

    setIsUploadingBanner(true);
    setProfileBannerMessage(null);
    setSelectedBannerUrl('');
    setBannerFileBase64('');
    setBannerFileName('');

    try {
      const safeEmpId = empId.replace(/'/g, "''");
      const sql = `UPDATE user_profiles SET banner_url = NULL WHERE LOWER(employee_id) = LOWER('${safeEmpId}');`;
      await runSqlStatement(sql);
      await fetchAssociateProfile(empId, true);
      setProfileBannerMessage('Banner reset to default!');
    } catch (err) {
      setProfileBannerMessage(
        err instanceof Error ? err.message : 'Failed to reset banner'
      );
    } finally {
      setIsUploadingBanner(false);
    }
  };

  const handlePrefillAndOpenEditor = async () => {
    const targetId = String(
      associateProfile?.employee_id ||
        currentUser?.employeeId ||
        currentUser?.username ||
        selectedProfileId ||
        'xmelinqu'
    ).trim();

    const latest =
      (await fetchAssociateProfile(targetId, false)) ||
      associateProfile ||
      ({} as Partial<AssociateProfileData>);

    await new Promise((r) => setTimeout(r, 150));

    const rawP = String(latest.pronouns || '').trim();
    const mappedPronoun = !rawP
      ? 'clear'
      : REV_PRONOUNS[rawP] ||
        (rawP.toLowerCase() === "i'd rather not" ? 'clear' : 'other');

    const rawDbHire = String(latest.hire_date || '').trim().slice(0, 10);

    setEditorAlert(null);
    setPhotoFileBase64('');
    setPhotoFileName('');
    setPreferredNameInput(
      String(latest.preferred_name || latest.display_name || '')
    );
    setPronounsValue(mappedPronoun);
    setOtherPronounsInput(mappedPronoun === 'other' ? rawP : '');
    setHireDateInput(/^\d{4}-\d{2}-\d{2}$/.test(rawDbHire) ? rawDbHire : '');
    setSelectedHistoryKeys(mapToKeys(latest.shift_history || null, REV_HISTORY));
    setOtherHistoryInput(
      extractCustomValues(latest.shift_history || null, REV_HISTORY)
    );
    setSelectedTrainingKeys(mapToKeys(latest.trainings || null, REV_TRAININGS));
    setOtherTrainingInput(
      extractCustomValues(latest.trainings || null, REV_TRAININGS)
    );
    setSelectedSkillKeys(mapToKeys(latest.skills || null, REV_SKILLS));
    setOtherSkillInput(extractCustomValues(latest.skills || null, REV_SKILLS));
    setBioStoryInput(String(latest.bio || ''));

    setIsProfileEditorOpen(true);
  };

  const uploadToCloudinaryOrBase64 = async (
    rawData: string
  ): Promise<string> => {
    const dataUri = rawData.startsWith('data:')
      ? rawData
      : `data:image/jpeg;base64,${rawData}`;

    try {
      const res = await fetch(CLOUDINARY_UPLOAD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file: dataUri,
          upload_preset: CLOUDINARY_UPLOAD_PRESET,
        }),
      });
      const json = await res.json();
      const cloudUrl = json?.secure_url || json?.data?.secure_url || '';
      if (res.ok && cloudUrl) {
        return String(cloudUrl);
      }
    } catch (e) {
      console.warn('Cloudinary upload failed, falling back to Base64:', e);
    }

    return dataUri;
  };

  const handleSaveProfilePhotoOnly = async () => {
    const empId = String(
      currentUser?.employeeId ||
        currentUser?.username ||
        associateProfile?.employee_id ||
        ''
    )
      .trim()
      .replace(/'/g, "''");

    if (!empId || !photoFileBase64) {
      setEditorAlert({
        type: 'warning',
        message: 'Please choose a photo first.',
      });
      return;
    }

    setIsSavingPhotoOnly(true);
    setEditorAlert(null);

    try {
      const photoVal = await uploadToCloudinaryOrBase64(photoFileBase64);
      if (!photoVal) {
        setEditorAlert({
          type: 'warning',
          message: 'Could not read the selected photo file.',
        });
        return;
      }

      const cleanPhoto = photoVal.trim().replace(/'/g, "''");
      const sql = `
        INSERT INTO user_profiles (employee_id, email, avatar_url)
        SELECT
          '${empId}',
          COALESCE(
            (SELECT NULLIF(TRIM(Email), '') FROM app_users WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4) LIMIT 1),
            (SELECT NULLIF(TRIM(Email), '') FROM Leadership WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4) LIMIT 1),
            ''
          ),
          '${cleanPhoto}'
        ON DUPLICATE KEY UPDATE
          email = IF(VALUES(email) != '', VALUES(email), email),
          avatar_url = '${cleanPhoto}';
      `;

      await runSqlStatement(sql);

      const empPhotoSql = `
        UPDATE Employees
        SET PhotoURL = '${cleanPhoto}'
        WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4);
      `;
      await runSqlStatement(empPhotoSql);

      setPhotoFileBase64('');
      setPhotoFileName('');
      setIsProfileEditorOpen(false);
      await fetchAssociateProfile(empId, true);
      setProfileBannerMessage('Profile photo updated!');
    } catch (err) {
      setEditorAlert({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Failed to update profile photo',
      });
    } finally {
      setIsSavingPhotoOnly(false);
    }
  };

  const handleUpdateProfile = async () => {
    const empId = String(
      currentUser?.employeeId ||
        currentUser?.username ||
        associateProfile?.employee_id ||
        'xmelinqu'
    )
      .trim()
      .replace(/'/g, "''");

    setIsUpdatingProfile(true);
    setEditorAlert(null);

    try {
      const pronouns = (
        pronounsValue === 'clear'
          ? ''
          : pronounsValue === 'other'
            ? otherPronounsInput.trim()
            : PRONOUN_MAP[pronounsValue] || pronounsValue
      ).replace(/'/g, "''");

      const histRes = resolveMulti(
        selectedHistoryKeys,
        HISTORY_MAP,
        otherHistoryInput.trim()
      );
      const trainRes = resolveMulti(
        selectedTrainingKeys,
        TRAINING_MAP,
        otherTrainingInput.trim()
      );
      const skillRes = resolveMulti(
        selectedSkillKeys,
        SKILL_MAP,
        otherSkillInput.trim()
      );

      const bioText = bioStoryInput.trim().replace(/'/g, "''");
      const prefName = preferredNameInput.trim().replace(/'/g, "''");
      const theme = (selectedThemeKey || '').trim().replace(/'/g, "''");
      const rawHire = hireDateInput.trim().replace(/\//g, '-');
      const cleanHireDate = /^\d{4}-\d{2}-\d{2}/.test(rawHire)
        ? rawHire.slice(0, 10)
        : '';

      let photoUrl = '';
      if (photoFileBase64) {
        const uploaded = await uploadToCloudinaryOrBase64(photoFileBase64);
        photoUrl = uploaded.trim().replace(/'/g, "''");
      }

      const setSkillsSql =
        skillRes.forceClear || skillRes.text !== ''
          ? `'${skillRes.text}'`
          : 'skills';
      const setTrainingsSql =
        trainRes.forceClear || trainRes.text !== ''
          ? `'${trainRes.text}'`
          : 'trainings';
      const setHistorySql =
        histRes.forceClear || histRes.text !== ''
          ? `'${histRes.text}'`
          : 'shift_history';

      const updateSql = `
        INSERT INTO user_profiles
          (employee_id, preferred_name, email, pronouns, bio, skills, trainings, shift_history, avatar_url, card_theme)
        SELECT
          '${empId}',
          '${prefName}',
          COALESCE(
            (SELECT NULLIF(TRIM(Email), '') FROM app_users WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4) LIMIT 1),
            (SELECT NULLIF(TRIM(Email), '') FROM Leadership WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4) LIMIT 1),
            ''
          ),
          '${pronouns}',
          '${bioText}',
          '${skillRes.text}',
          '${trainRes.text}',
          '${histRes.text}',
          '${photoUrl}',
          '${theme || 'amber'}'
        ON DUPLICATE KEY UPDATE
          preferred_name = IF(VALUES(preferred_name) != '', VALUES(preferred_name), preferred_name),
          email = IF(VALUES(email) != '', VALUES(email), email),
          pronouns = '${pronouns}',
          bio = IF(VALUES(bio) != '', VALUES(bio), bio),
          skills = ${setSkillsSql},
          trainings = ${setTrainingsSql},
          shift_history = ${setHistorySql},
          avatar_url = IF(VALUES(avatar_url) != '', VALUES(avatar_url), avatar_url),
          card_theme = IF('${theme}' != '', '${theme}', card_theme);
      `;

      await runSqlStatement(updateSql);

      if (photoUrl) {
        const empPhotoSql = `
          UPDATE Employees
          SET PhotoURL = '${photoUrl}'
          WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4);
        `;
        await runSqlStatement(empPhotoSql);
      }

      if (cleanHireDate) {
        const hireSql = `UPDATE Employees SET HireDate = '${cleanHireDate}' WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4);`;
        await runSqlStatement(hireSql);
      }

      setPhotoFileBase64('');
      setPhotoFileName('');
      setIsProfileEditorOpen(false);
      await fetchAssociateProfile(empId, true);
      setProfileBannerMessage('Profile updated successfully!');
    } catch (err) {
      setEditorAlert({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to update profile',
      });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  useEffect(() => {
    if (trimmedQuery.length < 2) {
      setDbSearchResults([]);
      setDbSearchError(null);
      setIsSearchingDb(false);
      return;
    }

    const timer = window.setTimeout(async () => {
      setIsSearchingDb(true);
      setDbSearchError(null);

      try {
        const sql = buildUnifiedSearchSql(trimmedQuery);
        const rows = await runSqlStatement(sql);

        const mapped: LiveSearchResult[] = rows.map(
          (row: Record<string, unknown>, idx: number) => {
            const entityType = String(row.entity_type || 'Record');
            const identifier = String(row.identifier || idx);
            const title = String(row.title || identifier);
            const previewLines = decodeHtmlLines(row.preview_details);
            const rawDetailLines = decodeHtmlLines(row.details);
            const detailLines =
              entityType === 'Employee' || entityType === 'Leadership'
                ? withTenureLine(rawDetailLines)
                : rawDetailLines;
            const imageUrl = resolveEntityImage(entityType, row.image_url);
            const email =
              entityType === 'Leadership' && row.email
                ? String(row.email).trim()
                : null;
            const hasProfile = Number(row.has_profile || 0) === 1;

            return {
              id: `${entityType}-${identifier}-${idx}`,
              entityType,
              identifier,
              title,
              previewLines,
              detailLines,
              imageUrl,
              email,
              hasProfile,
            };
          }
        );

        setDbSearchResults(mapped);
        setProxyOperational(true);
      } catch (err) {
        setDbSearchResults([]);
        setProxyOperational(false);
        setDbSearchError(
          err instanceof Error ? err.message : 'Unable to reach TiDB proxy'
        );
      } finally {
        setIsSearchingDb(false);
      }
    }, 250);

    return () => window.clearTimeout(timer);
  }, [trimmedQuery, runSqlStatement]);

  const mainTabs: {
    id: MainTabId;
    title: string;
    visible: boolean;
  }[] = [
    { id: 'directory', title: t.tabHome || 'Home', visible: true },
    { id: 'vsa_entry', title: 'VSA', visible: true },
    { id: 'info', title: 'Info Tabs', visible: true },
    { id: 'debrief', title: 'Debrief Dilemma', visible: true },
    { id: 'safari', title: 'DYR7 Safari', visible: true },
    { id: 'belt', title: 'Missorted & Accountable', visible: false },
    { id: 'cart', title: 'SWA is Here!', visible: true },
    { id: 'tetris', title: 'Tetris is Not a Verb!', visible: true },
  ];

  const handleGoHome = () => {
    setActiveTab('directory');
    setFooterTab('home');
  };

  const handleQuickAction = (action: HeaderQuickAction) => {
    switch (action) {
      case 'auth':
        if (currentUser?.employeeId) {
          setLoginEmployeeId(currentUser.employeeId);
        }
        setAuthTab('login');
        setIsLoginModalOpen(true);
        break;
      case 'qr':
        setIsQrModalOpen(true);
        break;
      case 'chat':
        if (!settings.enableTeamChat) {
          showToast('warning', 'Team Chat is turned off in Settings.');
          return;
        }
        void fetchTeammatesRoster();
        if (chatTab === 'DM') {
          void fetchPrivateMessagesList(activeDMUser);
        } else {
          void fetchGroupMessagesList();
        }
        setIsChatOpen(true);
        break;
      case 'gallery':
        setIsGalleryOpen(true);
        break;
      case 'notifications':
        setIsNotificationsOpen(true);
        void fetchNotifications();
        break;
    }
  };

  const handleNavMenuModal = (target: NavMenuModalTarget) => {
    if (target === 'rts_games') setIsRtsGamesOpen(true);
    if (target === 'account') {
      if (currentUser) {
        setIsManageAccountOpen(true);
      } else {
        setAuthTab('login');
        setIsLoginModalOpen(true);
      }
    }
    if (target === 'settings') setIsSettingsOpen(true);
  };

  const activeTheme = PROFILE_THEMES[selectedThemeKey] || PROFILE_THEMES.amber;
  const effectiveBanner =
    selectedBannerUrl.trim() !== ''
      ? selectedBannerUrl.trim()
      : associateProfile?.banner_url &&
          associateProfile.banner_url.trim() !== ''
        ? associateProfile.banner_url.trim()
        : activeTheme.defaultBanner;

  const skillsList = parseBadgeList(associateProfile?.skills);
  const trainingsList = parseBadgeList(associateProfile?.trainings);
  const historyList = parseBadgeList(associateProfile?.shift_history);
  const profileTenureBadge = formatProfileTenureBadge(
    associateProfile?.hire_date
  );

  const editorPreviewPhoto = photoFileBase64
    ? photoFileBase64.startsWith('data:')
      ? photoFileBase64
      : `data:image/jpeg;base64,${photoFileBase64}`
    : associateProfile?.avatar_url || PLACEHOLDER_EMP;

  const regEmailInvalid =
    regEmail.trim().length > 0 &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim());
  const regPasswordMismatch =
    regConfirmPassword.length > 0 && regPassword !== regConfirmPassword;

  const activeScenario =
    DEBRIEF_SCENARIOS[debriefStep % DEBRIEF_SCENARIOS.length];

  const isDM = chatTab === 'DM';
  const activeChatMsgs = isDM ? privateChatFeed : groupChatFeed;
  const hasActiveChatTranslations = Object.keys(chatTranslations).length > 0;

  const chatUiLabels: Record<string, { empty: string; you: string }> = {
    en: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'No private messages yet. Start the conversation!'
          : t.chatEmptyDMSelect || 'Select a teammate above to start a DM.'
        : t.chatEmptyGroup || 'No messages yet. Start the conversation!',
      you: t.chatYou || 'You',
    },
    es: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || '¡No hay mensajes privados aún. Inicia la conversación!'
          : t.chatEmptyDMSelect || 'Selecciona un compañero arriba para iniciar un MD.'
        : t.chatEmptyGroup || '¡No hay mensajes aún. Inicia la conversación!',
      you: t.chatYou || 'Tú',
    },
    fr: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'Pas encore de messages privés. Commencez la conversation !'
          : t.chatEmptyDMSelect || 'Sélectionnez un coéquipier ci-dessus pour démarrer un MP.'
        : t.chatEmptyGroup || 'Pas encore de messages. Commencez la conversation !',
      you: t.chatYou || 'Vous',
    },
    ht: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'Poko gen mesaj prive. Kòmanse konvèsasyon an!'
          : t.chatEmptyDMSelect || 'Chwazi yon koekipye anwo a pou kòmanse yon DM.'
        : t.chatEmptyGroup || 'Poko gen mesaj. Kòmanse konvèsasyon an!',
      you: t.chatYou || 'Ou menm',
    },
    hi: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'अभी तक कोई निजी संदेश नहीं। बातचीत शुरू करें!'
          : t.chatEmptyDMSelect || 'DM शुरू करने के लिए ऊपर किसी साथी को चुनें।'
        : t.chatEmptyGroup || 'अभी तक कोई संदेश नहीं। बातचीत शुरू करें!',
      you: t.chatYou || 'आप',
    },
    ur: {
      empty: isDM
        ? activeDMUser
          ? t.chatEmptyDMNoMsg || 'ابھی تک کوئی نجی پیغام نہیں۔ گفتگو شروع کریں!'
          : t.chatEmptyDMSelect || 'DM شروع کرنے کے لیے اوپر کسی ساتھی کو منتخب کریں۔'
        : t.chatEmptyGroup || 'ابھی تک کوئی پیغام نہیں۔ گفتگو شروع کریں!',
      you: t.chatYou || 'آپ',
    },
  };
  const currentChatLabels = chatUiLabels[lang] || chatUiLabels.en;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: palette.appBg,
        color: palette.textPrimary,
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: 'flex',
        flexDirection: 'column',
        transition: 'background 0.2s ease, color 0.2s ease',
      }}
    >
      {/* Toast Banner */}
      {toastMessage && (
        <div
          role="status"
          style={{
            position: 'fixed',
            top: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 11000,
            padding: '10px 16px',
            borderRadius: 10,
            fontWeight: 700,
            fontSize: '0.84rem',
            boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
            backgroundColor:
              toastMessage.type === 'success'
                ? '#14532d'
                : toastMessage.type === 'warning'
                  ? '#713f12'
                  : '#7f1d1d',
            border: `1px solid ${
              toastMessage.type === 'success'
                ? '#22c55e'
                : toastMessage.type === 'warning'
                  ? '#eab308'
                  : '#f87171'
            }`,
            color: '#f8fafc',
            maxWidth: '90vw',
            textAlign: 'center',
          }}
        >
          {toastMessage.text}
        </div>
      )}

      {/* Single Header + Tab Strip */}
      <AppHeader
        lang={lang}
        userName={activeHeaderName}
        isOnline={proxyOperational}
        unreadNotifications={unreadNotifCount}
        activeNavId={activeTab}
        navItems={mainTabs
          .filter((tab) => tab.visible)
          .map((tab) => ({ id: tab.id, label: tab.title }))}
        onSelectNav={(id) => {
          setActiveTab(id as MainTabId);
          if (id === 'directory') setFooterTab('home');
        }}
        onToggleMenu={() => setIsNavMenuOpen(true)}
        onQuickAction={handleQuickAction}
      />

      <main
        style={{
          flex: 1,
          width: '100%',
          maxWidth: 740,
          margin: '0 auto',
          padding: '14px 12px 24px',
        }}
      >
        {/* Home / Directory Tab */}
        {activeTab === 'directory' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
              onClick={() =>
                setQuoteIndex((prev) => (prev + 1) % quotes.length)
              }
              title="Click for next quote"
              style={{
                backgroundColor: palette.surfaceBg,
                border: `1px solid ${palette.borderSubtle}`,
                borderLeft: `4px solid ${palette.borderStark}`,
                borderRadius: 10,
                padding: '10px 14px',
                textAlign: 'center',
                fontStyle: 'italic',
                fontWeight: 600,
                fontSize: '0.9rem',
                color: palette.textPrimary,
                cursor: 'pointer',
              }}
            >
              {activeQuote}
            </div>

            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                t.searchPlaceholder ||
                'Search a Name, VIN, partial VIN, Van Number, DSP, Make, Model, Site Code, or Acronym...'
              }
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: 10,
                border: `2px solid ${palette.borderStark}`,
                backgroundColor: palette.inputBg,
                color: palette.textPrimary,
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />

            {trimmedQuery.length < 2 ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    maxWidth: 420,
                    aspectRatio: '16 / 10',
                    borderRadius: 12,
                    overflow: 'hidden',
                    border: `2px solid ${palette.borderStark}`,
                    backgroundColor: palette.surfaceBg,
                  }}
                >
                  <img
                    src={DOUBLE_RAINBOW_URL}
                    alt="Double rainbow over DYR7"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </div>

                <div style={{ textAlign: 'center', padding: '0 8px' }}>
                  <h2
                    style={{
                      margin: '0 0 6px',
                      fontSize: '1.3rem',
                      fontWeight: 800,
                      color: palette.textPrimary,
                    }}
                  >
                    {dictExtra.emptyTitle || 'Oh, hi! 🤩'}
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.88rem',
                      color: palette.textSecondary,
                      lineHeight: 1.45,
                    }}
                  >
                    {dictExtra.emptyBody ||
                      'Search a Name, VIN, partial VIN, Van Number, DSP, Make, Model, Site Code, or Acronym above. Please bear with us as we continue to build our Database!'}
                  </p>
                </div>

                <div
                  style={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: 10,
                    alignItems: 'stretch',
                  }}
                >
                  {QUICK_SEARCH_BUTTONS.map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setSearchTerm(btn.searchQuery)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        minHeight: 54,
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: 10,
                        border: `1.5px solid ${palette.borderStark}`,
                        backgroundColor: palette.surfaceBg,
                        color: palette.isLight ? palette.textPrimary : '#facc15',
                        fontWeight: 800,
                        fontSize: '0.86rem',
                        lineHeight: 1.2,
                        textAlign: 'center',
                        cursor: 'pointer',
                        boxSizing: 'border-box',
                      }}
                    >
                      <span aria-hidden="true" style={{ flexShrink: 0 }}>
                        {btn.icon}
                      </span>
                      <span>{btn.label}</span>
                    </button>
                  ))}
                </div>

                <p
                  style={{
                    margin: '2px 0 0',
                    fontSize: '0.82rem',
                    fontStyle: 'italic',
                    color: palette.textMuted,
                  }}
                >
                  {dictExtra.emptySub ||
                    'Or click an icon below for more features!'}
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.78rem',
                    color: palette.textMuted,
                  }}
                >
                  <span>
                    {isSearchingDb
                      ? 'Querying TiDB Cloud...'
                      : `${dbSearchResults.length} Results Found`}
                  </span>
                  {dbSearchError && (
                    <span style={{ color: '#f87171', textAlign: 'right' }}>
                      {dbSearchError}
                    </span>
                  )}
                </div>

                {dbSearchResults.length === 0 && !isSearchingDb ? (
                  <div
                    style={{
                      backgroundColor: palette.surfaceBg,
                      border: `1px solid ${palette.borderSubtle}`,
                      borderRadius: 10,
                      padding: 16,
                      textAlign: 'center',
                      color: palette.textSecondary,
                    }}
                  >
                    No database matches found for{' '}
                    <strong>{trimmedQuery}</strong>.
                  </div>
                ) : (
                  dbSearchResults.map((item) => {
                    const isExpanded = expandedResultId === item.id;
                    const isVehicle = item.entityType === 'Vehicle';
                    const isPerson =
                      item.entityType === 'Employee' ||
                      item.entityType === 'Leadership';
                    const isLeadership = item.entityType === 'Leadership';

                    return (
                      <div
                        key={item.id}
                        style={{
                          backgroundColor: palette.surfaceBg,
                          border: isExpanded
                            ? `2px solid ${palette.borderStark}`
                            : `1px solid ${palette.borderSubtle}`,
                          borderLeft: `4px solid ${palette.borderStark}`,
                          borderRadius: 10,
                          padding: 12,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                        }}
                      >
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() =>
                            setExpandedResultId(isExpanded ? null : item.id)
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setExpandedResultId(isExpanded ? null : item.id);
                            }
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            cursor: 'pointer',
                          }}
                        >
                          {item.imageUrl && (
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              style={{
                                width: 64,
                                height: 48,
                                objectFit: 'cover',
                                borderRadius: 8,
                                border: `1px solid ${palette.borderStark}`,
                                flexShrink: 0,
                                backgroundColor: palette.steelBg,
                              }}
                            />
                          )}

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: 8,
                              }}
                            >
                              <strong
                                style={{
                                  color: palette.textPrimary,
                                  fontSize: '0.95rem',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {item.title}
                              </strong>
                              <span
                                style={{
                                  fontSize: '0.7rem',
                                  fontWeight: 800,
                                  padding: '2px 8px',
                                  borderRadius: 999,
                                  backgroundColor: palette.isLight
                                    ? palette.accentBadgeBlue
                                    : 'rgba(234, 179, 8, 0.16)',
                                  color: palette.isLight
                                    ? palette.badgeTextOnBlue
                                    : '#facc15',
                                  border: palette.isLight
                                    ? `1px solid ${palette.borderStark}`
                                    : 'none',
                                  flexShrink: 0,
                                }}
                              >
                                {item.entityType}
                              </span>
                            </div>

                            {item.previewLines.length > 0 && (
                              <div
                                style={{
                                  marginTop: 2,
                                  fontSize: '0.8rem',
                                  color: palette.textSecondary,
                                }}
                              >
                                {item.previewLines.join(' • ')}
                              </div>
                            )}
                          </div>
                        </div>

                        {isExpanded && (
                          <div
                            style={{
                              paddingTop: 10,
                              borderTop: `1px solid ${palette.borderSubtle}`,
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 10,
                            }}
                          >
                            {item.imageUrl && (
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'center',
                                  backgroundColor: palette.elevatedBg,
                                  borderRadius: 10,
                                  padding: 8,
                                  border: `1px solid ${palette.borderSubtle}`,
                                }}
                              >
                                <img
                                  src={item.imageUrl}
                                  alt={item.title}
                                  style={{
                                    maxWidth: '100%',
                                    maxHeight: 240,
                                    objectFit: 'contain',
                                    borderRadius: 8,
                                  }}
                                />
                              </div>
                            )}

                            {isLeadership && item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                style={{
                                  display: 'block',
                                  width: '100%',
                                  textAlign: 'center',
                                  padding: '10px 14px',
                                  borderRadius: 8,
                                  backgroundColor: palette.accentAmber,
                                  color: '#050608',
                                  border: `1.5px solid ${palette.borderStark}`,
                                  fontWeight: 800,
                                  fontSize: '0.86rem',
                                  textDecoration: 'none',
                                }}
                              >
                                Send Email ({item.email})
                              </a>
                            )}

                            <div
                              style={{
                                backgroundColor: palette.elevatedBg,
                                border: `1px solid ${palette.borderSubtle}`,
                                borderRadius: 8,
                                padding: 10,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 5,
                              }}
                            >
                              {item.detailLines.map((line, i) => (
                                <div
                                  key={i}
                                  style={{
                                    fontSize: '0.82rem',
                                    color: palette.textSecondary,
                                  }}
                                >
                                  {line}
                                </div>
                              ))}
                            </div>

                            {isVehicle && (
                              <>
                                <p
                                  style={{
                                    margin: 0,
                                    fontSize: '0.78rem',
                                    color: palette.textMuted,
                                    lineHeight: 1.4,
                                  }}
                                >
                                  Vans may change assignment or status without our
                                  knowledge. If this result is no longer accurate,
                                  please use the Feedback button to request a
                                  database update.
                                </p>

                                <button
                                  type="button"
                                  onClick={() => setActiveTab('vsa_entry')}
                                  style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    borderRadius: 8,
                                    border: `1.5px solid ${palette.borderStark}`,
                                    backgroundColor: palette.accentAmber,
                                    color: '#050608',
                                    fontSize: '0.86rem',
                                    fontWeight: 800,
                                    cursor: 'pointer',
                                  }}
                                >
                                  Log VSA for Vehicle
                                </button>
                              </>
                            )}

                            {isPerson &&
                              (item.hasProfile ? (
                                <button
                                  type="button"
                                  onClick={() => handleGetProfile(item.identifier)}
                                  style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    borderRadius: 8,
                                    border: `1.5px solid ${palette.borderStark}`,
                                    backgroundColor: palette.accentAmber,
                                    color: '#050608',
                                    fontSize: '0.86rem',
                                    fontWeight: 800,
                                    cursor: 'pointer',
                                  }}
                                >
                                  View Profile
                                </button>
                              ) : (
                                <div
                                  style={{
                                    fontSize: '0.82rem',
                                    color: palette.textSecondary,
                                    fontStyle: 'italic',
                                    textAlign: 'center',
                                  }}
                                >
                                  This slacker hasn&apos;t created their profile
                                  yet 🤪
                                </div>
                              ))}

                            <button
                              type="button"
                              onClick={() => openFeedbackMailto(item.title)}
                              style={{
                                width: '100%',
                                padding: '10px 14px',
                                borderRadius: 8,
                                border: `1.5px solid ${palette.borderStark}`,
                                backgroundColor: palette.steelBg,
                                color: palette.textPrimary,
                                fontSize: '0.86rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                              }}
                            >
                              {t.btnFeedback || 'Feedback'}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}

        {/* VSA Tab */}
        {activeTab === 'vsa_entry' && (
          <VsaTabSection
            lang={lang}
            defaultEmployeeId={
              currentUser?.employeeId || currentUser?.username || ''
            }
          />
        )}

        {/* Info Tabs */}
        {activeTab === 'info' && <InfoTabsSection lang={lang} />}

        {/* Game 1: Debrief Dilemma */}
        {activeTab === 'debrief' && (
          <div
            style={{
              backgroundColor: palette.surfaceBg,
              border: `1.5px solid ${palette.borderStark}`,
              borderRadius: 12,
              padding: 16,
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
                gap: 8,
              }}
            >
              <h3 style={{ margin: 0, color: palette.textPrimary }}>
                🚨 Debrief Dilemma
              </h3>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  backgroundColor: palette.accentAmber,
                  color: '#050608',
                  border: `1px solid ${palette.borderStark}`,
                  fontWeight: 800,
                  fontSize: '0.8rem',
                }}
              >
                Score: {debriefScore}
              </span>
            </div>

            <p style={{ margin: 0, color: palette.textSecondary, fontSize: '0.92rem' }}>
              {activeScenario.prompt}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {activeScenario.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    if (opt.ok) {
                      setDebriefScore((s) => s + opt.points);
                    }
                    setDebriefFeedback(opt.feedback);
                  }}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: `1.5px solid ${palette.borderStark}`,
                    backgroundColor: palette.elevatedBg,
                    color: palette.textPrimary,
                    fontWeight: 700,
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {debriefFeedback && (
              <div
                style={{
                  padding: 10,
                  borderRadius: 8,
                  backgroundColor: palette.steelBg,
                  color: palette.textPrimary,
                  fontSize: '0.84rem',
                }}
              >
                {debriefFeedback}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setDebriefStep((s) => s + 1);
                setDebriefFeedback(null);
              }}
              style={{
                alignSelf: 'flex-start',
                padding: '8px 14px',
                borderRadius: 8,
                border: `1.5px solid ${palette.borderStark}`,
                backgroundColor: palette.accentAmber,
                color: '#050608',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              Next Scenario →
            </button>
          </div>
        )}

        {/* Game 2: DYR7 Safari */}
        {activeTab === 'safari' && (
          <div
            style={{
              backgroundColor: palette.surfaceBg,
              border: `1.5px solid ${palette.borderStark}`,
              borderRadius: 12,
              padding: 16,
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
              <h3 style={{ margin: 0, color: palette.textPrimary }}>
                🦒 DYR7 Safari
              </h3>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  backgroundColor: palette.accentAmber,
                  color: '#050608',
                  border: `1px solid ${palette.borderStark}`,
                  fontWeight: 800,
                  fontSize: '0.8rem',
                }}
              >
                Points: {safariScore}
              </span>
            </div>
            <p style={{ margin: 0, color: palette.textSecondary, fontSize: '0.88rem' }}>
              Spot launchpad &amp; RTS floor sightings around DYR7 to rack up points.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 10,
              }}
            >
              {SAFARI_SPOTTINGS.map((spot) => {
                const found = spottedIds.includes(spot.name);
                return (
                  <button
                    key={spot.name}
                    type="button"
                    disabled={found}
                    onClick={() => {
                      setSpottedIds((prev) => [...prev, spot.name]);
                      setSafariScore((s) => s + spot.points);
                    }}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      border: `1.5px solid ${palette.borderStark}`,
                      backgroundColor: found ? palette.steelBg : palette.elevatedBg,
                      color: palette.textPrimary,
                      fontWeight: 800,
                      textAlign: 'left',
                      cursor: found ? 'default' : 'pointer',
                      opacity: found ? 0.75 : 1,
                    }}
                  >
                    <div>{spot.name}</div>
                    <div style={{ fontSize: '0.76rem', color: palette.textMuted, marginTop: 4 }}>
                      {found ? `✓ Spotted (+${spot.points})` : `${spot.tag} • +${spot.points} pts`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Game 3: SWA is Here! */}
        {activeTab === 'cart' && (
          <div
            style={{
              backgroundColor: palette.surfaceBg,
              border: `1.5px solid ${palette.borderStark}`,
              borderRadius: 12,
              padding: 16,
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
              <h3 style={{ margin: 0, color: palette.textPrimary }}>
                📦 SWA is Here!
              </h3>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  backgroundColor: palette.accentBadgeBlue,
                  color: palette.badgeTextOnBlue,
                  border: `1px solid ${palette.borderStark}`,
                  fontWeight: 800,
                  fontSize: '0.8rem',
                }}
              >
                Sorted: {swaPalletsSorted}
              </span>
            </div>
            <p style={{ margin: 0, color: palette.textSecondary, fontSize: '0.88rem' }}>
              Select the staging lane and route incoming SWA / missort parcels before the cart backs up.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(['SWA', 'MISSORT'] as const).map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => setSwaTargetZone(zone)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 8,
                    border: `1.5px solid ${palette.borderStark}`,
                    backgroundColor:
                      swaTargetZone === zone ? palette.accentAmber : palette.steelBg,
                    color: swaTargetZone === zone ? '#050608' : palette.textPrimary,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Lane: {zone}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSwaPalletsSorted((n) => n + 1)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 8,
                  border: `1.5px solid ${palette.borderStark}`,
                  backgroundColor: '#22c55e',
                  color: '#050608',
                  fontWeight: 900,
                  cursor: 'pointer',
                }}
              >
                Stage to {swaTargetZone} (+1)
              </button>
            </div>
          </div>
        )}

        {/* Game 4: Tetris is Not a Verb! */}
        {activeTab === 'tetris' && (
          <div
            style={{
              backgroundColor: palette.surfaceBg,
              border: `1.5px solid ${palette.borderStark}`,
              borderRadius: 12,
              padding: 16,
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
              <h3 style={{ margin: 0, color: palette.textPrimary }}>
                🧱 Tetris is Not a Verb!
              </h3>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  backgroundColor: palette.accentAmber,
                  color: '#050608',
                  border: `1px solid ${palette.borderStark}`,
                  fontWeight: 800,
                  fontSize: '0.8rem',
                }}
              >
                Clean Stacks: {tetrisClears}
              </span>
            </div>
            <p style={{ margin: 0, color: palette.textSecondary, fontSize: '0.88rem' }}>
              Build sturdy, label-out stacks without crushing fragile boxes or forcing impossible shapes.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setTetrisClears((c) => c + 1)}
                style={{
                  padding: '9px 14px',
                  borderRadius: 8,
                  border: `1.5px solid ${palette.borderStark}`,
                  backgroundColor: palette.accentAmber,
                  color: '#050608',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Complete Clean Stack (+1)
              </button>
            </div>
            <input
              type="text"
              value={tetrisNotes}
              onChange={(e) => setTetrisNotes(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 8,
                border: `1px solid ${palette.borderStark}`,
                backgroundColor: palette.inputBg,
                color: palette.textPrimary,
                fontSize: '0.85rem',
                boxSizing: 'border-box',
              }}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <AppFooter
        lang={lang}
        activeTab={footerTab}
        proxyOperational={proxyOperational}
        versionLabel="v1.0.0"
        onSelectTab={(tab) => {
          setFooterTab(tab);
          if (tab === 'settings') setIsSettingsOpen(true);
        }}
        onGoHome={handleGoHome}
        onOpenAddVehicleModal={() => setActiveTab('vsa_entry')}
        onOpenViewProfileModal={() =>
          handleGetProfile(
            currentUser?.employeeId || currentUser?.username || 'xmelinqu'
          )
        }
        onOpenLeaderboardModal={() => setIsLeaderboardOpen(true)}
        onOpenDownloadModal={() => setActiveInfoModal('download')}
        onOpenDbModal={() => {
          setActiveInfoModal('db');
          void runRandomDbQuery(selectedRandomTableKey, false);
        }}
        onOpenAttributionsModal={() => setActiveInfoModal('attributions')}
      />

      {/* Notifications Modal */}
      {isNotificationsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Notifications"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsNotificationsOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10004,
            backgroundColor: 'rgba(0,0,0,0.84)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 460,
              maxHeight: '88vh',
              overflowY: 'auto',
              backgroundColor: palette.surfaceBg,
              color: palette.textPrimary,
              border: `2px solid ${palette.borderStark}`,
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3 style={{ margin: 0, color: '#eab308', fontWeight: 900 }}>
                Notifications
              </h3>
              <button
                type="button"
                onClick={() => setIsNotificationsOpen(false)}
                style={{
                  background: palette.steelBg,
                  color: palette.textPrimary,
                  border: `1px solid ${palette.borderStark}`,
                  borderRadius: 8,
                  padding: '4px 10px',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>

            {isAdminUser && (
              <div
                style={{
                  backgroundColor: palette.elevatedBg,
                  border: `1px solid ${palette.borderSubtle}`,
                  borderRadius: 10,
                  padding: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    value={broadcastTitle}
                    onChange={(e) => setBroadcastTitle(e.target.value)}
                    placeholder="Alert, Scheduled Maintenance, Etc"
                    style={{
                      flex: 1,
                      minWidth: 0,
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: `1px solid ${palette.borderStark}`,
                      backgroundColor: palette.inputBg,
                      color: palette.textPrimary,
                      fontSize: '0.84rem',
                    }}
                  />
                  <button
                    type="button"
                    disabled={isSendingBroadcast}
                    onClick={() => {
                      void handleSendAdminBroadcast();
                    }}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 8,
                      border: `1.5px solid ${palette.borderStark}`,
                      backgroundColor: palette.accentAmber,
                      color: '#050608',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {isSendingBroadcast ? '...' : 'Send'}
                  </button>
                </div>

                <input
                  type="text"
                  value={broadcastBody}
                  onChange={(e) => setBroadcastBody(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      void handleSendAdminBroadcast();
                    }
                  }}
                  placeholder="Admin Broadcast Input"
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: `1px solid ${palette.borderStark}`,
                    backgroundColor: palette.inputBg,
                    color: palette.textPrimary,
                    fontSize: '0.84rem',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            )}

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                disabled={isUpdatingNotifications}
                onClick={() => {
                  void handleMarkAllNotificationsRead();
                }}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: `1px solid ${palette.borderStark}`,
                  backgroundColor: palette.elevatedBg,
                  color: '#22c55e',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                ✓ Mark All as Read
              </button>
              <button
                type="button"
                disabled={isUpdatingNotifications}
                onClick={() => {
                  void handleClearAllNotifications();
                }}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: `1px solid ${palette.borderStark}`,
                  backgroundColor: palette.elevatedBg,
                  color: '#ef4444',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                🗑 Clear All
              </button>
            </div>

            {notificationError && (
              <div style={{ color: '#f87171', fontSize: '0.8rem' }}>
                {notificationError}
              </div>
            )}

            {isLoadingNotifications ? (
              <div style={{ fontSize: '0.82rem', color: palette.textMuted }}>
                Loading notifications...
              </div>
            ) : notifications.length === 0 ? (
              <div
                style={{
                  padding: 14,
                  borderRadius: 8,
                  backgroundColor: palette.elevatedBg,
                  color: palette.textMuted,
                  fontSize: '0.84rem',
                  textAlign: 'center',
                }}
              >
                No notifications right now.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {notifications.map((item) => {
                  const isUnread =
                    item.is_unread === 1 || item.is_unread === true;
                  const metaLine = [
                    item.actor_name,
                    formatNotifTimestamp(item.created_at),
                  ]
                    .filter(Boolean)
                    .join(' • ');
                  const tr = notifTranslations[item.notification_id];

                  return (
                    <div
                      key={item.notification_id}
                      onClick={() => {
                        void handleNotificationRowClick(item);
                      }}
                      style={{
                        backgroundColor: palette.elevatedBg,
                        border: `1px solid ${isUnread ? '#eab308' : palette.borderSubtle}`,
                        borderRadius: 10,
                        padding: 10,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'baseline',
                            gap: 8,
                          }}
                        >
                          <strong
                            style={{
                              fontSize: '0.86rem',
                              color: isUnread ? '#facc15' : palette.textPrimary,
                            }}
                          >
                            {isUnread ? '• ' : ''}
                            {tr ? tr.title : item.title}
                          </strong>
                          <span
                            style={{
                              fontSize: '0.72rem',
                              color: palette.textMuted,
                              flexShrink: 0,
                            }}
                          >
                            {metaLine}
                          </span>
                        </div>
                        {(tr ? tr.body : item.body) && (
                          <div
                            style={{
                              marginTop: 4,
                              fontSize: '0.8rem',
                              color: palette.textSecondary,
                              lineHeight: 1.4,
                            }}
                          >
                            {tr ? tr.body : item.body}
                          </div>
                        )}
                      </div>

                      <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                          alignItems: 'center',
                        }}
                      >
                        {lang !== 'en' && (
                          <button
                            type="button"
                            title="Translate notification"
                            onClick={(e) => {
                              void handleTranslateNotificationRow(e, item);
                            }}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#38bdf8',
                              fontWeight: 700,
                              fontSize: '0.72rem',
                              cursor: 'pointer',
                              padding: 2,
                            }}
                          >
                            {translatingNotifId === item.notification_id
                              ? '...'
                              : tr
                                ? 'Orig'
                                : '🌐'}
                          </button>
                        )}
                        <button
                          type="button"
                          title="Mark as read"
                          onClick={() => {
                            void handleMarkSingleNotificationRead(
                              item.notification_id
                            );
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#22c55e',
                            fontWeight: 900,
                            cursor: 'pointer',
                            padding: 2,
                          }}
                        >
                          ✓
                        </button>
                        <button
                          type="button"
                          title="Delete notification"
                          onClick={() => {
                            void handleDeleteSingleNotification(
                              item.notification_id
                            );
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#ef4444',
                            fontWeight: 900,
                            cursor: 'pointer',
                            padding: 2,
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Docked Interactive Query Explorer inside Database Preview Modal */}
      {activeInfoModal === 'db' && (
        <div
          style={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            zIndex: 10001,
            width: isRandomQueryExpanded ? 'min(430px, calc(100vw - 32px))' : 'auto',
            maxHeight: isRandomQueryExpanded ? '44vh' : 'auto',
            overflowY: isRandomQueryExpanded ? 'auto' : 'visible',
            backgroundColor: '#0b0e14',
            color: '#f8fafc',
            border: '1.5px solid #eab308',
            borderRadius: 12,
            padding: 10,
            boxShadow: '0 10px 28px rgba(0,0,0,0.65)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <button
              type="button"
              onClick={() => setIsRandomQueryExpanded((prev) => !prev)}
              style={{
                background: 'none',
                border: 'none',
                color: '#facc15',
                fontWeight: 800,
                fontSize: '0.8rem',
                cursor: 'pointer',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>{isRandomQueryExpanded ? '▾' : '▸'}</span>
              <span>Live Sample Query — {randomQueryLabel}</span>
            </button>

            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                disabled={isRunningRandomQuery}
                onClick={() => {
                  void runRandomDbQuery(selectedRandomTableKey, false);
                }}
                style={{
                  padding: '4px 8px',
                  borderRadius: 6,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                }}
              >
                {isRunningRandomQuery ? '...' : 'Run'}
              </button>
              <button
                type="button"
                disabled={isRunningRandomQuery}
                onClick={() => {
                  void runRandomDbQuery(undefined, true);
                }}
                style={{
                  padding: '4px 9px',
                  borderRadius: 6,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                }}
              >
                🎲 Random
              </button>
            </div>
          </div>

          {isRandomQueryExpanded && (
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {RANDOM_DB_QUERIES.map((q) => {
                  const active = selectedRandomTableKey === q.key;
                  return (
                    <button
                      key={q.key}
                      type="button"
                      onClick={() => {
                        void runRandomDbQuery(q.key, false);
                      }}
                      style={{
                        padding: '3px 7px',
                        borderRadius: 6,
                        border: active ? '1px solid #eab308' : '1px solid #27272a',
                        backgroundColor: active ? 'rgba(234,179,8,0.18)' : '#141418',
                        color: active ? '#fde047' : '#cbd5e1',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {q.label}
                    </button>
                  );
                })}
              </div>

              {randomQuerySql && (
                <pre
                  style={{
                    margin: 0,
                    padding: 6,
                    borderRadius: 6,
                    backgroundColor: '#141418',
                    color: '#93c5fd',
                    fontSize: '0.68rem',
                    overflowX: 'auto',
                  }}
                >
                  {randomQuerySql}
                </pre>
              )}

              {randomQueryError ? (
                <div style={{ color: '#f87171', fontSize: '0.76rem', fontWeight: 700 }}>
                  {randomQueryError}
                </div>
              ) : randomQueryRows.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {randomQueryRows.map((r, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '5px 8px',
                        borderRadius: 6,
                        backgroundColor: '#141418',
                        border: '1px solid #27272a',
                        fontSize: '0.72rem',
                        color: '#e2e8f0',
                        wordBreak: 'break-word',
                      }}
                    >
                      {Object.entries(r)
                        .filter(([, v]) => v !== null && v !== undefined && String(v) !== '')
                        .map(([k, v]) => `${k}: ${String(v)}`)
                        .join(' • ')}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                  {isRunningRandomQuery ? 'Fetching rows...' : 'No rows returned.'}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Team Gallery Modal */}
      {isGalleryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Team Gallery"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsGalleryOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10004,
            backgroundColor: 'rgba(0,0,0,0.82)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 480,
              maxHeight: '88vh',
              overflowY: 'auto',
              backgroundColor: palette.surfaceBg,
              color: palette.textPrimary,
              border: `2px solid ${palette.borderStark}`,
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>🖼️ Launchpad Gallery</h3>
              <button
                type="button"
                onClick={() => setIsGalleryOpen(false)}
                style={{
                  background: palette.steelBg,
                  color: palette.textPrimary,
                  border: `1px solid ${palette.borderStark}`,
                  borderRadius: 8,
                  padding: '4px 10px',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>
            {GALLERY_ITEMS.map((g) => (
              <div
                key={g.title}
                style={{
                  backgroundColor: palette.elevatedBg,
                  border: `1px solid ${palette.borderSubtle}`,
                  borderRadius: 10,
                  padding: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <img
                  src={g.url}
                  alt={g.title}
                  style={{
                    width: '100%',
                    height: 170,
                    objectFit: 'cover',
                    borderRadius: 8,
                    border: `1px solid ${palette.borderStark}`,
                  }}
                />
                <strong style={{ fontSize: '0.9rem' }}>{g.title}</strong>
                <span style={{ fontSize: '0.78rem', color: palette.textMuted }}>{g.caption}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RTS TEAM CHAT MODAL */}
      {isChatOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="RTS Team Chat"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsChatOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10004,
            backgroundColor: 'rgba(0,0,0,0.84)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 450,
              backgroundColor: '#0d0e11',
              color: '#f4f4f5',
              border: '1px solid #27272a',
              borderRadius: 16,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxSizing: 'border-box',
            }}
          >
            {/* Header + Caution Stripe */}
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: '1.05rem',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    color: '#ffffff',
                  }}
                >
                  RTS TEAM CHAT
                </h3>
                <button
                  type="button"
                  onClick={() => setIsChatOpen(false)}
                  aria-label="Close chat"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    border: '1px solid #71717a',
                    backgroundColor: 'transparent',
                    color: '#e4e4e7',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  ✕
                </button>
              </div>
              <div
                style={{
                  marginTop: 8,
                  height: 8,
                  borderRadius: 999,
                  background:
                    'repeating-linear-gradient(-45deg, #d9f99d, #d9f99d 8px, #27272a 8px, #27272a 16px)',
                }}
              />
            </div>

            {!hasChatAccess ? (
              /* Access Denied Screen + Login Icon Trigger */
              <div
                style={{
                  backgroundColor: '#050608',
                  border: '1px solid #18181b',
                  borderRadius: 12,
                  minHeight: 370,
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      color: '#f59e0b',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                    }}
                  >
                    Access Denied - Log in or Create an Account
                  </span>
                  <button
                    type="button"
                    title="Log in or Create an Account"
                    onClick={() => {
                      setIsChatOpen(false);
                      setAuthTab('login');
                      setIsLoginModalOpen(true);
                    }}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      border: '2px solid #f59e0b',
                      backgroundColor: 'transparent',
                      color: '#f59e0b',
                      fontSize: '1.05rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    👤
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Group / Private Message Switch + Clear Chat */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        color: '#f59e0b',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        name="rtsChatTab"
                        checked={!isDM}
                        onChange={() => {
                          void handleChatTabSwitch('GROUP');
                        }}
                      />
                      GROUP CHAT
                    </label>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        color: '#f59e0b',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        name="rtsChatTab"
                        checked={isDM}
                        onChange={() => {
                          void handleChatTabSwitch('DM');
                        }}
                      />
                      PRIVATE MESSAGE
                    </label>
                  </div>

                  {isDM && (
                    <button
                      type="button"
                      onClick={() => {
                        void handleClearPrivateConversation();
                      }}
                      style={{
                        padding: '5px 10px',
                        borderRadius: 8,
                        border: '1px solid #c2410c',
                        backgroundColor: 'rgba(124, 45, 18, 0.25)',
                        color: '#fb923c',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {t.chatBtnClear || 'Clear Chat'}
                    </button>
                  )}
                </div>

                {/* Teammate Dropdown (Strictly T1 Roles + Talha, Ashif, Richard) */}
                {isDM && (
                  <select
                    value={activeDMUser}
                    onChange={(e) => {
                      void handleSelectDMTeammate(e.target.value);
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: '1px solid #3f3f46',
                      backgroundColor: '#18181b',
                      color: activeDMUser ? '#f4f4f5' : '#a1a1aa',
                      fontSize: '0.84rem',
                      boxSizing: 'border-box',
                    }}
                  >
                    <option value="">Messaging with....</option>
                    {teammates.map((emp) => (
                      <option key={emp.EmployeeID} value={emp.EmployeeID}>
                        {emp.Name}
                      </option>
                    ))}
                  </select>
                )}

                {/* Chat Log Window */}
                {activeChatMsgs.length === 0 ? (
                  <div
                    style={{
                      fontFamily: 'system-ui,-apple-system,sans-serif',
                      height: 295,
                      background: '#121316',
                      border: '1px solid #27272a',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#94a3b8',
                      textAlign: 'center',
                      padding: 20,
                      fontSize: 12,
                    }}
                  >
                    {currentChatLabels.empty}
                  </div>
                ) : (
                  <div
                    id="chatLogBox"
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      background:
                        'radial-gradient(circle at 50% 0%, rgba(217, 249, 157, 0.05) 0%, #111215 70%)',
                      border: '1px solid #27272a',
                      borderRadius: 12,
                      padding: 12,
                      height: 295,
                      overflowY: 'auto',
                      overscrollBehavior: 'contain',
                      scrollBehavior: 'smooth',
                      display: 'flex',
                      flexDirection: 'column-reverse',
                      gap: 12,
                    }}
                  >
                    {activeChatMsgs
                      .slice()
                      .reverse()
                      .map((msg) => {
                        const senderId = String(msg.sender_id || '')
                          .trim()
                          .toLowerCase();
                        const isMe =
                          senderId === activeActorId && activeActorId !== '';
                        const displaySender =
                          msg.sender_name || msg.sender_id || 'RTS Associate';
                        const initial = displaySender.charAt(0).toUpperCase();
                        const rawText = msg.message || '';
                        const cacheKey =
                          (isDM ? 'dm_' : 'grp_') +
                          (msg.id || rawText.slice(0, 20));
                        const cachedEntry =
                          chatTranslations[cacheKey]?.lang === lang
                            ? chatTranslations[cacheKey]
                            : null;
                        const shownText = cachedEntry
                          ? cachedEntry.text
                          : rawText;

                        if (isMe) {
                          return (
                            <div
                              key={msg.id}
                              style={{
                                alignSelf: 'flex-end',
                                maxWidth: '82%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'flex-end',
                              }}
                            >
                              <div
                                style={{
                                  fontSize: 10,
                                  fontWeight: 600,
                                  color: '#71717a',
                                  marginBottom: 3,
                                  paddingRight: 4,
                                }}
                              >
                                {currentChatLabels.you} • {msg.msg_time || ''}
                              </div>
                              <div
                                style={{
                                  background:
                                    'linear-gradient(135deg, #36451e 0%, #2b3618 100%)',
                                  border: '1px solid #65a30d',
                                  borderLeft: '5px solid #d9f99d',
                                  color: '#f4f4f5',
                                  padding: '8px 12px 6px 12px',
                                  borderRadius: '10px 10px 4px 10px',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
                                  fontSize: 13,
                                  lineHeight: 1.35,
                                  wordBreak: 'break-word',
                                }}
                              >
                                <div
                                  dangerouslySetInnerHTML={{ __html: rawText }}
                                />
                                <div
                                  style={{
                                    textAlign: 'right',
                                    fontSize: 10,
                                    fontWeight: 800,
                                    color: '#bef264',
                                    marginTop: 2,
                                    letterSpacing: -1,
                                  }}
                                >
                                  ✓✓
                                </div>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={msg.id}
                            style={{
                              alignSelf: 'flex-start',
                              maxWidth: '86%',
                              display: 'flex',
                              alignItems: 'flex-end',
                              gap: 8,
                            }}
                          >
                            {msg.avatar_url ? (
                              <img
                                src={msg.avatar_url}
                                alt={displaySender}
                                style={{
                                  width: 30,
                                  height: 30,
                                  borderRadius: '50%',
                                  objectFit: 'cover',
                                  border: '1.5px solid #3f3f46',
                                  flexShrink: 0,
                                }}
                              />
                            ) : (
                              <div
                                style={{
                                  width: 30,
                                  height: 30,
                                  borderRadius: '50%',
                                  background: '#27272a',
                                  border: '1.5px solid #52525b',
                                  color: '#e4e4e7',
                                  fontSize: 12,
                                  fontWeight: 800,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                {initial}
                              </div>
                            )}

                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 6,
                                  marginBottom: 3,
                                  flexWrap: 'wrap',
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: '#d4d4d8',
                                  }}
                                >
                                  {displaySender}
                                </span>
                                {senderId && (
                                  <span
                                    style={{
                                      background: '#27272a',
                                      border: '1px solid #3f3f46',
                                      color: '#bef264',
                                      fontFamily: 'monospace',
                                      fontSize: 9,
                                      fontWeight: 700,
                                      padding: '1px 6px',
                                      borderRadius: 999,
                                    }}
                                  >
                                    {senderId}
                                  </span>
                                )}
                                <span style={{ fontSize: 10, color: '#71717a' }}>
                                  {msg.msg_time || ''}
                                </span>
                              </div>
                              <div
                                style={{
                                  background: '#1e2025',
                                  border: '1px solid #2e3138',
                                  color: '#f4f4f5',
                                  padding: '8px 12px',
                                  borderRadius: '10px 10px 10px 4px',
                                  boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                                  fontSize: 13,
                                  lineHeight: 1.35,
                                  wordBreak: 'break-word',
                                }}
                              >
                                <span
                                  dangerouslySetInnerHTML={{ __html: shownText }}
                                />
                                {cachedEntry && (
                                  <span
                                    style={{
                                      fontSize: 10,
                                      color: '#38bdf8',
                                      fontWeight: 700,
                                      marginLeft: 4,
                                    }}
                                  >
                                    🌐
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}

                {/* Translate & Last Message X Row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <button
                    type="button"
                    disabled={isTranslatingChat}
                    onClick={() => {
                      void handleTranslateChatMessages();
                    }}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 8,
                      border: '1px solid #059669',
                      backgroundColor: 'rgba(6, 78, 59, 0.25)',
                      color: '#34d399',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {isTranslatingChat
                      ? '...'
                      : hasActiveChatTranslations
                        ? t.showOriginalBtn || '🌐 Original'
                        : '🌐 Translate'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      void handleUnsendMyLastMessage();
                    }}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 8,
                      border: '1px solid #c2410c',
                      backgroundColor: 'rgba(124, 45, 18, 0.25)',
                      color: '#fb923c',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {t.chatLastMsg || 'Last Message ✕'}
                  </button>
                </div>

                {/* Camera File Picker Drawer */}
                {showChatFilePicker && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '6px 10px',
                      borderRadius: 8,
                      border: '1px solid #3f3f46',
                      backgroundColor: '#18181b',
                    }}
                  >
                    <input
                      ref={chatFileInputRef}
                      type="file"
                      accept="image/*,video/*"
                      onChange={(e) => setChatFile(e.target.files?.[0] || null)}
                      style={{ fontSize: '0.76rem', color: '#e4e4e7' }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setChatFile(null);
                        setShowChatFilePicker(false);
                        if (chatFileInputRef.current) {
                          chatFileInputRef.current.value = '';
                        }
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#a1a1aa',
                        cursor: 'pointer',
                        fontWeight: 700,
                      }}
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* Camera + Input + Send */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button
                    type="button"
                    title="Attach photo"
                    disabled={isDM && !activeDMUser}
                    onClick={() => setShowChatFilePicker((prev) => !prev)}
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 8,
                      border: '1px solid rgba(190, 242, 100, 0.35)',
                      backgroundColor: showChatFilePicker
                        ? 'rgba(190, 242, 100, 0.14)'
                        : 'transparent',
                      color: '#bef264',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: isDM && !activeDMUser ? 'not-allowed' : 'pointer',
                      opacity: isDM && !activeDMUser ? 0.45 : 1,
                      flexShrink: 0,
                      padding: 0,
                    }}
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </button>

                  <input
                    type="text"
                    disabled={isDM && !activeDMUser}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        void handleDispatchChatMessage();
                      }
                    }}
                    placeholder={
                      isDM
                        ? activeDMUser
                          ? 'Send a private message...'
                          : 'Select a teammate above first...'
                        : 'Message RTS team...'
                    }
                    style={{
                      flex: 1,
                      minWidth: 0,
                      padding: '9px 12px',
                      borderRadius: 10,
                      border: '1px solid #a3e635',
                      backgroundColor: '#050608',
                      color: '#f8fafc',
                      fontSize: '0.86rem',
                      opacity: isDM && !activeDMUser ? 0.55 : 1,
                      boxSizing: 'border-box',
                    }}
                  />

                  <button
                    type="button"
                    disabled={isSendingChat || (isDM && !activeDMUser)}
                    onClick={() => {
                      void handleDispatchChatMessage();
                    }}
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      border: 'none',
                      backgroundColor: '#d9f99d',
                      color: '#050608',
                      fontWeight: 900,
                      fontSize: '1rem',
                      cursor:
                        isSendingChat || (isDM && !activeDMUser)
                          ? 'not-allowed'
                          : 'pointer',
                      opacity: isDM && !activeDMUser ? 0.45 : 1,
                      flexShrink: 0,
                    }}
                  >
                    {isSendingChat ? '…' : '>'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        lang={lang}
        onChangeLang={(nextLang) => {
          void saveSettings(settings, nextLang, displayNameMode, false);
        }}
        settings={settings}
        onChangeSettings={(nextSettings) => {
          void saveSettings(nextSettings, lang, displayNameMode, false);
        }}
        user={
          currentUser
            ? {
                employeeId: currentUser.employeeId,
                username: currentUser.username,
                firstName: currentUser.firstName,
                name:
                  activeHeaderName ||
                  currentUser.firstName ||
                  currentUser.username,
              }
            : null
        }
      />

      {/* Login / Create Account / Verify Email / Forgot Password / Set New PIN / Profile Modals */}
      {isLoginModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Account Sign In or Registration"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsLoginModalOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 420,
              maxHeight: '92vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              backgroundColor: '#050608',
              border: '1px solid #334155',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #27272a',
                paddingBottom: 8,
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', gap: 18 }}>
                <button
                  type="button"
                  onClick={() => setAuthTab('login')}
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom:
                      authTab === 'login'
                        ? '2.5px solid #22c55e'
                        : '2.5px solid transparent',
                    padding: '4px 2px 8px',
                    color: authTab === 'login' ? '#22c55e' : '#eab308',
                    fontWeight: 900,
                    fontSize: '0.84rem',
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                  }}
                >
                  LOG IN
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('register')}
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom:
                      authTab === 'register'
                        ? '2.5px solid #22c55e'
                        : '2.5px solid transparent',
                    padding: '4px 2px 8px',
                    color: authTab === 'register' ? '#22c55e' : '#eab308',
                    fontWeight: 900,
                    fontSize: '0.84rem',
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                  }}
                >
                  CREATE AN ACCOUNT
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsLoginModalOpen(false)}
                style={{
                  background: '#18181b',
                  border: '1px solid #3f3f46',
                  borderRadius: 8,
                  color: '#f8fafc',
                  cursor: 'pointer',
                  padding: '4px 8px',
                  fontSize: '0.9rem',
                }}
              >
                ✕
              </button>
            </div>

            {authTab === 'login' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <button
                    type="button"
                    onClick={handleLogout}
                    style={{
                      padding: '6px 18px',
                      borderRadius: 8,
                      border: '1px solid #475569',
                      backgroundColor: '#090b10',
                      color: '#f8fafc',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    Log Out
                  </button>

                  <button
                    type="button"
                    title="Clear fields"
                    onClick={() => {
                      setLoginEmployeeId('');
                      setLoginPassword('');
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#cbd5e1',
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      padding: '4px 8px',
                    }}
                  >
                    ↶
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label
                    htmlFor="login-emp-id"
                    style={{ fontSize: '0.84rem', fontWeight: 700, color: '#f8fafc' }}
                  >
                    Employee ID
                  </label>
                  <input
                    id="login-emp-id"
                    type="text"
                    value={loginEmployeeId}
                    onChange={(e) => setLoginEmployeeId(e.target.value)}
                    placeholder="The one on your badge"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#d1d5db',
                      color: '#090b10',
                      fontSize: '0.88rem',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label
                    htmlFor="login-password"
                    style={{ fontSize: '0.84rem', fontWeight: 700, color: '#f8fafc' }}
                  >
                    Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="login-password"
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleLoginSubmit();
                        }
                      }}
                      placeholder="🔒 4-6 Digit PIN"
                      style={{
                        width: '100%',
                        padding: '10px 38px 10px 12px',
                        borderRadius: 8,
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#d1d5db',
                        color: '#090b10',
                        fontSize: '0.88rem',
                        boxSizing: 'border-box',
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                      style={{
                        position: 'absolute',
                        right: 8,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        color: '#475569',
                        cursor: 'pointer',
                        fontSize: '0.88rem',
                      }}
                    >
                      {showLoginPassword ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.35fr',
                    gap: 8,
                    marginTop: 2,
                  }}
                >
                  <button
                    type="button"
                    disabled={isBiometricLoggingIn}
                    onClick={handleLoginWithBiometrics}
                    style={{
                      padding: '9px 10px',
                      borderRadius: 8,
                      border: '1px solid #3f3f46',
                      backgroundColor: '#090b10',
                      color: '#94a3b8',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                    }}
                  >
                    {isBiometricLoggingIn ? 'Scanning...' : '⬚ Use Face ID'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setResetEmailInput(currentUser?.email || '');
                      setIsLoginModalOpen(false);
                      setIsForgotPasswordOpen(true);
                    }}
                    style={{
                      padding: '9px 10px',
                      borderRadius: 8,
                      border: '1px solid #3f3f46',
                      backgroundColor: '#090b10',
                      color: '#eab308',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isLoggingIn}
                  onClick={handleLoginSubmit}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: 8,
                    border: 'none',
                    backgroundColor: '#eab308',
                    color: '#050608',
                    fontWeight: 900,
                    fontSize: '0.92rem',
                    letterSpacing: '0.03em',
                    cursor: 'pointer',
                    marginTop: 4,
                  }}
                >
                  {isLoggingIn ? 'LOGGING IN...' : 'LOG IN'}
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label
                    htmlFor="reg-emp-id"
                    style={{ fontSize: '0.84rem', fontWeight: 700, color: '#eab308' }}
                  >
                    Employee ID
                  </label>
                  <input
                    id="reg-emp-id"
                    type="text"
                    value={regEmployeeId}
                    onChange={(e) => setRegEmployeeId(e.target.value)}
                    placeholder="The one on your badge"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#d1d5db',
                      color: '#090b10',
                      fontSize: '0.86rem',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label
                    htmlFor="reg-password"
                    style={{ fontSize: '0.84rem', fontWeight: 700, color: '#eab308' }}
                  >
                    Password
                  </label>
                  <input
                    id="reg-password"
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="🔒 4-6 Digit PIN"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#d1d5db',
                      color: '#090b10',
                      fontSize: '0.86rem',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label
                    htmlFor="reg-confirm-password"
                    style={{ fontSize: '0.84rem', fontWeight: 700, color: '#eab308' }}
                  >
                    Confirm Password
                  </label>
                  <input
                    id="reg-confirm-password"
                    type="password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="🔒 Re-Enter PIN"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: regPasswordMismatch
                        ? '1.5px solid #f87171'
                        : '1px solid #cbd5e1',
                      backgroundColor: '#d1d5db',
                      color: '#090b10',
                      fontSize: '0.86rem',
                      boxSizing: 'border-box',
                    }}
                  />
                  {regPasswordMismatch && (
                    <span style={{ fontSize: '0.74rem', color: '#f87171' }}>
                      Passwords do not match!
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label
                    htmlFor="reg-name"
                    style={{ fontSize: '0.84rem', fontWeight: 700, color: '#eab308' }}
                  >
                    Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    value={regFirstName}
                    onChange={(e) => setRegFirstName(e.target.value)}
                    placeholder="First Name"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#d1d5db',
                      color: '#090b10',
                      fontSize: '0.86rem',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label
                    htmlFor="reg-email"
                    style={{ fontSize: '0.84rem', fontWeight: 700, color: '#eab308' }}
                  >
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="✉ Enter email"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: regEmailInvalid
                        ? '1.5px solid #f87171'
                        : '1px solid #cbd5e1',
                      backgroundColor: '#d1d5db',
                      color: '#090b10',
                      fontSize: '0.86rem',
                      boxSizing: 'border-box',
                    }}
                  />
                  <span
                    style={{
                      fontSize: '0.74rem',
                      color: regEmailInvalid ? '#fca5a5' : '#fde047',
                    }}
                  >
                    Use one you have access to!
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label
                    htmlFor="reg-username"
                    style={{ fontSize: '0.84rem', fontWeight: 700, color: '#eab308' }}
                  >
                    Username
                  </label>
                  <input
                    id="reg-username"
                    type="text"
                    maxLength={20}
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="Choose a display name (20 Characters Max)"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#d1d5db',
                      color: '#090b10',
                      fontSize: '0.86rem',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <button
                  type="button"
                  disabled={isRegistering}
                  onClick={handleRegisterSubmit}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: 8,
                    border: 'none',
                    backgroundColor: '#eab308',
                    color: '#050608',
                    fontWeight: 900,
                    fontSize: '0.9rem',
                    letterSpacing: '0.03em',
                    cursor: 'pointer',
                    marginTop: 4,
                  }}
                >
                  {isRegistering ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {isVerifyEmailOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Verify Email"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsVerifyEmailOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10002,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 400,
              backgroundColor: '#18181b',
              border: '1px solid #3f3f46',
              borderRadius: 12,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc' }}>
                Check Your Email!
              </h3>
              <button
                type="button"
                onClick={() => setIsVerifyEmailOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#cbd5e1',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="text"
                value={verificationCodeInput}
                onChange={(e) => setVerificationCodeInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleVerifyEmail();
                  }
                }}
                placeholder="Enter verification code"
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1.5px solid #eab308',
                  backgroundColor: '#71717a',
                  color: '#f8fafc',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />

              <button
                type="button"
                disabled={isVerifyingEmail}
                onClick={handleVerifyEmail}
                style={{
                  padding: '10px 18px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 900,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                {isVerifyingEmail ? '...' : 'Confirm'}
              </button>
            </div>

            <button
              type="button"
              disabled={isResendingCode}
              onClick={handleResendVerificationCode}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #3f3f46',
                backgroundColor: '#141418',
                color: '#e2e8f0',
                fontWeight: 700,
                fontSize: '0.86rem',
                cursor: 'pointer',
              }}
            >
              {isResendingCode ? 'Resending...' : "Didn't get it? Click to resend."}
            </button>
          </div>
        </div>
      )}

      {isForgotPasswordOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Forgot Password"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsForgotPasswordOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10001,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 400,
              backgroundColor: '#050608',
              border: '1px solid #334155',
              borderRadius: 12,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              boxSizing: 'border-box',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#22c55e' }}>
              Enter Your Email to Receive a Reset Code
            </h3>

            <input
              type="email"
              value={resetEmailInput}
              onChange={(e) => setResetEmailInput(e.target.value)}
              placeholder="Enter your registered email"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #cbd5e1',
                backgroundColor: '#d1d5db',
                color: '#090b10',
                fontSize: '0.88rem',
                boxSizing: 'border-box',
              }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button
                type="button"
                disabled={isSendingResetCode}
                onClick={handleSendResetCode}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                }}
              >
                {isSendingResetCode ? 'Sending...' : dictExtra.btnGetCode || 'Get Code'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsForgotPasswordOpen(false);
                  setIsLoginModalOpen(true);
                }}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #475569',
                  backgroundColor: '#090b10',
                  color: '#f8fafc',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {isSetNewPinOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Set New PIN"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsSetNewPinOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10002,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 400,
              backgroundColor: '#050608',
              border: '1px solid #334155',
              borderRadius: 12,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#eab308' }}>
              Set New PIN / Passcode
            </h3>

            <input
              type="text"
              value={resetCodeEntry}
              onChange={(e) => setResetCodeEntry(e.target.value)}
              placeholder="Enter 6-digit reset code"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #cbd5e1',
                backgroundColor: '#d1d5db',
                color: '#090b10',
                fontSize: '0.88rem',
                boxSizing: 'border-box',
              }}
            />

            <input
              type="password"
              value={newPinInput}
              onChange={(e) => setNewPinInput(e.target.value)}
              placeholder="New PIN / Passcode"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #cbd5e1',
                backgroundColor: '#d1d5db',
                color: '#090b10',
                fontSize: '0.88rem',
                boxSizing: 'border-box',
              }}
            />

            <input
              type="password"
              value={confirmNewPinInput}
              onChange={(e) => setConfirmNewPinInput(e.target.value)}
              placeholder="Confirm New PIN"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #cbd5e1',
                backgroundColor: '#d1d5db',
                color: '#090b10',
                fontSize: '0.88rem',
                boxSizing: 'border-box',
              }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button
                type="button"
                disabled={isSavingNewPin}
                onClick={handleSaveNewPin}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#22c55e',
                  color: '#050608',
                  fontWeight: 900,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                }}
              >
                {isSavingNewPin ? 'Saving...' : 'Save New PIN'}
              </button>

              <button
                type="button"
                onClick={() => setIsSetNewPinOpen(false)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #475569',
                  backgroundColor: '#090b10',
                  color: '#f8fafc',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Associate Profile Modal (modalViewProfile) */}
      {isAssociateProfileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Associate Profile"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsAssociateProfileOpen(false);
              setShowCustomizeDrawer(false);
            }
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 440,
              maxHeight: '90vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              backgroundColor: '#141418',
              border: `2px solid ${activeTheme.border}`,
              borderRadius: 14,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#cbd5e1' }}>
                Associate Profile
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsAssociateProfileOpen(false);
                  setShowCustomizeDrawer(false);
                }}
                style={{
                  background: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: 8,
                  color: '#f8fafc',
                  cursor: 'pointer',
                  padding: '4px 10px',
                }}
              >
                ✕
              </button>
            </div>

            {profileBannerMessage && (
              <div
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(34, 197, 94, 0.16)',
                  border: '1px solid #22c55e',
                  color: '#86efac',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                }}
              >
                {profileBannerMessage}
              </div>
            )}

            {isLoadingProfile ? (
              <div style={{ padding: 24, textAlign: 'center', color: '#94a3b8' }}>
                Loading associate profile...
              </div>
            ) : profileError ? (
              <div style={{ padding: 16, color: '#f87171', fontSize: '0.86rem' }}>
                {profileError}
              </div>
            ) : associateProfile ? (
              <>
                <div
                  style={{
                    borderRadius: 12,
                    overflow: 'hidden',
                    border: `1.5px solid ${activeTheme.border}`,
                    backgroundColor: '#0b0d12',
                  }}
                >
                  <div
                    style={{
                      height: 92,
                      width: '100%',
                      backgroundImage: `url(${effectiveBanner})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      borderBottom: `2px solid ${activeTheme.border}`,
                    }}
                  />

                  <div style={{ padding: '0 14px 14px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: 12,
                        marginTop: -34,
                      }}
                    >
                      <img
                        src={associateProfile.avatar_url}
                        alt={associateProfile.display_name}
                        style={{
                          width: 68,
                          height: 68,
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: `3px solid ${activeTheme.border}`,
                          backgroundColor: '#18181b',
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ minWidth: 0, paddingBottom: 2 }}>
                        <div
                          style={{
                            fontSize: '1.08rem',
                            fontWeight: 900,
                            color: '#f8fafc',
                            lineHeight: 1.2,
                          }}
                        >
                          {associateProfile.display_name}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>
                          {associateProfile.title} • {associateProfile.department}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                          ID: {associateProfile.employee_id}
                          {associateProfile.pronouns
                            ? ` • ${associateProfile.pronouns}`
                            : ''}
                        </div>
                        {profileTenureBadge && (
                          <div
                            style={{
                              marginTop: 4,
                              display: 'inline-block',
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              color: '#fde047',
                              backgroundColor: 'rgba(234, 179, 8, 0.14)',
                              border: '1px solid rgba(234, 179, 8, 0.45)',
                              borderRadius: 999,
                              padding: '2px 8px',
                            }}
                          >
                            {profileTenureBadge}
                          </div>
                        )}
                      </div>
                    </div>

                    {associateProfile.status_message && (
                      <div
                        style={{
                          marginTop: 10,
                          padding: '7px 10px',
                          borderRadius: 8,
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          fontSize: '0.8rem',
                          color: '#fde047',
                          fontWeight: 600,
                        }}
                      >
                        💬 {associateProfile.status_message}
                      </div>
                    )}

                    {associateProfile.bio && (
                      <p
                        style={{
                          margin: '10px 0 0',
                          fontSize: '0.82rem',
                          color: '#e2e8f0',
                          lineHeight: 1.45,
                        }}
                      >
                        {associateProfile.bio}
                      </p>
                    )}

                    {skillsList.length > 0 && (
                      <div style={{ marginTop: 10 }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', marginBottom: 4 }}>
                          SKILLS &amp; SUPERPOWERS
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {skillsList.map((sk) => (
                            <span
                              key={sk}
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '3px 8px',
                                borderRadius: 999,
                                backgroundColor: activeTheme.accent,
                                color: activeTheme.text,
                              }}
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {trainingsList.length > 0 && (
                      <div style={{ marginTop: 10 }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', marginBottom: 4 }}>
                          CERTIFIED TRAININGS
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {trainingsList.map((tr) => (
                            <span
                              key={tr}
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '3px 8px',
                                borderRadius: 999,
                                backgroundColor: '#1e293b',
                                color: '#f8fafc',
                                border: '1px solid #334155',
                              }}
                            >
                              {tr}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {historyList.length > 0 && (
                      <div style={{ marginTop: 10 }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', marginBottom: 4 }}>
                          SHIFT &amp; SITE HISTORY
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {historyList.map((h) => (
                            <span
                              key={h}
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '3px 8px',
                                borderRadius: 999,
                                backgroundColor: '#18181b',
                                color: '#e2e8f0',
                                border: '1px solid #3f3f46',
                              }}
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Status Bar */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    value={statusInput}
                    onChange={(e) => setStatusInput(e.target.value)}
                    placeholder="Quick status update (e.g., Running Cluster C)"
                    style={{
                      flex: 1,
                      minWidth: 0,
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: '1px solid #3f3f46',
                      backgroundColor: '#0b0d12',
                      color: '#f8fafc',
                      fontSize: '0.82rem',
                    }}
                  />
                  <button
                    type="button"
                    disabled={isUpdatingStatus}
                    onClick={handleUpdateStatusOnly}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 8,
                      border: 'none',
                      backgroundColor: '#eab308',
                      color: '#050608',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {isUpdatingStatus ? '...' : 'Set Status'}
                  </button>
                </div>

                {/* Primary Actions: Customize & Edit Profile */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setShowCustomizeDrawer((prev) => !prev)}
                    style={{
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: '1px solid #475569',
                      backgroundColor: '#1e293b',
                      color: '#f8fafc',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    {showCustomizeDrawer ? 'Hide Banner & Theme' : '🎨 Banner & Theme'}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrefillAndOpenEditor}
                    style={{
                      padding: '9px 12px',
                      borderRadius: 8,
                      border: 'none',
                      backgroundColor: '#eab308',
                      color: '#050608',
                      fontWeight: 900,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    ✏️ Edit Profile
                  </button>
                </div>

                {/* Expandable Customization Drawer */}
                {showCustomizeDrawer && (
                  <div
                    style={{
                      backgroundColor: '#0b0d12',
                      border: '1px solid #334155',
                      borderRadius: 10,
                      padding: 12,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#eab308' }}>
                      CARD COLOR THEME
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                      {(Object.keys(PROFILE_THEMES) as ProfileThemeKey[]).map((key) => {
                        const th = PROFILE_THEMES[key];
                        const active = selectedThemeKey === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setSelectedThemeKey(key)}
                            style={{
                              padding: '7px 10px',
                              borderRadius: 8,
                              border: active
                                ? `2px solid ${th.accent}`
                                : '1px solid #27272a',
                              backgroundColor: active ? '#1e293b' : '#141418',
                              color: '#f8fafc',
                              fontSize: '0.78rem',
                              fontWeight: active ? 800 : 600,
                              cursor: 'pointer',
                              textAlign: 'left',
                            }}
                          >
                            {th.label}
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#eab308', marginTop: 4 }}>
                      CUSTOM BANNER IMAGE
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setBannerFileName(file.name);
                        const reader = new FileReader();
                        reader.onload = () => {
                          setBannerFileBase64(String(reader.result || ''));
                        };
                        reader.readAsDataURL(file);
                      }}
                      style={{ fontSize: '0.76rem', color: '#cbd5e1' }}
                    />
                    {bannerFileName && (
                      <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                        Selected: {bannerFileName}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: 6 }}>
                      <input
                        type="text"
                        value={unsplashQuery}
                        onChange={(e) => setUnsplashQuery(e.target.value)}
                        placeholder="Search Unsplash banners (e.g., warehouse, night sky)"
                        style={{
                          flex: 1,
                          minWidth: 0,
                          padding: '7px 10px',
                          borderRadius: 8,
                          border: '1px solid #3f3f46',
                          backgroundColor: '#141418',
                          color: '#f8fafc',
                          fontSize: '0.78rem',
                        }}
                      />
                      <button
                        type="button"
                        disabled={isSearchingUnsplash}
                        onClick={() => handleSearchUnsplashBanners()}
                        style={{
                          padding: '7px 10px',
                          borderRadius: 8,
                          border: '1px solid #475569',
                          backgroundColor: '#1e293b',
                          color: '#f8fafc',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {isSearchingUnsplash ? '...' : 'Search'}
                      </button>
                    </div>

                    {unsplashResults.length > 0 && (
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(4, 1fr)',
                          gap: 6,
                        }}
                      >
                        {unsplashResults.map((photo) => (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() => setSelectedBannerUrl(photo.full)}
                            style={{
                              padding: 0,
                              border:
                                selectedBannerUrl === photo.full
                                  ? '2px solid #eab308'
                                  : '1px solid #27272a',
                              borderRadius: 6,
                              overflow: 'hidden',
                              cursor: 'pointer',
                              background: 'none',
                              aspectRatio: '16 / 10',
                            }}
                          >
                            <img
                              src={photo.thumb}
                              alt={photo.alt}
                              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
                      <button
                        type="button"
                        disabled={isUploadingBanner}
                        onClick={handleUploadCustomBanner}
                        style={{
                          flex: 1,
                          padding: '8px 10px',
                          borderRadius: 8,
                          border: 'none',
                          backgroundColor: '#22c55e',
                          color: '#050608',
                          fontWeight: 800,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                        }}
                      >
                        {isUploadingBanner ? 'Saving...' : 'Save Banner'}
                      </button>
                      <button
                        type="button"
                        disabled={isUploadingBanner}
                        onClick={handleResetBanner}
                        style={{
                          padding: '8px 10px',
                          borderRadius: 8,
                          border: '1px solid #475569',
                          backgroundColor: '#18181b',
                          color: '#e2e8f0',
                          fontWeight: 700,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                        }}
                      >
                        Reset Banner
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* Profile Editor Modal (modalProfile) */}
      {isProfileEditorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit Associate Profile"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsProfileEditorOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 460,
              maxHeight: '90vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              backgroundColor: '#141418',
              border: '2px solid #eab308',
              borderRadius: 14,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#eab308' }}>
                Edit Profile ({selectedProfileId})
              </h3>
              <button
                type="button"
                onClick={() => setIsProfileEditorOpen(false)}
                style={{
                  background: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: 8,
                  color: '#f8fafc',
                  cursor: 'pointer',
                  padding: '4px 10px',
                }}
              >
                ✕
              </button>
            </div>

            {editorAlert && (
              <div
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  backgroundColor:
                    editorAlert.type === 'error'
                      ? 'rgba(239, 68, 68, 0.2)'
                      : editorAlert.type === 'warning'
                        ? 'rgba(234, 179, 8, 0.2)'
                        : 'rgba(34, 197, 94, 0.2)',
                  color: '#f8fafc',
                  border: '1px solid #475569',
                }}
              >
                {editorAlert.message}
              </div>
            )}

            {/* Profile Photo + Save Photo Only */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: '#0b0d12',
                padding: 10,
                borderRadius: 10,
                border: '1px solid #27272a',
              }}
            >
              <img
                src={editorPreviewPhoto}
                alt="Avatar preview"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #eab308',
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setPhotoFileName(file.name);
                    const reader = new FileReader();
                    reader.onload = () => {
                      setPhotoFileBase64(String(reader.result || ''));
                    };
                    reader.readAsDataURL(file);
                  }}
                  style={{ fontSize: '0.76rem', color: '#cbd5e1' }}
                />
                {photoFileName && (
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    {photoFileName}
                  </span>
                )}
                <button
                  type="button"
                  disabled={isSavingPhotoOnly || !photoFileBase64}
                  onClick={handleSaveProfilePhotoOnly}
                  style={{
                    alignSelf: 'flex-start',
                    padding: '5px 10px',
                    borderRadius: 6,
                    border: '1px solid #eab308',
                    backgroundColor: 'rgba(234, 179, 8, 0.16)',
                    color: '#fde047',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    cursor: photoFileBase64 ? 'pointer' : 'not-allowed',
                  }}
                >
                  {isSavingPhotoOnly ? 'Uploading...' : 'Save Photo Only'}
                </button>
              </div>
            </div>

            {/* Preferred Name */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}>
                Preferred Name
              </label>
              <input
                type="text"
                value={preferredNameInput}
                onChange={(e) => setPreferredNameInput(e.target.value)}
                placeholder="What should we call you?"
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontSize: '0.86rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Pronouns */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}>
                Pronouns
              </label>
              <select
                value={pronounsValue}
                onChange={(e) => setPronounsValue(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontSize: '0.86rem',
                  boxSizing: 'border-box',
                }}
              >
                <option value="clear">Rather Not Say / Clear</option>
                <option value="hehim">He/Him</option>
                <option value="sheher">She/Her</option>
                <option value="theythem">They/Them</option>
                <option value="other">Other (Custom)</option>
              </select>
              {pronounsValue === 'other' && (
                <input
                  type="text"
                  value={otherPronounsInput}
                  onChange={(e) => setOtherPronounsInput(e.target.value)}
                  placeholder="Enter custom pronouns"
                  style={{
                    marginTop: 4,
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: '1px dashed #38bdf8',
                    backgroundColor: '#18181b',
                    color: '#f8fafc',
                    fontSize: '0.84rem',
                    boxSizing: 'border-box',
                  }}
                />
              )}
            </div>

            {/* Hire Date */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}>
                Hire Date
              </label>
              <input
                type="date"
                value={hireDateInput}
                onChange={(e) => setHireDateInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontSize: '0.86rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Multi-select dropdowns */}
            <MultiSelectDropdown
              label="Shift & Site History"
              helperText="Select past/current shifts or sites"
              placeholder="Choose shift/site history..."
              options={HISTORY_OPTIONS}
              selectedKeys={selectedHistoryKeys}
              onChangeKeys={setSelectedHistoryKeys}
              otherText={otherHistoryInput}
              onChangeOtherText={setOtherHistoryInput}
              otherPlaceholder="Custom shift or site..."
            />

            <MultiSelectDropdown
              label="Certified Trainings"
              helperText="Select roles you are trained on"
              placeholder="Choose trainings..."
              options={TRAINING_OPTIONS}
              selectedKeys={selectedTrainingKeys}
              onChangeKeys={setSelectedTrainingKeys}
              otherText={otherTrainingInput}
              onChangeOtherText={setOtherTrainingInput}
              otherPlaceholder="Custom training..."
            />

            <MultiSelectDropdown
              label="Skills & Superpowers"
              helperText="Select your strongest floor/RTS skills"
              placeholder="Choose skills..."
              options={SKILL_OPTIONS}
              selectedKeys={selectedSkillKeys}
              onChangeKeys={setSelectedSkillKeys}
              otherText={otherSkillInput}
              onChangeOtherText={setOtherSkillInput}
              otherPlaceholder="Custom skill..."
            />

            {/* Bio */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}>
                Bio / Floor Notes
              </label>
              <textarea
                rows={3}
                value={bioStoryInput}
                onChange={(e) => setBioStoryInput(e.target.value)}
                placeholder="Share a quick intro, favorite cluster, or fun fact..."
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontSize: '0.84rem',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button
                type="button"
                disabled={isUpdatingProfile}
                onClick={handleUpdateProfile}
                style={{
                  flex: 1,
                  padding: '11px 14px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 900,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                {isUpdatingProfile ? 'Saving Profile...' : 'Save Profile'}
              </button>
              <button
                type="button"
                onClick={() => setIsProfileEditorOpen(false)}
                style={{
                  padding: '11px 14px',
                  borderRadius: 8,
                  border: '1px solid #475569',
                  backgroundColor: '#18181b',
                  color: '#e2e8f0',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Menu Modal */}
      <NavigationMenuModal
        isOpen={isNavMenuOpen}
        onClose={() => setIsNavMenuOpen(false)}
        lang={lang}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'directory') setFooterTab('home');
        }}
        onOpenModalTarget={handleNavMenuModal}
        userName={activeHeaderName}
        isOnline={proxyOperational}
        unreadNotifications={unreadNotifCount}
        onQuickAction={handleQuickAction}
      />

      {/* Manage Account Modal */}
      <ManageAccountModal
        isOpen={isManageAccountOpen}
        onClose={() => setIsManageAccountOpen(false)}
        lang={lang}
        user={currentUser}
        displayNameMode={displayNameMode}
        onChangeDisplayNameMode={(mode) => {
          void saveSettings(settings, lang, mode, false);
        }}
        onSaveProfile={async (patch) => {
          const empId = String(currentUser?.employeeId || '').trim();
          if (empId) {
            const safeEmpId = empId.replace(/'/g, "''");
            const safeName = String(patch.firstName || '').replace(/'/g, "''");
            const safeUsername = String(patch.username || '').replace(/'/g, "''");
            const safeEmail = String(patch.email || '').replace(/'/g, "''");
            await runSqlStatement(`
              UPDATE app_users
              SET Name = '${safeName}',
                  Username = '${safeUsername}',
                  email = '${safeEmail}'
              WHERE LOWER(TRIM(EmployeeID)) = LOWER(TRIM('${safeEmpId}'));
            `);
            await runSqlStatement(`
              INSERT INTO user_profiles (employee_id, preferred_name, email)
              VALUES ('${safeEmpId}', '${safeName}', '${safeEmail}')
              ON DUPLICATE KEY UPDATE
                preferred_name = IF('${safeName}' != '', '${safeName}', preferred_name),
                email = IF('${safeEmail}' != '', '${safeEmail}', email);
            `).catch(() => undefined);
          }
          syncUserPatchToStorage(patch);
        }}
        onLogout={handleLogout}
      />

      {/* RTS Games Modal */}
      <RtsGamesModal
        isOpen={isRtsGamesOpen}
        onClose={() => setIsRtsGamesOpen(false)}
        onSelectGame={(gameId) => {
          setActiveTab(gameId);
          setIsRtsGamesOpen(false);
        }}
      />

      {/* Leaderboard Modal */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        runSqlStatement={runSqlStatement}
        onSelectEmployee={(empId) => {
          setIsLeaderboardOpen(false);
          void handleGetProfile(empId);
        }}
      />

      {/* QR Codes Modal */}
      <QrCodesModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
      />

      {/* Info Modals (Download, DB Preview, Attributions) */}
      <InfoModals
        activeModal={activeInfoModal}
        onClose={() => setActiveInfoModal(null)}
        lang={lang}
        dbStats={dbStats}
        onOpenFeedback={() => openFeedbackMailto('Info Modal')}
        onOpenEqTest={() => window.open(EQ_TEST_URL, '_blank')}
      />
    </div>
  );
}

export default App;