import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import type { LangCode } from '../types/app';
import {
  ATTRIBUTIONS_BTN_LABELS,
  ATTRIBUTIONS_HTML,
  DOWNLOAD_APP_BTN_LABELS,
  getDbPreviewHtml,
  getDownloadAppHtml,
  type DbPreviewStats,
  type DbPreviewTranslations,
} from '../data/infoModals';
import { HtmlBlock } from './HtmlBlock';
import {
  LiveSampleQueryDrawer,
  RANDOM_DB_QUERIES,
} from './LiveSampleQueryDrawer';

export type ActiveInfoModal = 'download' | 'db' | 'attributions' | null;

const PROXY_BASE = 'https://tidb-proxy.vercel.app';
const PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL || `${PROXY_BASE}/api/query`;

async function executeTidbStatement<T = Record<string, unknown>>(
  statement: string
): Promise<T[]> {
  const res = await fetch(PROXY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ statement }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.details || data?.error || `HTTP ${res.status}`);
  }
  if (Array.isArray(data)) return data as T[];
  if (Array.isArray(data?.rows)) return data.rows as T[];
  if (Array.isArray(data?.data)) return data.data as T[];
  return [];
}

interface InfoModalsProps {
  lang: LangCode;
  activeModal: ActiveInfoModal;
  onOpenModal: (modal: Exclude<ActiveInfoModal, null>) => void;
  onClose: () => void;
  dbStats?: DbPreviewStats;
  dbTranslations?: DbPreviewTranslations;
  theme?: 'dark' | 'light' | string | null;
  showTriggerButtons?: boolean;
}

const ROW_COUNT_TARGETS: Array<{
  statKey: keyof DbPreviewStats;
  tableName: string;
}> = [
  { statKey: 'vehicles_count', tableName: 'vehicles' },
  { statKey: 'vsa_count', tableName: 'VSA' },
  { statKey: 'dsp_count', tableName: 'dsp' },
  { statKey: 'employees_count', tableName: 'employees' },
  { statKey: 'leadership_count', tableName: 'leadership' },
  { statKey: 'profiles_count', tableName: 'user_profiles' },
  { statKey: 'acronyms_count', tableName: 'Acronyms' },
  { statKey: 'nodes_count', tableName: 'Nodes' },
  { statKey: 'posts_count', tableName: 'gallery_posts' },
  { statKey: 'messages_count', tableName: 'group_messages' },
  { statKey: 'scores_count', tableName: 'GameLeaderboard' },
];

function extractCount(payload: unknown): number | null {
  if (payload == null) return null;
  if (typeof payload === 'number' && Number.isFinite(payload)) return payload;
  if (
    typeof payload === 'string' &&
    payload.trim() !== '' &&
    !Number.isNaN(Number(payload))
  ) {
    return Number(payload);
  }
  if (Array.isArray(payload)) {
    for (const item of payload) {
      const found = extractCount(item);
      if (found !== null) return found;
    }
    return null;
  }
  if (typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    const preferredKeys = [
      'cnt',
      'CNT',
      'count',
      'COUNT',
      'row_count',
      'total',
      'COUNT(*)',
    ];
    for (const key of preferredKeys) {
      if (key in obj) {
        const found = extractCount(obj[key]);
        if (found !== null) return found;
      }
    }
    for (const val of Object.values(obj)) {
      const found = extractCount(val);
      if (found !== null) return found;
    }
  }
  return null;
}

