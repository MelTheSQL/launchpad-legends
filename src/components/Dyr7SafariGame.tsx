import React, { useEffect, useRef, useState } from 'react';

export interface Dyr7SafariGameProps {
  enableSound?: boolean;
  enableHaptics?: boolean;
  onSaveGameScore?: (payload: {
    gameName: string;
    score: number;
    level: number;
  }) => void;
}

interface FacilityZone {
  id: number;
  name: string;
  locationPhrase: string;
}

interface IntruderDefinition {
  type: string;
  emoji: string;
  allowedZones: number[];
  desc: string;
}

interface ActiveSighting extends IntruderDefinition {
  zoneId: number;
  zoneName: string;
  locationPhrase: string;
}

interface GridCell {
  zoneId: number;
  zoneName: string;
  locationPhrase: string;
  intruder: ActiveSighting | null;
  displayLabel: string;
}

interface CurrentTarget {
  intruderType: string;
  emoji: string;
  correctZoneId: number;
  correctZoneName: string;
  locationPhrase: string;
  desc: string;
}

type GridPhase = 'idle' | 'memorize' | 'recall' | 'result';

const ZONES: FacilityZone[] = [
  { id: 1, name: 'Cluster A', locationPhrase: 'in Cluster A' },
  { id: 2, name: 'Cluster C', locationPhrase: 'in Cluster C' },
  { id: 3, name: 'Cluster D', locationPhrase: 'in Cluster D' },
  { id: 4, name: 'Cluster E', locationPhrase: 'in Cluster E' },
  { id: 5, name: 'Cluster G', locationPhrase: 'in Cluster G' },
  { id: 6, name: 'Cluster H', locationPhrase: 'in Cluster H' },
  { id: 7, name: 'Cluster J', locationPhrase: 'in Cluster J' },
  {
    id: 8,
    name: 'Dock / Problem Solve',
    locationPhrase: 'at the Dock / Problem Solve',
  },
  { id: 9, name: 'Launchpad', locationPhrase: 'on the Launchpad' },
];

const INTRUDER_CATALOG: IntruderDefinition[] = [
  {
    type: 'Spider!',
    emoji: '🕷️',
    allowedZones: [1, 2, 3, 4, 5, 6, 7, 8],
    desc: 'Rappelling down from the rafters to terrify a manager mid-conversation',
  },
  {
    type: 'DoorDash Driver',
    emoji: '🍕',
    allowedZones: [8, 9, 1, 2, 3, 4, 5, 6, 7],
    desc: 'Convinced the launchpad is the right spot',
  },
  {
    type: 'Determined Shopper',
    emoji: '🛒',
    allowedZones: [8, 1, 2, 3, 4, 5, 6, 7, 9],
    desc: 'Thinks this is a store and is determined to find the goods',
  },
  {
    type: 'Overwhelmed Civilian',
    emoji: '🚽',
    allowedZones: [1, 2, 3, 4, 5, 6, 7, 8],
    desc: 'Snuck in to find a bathroom, lost in the clusters and thinks we are the enemy',
  },
  {
    type: 'The Cat',
    emoji: '🐈',
    allowedZones: [8, 1, 2, 3, 4, 5, 6, 7],
    desc: 'Scooting around between the pallets',
  },
  {
    type: 'Pigeon',
    emoji: '🐦',
    allowedZones: [8, 1, 2, 3, 4, 5, 6, 7],
    desc: 'Strutting in front of the Ops Desk like it owns the place',
  },
  {
    type: 'Little Bird',
    emoji: '🐤',
    allowedZones: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    desc: 'Sitting on a pick cart watching us work',
  },
  {
    type: 'Roach',
    emoji: '🪳',
    allowedZones: [1, 2, 3, 4, 5, 6, 7, 8],
    desc: 'Walking across your table like no big deal',
  },
  {
    type: 'Warehouse Mouse',
    emoji: '🐁',
    allowedZones: [1, 2, 3, 4, 5, 6, 7, 8],
    desc: 'Scurrying under the bottom tier bag',
  },
  {
    type: 'Lost New Driver',
    emoji: '🚐',
    allowedZones: [1, 2, 3, 4, 5, 6, 7, 8],
    desc: 'Searching the aisles trying to find where the stairs went',
  },
  {
    type: 'Code Yellow!',
    emoji: '👀',
    allowedZones: [1, 2, 3, 4, 5, 6, 7],
    desc: 'Another homemade gift from the drivers, stashed in a bag',
  },
  {
    type: 'Abandoned Turbo Toes',
    emoji: '🩰',
    allowedZones: [1, 2, 3, 4, 5, 6, 7],
    desc: 'Why is there just one? Are they still wearing the other one?',
  },
  {
    type: 'Old Fruit',
    emoji: '🍐',
    allowedZones: [1, 2, 3, 4, 5, 6, 7],
    desc: 'Half-eaten, stuffed under a bag, and attracting flies',
  },
  {
    type: 'Green Rat',
    emoji: '⚠️',
    allowedZones: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    desc: 'Watch your back. That one is not here to help!',
  },
  {
    type: 'Whole Aisle of Bad Bags',
    emoji: '😠',
    allowedZones: [1, 2, 3, 4, 5, 6, 7],
    desc: 'They did it again!',
  },
];

