import React, { useCallback, useState } from 'react';
import type { LangCode } from '../types/app';
import { DebriefDilemmaGame } from './DebriefDilemmaGame';
import { Dyr7SafariGame } from './Dyr7SafariGame';
import { SwaIsHereGame } from './SwaIsHereGame';
import { TetrisNotAVerbGame } from './TetrisNotAVerbGame';

export type MiniGameTabId = 'debrief' | 'safari' | 'cart' | 'tetris';

export interface MiniGamePalette {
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

export interface SaveGameScorePayload {
  gameName: string;
  score: number;
  level: number;
}

export interface MiniGamesSectionProps {
  gameId: MiniGameTabId;
  palette: MiniGamePalette;
  lang?: LangCode;
  t?: Record<string, string>;
  employeeId?: string;
  proxyUrl?: string;
  enableSound?: boolean;
  enableHaptics?: boolean;
  onSaveGameScore?: (payload: SaveGameScorePayload) => Promise<void> | void;
  onShowToast?: (
    type: 'success' | 'warning' | 'error',
    text: string
  ) => void;
}

const DEFAULT_PROXY_URL =
  import.meta.env.VITE_TIDB_PROXY_URL ||
  'https://tidb-proxy.vercel.app/api/query';

function escapeSql(value: string): string {
  return value.replace(/'/g, "''");
}

export const MiniGamesSection: React.FC<MiniGamesSectionProps> = ({
  gameId,
  palette,
  lang = 'en',
  t = {},
  employeeId,
  proxyUrl = DEFAULT_PROXY_URL,
  enableSound = true,
  enableHaptics = true,
  onSaveGameScore,
  onShowToast,
}) => {
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const handleSaveGameScore = useCallback(
    async (payload: SaveGameScorePayload) => {
      const cleanScore = Math.max(0, Math.floor(Number(payload.score || 0)));
      const cleanLevel = Math.max(1, Math.floor(Number(payload.level || 1)));
      const cleanGameName = String(payload.gameName || gameId).trim();

      if (cleanScore <= 0) return;

      if (onSaveGameScore) {
        await onSaveGameScore({
          gameName: cleanGameName,
          score: cleanScore,
          level: cleanLevel,
        });
        setSaveStatus(
          `Saved ${cleanScore} pts for ${cleanGameName} (Lv.${cleanLevel})`
        );
        return;
      }

      const actorId = String(employeeId || 'GUEST')
        .trim()
        .toUpperCase();
      const safeEmpId = escapeSql(actorId || 'GUEST');
      const safeGame = escapeSql(cleanGameName);

      const insertSql = `
        INSERT INTO GameLeaderboard (EmployeeID, GameName, Score, Level, UpdatedAt)
        VALUES ('${safeEmpId}', '${safeGame}', ${cleanScore}, ${cleanLevel}, NOW());
      `;

      try {
        const res = await fetch(proxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ statement: insertSql }),
        });

        if (!res.ok) {
          throw new Error(`Score save failed (${res.status})`);
        }

        const msg = `Saved ${cleanScore} pts (${cleanGameName}) to leaderboard!`;
        setSaveStatus(msg);
        onShowToast?.('success', msg);
      } catch (err) {
        const errMsg =
          err instanceof Error ? err.message : 'Unable to save game score';
        setSaveStatus(errMsg);
        onShowToast?.('warning', errMsg);
      }
    },
    [employeeId, gameId, onSaveGameScore, onShowToast, proxyUrl]
  );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      {saveStatus && (
        <div
          role="status"
          style={{
            padding: '7px 12px',
            borderRadius: 8,
            backgroundColor: palette.elevatedBg,
            border: `1px solid ${palette.borderSubtle}`,
            color: palette.textSecondary,
            fontSize: '0.78rem',
            fontWeight: 600,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>{saveStatus}</span>
          <button
            type="button"
            onClick={() => setSaveStatus(null)}
            aria-label="Dismiss score status"
            style={{
              background: 'none',
              border: 'none',
              color: palette.textMuted,
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.82rem',
              padding: '0 4px',
            }}
          >
            ✕
          </button>
        </div>
      )}

      {gameId === 'debrief' && (
        <DebriefDilemmaGame
          lang={lang}
          t={t}
          enableSound={enableSound}
          enableHaptics={enableHaptics}
          onSaveGameScore={handleSaveGameScore}
        />
      )}

      {gameId === 'safari' && (
        <Dyr7SafariGame
          enableSound={enableSound}
          enableHaptics={enableHaptics}
          onSaveGameScore={handleSaveGameScore}
        />
      )}

      {gameId === 'cart' && (
        <SwaIsHereGame
          onSaveGameScore={handleSaveGameScore}
        />
      )}

      {gameId === 'tetris' && (
        <TetrisNotAVerbGame
          enableSound={enableSound}
          enableHaptics={enableHaptics}
          onSaveGameScore={handleSaveGameScore}
        />
      )}
    </div>
  );
};

export default MiniGamesSection;