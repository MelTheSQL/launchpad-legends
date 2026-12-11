import React, { useCallback, useEffect, useState } from 'react';
import {
  type EditableAssociateProfile,
  ProfileEditorModal,
} from './ProfileEditorModal';

export interface ProfileCurrentUser {
  employeeId?: string;
  username?: string;
  firstName?: string;
  email?: string;
}

export interface AssociateProfileData extends EditableAssociateProfile {
  title: string;
  department: string;
  status_message: string | null;
  banner_url: string | null;
}

export type ProfileThemeKey = 'neon' | 'purple' | 'emerald' | 'amber';

interface UnsplashPhotoOption {
  id: string;
  thumb: string;
  full: string;
  alt: string;
}

interface AssociateProfileModalProps {
  isOpen: boolean;
  initialEmployeeId?: string;
  initialOpenEditor?: boolean;
  currentUser: ProfileCurrentUser | null;
  onClose: () => void;
  onProfileSaved?: () => void;
}

const PROXY_BASE = 'https://tidb-proxy.vercel.app';
const PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || `${PROXY_BASE}/api/query`;
const CLOUDINARY_UPLOAD_URL =
  'https://api.cloudinary.com/v1_1/MelTheSQL/image/upload';
const CLOUDINARY_UPLOAD_PRESET = 'lpl_images';
const UNSPLASH_ACCESS_KEY =
  import.meta.env.VITE_TIDB_PROXY_URL ||
  'https://tidb-proxy.vercel.app/api/query';
const PLACEHOLDER_EMP =
  'https://res.cloudinary.com/melthesql/image/upload/placeholder_employee.jpg';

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

