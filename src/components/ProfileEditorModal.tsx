// src/components/ProfileEditorModal.tsx
import React, { useCallback, useEffect, useState } from 'react';

export interface EditorCurrentUser {
  employeeId?: string;
  username?: string;
  firstName?: string;
  email?: string;
}

export interface EditableAssociateProfile {
  employee_id: string;
  display_name: string;
  preferred_name: string | null;
  pronouns: string | null;
  bio: string | null;
  skills: string | null;
  trainings: string | null;
  shift_history: string | null;
  avatar_url: string;
  card_theme: string | null;
  hire_date: string | null;
}

interface MultiDropdownOption {
  label: string;
  value: string;
  caption?: string;
}

export interface ProfileEditorModalProps {
  isOpen: boolean;
  targetEmployeeId?: string;
  initialProfile?: Partial<EditableAssociateProfile> | null;
  currentUser: EditorCurrentUser | null;
  onClose: () => void;
  onSaved?: (updatedEmployeeId: string) => void;
}

const PROXY_BASE = 'https://tidb-proxy.vercel.app';
const PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || `${PROXY_BASE}/api/query`;
const CLOUDINARY_UPLOAD_URL =
  'https://api.cloudinary.com/v1_1/MelTheSQL/image/upload';
const CLOUDINARY_UPLOAD_PRESET = 'lpl_images';
const PLACEHOLDER_EMP =
  'https://res.cloudinary.com/melthesql/image/upload/placeholder_employee.jpg';
const EQ_TEST_URL =
  'https://testyourself.psychtests.com/testid/Emotional-Intelligence-Test';

