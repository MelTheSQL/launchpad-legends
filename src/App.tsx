import { useEffect, useMemo, useState } from 'react';
import type { LangCode, MainTabId } from './types/app';
import { dictionary, getDictionary } from './data/dictionary';
import { getDebriefGuideHtml } from './data/debriefGuide';
import { HtmlBlock } from './components/HtmlBlock';
import { DatabaseBridgePanel } from './components/DatabaseBridgePanel';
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
import {
  RtsGamesModal,
  NotificationsModal,
} from './components/RtsGamesModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { VsaTabSection } from './components/VsaTabSection';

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

type ProfileThemeKey = 'neon' | 'purple' | 'emerald' | 'amber';
type DisplayNameMode = 'firstName' | 'username';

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

function mapToKeys(rawStr: string | null, revMap: Record<string, string>): string[] {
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

function getInitialSessionUser(): AccountUser | null {
  try {
    const sessionRaw = window.localStorage.getItem('launchpad_session');
    if (sessionRaw) {
      const session = JSON.parse(sessionRaw) as StoredSession;
      if (session?.employeeID && (!session.expiresAt || session.expiresAt > Date.now())) {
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

  // Associate Profile modal state (modalViewProfile)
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

  // Login / Create Account / Forgot Password / Set New PIN modal state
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

  const [settings, setSettings] = useState<AppSettingsState>({
    enableTeamChat: true,
    requireFaceId: false,
    lightMode: false,
    gameSoundEffects: true,
    phoneVibration: true,
  });

  // Modals
  const [isNavMenuOpen, setIsNavMenuOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isManageAccountOpen, setIsManageAccountOpen] = useState<boolean>(false);
  const [isRtsGamesOpen, setIsRtsGamesOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState<boolean>(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState<boolean>(false);
  const [activeInfoModal, setActiveInfoModal] = useState<ActiveInfoModal>(null);

  const [dbStats] = useState<DbPreviewStats>({});
  const [proxyOperational, setProxyOperational] = useState<boolean>(true);

  const showToast = (
    type: 'success' | 'warning' | 'error',
    text: string
  ) => {
    setToastMessage({ type, text });
  };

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

  const activeHeaderName = useMemo(() => {
    if (!currentUser) return null;
    if (displayNameMode === 'username') {
      return currentUser.username || currentUser.firstName || currentUser.employeeId || null;
    }
    return currentUser.firstName || currentUser.username || currentUser.employeeId || null;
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
  const debrief = getDebriefGuideHtml(lang);
  const trimmedQuery = searchTerm.trim();

  const openFeedbackMailto = (contextLabel?: string) => {
    const actor = currentUser?.employeeId || currentUser?.username || 'Guest';
    const subject = encodeURIComponent(
      `RTS App Feedback (${actor})${contextLabel ? ` - ${contextLabel}` : ''}`
    );
    window.open(`mailto:${FEEDBACK_EMAIL}?subject=${subject}`, '_blank');
  };

  const runSqlStatement = async (statement: string) => {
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
        : [];
  };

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

 const persistSessionUser = (row: Record<string, unknown>, fallbackEmpId: string) => {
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
    expiresAt: Date.now() + 12 * 60 * 60 * 1000,
  };

  window.localStorage.setItem('launchpad_session', JSON.stringify(sessionData));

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

  // handleLoginSubmit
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

      // In handleLoginSubmit:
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
}finally {
      setIsLoggingIn(false);
    }
  };

  // loginWithBiometrics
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
  AND au.password_hash = '${safePass}'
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

  // handleSendResetCode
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
      const res = await fetch(SEND_EMAIL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: email,
          code,
          name: 'RTS Team Member',
        }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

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
    if (!resetCodeEntry.trim() || resetCodeEntry.trim() !== resetCodeState) {
      showToast('error', 'Invalid verification code.');
      return;
    }
    if (!newPinInput.trim() || newPinInput.trim().length < 4) {
      showToast('warning', 'PIN / Passcode must be at least 4 characters.');
      return;
    }
    if (newPinInput !== confirmNewPinInput) {
      showToast('error', 'Passwords do not match!');
      return;
    }

    setIsSavingNewPin(true);
    try {
      const safeEmail = resetEmailState.trim().replace(/'/g, "''");
      const safePin = newPinInput.trim().replace(/'/g, "''");
      // In handleSaveNewPin:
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

  // handleRegisterSubmit
  const handleRegisterSubmit = async () => {
    const pass = regPassword.trim();
    const confirm = regConfirmPassword.trim();
    const empId = regEmployeeId.trim();
    const email = regEmail.trim();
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
      showToast(
        'warning',
        '2-20 characters max (no special characters)'
      );
      return;
    }

    setIsRegistering(true);
    try {
      const safeId = empId.replace(/'/g, "''");
      const safePass = pass.replace(/'/g, "''");
      const safeEmail = email.replace(/'/g, "''");
      const safeName = (firstName || empId).replace(/'/g, "''");
      const safeUsername = (handle || safeName.split(' ')[0] || empId).replace(
        /'/g,
        "''"
      );

      // In handleRegisterSubmit:
const sql = `
  INSERT INTO app_users (EmployeeID, Name, Username, email, password_hash)
  VALUES ('${safeId}', '${safeName}', '${safeUsername}', '${safeEmail}', '${safePass}')
  ON DUPLICATE KEY UPDATE
    Name = IF(VALUES(Name) != '', VALUES(Name), Name),
    Username = IF(VALUES(Username) != '', VALUES(Username), Username),
    email = IF(VALUES(email) != '', VALUES(email), email),
    password_hash = VALUES(password_hash);
`;
      await runSqlStatement(sql);

      persistSessionUser(
        {
          EmployeeID: empId,
          real_name: firstName || empId,
          Username: handle || firstName || empId,
          email,
        },
        empId
      );

      setRegPassword('');
      setRegConfirmPassword('');
      setIsLoginModalOpen(false);
      showToast('success', `Account ready! Welcome, ${firstName || empId}!`);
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

  // getProfile utility flow
  const handleGetProfile = async (targetEmployeeId?: string) => {
    const targetId = String(
      targetEmployeeId || currentUser?.employeeId || 'xmelinqu'
    ).trim();
    setIsProfileEditorOpen(false);
    await fetchAssociateProfile(targetId, true);
  };

  // updateStatusOnly flow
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

  // searchUnsplashBanners flow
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

  const persistBannerUrlToDb = async (empId: string, bannerUrl: string | null) => {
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

  // uploadCustomBanner flow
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

  // resetBanner flow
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

  // prefillProfileEditor flow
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

  // Update Photo flow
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

  // updateProfileJS flow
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
  }, [trimmedQuery]);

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
        break;
      case 'gallery':
        break;
      case 'notifications':
        setIsNotificationsOpen(true);
        break;
    }
  };

  const handleNavMenuModal = (target: NavMenuModalTarget) => {
    if (target === 'rts_games') setIsRtsGamesOpen(true);
    if (target === 'account') {
      setAuthTab('login');
      setIsLoginModalOpen(true);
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
    regEmail.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim());
  const regPasswordMismatch =
    regConfirmPassword.length > 0 && regPassword !== regConfirmPassword;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#050608',
        color: '#f8fafc',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: 'flex',
        flexDirection: 'column',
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
            boxShadow: '0 8px 24px rgba(0,0,0,0.65)',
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
        unreadNotifications={currentUser ? 1 : 0}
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
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {/* Quote Banner */}
            <div
              onClick={() =>
                setQuoteIndex((prev) => (prev + 1) % quotes.length)
              }
              title="Click for next quote"
              style={{
                backgroundColor: '#090b10',
                border: '1px solid #1e2430',
                borderRadius: 10,
                padding: '10px 14px',
                textAlign: 'center',
                fontStyle: 'italic',
                fontWeight: 600,
                fontSize: '0.9rem',
                color: '#f1f5f9',
                cursor: 'pointer',
              }}
            >
              {activeQuote}
            </div>

            {/* Search Input */}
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
                border: '1.5px solid #eab308',
                backgroundColor: '#0b0d12',
                color: '#f8fafc',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />

            {/* Empty State: Double Rainbow + Quick Search Buttons */}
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
                    border: '1px solid #262b36',
                    backgroundColor: '#0b0d12',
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
                      color: '#f8fafc',
                    }}
                  >
                    {dictExtra.emptyTitle || 'Oh, hi! 🤩'}
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.88rem',
                      color: '#cbd5e1',
                      lineHeight: 1.45,
                    }}
                  >
                    {dictExtra.emptyBody ||
                      'Search a Name, VIN, partial VIN, Van Number, DSP, Make, Model, Site Code, or Acronym above. Please bear with us as we continue to build our Database!'}
                  </p>
                </div>

                {/* Quick Search Buttons */}
                <div
                  style={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: 10,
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
                        padding: '12px 14px',
                        borderRadius: 10,
                        border: '1px solid #334155',
                        backgroundColor: '#090b10',
                        color: '#facc15',
                        fontWeight: 800,
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                      }}
                    >
                      <span aria-hidden="true">{btn.icon}</span>
                      <span>{btn.label}</span>
                    </button>
                  ))}
                </div>

                <p
                  style={{
                    margin: '2px 0 0',
                    fontSize: '0.82rem',
                    fontStyle: 'italic',
                    color: '#94a3b8',
                  }}
                >
                  {dictExtra.emptySub || 'Or click an icon below for more features!'}
                </p>
              </div>
            ) : (
              /* Compact Preview Rows + Expandable Full Detail Card */
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.78rem',
                    color: '#94a3b8',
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
                      backgroundColor: '#0b0d12',
                      border: '1px solid #262b36',
                      borderRadius: 10,
                      padding: 16,
                      textAlign: 'center',
                      color: '#cbd5e1',
                    }}
                  >
                    No database matches found for <strong>{trimmedQuery}</strong>.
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
                          backgroundColor: '#0b0d12',
                          border: isExpanded
                            ? '1.5px solid #eab308'
                            : '1px solid #262b36',
                          borderLeft: '4px solid #eab308',
                          borderRadius: 10,
                          padding: 12,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                        }}
                      >
                        {/* Compact Preview Row */}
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
                                border: '1px solid #27272a',
                                flexShrink: 0,
                                backgroundColor: '#18181b',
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
                                  color: '#f8fafc',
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
                                  backgroundColor: 'rgba(234, 179, 8, 0.16)',
                                  color: '#facc15',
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
                                  color: '#cbd5e1',
                                }}
                              >
                                {item.previewLines.join(' • ')}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Full Expanded Detail Card */}
                        {isExpanded && (
                          <div
                            style={{
                              paddingTop: 10,
                              borderTop: '1px solid #1e2430',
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
                                  backgroundColor: '#090b10',
                                  borderRadius: 10,
                                  padding: 8,
                                  border: '1px solid #1e2430',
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

                            {/* Email button ONLY for Leadership */}
                            {isLeadership && item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                style={{
                                  display: 'block',
                                  width: '100%',
                                  textAlign: 'center',
                                  padding: '10px 14px',
                                  borderRadius: 8,
                                  backgroundColor: '#eab308',
                                  color: '#050608',
                                  fontWeight: 800,
                                  fontSize: '0.86rem',
                                  textDecoration: 'none',
                                }}
                              >
                                Send Email ({item.email})
                              </a>
                            )}

                            {/* All Detail Lines */}
                            <div
                              style={{
                                backgroundColor: '#141418',
                                border: '1px solid #27272a',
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
                                  style={{ fontSize: '0.82rem', color: '#e2e8f0' }}
                                >
                                  {line}
                                </div>
                              ))}
                            </div>

                            {/* Vehicle-only Disclaimer + Full-Width Log VSA Button */}
                            {isVehicle && (
                              <>
                                <p
                                  style={{
                                    margin: 0,
                                    fontSize: '0.78rem',
                                    color: '#94a3b8',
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
                                    border: 'none',
                                    backgroundColor: '#eab308',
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

                            {/* Employee / Leadership Profile Conditional Notice or Full-Width View Profile Button */}
                            {isPerson &&
                              (item.hasProfile ? (
                                <button
                                  type="button"
                                  onClick={() => handleGetProfile(item.identifier)}
                                  style={{
                                    width: '100%',
                                    padding: '10px 14px',
                                    borderRadius: 8,
                                    border: 'none',
                                    backgroundColor: '#eab308',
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
                                    color: '#cbd5e1',
                                    fontStyle: 'italic',
                                    textAlign: 'center',
                                  }}
                                >
                                  This slacker hasn&apos;t created their profile yet 🤪
                                </div>
                              ))}

                            {/* Feedback Button (always present, matching width) */}
                            <button
                              type="button"
                              onClick={() => openFeedbackMailto(item.title)}
                              style={{
                                width: '100%',
                                padding: '10px 14px',
                                borderRadius: 8,
                                border: '1px solid #475569',
                                backgroundColor: '#090b10',
                                color: '#f8fafc',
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
            defaultEmployeeId={currentUser?.employeeId || currentUser?.username || ''}
          />
        )}

        {/* Info Tabs */}
        {activeTab === 'info' && <InfoTabsSection lang={lang} />}

        {/* Debrief Dilemma Tab */}
        {activeTab === 'debrief' && (
          <>
            <HtmlBlock html={debrief.general} />
            <HtmlBlock html={debrief.layout} />
            <HtmlBlock html={debrief.induct} />
            <HtmlBlock html={debrief.labels} />
            <HtmlBlock html={debrief.receive} />
            <HtmlBlock html={debrief.scrub} />
          </>
        )}

        {/* Game Tabs */}
        {(activeTab === 'safari' ||
          activeTab === 'cart' ||
          activeTab === 'tetris') && (
          <div
            style={{
              backgroundColor: '#0b0d12',
              border: '1px solid #262b36',
              borderRadius: 10,
              padding: 16,
            }}
          >
            <h3 style={{ margin: '0 0 8px 0', color: '#ccff00' }}>
              {mainTabs.find((tab) => tab.id === activeTab)?.title}
            </h3>
            <DatabaseBridgePanel />
          </div>
        )}
      </main>

      {/* Sticky Footer */}
      <div
        style={{
          width: '100%',
          maxWidth: 740,
          margin: '0 auto',
          padding: '0 12px 12px',
          position: 'sticky',
          bottom: 0,
          zIndex: 900,
        }}
      >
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
          onOpenDbModal={() => setActiveInfoModal('db')}
          onOpenAttributionsModal={() => setActiveInfoModal('attributions')}
        />
      </div>

      {/* Login / Create Account Modal (loginModal) */}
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
            {/* Top Tabs: LOG IN / CREATE AN ACCOUNT + Close */}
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
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {/* Log Out + Reset/Refresh */}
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

                {/* Employee ID */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label
                    htmlFor="login-emp-id"
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      color: '#f8fafc',
                    }}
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

                {/* Password */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label
                    htmlFor="login-password"
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      color: '#f8fafc',
                    }}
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

                {/* Use Face ID + Forgot Password? */}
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

                {/* LOG IN Submit Button */}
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
              /* CREATE AN ACCOUNT Tab */
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 11,
                }}
              >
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

      {/* Forgot Password Modal (modalForgotPassword) */}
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
            <h3
              style={{
                margin: 0,
                fontSize: '1.05rem',
                fontWeight: 800,
                color: '#22c55e',
              }}
            >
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

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
              }}
            >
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
                {isSendingResetCode
                  ? 'Sending...'
                  : dictExtra.btnGetCode || 'Get Code'}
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

      {/* Set New PIN Modal (modalSetNewPIN) */}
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
            <h3
              style={{
                margin: 0,
                fontSize: '1.05rem',
                fontWeight: 800,
                color: '#22c55e',
              }}
            >
              Reset PIN / Password
            </h3>
            <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
              Code sent to <strong style={{ color: '#f8fafc' }}>{resetEmailState}</strong>
            </div>

            <input
              type="text"
              value={resetCodeEntry}
              onChange={(e) => setResetCodeEntry(e.target.value)}
              placeholder="6-digit verification code"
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

            <input
              type="password"
              value={newPinInput}
              onChange={(e) => setNewPinInput(e.target.value)}
              placeholder="New PIN / Password"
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

            <input
              type="password"
              value={confirmNewPinInput}
              onChange={(e) => setConfirmNewPinInput(e.target.value)}
              placeholder="Confirm New PIN / Password"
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

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                marginTop: 4,
              }}
            >
              <button
                type="button"
                disabled={isSavingNewPin}
                onClick={handleSaveNewPin}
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
            if (e.target === e.currentTarget) setIsAssociateProfileOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0, 0, 0, 0.86)',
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
              maxHeight: '90vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              backgroundColor: '#141418',
              border: '1px solid #334155',
              borderRadius: 12,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
            }}
          >
            {/* Top Bar: Customize Toggle + Refresh + Close */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
                flexShrink: 0,
              }}
            >
              <button
                type="button"
                onClick={() => setShowCustomizeDrawer((prev) => !prev)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: '1px solid #3f3f46',
                  backgroundColor: showCustomizeDrawer ? '#22c55e' : '#27272a',
                  color: showCustomizeDrawer ? '#050608' : '#f4f4f5',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                <span>{showCustomizeDrawer ? '●' : '○'}</span>
                <span>🎨 Customize &amp; Edit Profile</span>
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  title="Refresh Profile"
                  onClick={() => fetchAssociateProfile(selectedProfileId, true)}
                  style={{
                    background: '#27272a',
                    border: '1px solid #3f3f46',
                    borderRadius: 8,
                    color: '#f4f4f5',
                    padding: '5px 9px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                  }}
                >
                  ↻
                </button>
                <button
                  type="button"
                  onClick={() => setIsAssociateProfileOpen(false)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            {profileBannerMessage && (
              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: 8,
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  color: '#facc15',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {profileBannerMessage}
              </div>
            )}

            {isLoadingProfile ? (
              <div style={{ color: '#94a3b8', fontSize: '0.88rem' }}>
                Loading profile...
              </div>
            ) : profileError ? (
              <div style={{ color: '#f87171', fontSize: '0.85rem' }}>
                {profileError}
              </div>
            ) : (
              associateProfile && (
                <>
                  {/* Scrollable Profile Card */}
                  <div
                    style={{
                      backgroundColor: '#18181b',
                      border: '1px solid #3f3f46',
                      borderRadius: 12,
                      maxHeight: '46vh',
                      overflowY: 'auto',
                      overflowX: 'hidden',
                      flexShrink: 0,
                      color: '#f4f4f5',
                    }}
                  >
                    <div
                      style={{
                        height: 110,
                        backgroundImage: `linear-gradient(180deg, rgba(24,24,27,0.2) 0%, rgba(24,24,27,0.9) 100%), url("${effectiveBanner}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />

                    <div
                      style={{
                        padding: '0 16px 16px',
                        marginTop: -35,
                        position: 'relative',
                      }}
                    >
                      <img
                        src={associateProfile.avatar_url}
                        alt={associateProfile.display_name}
                        style={{
                          width: 72,
                          height: 72,
                          borderRadius: '50%',
                          border: '3px solid #18181b',
                          objectFit: 'cover',
                          backgroundColor: '#27272a',
                        }}
                      />

                      <div style={{ marginTop: 8 }}>
                        <h3
                          style={{
                            margin: 0,
                            fontSize: '1.125rem',
                            color: '#ffffff',
                          }}
                        >
                          {associateProfile.display_name ||
                            associateProfile.preferred_name ||
                            selectedProfileId}
                        </h3>
                        <div
                          style={{
                            fontSize: '0.75rem',
                            color: '#a1a1aa',
                            marginTop: 2,
                          }}
                        >
                          @{associateProfile.employee_id || selectedProfileId} •{' '}
                          {associateProfile.title || 'Associate'} •{' '}
                          {associateProfile.department || 'RTS'}
                        </div>
                        {associateProfile.pronouns && (
                          <div
                            style={{
                              fontSize: '0.72rem',
                              color: '#a1a1aa',
                              marginTop: 2,
                            }}
                          >
                            {associateProfile.pronouns}
                          </div>
                        )}
                      </div>

                      {profileTenureBadge && (
                        <div
                          style={{
                            fontSize: '0.74rem',
                            color: '#d9f99d',
                            fontWeight: 600,
                            marginTop: 4,
                          }}
                        >
                          {profileTenureBadge}
                        </div>
                      )}

                      {associateProfile.status_message && (
                        <div
                          style={{
                            marginTop: 10,
                            padding: '6px 10px',
                            backgroundColor: '#27272a',
                            borderLeft: `3px solid ${activeTheme.border}`,
                            borderRadius: 4,
                            fontSize: '0.78rem',
                            fontStyle: 'italic',
                            color: '#d4d4d8',
                          }}
                        >
                          &ldquo;{associateProfile.status_message}&rdquo;
                        </div>
                      )}

                      <div
                        style={{
                          marginTop: 12,
                          fontSize: '0.82rem',
                          color: associateProfile.bio ? '#d4d4d8' : '#71717a',
                          fontStyle: associateProfile.bio ? 'normal' : 'italic',
                          lineHeight: 1.45,
                          whiteSpace: 'pre-line',
                          overflowWrap: 'anywhere',
                        }}
                      >
                        {associateProfile.bio || 'No bio provided yet.'}
                      </div>

                      {skillsList.length > 0 && (
                        <div style={{ marginTop: 14 }}>
                          <div
                            style={{
                              fontSize: '0.65rem',
                              fontWeight: 700,
                              letterSpacing: '0.8px',
                              color: '#a1a1aa',
                              textTransform: 'uppercase',
                              marginBottom: 6,
                            }}
                          >
                            Skills &amp; Experience
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: 6,
                            }}
                          >
                            {skillsList.map((s, idx) => (
                              <span
                                key={`${s}-${idx}`}
                                style={{
                                  backgroundColor: activeTheme.accent,
                                  color: activeTheme.text,
                                  fontSize: '0.66rem',
                                  fontWeight: 700,
                                  padding: '3px 8px',
                                  borderRadius: 12,
                                  textTransform: 'uppercase',
                                }}
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {trainingsList.length > 0 && (
                        <div style={{ marginTop: 12 }}>
                          <div
                            style={{
                              fontSize: '0.65rem',
                              fontWeight: 700,
                              letterSpacing: '0.8px',
                              color: '#a1a1aa',
                              textTransform: 'uppercase',
                              marginBottom: 6,
                            }}
                          >
                            Trainings Completed
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: 6,
                            }}
                          >
                            {trainingsList.map((tr, idx) => (
                              <span
                                key={`${tr}-${idx}`}
                                style={{
                                  backgroundColor: '#27272a',
                                  color: '#f4f4f5',
                                  border: '1px solid #3f3f46',
                                  fontSize: '0.66rem',
                                  fontWeight: 600,
                                  padding: '3px 8px',
                                  borderRadius: 12,
                                }}
                              >
                                {tr}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {historyList.length > 0 && (
                        <div style={{ marginTop: 12 }}>
                          <div
                            style={{
                              fontSize: '0.65rem',
                              fontWeight: 700,
                              letterSpacing: '0.8px',
                              color: '#a1a1aa',
                              textTransform: 'uppercase',
                              marginBottom: 6,
                            }}
                          >
                            Shift &amp; Site History
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: 6,
                            }}
                          >
                            {historyList.map((h, idx) => (
                              <span
                                key={`${h}-${idx}`}
                                style={{
                                  backgroundColor: '#1f2937',
                                  color: '#93c5fd',
                                  border: '1px solid #374151',
                                  fontSize: '0.66rem',
                                  fontWeight: 600,
                                  padding: '3px 8px',
                                  borderRadius: 12,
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

                  {/* Update Status Row */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      flexShrink: 0,
                    }}
                  >
                    <label
                      htmlFor="inp-status-update"
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        color: '#e2e8f0',
                      }}
                    >
                      Update Status
                    </label>
                    <div style={{ display: 'flex', gap: 8, minWidth: 0 }}>
                      <input
                        id="inp-status-update"
                        type="text"
                        value={statusInput}
                        onChange={(e) => setStatusInput(e.target.value)}
                        placeholder="What's on your mind?"
                        style={{
                          flex: 1,
                          minWidth: 0,
                          padding: '9px 12px',
                          borderRadius: 8,
                          border: '1px solid #3f3f46',
                          backgroundColor: '#e2e8f0',
                          color: '#090b10',
                          fontSize: '0.86rem',
                          boxSizing: 'border-box',
                        }}
                      />
                      <button
                        type="button"
                        disabled={isUpdatingStatus}
                        onClick={handleUpdateStatusOnly}
                        style={{
                          padding: '9px 16px',
                          borderRadius: 8,
                          border: '1.5px solid #eab308',
                          backgroundColor: '#090b10',
                          color: '#f8fafc',
                          fontWeight: 700,
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          flexShrink: 0,
                        }}
                      >
                        {isUpdatingStatus ? 'Saving...' : 'Submit'}
                      </button>
                    </div>
                  </div>

                  {/* Collapsible Customization Container */}
                  {showCustomizeDrawer && (
                    <div
                      style={{
                        backgroundColor: '#090b10',
                        border: '1px solid #3f3f46',
                        borderRadius: 10,
                        padding: 12,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                        width: '100%',
                        boxSizing: 'border-box',
                        overflow: 'hidden',
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
                          gap: 10,
                          alignItems: 'end',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 4,
                            minWidth: 0,
                          }}
                        >
                          <label
                            htmlFor="drp-card-theme"
                            style={{
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              color: '#e2e8f0',
                            }}
                          >
                            {dictExtra.drpCardTheme || 'Change Color Theme'}
                          </label>
                          <select
                            id="drp-card-theme"
                            value={selectedThemeKey}
                            onChange={(e) =>
                              setSelectedThemeKey(
                                e.target.value as ProfileThemeKey
                              )
                            }
                            style={{
                              width: '100%',
                              minWidth: 0,
                              padding: '9px 10px',
                              borderRadius: 8,
                              border: '1px solid #475569',
                              backgroundColor: '#e2e8f0',
                              color: '#090b10',
                              fontWeight: 700,
                              fontSize: '0.82rem',
                              boxSizing: 'border-box',
                            }}
                          >
                            <option value="neon">Cyber Neon</option>
                            <option value="purple">Purple Haze</option>
                            <option value="emerald">Green Mile</option>
                            <option value="amber">Avery Day is the Same</option>
                          </select>
                        </div>

                        <button
                          type="button"
                          onClick={handlePrefillAndOpenEditor}
                          style={{
                            width: '100%',
                            minWidth: 0,
                            padding: '9px 10px',
                            borderRadius: 8,
                            border: '1.5px solid #eab308',
                            backgroundColor: '#141418',
                            color: '#f8fafc',
                            fontWeight: 800,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            boxSizing: 'border-box',
                          }}
                        >
                          Edit Profile Content
                        </button>
                      </div>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
                          gap: 10,
                          alignItems: 'start',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 6,
                            minWidth: 0,
                          }}
                        >
                          <label
                            htmlFor="file-picker-banner"
                            style={{
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              color: '#e2e8f0',
                            }}
                          >
                            Customize Banner
                          </label>
                          <input
                            id="file-picker-banner"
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
                            style={{
                              width: '100%',
                              minWidth: 0,
                              fontSize: '0.74rem',
                              color: '#cbd5e1',
                            }}
                          />
                          {bannerFileName && (
                            <span
                              style={{
                                fontSize: '0.72rem',
                                color: '#facc15',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              Selected: {bannerFileName}
                            </span>
                          )}
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 6,
                            minWidth: 0,
                          }}
                        >
                          <label
                            htmlFor="inp-unsplash-banner"
                            style={{
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              color: '#e2e8f0',
                            }}
                          >
                            Search Unsplash Banners
                          </label>
                          <div
                            style={{
                              display: 'flex',
                              gap: 6,
                              minWidth: 0,
                              width: '100%',
                            }}
                          >
                            <input
                              id="inp-unsplash-banner"
                              type="text"
                              value={unsplashQuery}
                              onChange={(e) => setUnsplashQuery(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  handleSearchUnsplashBanners();
                                }
                              }}
                              placeholder="warehouse, night..."
                              style={{
                                flex: 1,
                                minWidth: 0,
                                padding: '8px 8px',
                                borderRadius: 8,
                                border: '1px solid #475569',
                                backgroundColor: '#e2e8f0',
                                color: '#090b10',
                                fontSize: '0.78rem',
                                boxSizing: 'border-box',
                              }}
                            />
                            <button
                              type="button"
                              disabled={isSearchingUnsplash}
                              onClick={() => handleSearchUnsplashBanners()}
                              style={{
                                padding: '8px 9px',
                                borderRadius: 8,
                                border: '1px solid #eab308',
                                backgroundColor: '#18181b',
                                color: '#facc15',
                                fontWeight: 700,
                                fontSize: '0.74rem',
                                cursor: 'pointer',
                                flexShrink: 0,
                              }}
                            >
                              {isSearchingUnsplash ? '...' : 'Search'}
                            </button>
                          </div>
                        </div>
                      </div>

                      {unsplashResults.length > 0 && (
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                            gap: 6,
                          }}
                        >
                          {unsplashResults.map((photo) => {
                            const isPicked = selectedBannerUrl === photo.full;
                            return (
                              <button
                                key={photo.id}
                                type="button"
                                onClick={() => {
                                  setSelectedBannerUrl(photo.full);
                                  setBannerFileBase64('');
                                  setBannerFileName('');
                                }}
                                style={{
                                  padding: 0,
                                  minWidth: 0,
                                  borderRadius: 6,
                                  overflow: 'hidden',
                                  border: isPicked
                                    ? '2px solid #facc15'
                                    : '1px solid #3f3f46',
                                  background: '#18181b',
                                  cursor: 'pointer',
                                  aspectRatio: '16 / 10',
                                }}
                              >
                                <img
                                  src={photo.thumb}
                                  alt={photo.alt}
                                  style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    display: 'block',
                                  }}
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}

                      <button
                        type="button"
                        disabled={isUploadingBanner}
                        onClick={handleUploadCustomBanner}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: 8,
                          border: '1px solid #475569',
                          backgroundColor: '#141418',
                          color: '#facc15',
                          fontWeight: 800,
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          boxSizing: 'border-box',
                        }}
                      >
                        {isUploadingBanner
                          ? 'Saving Banner...'
                          : 'Submit New Banner'}
                      </button>

                      <button
                        type="button"
                        disabled={isUploadingBanner}
                        onClick={handleResetBanner}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: 8,
                          border: '1px solid #38bdf8',
                          backgroundColor: '#090b10',
                          color: '#e2e8f0',
                          fontWeight: 700,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          boxSizing: 'border-box',
                        }}
                      >
                        Reset Banner to Default
                      </button>
                    </div>
                  )}
                </>
              )
            )}
          </div>
        </div>
      )}

      {/* Full Profile Editor Modal (modalProfile) */}
      {isProfileEditorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit Profile"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsProfileEditorOpen(false);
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
              maxWidth: 500,
              maxHeight: '92vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              backgroundColor: '#090b10',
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
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 10,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 900,
                    letterSpacing: '0.04em',
                    color: '#22c55e',
                    lineHeight: 1.2,
                  }}
                >
                  YOU ARE WHO,
                  <br />
                  WHO YOU ARE
                </div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    color: '#94a3b8',
                    marginTop: 4,
                  }}
                >
                  Associate ID:{' '}
                  <strong style={{ color: '#f8fafc' }}>
                    {associateProfile?.employee_id || selectedProfileId}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsProfileEditorOpen(false)}
                style={{
                  background: '#18181b',
                  border: '1px solid #3f3f46',
                  borderRadius: 8,
                  color: '#ffffff',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  padding: '5px 9px',
                }}
              >
                ✕
              </button>
            </div>

            {editorAlert && (
              <div
                style={{
                  padding: '9px 12px',
                  borderRadius: 8,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  backgroundColor:
                    editorAlert.type === 'success'
                      ? 'rgba(34, 197, 94, 0.15)'
                      : 'rgba(234, 179, 8, 0.15)',
                  border: `1px solid ${
                    editorAlert.type === 'success' ? '#22c55e' : '#eab308'
                  }`,
                  color: editorAlert.type === 'success' ? '#86efac' : '#fde047',
                }}
              >
                {editorAlert.message}
              </div>
            )}

            <div
              style={{
                backgroundColor: '#141418',
                border: '1px solid #27272a',
                borderRadius: 10,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img
                  src={editorPreviewPhoto}
                  alt="Profile photo preview"
                  style={{
                    width: 68,
                    height: 84,
                    objectFit: 'cover',
                    borderRadius: 8,
                    border: '2px solid #eab308',
                    flexShrink: 0,
                    backgroundColor: '#18181b',
                  }}
                />
                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <label
                    htmlFor="file-picker-profile-photo"
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#f8fafc',
                    }}
                  >
                    Profile Photo
                  </label>
                  <input
                    id="file-picker-profile-photo"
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
                    style={{
                      width: '100%',
                      fontSize: '0.76rem',
                      color: '#cbd5e1',
                    }}
                  />
                  {photoFileName && (
                    <span
                      style={{
                        fontSize: '0.72rem',
                        color: '#facc15',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {photoFileName}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                disabled={isSavingPhotoOnly}
                onClick={handleSaveProfilePhotoOnly}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: '1px solid #eab308',
                  backgroundColor: '#18181b',
                  color: '#facc15',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                {isSavingPhotoOnly ? 'Updating Photo...' : 'Update Photo'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="inp-preferred-name"
                style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}
              >
                Preferred Name
              </label>
              <input
                id="inp-preferred-name"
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
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label
                htmlFor="drp-pronouns"
                style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}
              >
                Preferred Pronouns
              </label>
              <select
                id="drp-pronouns"
                value={pronounsValue}
                onChange={(e) => setPronounsValue(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              >
                <option value="hehim">{dictExtra.optHeHim || 'He/Him'}</option>
                <option value="sheher">{dictExtra.optSheHer || 'She/Her'}</option>
                <option value="theythem">
                  {dictExtra.optTheyThem || 'They/Them'}
                </option>
                <option value="other">{dictExtra.optOther || 'Other'}</option>
                <option value="clear">
                  {dictExtra.optRatherNot || "I'd Rather Not"}
                </option>
              </select>
              {pronounsValue === 'other' && (
                <input
                  type="text"
                  value={otherPronounsInput}
                  onChange={(e) => setOtherPronounsInput(e.target.value)}
                  placeholder="Add other pronouns"
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: 8,
                    border: '1px solid #eab308',
                    backgroundColor: '#141418',
                    color: '#f8fafc',
                    fontSize: '0.85rem',
                    boxSizing: 'border-box',
                  }}
                />
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="inp-hire-date"
                style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}
              >
                Hire Date
              </label>
              <input
                id="inp-hire-date"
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
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <MultiSelectDropdown
              label="Shift and Site History"
              helperText="What's your story?"
              placeholder="Select shift & site history..."
              options={HISTORY_OPTIONS}
              selectedKeys={selectedHistoryKeys}
              onChangeKeys={setSelectedHistoryKeys}
              otherText={otherHistoryInput}
              onChangeOtherText={setOtherHistoryInput}
              otherPlaceholder="Add other history"
            />

            <MultiSelectDropdown
              label="Trainings Completed"
              helperText="Choose all that apply, but don't lie!"
              placeholder="Select trainings completed..."
              options={TRAINING_OPTIONS}
              selectedKeys={selectedTrainingKeys}
              onChangeKeys={setSelectedTrainingKeys}
              otherText={otherTrainingInput}
              onChangeOtherText={setOtherTrainingInput}
              otherPlaceholder="Add other training"
            />

            <MultiSelectDropdown
              label="Skills and Experience"
              helperText="What are you recognized for, or SHOULD be?"
              placeholder="Select skills & experience..."
              options={SKILL_OPTIONS}
              selectedKeys={selectedSkillKeys}
              onChangeKeys={setSelectedSkillKeys}
              otherText={otherSkillInput}
              onChangeOtherText={setOtherSkillInput}
              otherPlaceholder="Add other skill/experience"
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="inp-profile-story"
                style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}
              >
                What Else?
              </label>
              <textarea
                id="inp-profile-story"
                rows={6}
                value={bioStoryInput}
                onChange={(e) => setBioStoryInput(e.target.value)}
                placeholder="Anything you want. Go for it!"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontSize: '0.85rem',
                  lineHeight: 1.45,
                  resize: 'vertical',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <button
              type="button"
              disabled={isUpdatingProfile}
              onClick={handleUpdateProfile}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: 8,
                border: 'none',
                backgroundColor: '#eab308',
                color: '#050608',
                fontWeight: 900,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              {isUpdatingProfile ? 'Updating Profile...' : 'Update Profile'}
            </button>

            <button
              type="button"
              onClick={() =>
                handleGetProfile(
                  associateProfile?.employee_id || selectedProfileId
                )
              }
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 8,
                border: '1.5px solid #eab308',
                backgroundColor: '#141418',
                color: '#f8fafc',
                fontWeight: 800,
                fontSize: '0.86rem',
                cursor: 'pointer',
              }}
            >
              View Profile
            </button>

            <div style={{ textAlign: 'center', paddingTop: 2 }}>
              <a
                href={EQ_TEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#22c55e',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  textDecoration: 'underline',
                }}
              >
                Want to Know Yourself Better?
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Menu Modal */}
      <NavigationMenuModal
        isOpen={isNavMenuOpen}
        onClose={() => setIsNavMenuOpen(false)}
        lang={lang}
        isLoggedIn={Boolean(currentUser)}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'directory') setFooterTab('home');
        }}
        onOpenModal={handleNavMenuModal}
        onLogout={handleLogout}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        lang={lang}
        onChangeLang={setLang}
        settings={settings}
        onChangeSettings={setSettings}
        user={
          currentUser
            ? {
                employeeId: currentUser.employeeId,
                username: currentUser.username,
                firstName: currentUser.firstName,
                name: activeHeaderName || currentUser.firstName || currentUser.username,
              }
            : null
        }
      />

      {/* Display Name Toggle Bar inside Settings access */}
      {isSettingsOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10003,
            backgroundColor: '#111318',
            border: '1px solid #eab308',
            borderRadius: 10,
            padding: '8px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: '0.8rem',
          }}
        >
          <span style={{ color: '#e2e8f0', fontWeight: 700 }}>
            Display Name In App:
          </span>
          <button
            type="button"
            onClick={() => setDisplayNameMode('firstName')}
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              border: '1px solid #3f3f46',
              backgroundColor:
                displayNameMode === 'firstName' ? '#eab308' : '#18181b',
              color: displayNameMode === 'firstName' ? '#050608' : '#f8fafc',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            First Name
          </button>
          <button
            type="button"
            onClick={() => setDisplayNameMode('username')}
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              border: '1px solid #3f3f46',
              backgroundColor:
                displayNameMode === 'username' ? '#eab308' : '#18181b',
              color: displayNameMode === 'username' ? '#050608' : '#f8fafc',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            Username
          </button>
        </div>
      )}

      {/* Manage Account Modal */}
      <ManageAccountModal
        isOpen={isManageAccountOpen}
        onClose={() => setIsManageAccountOpen(false)}
        lang={lang}
        user={currentUser}
        onUpdateUser={(patch) => {
          setCurrentUser((prev) => {
            const next = prev ? { ...prev, ...patch } : null;
            if (next) {
              window.localStorage.setItem('ll_current_user', JSON.stringify(next));
            }
            return next;
          });
        }}
        onAccountDeleted={handleLogout}
      />

      {/* RTS Games Modal */}
      <RtsGamesModal
        isOpen={isRtsGamesOpen}
        onClose={() => setIsRtsGamesOpen(false)}
        onSelectGameTab={(tab) => setActiveTab(tab)}
      />

      {/* Notifications Modal */}
      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        unreadCount={currentUser ? 1 : 0}
      />

      {/* Leaderboard Modal */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        lang={lang}
      />

      {/* Existing Info & QR Modals */}
      <InfoModals
        lang={lang}
        activeModal={activeInfoModal}
        onOpenModal={setActiveInfoModal}
        onClose={() => setActiveInfoModal(null)}
        dbStats={dbStats}
        theme={settings.lightMode ? 'light' : 'dark'}
        showTriggerButtons={false}
      />

      <QrCodesModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        t={t}
      />
    </div>
  );
}

export default App;