export const AssociateProfileModal: React.FC<AssociateProfileModalProps> = ({
  isOpen,
  initialEmployeeId = 'xmelinqu',
  initialOpenEditor = false,
  currentUser,
  onClose,
  onProfileSaved,
}) => {
  const [associateProfile, setAssociateProfile] =
    useState<AssociateProfileData | null>(null);
  const [selectedProfileId, setSelectedProfileId] = useState<string>(
    initialEmployeeId || 'xmelinqu'
  );
  const [isLoadingProfile, setIsLoadingProfile] = useState<boolean>(false);
  const [profileError, setProfileError] = useState<string | null>(null);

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

  const [isProfileEditorOpen, setIsProfileEditorOpen] =
    useState<boolean>(false);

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

  const fetchAssociateProfile = useCallback(
    async (targetEmployeeId: string): Promise<AssociateProfileData | null> => {
      const empId = String(
        targetEmployeeId || currentUser?.employeeId || 'xmelinqu'
      ).trim();
      setSelectedProfileId(empId);
      setIsLoadingProfile(true);
      setProfileError(null);
      setProfileBannerMessage(null);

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
          status_message: row.status_message
            ? String(row.status_message)
            : null,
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
    },
    [currentUser?.employeeId, runSqlStatement]
  );

  useEffect(() => {
    if (!isOpen) return;
    const targetId = String(
      initialEmployeeId || currentUser?.employeeId || 'xmelinqu'
    ).trim();
    setShowCustomizeDrawer(false);
    setIsProfileEditorOpen(false);
    void (async () => {
      const loaded = await fetchAssociateProfile(targetId);
      if (initialOpenEditor && loaded) {
        setIsProfileEditorOpen(true);
      }
    })();
  }, [
    isOpen,
    initialEmployeeId,
    initialOpenEditor,
    currentUser?.employeeId,
    fetchAssociateProfile,
  ]);

  if (!isOpen) return null;

  const loggedInId = String(
    currentUser?.employeeId || currentUser?.username || ''
  )
    .trim()
    .toLowerCase();
  const profileOwnerId = String(
    associateProfile?.employee_id || selectedProfileId || ''
  )
    .trim()
    .toLowerCase();
  const canEditOwnProfile = Boolean(
    loggedInId && profileOwnerId && loggedInId === profileOwnerId
  );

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

  const handleCloseAll = () => {
    setShowCustomizeDrawer(false);
    setIsProfileEditorOpen(false);
    onClose();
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

  const persistThemeAndBannerToDb = async (
    empId: string,
    themeKey: ProfileThemeKey,
    bannerUrl: string | null
  ) => {
    const safeEmpId = empId.trim().replace(/'/g, "''");
    const safeTheme = String(themeKey || 'amber').replace(/'/g, "''");
    const safeBanner =
      bannerUrl && bannerUrl.trim() !== ''
        ? `'${bannerUrl.trim().replace(/'/g, "''")}'`
        : 'NULL';

    const sql = `
      INSERT INTO user_profiles (employee_id, email, card_theme, banner_url)
      SELECT
        '${safeEmpId}',
        COALESCE(
          (SELECT NULLIF(TRIM(Email), '') FROM app_users WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeEmpId}')) USING utf8mb4) LIMIT 1),
          (SELECT NULLIF(TRIM(Email), '') FROM Leadership WHERE CONVERT(LOWER(TRIM(EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM('${safeEmpId}')) USING utf8mb4) LIMIT 1),
          ''
        ),
        '${safeTheme}',
        ${safeBanner}
      ON DUPLICATE KEY UPDATE
        card_theme = '${safeTheme}',
        banner_url = ${safeBanner};
    `;
    await runSqlStatement(sql);
  };

  const handleUpdateStatusOnly = async () => {
    if (!canEditOwnProfile) return;

    const empId = String(
      currentUser?.employeeId || currentUser?.username || ''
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
      await fetchAssociateProfile(empId);
      setProfileBannerMessage('Status updated!');
      onProfileSaved?.();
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
        finalUrl = await uploadToCloudinaryOrBase64(bannerFileBase64);
        setSelectedBannerUrl(finalUrl);
        setBannerFileBase64('');
        setBannerFileName('');
      }

      await persistThemeAndBannerToDb(
        empId,
        selectedThemeKey,
        finalUrl || associateProfile?.banner_url || null
      );
      await fetchAssociateProfile(empId);
      setProfileBannerMessage('Theme & banner saved!');
      onProfileSaved?.();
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
      await persistThemeAndBannerToDb(empId, selectedThemeKey, null);
      await fetchAssociateProfile(empId);
      setProfileBannerMessage('Banner reset to default!');
      onProfileSaved?.();
    } catch (err) {
      setProfileBannerMessage(
        err instanceof Error ? err.message : 'Failed to reset banner'
      );
    } finally {
      setIsUploadingBanner(false);
    }
  };

  const handleOpenEditor = async () => {
    const targetId = String(
      associateProfile?.employee_id ||
        currentUser?.employeeId ||
        currentUser?.username ||
        selectedProfileId ||
        'xmelinqu'
    ).trim();

    await fetchAssociateProfile(targetId);
    setIsProfileEditorOpen(true);
  };

  const editorTargetId = String(
    associateProfile?.employee_id ||
      currentUser?.employeeId ||
      currentUser?.username ||
      selectedProfileId ||
      'xmelinqu'
  ).trim();

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Associate Profile"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleCloseAll();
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
            maxWidth: 460,
            maxHeight: '92vh',
            overflowY: 'auto',
            overflowX: 'hidden',
            backgroundColor: '#111318',
            border: `2px solid ${activeTheme.border}`,
            borderRadius: 16,
            color: '#f8fafc',
            boxSizing: 'border-box',
          }}
        >
          {/* Banner Header */}
          <div
            style={{
              position: 'relative',
              height: 132,
              backgroundColor: '#18181b',
              backgroundImage: `url(${effectiveBanner})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(17,19,24,0.88) 100%)',
              }}
            />
            <button
              type="button"
              onClick={handleCloseAll}
              style={{
                position: 'relative',
                zIndex: 2,
                margin: 10,
                float: 'right',
                background: 'rgba(9,11,16,0.82)',
                border: '1px solid #52525b',
                borderRadius: 999,
                color: '#f8fafc',
                width: 30,
                height: 30,
                cursor: 'pointer',
                fontWeight: 800,
              }}
            >
              ✕
            </button>
          </div>

          <div
            style={{
              padding: '0 16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              marginTop: -42,
              position: 'relative',
              zIndex: 2,
            }}
          >
            {/* Avatar + Name + Action Controls */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 10,
                flexWrap: 'wrap',
              }}
            >
              <img
                src={associateProfile?.avatar_url || PLACEHOLDER_EMP}
                alt={associateProfile?.display_name || 'Associate'}
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: `3px solid ${activeTheme.accent}`,
                  backgroundColor: '#18181b',
                }}
              />

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setShowCustomizeDrawer((prev) => !prev)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: 8,
                    border: '1px solid #3f3f46',
                    backgroundColor: '#18181b',
                    color: '#f8fafc',
                    fontWeight: 700,
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                  }}
                >
                  🎨 Customize
                </button>

                <button
                  type="button"
                  onClick={() => {
                    void handleOpenEditor();
                  }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 8,
                    border: 'none',
                    backgroundColor: activeTheme.accent,
                    color: activeTheme.text,
                    fontWeight: 800,
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                  }}
                >
                  ✏️ Edit Profile
                </button>
              </div>
            </div>

            {isLoadingProfile ? (
              <div style={{ fontSize: '0.86rem', color: '#94a3b8', padding: 12 }}>
                Loading associate profile...
              </div>
            ) : profileError ? (
              <div style={{ fontSize: '0.86rem', color: '#f87171', padding: 12 }}>
                {profileError}
              </div>
            ) : (
              <>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      flexWrap: 'wrap',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900 }}>
                      {associateProfile?.display_name || selectedProfileId}
                    </h3>
                    {associateProfile?.pronouns && (
                      <span
                        style={{
                          fontSize: '0.74rem',
                          padding: '2px 8px',
                          borderRadius: 999,
                          backgroundColor: '#1e293b',
                          color: '#cbd5e1',
                          fontWeight: 700,
                        }}
                      >
                        {associateProfile.pronouns}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: '0.84rem',
                      color: '#cbd5e1',
                      marginTop: 2,
                    }}
                  >
                    {associateProfile?.title} • {associateProfile?.department}
                  </div>
                  {profileTenureBadge && (
                    <div
                      style={{
                        fontSize: '0.76rem',
                        color: '#facc15',
                        marginTop: 4,
                        fontWeight: 700,
                      }}
                    >
                      {profileTenureBadge}
                    </div>
                  )}
                </div>

                {associateProfile?.status_message && (
                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: 10,
                      backgroundColor: '#18181b',
                      borderLeft: `3px solid ${activeTheme.accent}`,
                      fontSize: '0.84rem',
                      color: '#f8fafc',
                    }}
                  >
                    💬 {associateProfile.status_message}
                  </div>
                )}

                {associateProfile?.bio && (
                  <div
                    style={{
                      fontSize: '0.84rem',
                      color: '#e2e8f0',
                      lineHeight: 1.45,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {associateProfile.bio}
                  </div>
                )}

                {skillsList.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                      }}
                    >
                      SKILLS &amp; EXPERIENCE
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {skillsList.map((sk) => (
                        <span
                          key={sk}
                          style={{
                            padding: '3px 8px',
                            borderRadius: 999,
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            backgroundColor: 'rgba(234, 179, 8, 0.16)',
                            color: '#fde047',
                            border: '1px solid rgba(234, 179, 8, 0.45)',
                          }}
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {trainingsList.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                      }}
                    >
                      TRAININGS COMPLETED
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {trainingsList.map((tr) => (
                        <span
                          key={tr}
                          style={{
                            padding: '3px 8px',
                            borderRadius: 999,
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            backgroundColor: 'rgba(56, 189, 248, 0.16)',
                            color: '#7dd3fc',
                            border: '1px solid rgba(56, 189, 248, 0.45)',
                          }}
                        >
                          {tr}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {historyList.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                      }}
                    >
                      SHIFT &amp; SITE HISTORY
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {historyList.map((hs) => (
                        <span
                          key={hs}
                          style={{
                            padding: '3px 8px',
                            borderRadius: 999,
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            backgroundColor: '#1e293b',
                            color: '#e2e8f0',
                            border: '1px solid #334155',
                          }}
                        >
                          {hs}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Status Updater — only for signed-in owner of this profile */}
                {canEditOwnProfile && (
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      paddingTop: 8,
                      borderTop: '1px solid #27272a',
                    }}
                  >
                    <input
                      type="text"
                      value={statusInput}
                      onChange={(e) => setStatusInput(e.target.value)}
                      placeholder="Update your status message..."
                      style={{
                        flex: 1,
                        minWidth: 0,
                        padding: '8px 10px',
                        borderRadius: 8,
                        border: '1px solid #3f3f46',
                        backgroundColor: '#18181b',
                        color: '#f8fafc',
                        fontSize: '0.82rem',
                      }}
                    />
                    <button
                      type="button"
                      disabled={isUpdatingStatus}
                      onClick={() => {
                        void handleUpdateStatusOnly();
                      }}
                      style={{
                        padding: '8px 12px',
                        borderRadius: 8,
                        border: 'none',
                        backgroundColor: activeTheme.accent,
                        color: activeTheme.text,
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      {isUpdatingStatus ? '...' : 'Set Status'}
                    </button>
                  </div>
                )}

                {profileBannerMessage && (
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: '#4ade80',
                      fontWeight: 700,
                    }}
                  >
                    {profileBannerMessage}
                  </div>
                )}

                {/* Customize Drawer */}
                {showCustomizeDrawer && (
                  <div
                    style={{
                      backgroundColor: '#18181b',
                      border: '1px solid #3f3f46',
                      borderRadius: 12,
                      padding: 12,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        color: '#eab308',
                      }}
                    >
                      Card Theme
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {(Object.keys(PROFILE_THEMES) as ProfileThemeKey[]).map(
                        (key) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setSelectedThemeKey(key)}
                            style={{
                              padding: '5px 10px',
                              borderRadius: 999,
                              border:
                                selectedThemeKey === key
                                  ? '2px solid #ffffff'
                                  : '1px solid #3f3f46',
                              backgroundColor: PROFILE_THEMES[key].accent,
                              color: PROFILE_THEMES[key].text,
                              fontWeight: 800,
                              fontSize: '0.74rem',
                              cursor: 'pointer',
                            }}
                          >
                            {PROFILE_THEMES[key].label}
                          </button>
                        )
                      )}
                    </div>

                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        color: '#eab308',
                      }}
                    >
                      Custom Banner Upload or Unsplash
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setBannerFileName(file.name);
                        const reader = new FileReader();
                        reader.onload = () =>
                          setBannerFileBase64(String(reader.result || ''));
                        reader.readAsDataURL(file);
                      }}
                      style={{ fontSize: '0.76rem', color: '#e2e8f0' }}
                    />
                    {bannerFileName && (
                      <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                        Selected: {bannerFileName}
                      </span>
                    )}

                    <div style={{ display: 'flex', gap: 6 }}>
                      <input
                        type="text"
                        value={unsplashQuery}
                        onChange={(e) => setUnsplashQuery(e.target.value)}
                        placeholder="Search Unsplash banners..."
                        style={{
                          flex: 1,
                          minWidth: 0,
                          padding: '6px 10px',
                          borderRadius: 8,
                          border: '1px solid #3f3f46',
                          backgroundColor: '#111318',
                          color: '#f8fafc',
                          fontSize: '0.8rem',
                        }}
                      />
                      <button
                        type="button"
                        disabled={isSearchingUnsplash}
                        onClick={() => {
                          void handleSearchUnsplashBanners();
                        }}
                        style={{
                          padding: '6px 10px',
                          borderRadius: 8,
                          border: '1px solid #3f3f46',
                          backgroundColor: '#27272a',
                          color: '#f8fafc',
                          fontWeight: 700,
                          fontSize: '0.78rem',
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
                                  : '1px solid #3f3f46',
                              borderRadius: 6,
                              overflow: 'hidden',
                              height: 48,
                              cursor: 'pointer',
                              background: '#090b10',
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
                        ))}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        disabled={isUploadingBanner}
                        onClick={() => {
                          void handleUploadCustomBanner();
                        }}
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
                        {isUploadingBanner ? 'Saving...' : 'Save Banner & Theme'}
                      </button>
                      <button
                        type="button"
                        disabled={isUploadingBanner}
                        onClick={() => {
                          void handleResetBanner();
                        }}
                        style={{
                          padding: '8px 10px',
                          borderRadius: 8,
                          border: '1px solid #52525b',
                          backgroundColor: '#111318',
                          color: '#fca5a5',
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
            )}
          </div>
        </div>
      </div>

      <ProfileEditorModal
        isOpen={isProfileEditorOpen}
        targetEmployeeId={editorTargetId}
        initialProfile={associateProfile}
        currentUser={currentUser}
        onClose={() => setIsProfileEditorOpen(false)}
        onSaved={(updatedId) => {
          void fetchAssociateProfile(updatedId);
          setProfileBannerMessage('Profile updated successfully!');
          onProfileSaved?.();
        }}
      />
    </>
  );
};