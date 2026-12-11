import { useEffect, useState } from 'react';
import type { LangCode } from '../types/app';

export interface LeaderboardRow {
  RankNum: number;
  PlayerName: string;
  GameName: string;
  HighScore: number;
  MaxLevel?: number;
  LastPlayed: string;
}

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LangCode;
  proxyUrl?: string;
}

export const GLOBAL_LEADERBOARD_SQL = `SELECT ROW_NUMBER() OVER (ORDER BY MAX(g.Score) DESC) AS RankNum, COALESCE(NULLIF(TRIM(up.preferred_name), ''), NULLIF(TRIM(SUBSTRING_INDEX(up.full_name, ' ', 1)), ''), NULLIF(TRIM(SUBSTRING_INDEX(e.Name, ' ', 1)), ''), g.EmployeeID) AS PlayerName, g.GameName, MAX(g.Score) AS HighScore, MAX(g.Level) AS MaxLevel, MAX(g.UpdatedAt) AS LastPlayed FROM GameLeaderboard g LEFT JOIN user_profiles up ON CONVERT(LOWER(TRIM(up.employee_id)) USING utf8mb4) = CONVERT(LOWER(TRIM(g.EmployeeID)) USING utf8mb4) LEFT JOIN Employees e ON CONVERT(LOWER(TRIM(e.EmployeeID)) USING utf8mb4) = CONVERT(LOWER(TRIM(g.EmployeeID)) USING utf8mb4) WHERE g.Score > 0 GROUP BY g.EmployeeID, g.GameName, up.preferred_name, up.full_name, e.Name ORDER BY HighScore DESC LIMIT 15;`;

const MODAL_TITLES: Record<LangCode, string> = {
  en: 'RTS Games Leaderboard',
  es: 'Tabla de clasificación de juegos RTS',
  fr: 'Classement des jeux RTS',
  ht: 'Klasman Jwèt RTS',
  hi: 'RTS गेम्स लीडरबोर्ड',
  ur: 'RTS گیمز لیڈر بورڈ',
};

const COL_HEADERS: Record<
  LangCode,
  { player: string; game: string; score: string; date: string }
> = {
  en: { player: 'PLAYER', game: 'GAME', score: 'SCORE', date: 'DATE' },
  es: { player: 'JUGADOR', game: 'JUEGO', score: 'PUNTOS', date: 'FECHA' },
  fr: { player: 'JOUEUR', game: 'JEU', score: 'SCORE', date: 'DATE' },
  ht: { player: 'JWÈ', game: 'JWÈT', score: 'NÒT', date: 'DAT' },
  hi: { player: 'खिलाड़ी', game: 'गेम', score: 'स्कोर', date: 'तारीख' },
  ur: { player: 'کھلاڑی', game: 'گیم', score: 'اسکور', date: 'تاریخ' },
};

function formatShortDate(raw: string): string {
  if (!raw) return '—';
  // If already M/D format
  if (/^\d{1,2}\/\d{1,2}$/.test(raw.trim())) {
    return raw.trim();
  }
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) {
    return raw;
  }
  return `${parsed.getMonth() + 1}/${parsed.getDate()}`;
}