function buildIdleGrid(): GridCell[] {
  return ZONES.map((zone) => ({
    zoneId: zone.id,
    zoneName: zone.name,
    locationPhrase: zone.locationPhrase,
    intruder: null,
    displayLabel: zone.name,
  }));
}

function getRandomIntruders(count = 3): ActiveSighting[] {
  const shuffledCatalog = [...INTRUDER_CATALOG].sort(() => 0.5 - Math.random());
  const selected: ActiveSighting[] = [];
  const usedZones = new Set<number>();

  for (const item of shuffledCatalog) {
    if (selected.length >= count) break;
    const availableZones = item.allowedZones.filter((z) => !usedZones.has(z));
    if (availableZones.length > 0) {
      const targetZoneId =
        availableZones[Math.floor(Math.random() * availableZones.length)];
      usedZones.add(targetZoneId);
      const matchedZone = ZONES.find((z) => z.id === targetZoneId);
      if (matchedZone) {
        selected.push({
          ...item,
          zoneId: targetZoneId,
          zoneName: matchedZone.name,
          locationPhrase: matchedZone.locationPhrase,
        });
      }
    }
  }
  return selected;
}

export const Dyr7SafariGame: React.FC<Dyr7SafariGameProps> = ({
  enableSound = true,
  enableHaptics = true,
  onSaveGameScore,
}) => {
  const [gridLines, setGridLines] = useState<GridCell[]>(buildIdleGrid);
  const [gridTarget, setGridTarget] = useState<CurrentTarget | null>(null);
  const [gridPhase, setGridPhase] = useState<GridPhase>('idle');
  const [gameScore, setGameScore] = useState<number>(0);
  const [gameFeedback, setGameFeedback] = useState<string>(
    'Press NEW GAME to spot 3 floor sightings around DYR7!'
  );
  const [lastClickedZoneId, setLastClickedZoneId] = useState<number | null>(
    null
  );

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const roundIdRef = useRef<number>(0);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, []);

  const playAudioCue = (type: 'success' | 'error') => {
    if (enableSound === false || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const audioCtx = new AudioCtx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'success') {
        osc.frequency.setValueAtTime(880, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          1760,
          audioCtx.currentTime + 0.15
        );
      } else {
        osc.frequency.setValueAtTime(220, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          110,
          audioCtx.currentTime + 0.25
        );
      }

      osc.start();
      gain.gain.exponentialRampToValueAtTime(
        0.00001,
        audioCtx.currentTime + (type === 'success' ? 0.15 : 0.25)
      );
      osc.stop(
        audioCtx.currentTime + (type === 'success' ? 0.15 : 0.25)
      );
      osc.onended = () => {
        void audioCtx.close();
      };
    } catch {
      // ignore audio errors
    }
  };

  const triggerHaptic = (type: 'success' | 'error') => {
    if (enableHaptics === false) return;
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(type === 'success' ? 50 : [80, 40, 80]);
    }
  };

  const handleNewGame = () => {
    clearPendingTimer();
    const activeRound = ++roundIdRef.current;
    setLastClickedZoneId(null);

    const activeSightings = getRandomIntruders(3);
    const initialGrid: GridCell[] = ZONES.map((zone) => {
      const sighting =
        activeSightings.find((s) => s.zoneId === zone.id) || null;
      return {
        zoneId: zone.id,
        zoneName: zone.name,
        locationPhrase: zone.locationPhrase,
        intruder: sighting,
        displayLabel: sighting
          ? `${sighting.emoji} ${zone.name.replace('Cluster ', '')}\n${sighting.type}`
          : zone.name,
      };
    });

    const fallbackZone = ZONES[0];
    const targetQuery = activeSightings[
      Math.floor(Math.random() * activeSightings.length)
    ] || {
      ...INTRUDER_CATALOG[0],
      zoneId: fallbackZone.id,
      zoneName: fallbackZone.name,
      locationPhrase: fallbackZone.locationPhrase,
    };

    const nextTarget: CurrentTarget = {
      intruderType: targetQuery.type,
      emoji: targetQuery.emoji,
      correctZoneId: targetQuery.zoneId,
      correctZoneName: targetQuery.zoneName,
      locationPhrase: targetQuery.locationPhrase,
      desc: targetQuery.desc,
    };

    setGridLines(initialGrid);
    setGridTarget(nextTarget);
    setGridPhase('memorize');
    setGameFeedback(
      'SITUATION! 3 Problems spotted on the floor! Memorize their locations!'
    );

    timerRef.current = setTimeout(() => {
      if (roundIdRef.current !== activeRound) return;
      setGridLines((prev) =>
        prev.map((item) => ({
          ...item,
          displayLabel: item.zoneName,
        }))
      );
      setGridPhase('recall');
      setGameFeedback(
        `TEAM: Where was the ${nextTarget.emoji} ${nextTarget.intruderType} spotted? ("${nextTarget.desc}")`
      );
    }, 5000);
  };

  const handleZoneClick = (clickedZoneId: number) => {
    if (gridPhase !== 'recall' || !gridTarget) return;
    setLastClickedZoneId(clickedZoneId);

    const isCorrect = clickedZoneId === gridTarget.correctZoneId;

    const revealedGrid = gridLines.map((item) => ({
      ...item,
      displayLabel: item.intruder
        ? `${item.zoneName.replace('Cluster ', '')} • ${item.intruder.emoji}\n${item.intruder.type}`
        : item.zoneName,
    }));

    setGridLines(revealedGrid);
    setGridPhase('result');

    if (isCorrect) {
      const nextScore = gameScore + 100;
      setGameScore(nextScore);
      playAudioCue('success');
      triggerHaptic('success');
      setGameFeedback(
        `GOOD MEMORY! ${gridTarget.emoji} ${gridTarget.intruderType} reported ${gridTarget.locationPhrase}. (+100 pts)`
      );
      onSaveGameScore?.({
        gameName: 'DYR7 Safari',
        score: nextScore,
        level: Math.max(1, Math.floor(nextScore / 100)),
      });
    } else {
      playAudioCue('error');
      triggerHaptic('error');
      const finalStreak = gameScore;

      if (finalStreak > 0) {
        onSaveGameScore?.({
          gameName: 'DYR7 Safari',
          score: finalStreak,
          level: Math.max(1, Math.floor(finalStreak / 100)),
        });
      }

      setGameScore(0);
      setGameFeedback(
        `NOPE! The ${gridTarget.emoji} ${gridTarget.intruderType} was actually ${gridTarget.locationPhrase}.${finalStreak > 0 ? ` Streak saved: ${finalStreak} pts!` : ''}`
      );
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#050608',
        color: '#f8fafc',
        border: '1.5px solid #27272a',
        borderRadius: 12,
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Top Bar: NEW GAME button + Score */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <button
          type="button"
          onClick={handleNewGame}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid #4ade80',
            backgroundColor: '#22c55e',
            color: '#050608',
            fontWeight: 900,
            fontSize: '0.92rem',
            letterSpacing: '0.03em',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <span aria-hidden="true">↻</span>
          <span>NEW GAME</span>
        </button>

        <div
          style={{
            fontWeight: 900,
            fontSize: '0.98rem',
            color: '#f8fafc',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span aria-hidden="true">🏆</span>
          <span>Score:</span>
          <span style={{ color: '#22c55e' }}>{gameScore}</span>
        </div>
      </div>

      {/* Scenario / Feedback Prompt */}
      <div
        style={{
          textAlign: 'center',
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: '0.92rem',
          lineHeight: 1.4,
          color: '#f8fafc',
          padding: '4px 6px',
          minHeight: 42,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {gameFeedback}
      </div>

      {/* 3x3 Facility Zone Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 10,
        }}
      >
        {gridLines.map((cell) => {
          const isTargetZone =
            gridPhase === 'result' && gridTarget?.correctZoneId === cell.zoneId;
          const isWrongPick =
            gridPhase === 'result' &&
            lastClickedZoneId === cell.zoneId &&
            gridTarget?.correctZoneId !== cell.zoneId;

          const borderColor = isTargetZone
            ? '#22c55e'
            : isWrongPick
              ? '#ef4444'
              : '#eab308';

          const bgColor = isTargetZone
            ? 'rgba(34, 197, 94, 0.14)'
            : isWrongPick
              ? 'rgba(239, 68, 68, 0.14)'
              : '#07080b';

          return (
            <button
              key={cell.zoneId}
              type="button"
              disabled={gridPhase !== 'recall'}
              onClick={() => handleZoneClick(cell.zoneId)}
              style={{
                minHeight: 82,
                padding: '10px 8px',
                borderRadius: 12,
                border: `1.5px solid ${borderColor}`,
                backgroundColor: bgColor,
                color: '#f8fafc',
                fontWeight: 800,
                fontSize: '0.86rem',
                lineHeight: 1.25,
                textAlign: 'center',
                whiteSpace: 'pre-line',
                cursor: gridPhase === 'recall' ? 'pointer' : 'default',
                opacity: gridPhase === 'memorize' && !cell.intruder ? 0.85 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {cell.displayLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Dyr7SafariGame;