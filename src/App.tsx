import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSkitteringRoach } from './hooks/useSkitteringRoach';
import type { LangCode, MainTabId } from './types/app';
import { dictionary, getDictionary } from './data/dictionary';
import { InfoTabsSection } from './components/InfoTabsSection';
import { QrCodesModal } from './components/QrCodesModal';
import { GalleryModal } from './components/GalleryModal';
import { AppHeader, type HeaderQuickAction } from './components/AppHeader';
import { AppFooter, type FooterNavTab } from './components/AppFooter';
import { VanVinQuickModal } from './components/VanVinQuickModal';
import { InfoModals, type ActiveInfoModal } from './components/InfoModals';
import type { DbPreviewStats } from './data/infoModals';
import { ProfileAccessGateModal } from './components/ProfileAccessGateModal';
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
import { AssociateProfileModal } from './components/AssociateProfileModal';
import { ProfileEditorModal } from './components/ProfileEditorModal';
import {
  AuthModals,
  type AuthModalMode,
  type AuthenticatedUser,
} from './components/AuthModals';
import {
  ChatModal,
  type CurrentUser as ChatCurrentUser,
} from './components/ChatModal';
import { NotificationsModal } from './components/NotificationsModal';
import {
  MiniGamesSection,
  type MiniGamePalette,
} from './components/MiniGamesSection';
import type { AppNotification } from './services/chatAndNotifApi';
import {
  buildUnifiedSearchSql,
  decodeHtmlLines,
  resolveEntityImage,
  withTenureLine,
} from './services/tidbSearch';
import {
  DOUBLE_RAINBOW_URL,
  QUICK_SEARCH_BUTTONS,
} from './data/tidbQueries';

const FEEDBACK_EMAIL = 'launchpadlegends.feedback@gmail.com';
const PROXY_BASE = 'https://tidb-proxy.vercel.app';
const PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || `${PROXY_BASE}/api/query`;
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;
const ADMIN_EMPLOYEE_IDS = ['xmelinqu'];

type DisplayNameMode = 'firstName' | 'username';

interface StoredSession {
  employeeID?: string;
  username?: string;
  name?: string;
  email?: string;
  photoURL?: string;
  expiresAt?: number;
}