export function LeaderboardModal({
  isOpen,
  onClose,
  lang,
  proxyUrl = import.meta.env.VITE_TIDB_PROXY_URL || 
'https://tidb-proxy.vercel.app/api/query',
}: LeaderboardModalProps) {
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    async function loadLeaderboard() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(proxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ statement: GLOBAL_LEADERBOARD_SQL }),
        });

        if (!res.ok) {
          throw new Error(`Proxy error (${res.status})`);
        }

        const payload = await res.json();
        const data: LeaderboardRow[] = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.rows)
            ? payload.rows
            : Array.isArray(payload?.data)
              ? payload.data
              : [];

        if (!cancelled) {
          setRows(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Unable to load leaderboard'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadLeaderboard();
    return () => {
      cancelled = true;
    };
  }, [isOpen, proxyUrl]);

  if (!isOpen) return null;

  const title = MODAL_TITLES[lang] || MODAL_TITLES.en;
  const headers = COL_HEADERS[lang] || COL_HEADERS.en;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.82)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 540,
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#050608',
          border: '1px solid #262b35',
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85)',
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '14px 16px',
            borderBottom: '1px solid #1f242d',
            backgroundColor: '#07090d',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '1.35rem', lineHeight: 1 }} aria-hidden="true">
              🏆
            </span>
            <h2
              style={{
                margin: 0,
                fontSize: '1.15rem',
                fontWeight: 800,
                color: '#eab308',
                letterSpacing: '0.01em',
              }}
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close leaderboard"
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#e2e8f0',
              fontSize: '1.2rem',
              fontWeight: 700,
              cursor: 'pointer',
              padding: '4px 8px',
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>

        {/* Table Container */}
        <div
          style={{
            padding: 12,
            overflowY: 'auto',
            flex: 1,
          }}
        >
          {loading && (
            <div
              style={{
                padding: '28px 16px',
                textAlign: 'center',
                color: '#94a3b8',
                fontSize: '0.92rem',
              }}
            >
              Loading scores...
            </div>
          )}

          {!loading && error && (
            <div
              style={{
                padding: '16px',
                borderRadius: 8,
                border: '1px solid #7f1d1d',
                backgroundColor: 'rgba(127, 29, 29, 0.2)',
                color: '#fca5a5',
                fontSize: '0.88rem',
              }}
            >
              {error}
            </div>
          )}

          {!loading && !error && (
            <div
              style={{
                border: '1px solid #22262e',
                borderRadius: 10,
                overflow: 'hidden',
                backgroundColor: '#000000',
              }}
            >
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '0.92rem',
                  color: '#f8fafc',
                }}
              >
                <thead>
                  <tr
                    style={{
                      borderBottom: '1px solid #22262e',
                      backgroundColor: '#050608',
                    }}
                  >
                    <th
                      style={{
                        textAlign: 'left',
                        padding: '11px 12px',
                        color: '#22c55e',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        letterSpacing: '0.05em',
                        borderRight: '1px solid #1c2028',
                      }}
                    >
                      {headers.player}
                    </th>
                    <th
                      style={{
                        textAlign: 'left',
                        padding: '11px 12px',
                        color: '#22c55e',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        letterSpacing: '0.05em',
                        borderRight: '1px solid #1c2028',
                      }}
                    >
                      {headers.game}
                    </th>
                    <th
                      style={{
                        textAlign: 'left',
                        padding: '11px 12px',
                        color: '#22c55e',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        letterSpacing: '0.05em',
                        borderRight: '1px solid #1c2028',
                      }}
                    >
                      {headers.score}
                    </th>
                    <th
                      style={{
                        textAlign: 'left',
                        padding: '11px 12px',
                        color: '#22c55e',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {headers.date}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        style={{
                          padding: '24px 12px',
                          textAlign: 'center',
                          color: '#71717a',
                        }}
                      >
                        No leaderboard scores recorded yet.
                      </td>
                    </tr>
                  ) : (
                    rows.map((row, idx) => (
                      <tr
                        key={`${row.RankNum}-${row.PlayerName}-${row.GameName}-${idx}`}
                        style={{
                          borderBottom:
                            idx === rows.length - 1 ? 'none' : '1px solid #1a1e26',
                        }}
                      >
                        <td
                          style={{
                            padding: '11px 12px',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            borderRight: '1px solid #1c2028',
                          }}
                        >
                          #{row.RankNum} {row.PlayerName}
                        </td>
                        <td
                          style={{
                            padding: '11px 12px',
                            color: '#e2e8f0',
                            borderRight: '1px solid #1c2028',
                          }}
                        >
                          {row.GameName}
                        </td>
                        <td
                          style={{
                            padding: '11px 12px',
                            fontWeight: 700,
                            color: '#f8fafc',
                            borderRight: '1px solid #1c2028',
                          }}
                        >
                          {row.HighScore}
                        </td>
                        <td
                          style={{
                            padding: '11px 12px',
                            color: '#cbd5e1',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {formatShortDate(row.LastPlayed)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}