export function InfoModals({
  lang,
  activeModal,
  onOpenModal,
  onClose,
  dbStats,
  dbTranslations,
  theme,
  showTriggerButtons = true,
}: InfoModalsProps) {
  const [zoomedUrl, setZoomedUrl] = useState<string | null>(null);
  const [liveStats, setLiveStats] = useState<DbPreviewStats>({});

  // Self-contained state for the LiveSampleQueryDrawer inside the DB Preview modal
  const [selectedTableKey, setSelectedTableKey] = useState<string>(
    RANDOM_DB_QUERIES[0]?.key || 'vehicles'
  );
  const [queryLabel, setQueryLabel] = useState<string>(
    RANDOM_DB_QUERIES[0]?.label || 'Vehicles'
  );
  const [querySql, setQuerySql] = useState<string>(
    RANDOM_DB_QUERIES[0]?.sql || ''
  );
  const [queryRows, setQueryRows] = useState<Record<string, unknown>[]>([]);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [isRunningQuery, setIsRunningQuery] = useState<boolean>(false);

  const fetchLiveRowCounts = useCallback(async () => {
    const pending: DbPreviewStats = {};
    for (const item of ROW_COUNT_TARGETS) {
      pending[item.statKey] = 'loading';
    }
    setLiveStats(pending);

    const results = await Promise.all(
      ROW_COUNT_TARGETS.map(async (item) => {
        try {
          const rows = await executeTidbStatement<Record<string, unknown>>(
            `SELECT COUNT(*) AS cnt FROM \`${item.tableName}\``
          );
          const count = extractCount(rows);
          return [item.statKey, count !== null ? count : 'n/a'] as const;
        } catch {
          return [item.statKey, 'n/a'] as const;
        }
      })
    );

    setLiveStats((prev) => {
      const next: DbPreviewStats = { ...prev };
      for (const [key, val] of results) {
        next[key] = val;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (activeModal === 'db') {
      void fetchLiveRowCounts();
    }
  }, [activeModal, fetchLiveRowCounts]);

  const handleRunSampleQuery = useCallback(
    async (tableKey?: string, randomPick = false) => {
      let chosen =
        RANDOM_DB_QUERIES.find(
          (q) => q.key === (tableKey || selectedTableKey)
        ) || RANDOM_DB_QUERIES[0];

      if (randomPick && RANDOM_DB_QUERIES.length > 1) {
        const pool = RANDOM_DB_QUERIES.filter(
          (q) => q.key !== selectedTableKey
        );
        chosen = pool[Math.floor(Math.random() * pool.length)] || chosen;
      }

      if (!chosen) return;

      setSelectedTableKey(chosen.key);
      setQueryLabel(chosen.label);
      setQuerySql(chosen.sql);
      setQueryError(null);
      setIsRunningQuery(true);

      try {
        const rows = await executeTidbStatement<Record<string, unknown>>(
          chosen.sql
        );
        setQueryRows(Array.isArray(rows) ? rows : []);
      } catch (err) {
        setQueryRows([]);
        setQueryError(
          err instanceof Error ? err.message : 'Unable to execute sample query.'
        );
      } finally {
        setIsRunningQuery(false);
      }
    },
    [selectedTableKey]
  );

  useEffect(() => {
    if (!activeModal) {
      setZoomedUrl(null);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedUrl) {
          setZoomedUrl(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, zoomedUrl, onClose]);

  const handleDbBodyClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const zoomEl = target?.closest<HTMLElement>('[data-db-zoom-url]');
    if (zoomEl?.dataset.dbZoomUrl) {
      setZoomedUrl(zoomEl.dataset.dbZoomUrl);
    }
  };

  const modalTitle =
    activeModal === 'download'
      ? DOWNLOAD_APP_BTN_LABELS[lang] || DOWNLOAD_APP_BTN_LABELS.en
      : activeModal === 'db'
        ? 'RTS Database Preview'
        : activeModal === 'attributions'
          ? ATTRIBUTIONS_BTN_LABELS[lang] || ATTRIBUTIONS_BTN_LABELS.en
          : '';

  const mergedStats: DbPreviewStats = {
    ...dbStats,
    ...liveStats,
  };

  return (
    <>
      {showTriggerButtons && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={() => onOpenModal('download')}
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid #374151',
              background: '#1f2937',
              color: '#f9fafb',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            {DOWNLOAD_APP_BTN_LABELS[lang] || DOWNLOAD_APP_BTN_LABELS.en}
          </button>

          <button
            type="button"
            aria-label="RTS Database Preview"
            title="RTS Database Preview"
            onClick={() => onOpenModal('db')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 34,
              height: 34,
              borderRadius: 8,
              border: '1px solid #334155',
              background: '#0f172a',
              color: '#38bdf8',
              cursor: 'pointer',
            }}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('attributions')}
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid #27272a',
              background: '#111113',
              color: '#ffee00',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            {ATTRIBUTIONS_BTN_LABELS[lang] || ATTRIBUTIONS_BTN_LABELS.en}
          </button>
        </div>
      )}

      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0, 0, 0, 0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 14,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: activeModal === 'db' ? 760 : 560,
              maxHeight: '88vh',
              overflowY: 'auto',
              backgroundColor: '#0b0f17',
              border: '1px solid #27272a',
              borderRadius: 12,
              padding: 14,
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                marginBottom: 10,
                paddingBottom: 8,
                borderBottom: '1px solid #1f2937',
              }}
            >
              <div
                style={{ fontSize: '0.95rem', fontWeight: 800, color: '#f8fafc' }}
              >
                {modalTitle}
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                style={{
                  border: '1px solid #374151',
                  background: '#18181b',
                  color: '#f4f4f5',
                  borderRadius: 6,
                  padding: '4px 10px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                ✕ Close
              </button>
            </div>

            {activeModal === 'download' && (
              <HtmlBlock html={getDownloadAppHtml(lang)} />
            )}

            {activeModal === 'db' && (
              <div>
                <div onClick={handleDbBodyClick}>
                  <HtmlBlock
                    html={getDbPreviewHtml({
                      stats: mergedStats,
                      translations: dbTranslations,
                      theme,
                    })}
                  />
                </div>

                <LiveSampleQueryDrawer
                  isOpen={activeModal === 'db'}
                  defaultExpanded={false}
                  selectedTableKey={selectedTableKey}
                  queryLabel={queryLabel}
                  querySql={querySql}
                  queryRows={queryRows}
                  queryError={queryError}
                  isRunning={isRunningQuery}
                  onRunQuery={handleRunSampleQuery}
                />
              </div>
            )}

            {activeModal === 'attributions' && (
              <HtmlBlock html={ATTRIBUTIONS_HTML} />
            )}
          </div>
        </div>
      )}

      {zoomedUrl && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setZoomedUrl(null);
            }
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'rgba(0, 0, 0, 0.92)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 12,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 960,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 8,
            }}
          >
            <a
              href={zoomedUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#38bdf8',
                fontSize: 12,
                fontWeight: 800,
                textDecoration: 'none',
                background: '#0f172a',
                border: '1px solid #38bdf8',
                padding: '5px 10px',
                borderRadius: 6,
              }}
            >
              🔍 Open Native Pinch-Zoom Image ↗
            </a>
            <button
              type="button"
              onClick={() => setZoomedUrl(null)}
              style={{
                background: '#ef4444',
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                padding: '5px 12px',
                fontWeight: 900,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              ✕ Close
            </button>
          </div>
          <div
            style={{
              width: '100%',
              maxWidth: 960,
              maxHeight: '82vh',
              overflow: 'auto',
              border: '1px solid #334155',
              borderRadius: 8,
              background: '#000',
            }}
          >
            <img
              src={zoomedUrl}
              alt="Zoomed SQL View"
              style={{
                width: '140%',
                maxWidth: 'none',
                height: 'auto',
                display: 'block',
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}