interface ThemePalette extends MiniGamePalette {
  isLight: boolean;
  appBg: string;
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

function buildQuotes(displayName: string): string[] {
  return [
    '"Are you feeling stressed and overwhelmed?"',
    '"Buy XRP!!"',
    `"Are you ok? ${displayName}... You ok?"`,
    '"Go to G. ...Which cluster - A?? Go to G, please. ...Which cluster - H?? I said G, as in George. ...Copy, heading to Charlie."',
    '"Team, good afternoon..."',
    '"I don\'t speak Chinese..."',
    '"Whole Foods is here!"',
    '"I\'m not even sure if birds are real. No, I\'m serious..."',
    '"RTS stands for Ready to Sit, right?"',
    '"The RTS app is virtually open."',
    '"Collateral (noun) - an asset pledged as security for a loan; (adjective) - secondary, indirect, or side-by-side"',
    '"We\'re being radio butt-dialed..."',
    '"Sweedom!"',
    '"Cluster E is virtualized! (Mel screams in the distance)"',
    '"Konnichiwa! 🍕"',
    '"I don\'t have an ego. (Charlene)"',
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

  const [isProfileGateOpen, setIsProfileGateOpen] = useState<boolean>(false);

  const [settings, setSettings] = useState<AppSettingsState>(getInitialSettings);

  useSkitteringRoach(true);

  const [activeTab, setActiveTab] = useState<MainTabId>('directory');
  const [isVsaDisclaimerOpen, setIsVsaDisclaimerOpen] =
    useState<boolean>(false);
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

  const [isVanVinModalOpen, setIsVanVinModalOpen] = useState<boolean>(false);

  // Chat & Notifications state
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatInitialTab, setChatInitialTab] = useState<'GROUP' | 'DM'>('GROUP');
  const [chatInitialDmUser, setChatInitialDmUser] = useState<string>('');

  const [isNotificationsOpen, setIsNotificationsOpen] =
    useState<boolean>(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [broadcastTitle, setBroadcastTitle] = useState<string>('');
  const [broadcastBody, setBroadcastBody] = useState<string>('');
  const [isSendingBroadcast, setIsSendingBroadcast] = useState<boolean>(false);

  // Gallery, Profile & Auth modal state
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);
  const [selectedProfileId, setSelectedProfileId] = useState<string>('xmelinqu');
  const [isAssociateProfileOpen, setIsAssociateProfileOpen] =
    useState<boolean>(false);
  const [initialOpenProfileEditor, setInitialOpenProfileEditor] =
    useState<boolean>(false);
  const [isStandaloneEditorOpen, setIsStandaloneEditorOpen] =
    useState<boolean>(false);

  const [currentUser, setCurrentUser] = useState<AccountUser | null>(
    getInitialSessionUser
  );
  const [toastMessage, setToastMessage] = useState<{
    type: 'success' | 'warning' | 'error';
    text: string;
  } | null>(null);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');

  const [isNavMenuOpen, setIsNavMenuOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isManageAccountOpen, setIsManageAccountOpen] =
    useState<boolean>(false);
  const [isRtsGamesOpen, setIsRtsGamesOpen] = useState<boolean>(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState<boolean>(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState<boolean>(false);
  const [activeInfoModal, setActiveInfoModal] = useState<ActiveInfoModal>(null);

  const [dbStats] = useState<DbPreviewStats>({});
  const [proxyOperational, setProxyOperational] = useState<boolean>(true);

  const selectMainTab = useCallback((nextTab: MainTabId) => {
    setActiveTab(nextTab);
    if (nextTab === 'directory') setFooterTab('home');
    if (nextTab === 'vsa_entry') {
      setIsVsaDisclaimerOpen(true);
    } else {
      setIsVsaDisclaimerOpen(false);
    }
  }, []);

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

  const unreadNotifCount = useMemo(
    () => notifications.filter((n) => Number(n.is_unread) === 1).length,
    [notifications]
  );

  const chatUserProp: ChatCurrentUser | null = useMemo(() => {
    if (!currentUser) return null;
    return {
      employeeID: currentUser.employeeId,
      EmployeeID: currentUser.employeeId,
      name: currentUser.firstName,
      firstName: currentUser.firstName,
      username: currentUser.username,
      preferred_name: currentUser.firstName,
    };
  }, [currentUser]);

  const showToast = useCallback(
    (type: 'success' | 'warning' | 'error', text: string) => {
      setToastMessage({ type, text });
    },
    []
  );

  const handleGetProfile = useCallback(
    (employeeId?: string, openEditor = false) => {
      const targetId = String(
        employeeId ||
          currentUser?.employeeId ||
          currentUser?.username ||
          'xmelinqu'
      ).trim();
      setSelectedProfileId(targetId);
      setInitialOpenProfileEditor(openEditor);
      setIsAssociateProfileOpen(true);
    },
    [currentUser?.employeeId, currentUser?.username]
  );

  const handleAuthenticatedUser = useCallback(
    (authed: AuthenticatedUser) => {
      const nextUser: AccountUser = {
        employeeId: authed.employeeId,
        username: authed.username || authed.employeeId,
        firstName: authed.firstName || authed.employeeId,
        email: authed.email || '',
        photoUrl: '',
      };
      setCurrentUser(nextUser);
      try {
        window.localStorage.setItem('ll_current_user', JSON.stringify(nextUser));
        window.localStorage.setItem(
          'launchpad_session',
          JSON.stringify({
            employeeID: nextUser.employeeId,
            username: nextUser.username,
            name: nextUser.firstName,
            email: nextUser.email,
            photoURL: nextUser.photoUrl,
            expiresAt: Date.now() + SESSION_TTL_MS,
          })
        );
      } catch {
        // ignore storage errors
      }
      showToast(
        'success',
        `Signed in as ${nextUser.firstName || nextUser.employeeId}`
      );
    },
    [showToast]
  );

  const syncUserPatchToStorage = useCallback((patch: Partial<AccountUser>) => {
    setCurrentUser((prev) => {
      const merged: AccountUser = {
        employeeId: patch.employeeId ?? prev?.employeeId ?? '',
        username: patch.username ?? prev?.username ?? '',
        firstName: patch.firstName ?? prev?.firstName ?? '',
        email: patch.email ?? prev?.email ?? '',
        photoUrl: patch.photoUrl ?? prev?.photoUrl ?? '',
      };
      try {
        window.localStorage.setItem('ll_current_user', JSON.stringify(merged));
      } catch {
        // ignore storage errors
      }
      return merged;
    });
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setIsManageAccountOpen(false);
    try {
      window.localStorage.removeItem('ll_current_user');
      window.localStorage.removeItem('launchpad_session');
    } catch {
      // ignore storage errors
    }
    showToast('success', 'Signed out.');
  }, [showToast]);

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

  useEffect(() => {
    const pruneStrayCornerControls = () => {
      const candidates = Array.from(
        document.querySelectorAll(
          'body > div:not(#root), #root > div, #root > button'
        )
      );

      for (const el of candidates) {
        const htmlEl = el as HTMLElement;
        if (
          htmlEl.closest('footer, [role="dialog"], [data-keep-corner="true"]') ||
          htmlEl.textContent?.includes('TiDB Proxy Operational')
        ) {
          continue;
        }

        const style = window.getComputedStyle(htmlEl);
        if (style.position !== 'fixed' && style.position !== 'sticky') continue;

        const rect = htmlEl.getBoundingClientRect();
        if (rect.width > 320) continue;

        const isBottomCorner =
          rect.bottom >= window.innerHeight - 96 &&
          (rect.left < 260 || rect.right > window.innerWidth - 260);

        const text = (htmlEl.textContent || '').trim();
        const isTinyOrphanIcon =
          rect.width <= 64 && rect.height <= 64 && text.length === 0;

        if (isBottomCorner && isTinyOrphanIcon) {
          htmlEl.style.display = 'none';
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

  const fetchNotifications = useCallback(async () => {
    const safeActor = (activeActorId || 'xmelinqu').replace(/'/g, "''");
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
          n.target_employee_id,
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
      const rows = (await runSqlStatement(sql)) as AppNotification[];
      setNotifications(rows);
      setProxyOperational(true);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    }
  }, [activeActorId, runSqlStatement]);

  useEffect(() => {
    void fetchNotifications();
  }, [fetchNotifications]);

  // Live search effect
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
    { id: 'cart', title: 'SWA is Here!', visible: true },
    { id: 'tetris', title: 'Tetris is Not a Verb!', visible: true },
  ];

  const handleGoHome = () => {
    selectMainTab('directory');
  };

  const handleQuickAction = (action: HeaderQuickAction) => {
    switch (action) {
      case 'auth':
        setAuthModalMode('login');
        setIsAuthModalOpen(true);
        break;
      case 'qr':
        setIsQrModalOpen(true);
        break;
      case 'chat':
        if (!settings.enableTeamChat) {
          showToast('warning', 'Team Chat is turned off in Settings.');
          return;
        }
        setChatInitialTab('GROUP');
        setChatInitialDmUser('');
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
        setAuthModalMode('login');
        setIsAuthModalOpen(true);
      }
    }
    if (target === 'settings') setIsSettingsOpen(true);
  };

  const isMiniGameTab =
    activeTab === 'debrief' ||
    activeTab === 'safari' ||
    activeTab === 'cart' ||
    activeTab === 'tetris';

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
          selectMainTab(id as MainTabId);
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
                                  onClick={() => selectMainTab('vsa_entry')}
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
                                  onClick={() =>
                                    handleGetProfile(item.identifier)
                                  }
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

        {activeTab === 'vsa_entry' && (
          <VsaTabSection
            lang={lang}
            defaultEmployeeId={
              currentUser?.employeeId || currentUser?.username || ''
            }
          />
        )}

        {activeTab === 'info' && <InfoTabsSection lang={lang} />}

        {isMiniGameTab && (
          <MiniGamesSection
            gameId={activeTab}
            palette={palette}
            lang={lang}
            t={dictExtra}
            employeeId={
              currentUser?.employeeId || currentUser?.username || 'GUEST'
            }
            proxyUrl={PROXY_URL}
            enableSound={settings.gameSoundEffects}
            enableHaptics={settings.phoneVibration}
            onShowToast={showToast}
          />
        )}
      </main>

      {activeTab === 'vsa_entry' && isVsaDisclaimerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="VSA Tab Disclaimer"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsVsaDisclaimerOpen(false);
            }
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10020,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 480,
              borderRadius: 14,
              border: '2px solid #facc15',
              boxShadow:
                '0 0 0 2px rgba(239, 68, 68, 0.55), 0 24px 60px rgba(0, 0, 0, 0.9)',
              backgroundColor: palette.surfaceBg,
              color: palette.textPrimary,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                background:
                  'linear-gradient(90deg, #7f1d1d 0%, #991b1b 55%, #713f12 100%)',
                borderBottom: '2px solid #facc15',
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div
                style={{
                  fontSize: '0.92rem',
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: '#fef08a',
                }}
              >
                {dictExtra.vsaDisclaimerHeader || '⚠️ IMPORTANT VSA LOG NOTICE'}
              </div>
              <button
                type="button"
                aria-label="Close VSA Disclaimer"
                onClick={() => setIsVsaDisclaimerOpen(false)}
                style={{
                  border: '1px solid #fef08a',
                  backgroundColor: 'rgba(0, 0, 0, 0.45)',
                  color: '#fef08a',
                  borderRadius: 6,
                  padding: '3px 8px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{
                padding: '18px 16px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div
                style={{
                  borderInlineStart: '4px solid #ef4444',
                  backgroundColor: palette.elevatedBg,
                  borderRadius: 8,
                  padding: '12px 14px',
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  lineHeight: 1.55,
                  color: palette.textPrimary,
                }}
              >
                <span style={{ color: '#facc15', fontWeight: 900 }}>
                  {dictExtra.vsaDisclaimerPart1 ||
                    'This page is for saving VSA results to our database for more accurate search results and future app features. It is optional, but helpful to log as many as you can remember.'}
                </span>{' '}
                <span style={{ color: '#fca5a5', fontWeight: 800 }}>
                  {dictExtra.vsaDisclaimerPart2 ||
                    'This app is not connected to Amazon’s network or software, and you cannot do a VSA from here - you need your actual device for that!'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsVsaDisclaimerOpen(false)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 10,
                  border: `2px solid ${palette.borderStark}`,
                  backgroundColor: '#facc15',
                  color: '#050608',
                  fontSize: '0.92rem',
                  fontWeight: 900,
                  letterSpacing: '0.03em',
                  cursor: 'pointer',
                }}
              >
                {dictExtra.vsaDisclaimerConfirmBtn ||
                  'I Understand — Continue to VSA Log'}
              </button>
            </div>
          </div>
        </div>
      )}

      <AppFooter
        lang={lang}
        activeTab={footerTab}
        proxyOperational={proxyOperational}
        versionLabel="v1.0.0"
        onOpenVanVinModal={() => setIsVanVinModalOpen(true)}
        onSelectTab={(tab) => {
          setFooterTab(tab);
          if (tab === 'settings') setIsSettingsOpen(true);
        }}
        onGoHome={handleGoHome}
        onOpenAddVehicleModal={() => selectMainTab('vsa_entry')}
        onOpenViewProfileModal={() => setIsProfileGateOpen(true)}
        onOpenLeaderboardModal={() => setIsLeaderboardOpen(true)}
        onOpenDownloadModal={() => setActiveInfoModal('download')}
        onOpenDbModal={() => setActiveInfoModal('db')}
        onOpenAttributionsModal={() => setActiveInfoModal('attributions')}
      />

      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        currentUser={chatUserProp}
        displayNameMode={displayNameMode}
        onOpenAuthModal={() => {
          setAuthModalMode('login');
          setIsAuthModalOpen(true);
        }}
        selectedLang={lang}
        enableSound={settings.gameSoundEffects}
        t={dictExtra}
        initialTab={chatInitialTab}
        initialDMUser={chatInitialDmUser}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onRefreshNotifications={fetchNotifications}
        selectedLang={lang}
        currentEmpId={activeActorId || 'xmelinqu'}
        isAdminUser={isAdminUser}
        broadcastTitle={broadcastTitle}
        broadcastBody={broadcastBody}
        isSendingBroadcast={isSendingBroadcast}
        onChangeBroadcastTitle={setBroadcastTitle}
        onChangeBroadcastBody={setBroadcastBody}
        onSendBroadcast={async () => {
          await handleSendAdminBroadcast();
        }}
        onOpenPostComments={() => {
          selectMainTab('info');
          showToast('success', 'Opening Info Tabs');
        }}
        onOpenChatFromNotification={({ tab, senderEmpId }) => {
          if (!settings.enableTeamChat) {
            showToast('warning', 'Team Chat is turned off in Settings.');
            return;
          }
          setChatInitialTab(tab);
          setChatInitialDmUser(senderEmpId || '');
          setIsChatOpen(true);
        }}
      />

      <AssociateProfileModal
        isOpen={isAssociateProfileOpen}
        initialEmployeeId={selectedProfileId}
        initialOpenEditor={initialOpenProfileEditor}
        currentUser={currentUser}
        onClose={() => {
          setIsAssociateProfileOpen(false);
          setInitialOpenProfileEditor(false);
        }}
        onProfileSaved={() => {
          void fetchNotifications();
        }}
      />

      <ProfileAccessGateModal
        isOpen={isProfileGateOpen}
        currentUser={currentUser}
        onClose={() => setIsProfileGateOpen(false)}
        onOpenLoginModal={() => {
          setAuthModalMode('login');
          setIsAuthModalOpen(true);
        }}
        onProfileSaved={() => {
          void fetchNotifications();
        }}
      />

      <ProfileEditorModal
        isOpen={isStandaloneEditorOpen}
        targetEmployeeId={
          currentUser?.employeeId || currentUser?.username || 'xmelinqu'
        }
        currentUser={currentUser}
        onClose={() => setIsStandaloneEditorOpen(false)}
        onSaved={() => {
          void fetchNotifications();
        }}
      />

      <AuthModals
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        currentUser={currentUser}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthenticated={handleAuthenticatedUser}
        onLogout={handleLogout}
        helmetGlovesImageUrl="https://res.cloudinary.com/melthesql/image/upload/v1796867583/helmet-gloves.png"
      />

      <GalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        currentUser={currentUser}
        displayNameMode={displayNameMode}
        onOpenAuthModal={() => {
          setAuthModalMode('login');
          setIsAuthModalOpen(true);
        }}
        onShowToast={showToast}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        lang={lang}
        onChangeLang={(nextLang) => {
          void saveSettings(settings, nextLang, displayNameMode, false);
        }}
        settings={settings}
        onChangeSettings={(nextSettings) => {
          const resolvedSettings =
            typeof nextSettings === 'function'
              ? (nextSettings as (prev: AppSettingsState) => AppSettingsState)(
                  settings
                )
              : nextSettings;
          void saveSettings(resolvedSettings, lang, displayNameMode, false);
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

      <NavigationMenuModal
        isOpen={isNavMenuOpen}
        onClose={() => setIsNavMenuOpen(false)}
        lang={lang}
        isLoggedIn={Boolean(currentUser)}
        onNavigateTab={(tab) => {
          selectMainTab(tab);
        }}
        onOpenModal={handleNavMenuModal}
        onLogout={handleLogout}
      />

      <VanVinQuickModal
        isOpen={isVanVinModalOpen}
        onClose={() => setIsVanVinModalOpen(false)}
        lang={lang}
        proxyUrl={PROXY_URL}
        submittedBy={currentUser?.employeeId || currentUser?.username || 'GUEST'}
        onShowToast={showToast}
      />

      <ManageAccountModal
        isOpen={isManageAccountOpen}
        onClose={() => setIsManageAccountOpen(false)}
        lang={lang}
        user={currentUser}
        displayNameMode={displayNameMode}
        onChangeDisplayNameMode={(mode) => {
          void saveSettings(settings, lang, mode, true);
        }}
        onUpdateUser={syncUserPatchToStorage}
        onAccountDeleted={() => {
          handleLogout();
        }}
        onOpenProfileEditor={() => {
          setIsStandaloneEditorOpen(true);
        }}
        onOpenForgotPassword={() => {
          setAuthModalMode('reset');
          setIsAuthModalOpen(true);
        }}
        onLogout={handleLogout}
        onShowToast={showToast}
      />

      <RtsGamesModal
        isOpen={isRtsGamesOpen}
        onClose={() => setIsRtsGamesOpen(false)}
        onSelectGame={(gameId) => {
          selectMainTab(gameId);
          setIsRtsGamesOpen(false);
        }}
      />

      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        lang={lang}
        proxyUrl={PROXY_URL}
      />

      <QrCodesModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        t={dictExtra}
      />

      <InfoModals
        lang={lang}
        onOpenModal={setActiveInfoModal}
        dbStats={dbStats}
        showTriggerButtons={false}
        activeModal={activeInfoModal}
        onClose={() => setActiveInfoModal(null)}
      />
    </div>
  );
}

export default App;