const HISTORY_OPTIONS: MultiDropdownOption[] = [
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

const TRAINING_OPTIONS: MultiDropdownOption[] = [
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

const SKILL_OPTIONS: MultiDropdownOption[] = [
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

function mapToKeys(
  rawStr: string | null | undefined,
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
  rawStr: string | null | undefined,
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
      <span style={{ fontSize: '0.76rem', color: '#94a3b8', fontStyle: 'italic' }}>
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

export const ProfileEditorModal: React.FC<ProfileEditorModalProps> = ({
  isOpen,
  targetEmployeeId,
  initialProfile,
  currentUser,
  onClose,
  onSaved,
}) => {
  const [isLoadingInitial, setIsLoadingInitial] = useState<boolean>(false);
  const [currentAvatarUrl, setCurrentAvatarUrl] =
    useState<string>(PLACEHOLDER_EMP);
  const [activeCardTheme, setActiveCardTheme] = useState<string>('amber');

  const [editorAlert, setEditorAlert] = useState<{
    type: 'success' | 'warning' | 'error';
    message: string;
  } | null>(null);

  const [photoFileName, setPhotoFileName] = useState<string>('');
  const [photoFileBase64, setPhotoFileBase64] = useState<string>('');
  const [isSavingPhotoOnly, setIsSavingPhotoOnly] = useState<boolean>(false);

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
  const [isUpdatingProfile, setIsUpdatingProfile] = useState<boolean>(false);

  const resolvedEmployeeId = String(
    targetEmployeeId ||
      initialProfile?.employee_id ||
      currentUser?.employeeId ||
      currentUser?.username ||
      'xmelinqu'
  ).trim();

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

  const applyProfileToForm = useCallback(
    (profile: Partial<EditableAssociateProfile>) => {
      const rawP = String(profile.pronouns || '').trim();
      const mappedPronoun = !rawP
        ? 'clear'
        : REV_PRONOUNS[rawP] ||
          (rawP.toLowerCase() === "i'd rather not" ? 'clear' : 'other');

      const rawDbHire = String(profile.hire_date || '').trim().slice(0, 10);

      setEditorAlert(null);
      setPhotoFileBase64('');
      setPhotoFileName('');
      setCurrentAvatarUrl(resolveAvatarUrl(profile.avatar_url));
      setActiveCardTheme(String(profile.card_theme || 'amber'));
      setPreferredNameInput(
        String(profile.preferred_name || profile.display_name || '')
      );
      setPronounsValue(mappedPronoun);
      setOtherPronounsInput(mappedPronoun === 'other' ? rawP : '');
      setHireDateInput(/^\d{4}-\d{2}-\d{2}$/.test(rawDbHire) ? rawDbHire : '');
      setSelectedHistoryKeys(mapToKeys(profile.shift_history, REV_HISTORY));
      setOtherHistoryInput(
        extractCustomValues(profile.shift_history, REV_HISTORY)
      );
      setSelectedTrainingKeys(mapToKeys(profile.trainings, REV_TRAININGS));
      setOtherTrainingInput(
        extractCustomValues(profile.trainings, REV_TRAININGS)
      );
      setSelectedSkillKeys(mapToKeys(profile.skills, REV_SKILLS));
      setOtherSkillInput(extractCustomValues(profile.skills, REV_SKILLS));
      setBioStoryInput(String(profile.bio || ''));
    },
    []
  );

  useEffect(() => {
    if (!isOpen) return;

    if (initialProfile) {
      applyProfileToForm(initialProfile);
      return;
    }

    let cancelled = false;
    setIsLoadingInitial(true);
    setEditorAlert(null);

    const safeId = resolvedEmployeeId.replace(/'/g, "''");
    const sql = `
      SELECT
        COALESCE(up.employee_id, e.EmployeeID, l.EmployeeID, '${safeId}') AS employee_id,
        COALESCE(
          NULLIF(TRIM(up.preferred_name), ''),
          NULLIF(TRIM(au.Name), ''),
          SUBSTRING_INDEX(NULLIF(TRIM(e.Name), ''), ' ', 1),
          SUBSTRING_INDEX(NULLIF(TRIM(l.Name), ''), ' ', 1),
          '${safeId}'
        ) AS display_name,
        up.preferred_name,
        up.pronouns,
        up.bio,
        up.skills,
        up.trainings,
        up.shift_history,
        COALESCE(NULLIF(TRIM(up.avatar_url), ''), NULLIF(TRIM(e.PhotoURL), ''), 'placeholder_employee.jpg') AS avatar_url,
        up.card_theme,
        e.HireDate AS hire_date
      FROM (SELECT '${safeId}' AS target_id) req
      LEFT JOIN user_profiles up ON CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
      LEFT JOIN app_users au ON CONVERT(LOWER(TRIM(au.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
      LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4)
      LEFT JOIN Leadership l ON CONVERT(LOWER(TRIM(l.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(req.target_id)) USING utf8mb4);
    `.trim();

    void (async () => {
      try {
        const rows = await runSqlStatement(sql);
        if (cancelled) return;
        const row = (rows[0] || {}) as Record<string, unknown>;
        applyProfileToForm({
          employee_id: String(row.employee_id || resolvedEmployeeId),
          display_name: String(row.display_name || resolvedEmployeeId),
          preferred_name: row.preferred_name ? String(row.preferred_name) : null,
          pronouns: row.pronouns ? String(row.pronouns) : null,
          bio: row.bio ? String(row.bio) : null,
          skills: row.skills ? String(row.skills) : null,
          trainings: row.trainings ? String(row.trainings) : null,
          shift_history: row.shift_history ? String(row.shift_history) : null,
          avatar_url: String(row.avatar_url || PLACEHOLDER_EMP),
          card_theme: row.card_theme ? String(row.card_theme) : 'amber',
          hire_date: row.hire_date ? String(row.hire_date) : null,
        });
      } catch (err) {
        if (!cancelled) {
          setEditorAlert({
            type: 'error',
            message:
              err instanceof Error
                ? err.message
                : 'Unable to load profile fields',
          });
        }
      } finally {
        if (!cancelled) setIsLoadingInitial(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    isOpen,
    initialProfile,
    resolvedEmployeeId,
    applyProfileToForm,
    runSqlStatement,
  ]);

  if (!isOpen) return null;

  const editorPreviewPhoto = photoFileBase64
    ? photoFileBase64.startsWith('data:')
      ? photoFileBase64
      : `data:image/jpeg;base64,${photoFileBase64}`
    : currentAvatarUrl;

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
    const empId = resolvedEmployeeId.replace(/'/g, "''");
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

      await runSqlStatement(`
        UPDATE Employees
        SET PhotoURL = '${cleanPhoto}'
        WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4);
      `);

      setCurrentAvatarUrl(photoVal);
      setPhotoFileBase64('');
      setPhotoFileName('');
      onSaved?.(resolvedEmployeeId);
      onClose();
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
    const empId = resolvedEmployeeId.replace(/'/g, "''");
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
      const theme = (activeCardTheme || 'amber').trim().replace(/'/g, "''");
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
          '${theme}'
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
        await runSqlStatement(`
          UPDATE Employees
          SET PhotoURL = '${photoUrl}'
          WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4);
        `);
      }

      if (cleanHireDate) {
        await runSqlStatement(`
          UPDATE Employees
          SET HireDate = '${cleanHireDate}'
          WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${empId}')) USING utf8mb4);
        `);
      }

      setPhotoFileBase64('');
      setPhotoFileName('');
      onSaved?.(resolvedEmployeeId);
      onClose();
    } catch (err) {
      setEditorAlert({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to update profile',
      });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit Associate Profile"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10003,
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
          maxHeight: '92vh',
          overflowY: 'auto',
          overflowX: 'hidden',
          backgroundColor: '#111318',
          border: '1.5px solid #eab308',
          borderRadius: 14,
          padding: 16,
          color: '#f8fafc',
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
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: '1.08rem',
                fontWeight: 900,
                color: '#eab308',
              }}
            >
              Edit Associate Profile
            </h3>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#10b981',
                letterSpacing: 0.6,
              }}
            >
              YOU ARE WHO, WHO YOU ARE • @{resolvedEmployeeId}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: '#18181b',
              border: '1px solid #3f3f46',
              borderRadius: 8,
              color: '#f8fafc',
              padding: '4px 9px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>

        {isLoadingInitial ? (
          <div style={{ fontSize: '0.84rem', color: '#94a3b8', padding: 12 }}>
            Loading profile fields...
          </div>
        ) : (
          <>
            {editorAlert && (
              <div
                style={{
                  padding: 10,
                  borderRadius: 8,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  backgroundColor:
                    editorAlert.type === 'success'
                      ? 'rgba(34, 197, 94, 0.16)'
                      : editorAlert.type === 'warning'
                        ? 'rgba(234, 179, 8, 0.16)'
                        : 'rgba(239, 68, 68, 0.16)',
                  color:
                    editorAlert.type === 'success'
                      ? '#86efac'
                      : editorAlert.type === 'warning'
                        ? '#fde047'
                        : '#fca5a5',
                }}
              >
                {editorAlert.message}
              </div>
            )}

            {/* Avatar Photo Upload */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img
                src={editorPreviewPhoto}
                alt="Profile preview"
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #eab308',
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setPhotoFileName(file.name);
                    const reader = new FileReader();
                    reader.onload = () =>
                      setPhotoFileBase64(String(reader.result || ''));
                    reader.readAsDataURL(file);
                  }}
                  style={{ fontSize: '0.76rem', color: '#e2e8f0' }}
                />
                {photoFileName && (
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    {photoFileName}
                  </span>
                )}
                {photoFileBase64 && (
                  <button
                    type="button"
                    disabled={isSavingPhotoOnly}
                    onClick={() => {
                      void handleSaveProfilePhotoOnly();
                    }}
                    style={{
                      alignSelf: 'flex-start',
                      padding: '5px 10px',
                      borderRadius: 6,
                      border: '1px solid #38bdf8',
                      backgroundColor: 'rgba(56, 189, 248, 0.15)',
                      color: '#7dd3fc',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {isSavingPhotoOnly ? 'Uploading...' : 'Save Photo Only'}
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label
                style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}
              >
                Preferred Name
              </label>
              <input
                type="text"
                value={preferredNameInput}
                onChange={(e) => setPreferredNameInput(e.target.value)}
                placeholder="Preferred display name"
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label
                style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}
              >
                Preferred Pronouns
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
                <option value="clear">I&apos;d Rather Not / Clear</option>
                <option value="hehim">He/Him</option>
                <option value="sheher">She/Her</option>
                <option value="theythem">They/Them</option>
                <option value="other">+ Other</option>
              </select>
              {pronounsValue === 'other' && (
                <input
                  type="text"
                  value={otherPronounsInput}
                  onChange={(e) => setOtherPronounsInput(e.target.value)}
                  placeholder="Enter custom pronouns"
                  style={{
                    marginTop: 6,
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label
                style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}
              >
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

            <MultiSelectDropdown
              label="Shift and Site History"
              helperText="What's your story? Select past/current sites or shift types"
              placeholder="What's your story?"
              options={HISTORY_OPTIONS}
              selectedKeys={selectedHistoryKeys}
              onChangeKeys={setSelectedHistoryKeys}
              otherText={otherHistoryInput}
              onChangeOtherText={setOtherHistoryInput}
              otherPlaceholder="Add custom site or shift history..."
            />

            <MultiSelectDropdown
              label="Trainings Completed"
              helperText="Choose all that apply, but don't lie!"
              placeholder="Choose all that apply, but don't lie!"
              options={TRAINING_OPTIONS}
              selectedKeys={selectedTrainingKeys}
              onChangeKeys={setSelectedTrainingKeys}
              otherText={otherTrainingInput}
              onChangeOtherText={setOtherTrainingInput}
              otherPlaceholder="Add other training..."
            />

            <MultiSelectDropdown
              label="Skills and Experience"
              helperText="What are you recognized for, or SHOULD be?"
              placeholder="What are you recognized for, or SHOULD be?"
              options={SKILL_OPTIONS}
              selectedKeys={selectedSkillKeys}
              onChangeKeys={setSelectedSkillKeys}
              otherText={otherSkillInput}
              onChangeOtherText={setOtherSkillInput}
              otherPlaceholder="Add other skill/experience..."
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label
                style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0' }}
              >
                What Else?
              </label>
              <textarea
                rows={4}
                value={bioStoryInput}
                onChange={(e) => setBioStoryInput(e.target.value)}
                placeholder="Anything you want. Go for it!"
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#f8fafc',
                  fontSize: '0.86rem',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <a
              href={EQ_TEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#34d399',
                fontWeight: 800,
                fontSize: '0.82rem',
                textDecoration: 'underline',
              }}
            >
              Want to Know Yourself Better?
            </a>

            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
              <button
                type="button"
                disabled={isUpdatingProfile}
                onClick={() => {
                  void handleUpdateProfile();
                }}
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
                {isUpdatingProfile ? 'Saving...' : 'Update Profile'}
              </button>
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: '11px 14px',
                  borderRadius: 8,
                  border: '1px solid #3f3f46',
                  backgroundColor: '#18181b',
                  color: '#e2e8f0',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                }}
              >
                View Profile / Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};