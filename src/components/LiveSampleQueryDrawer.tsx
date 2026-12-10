import React, { useEffect, useState } from 'react';

export const RANDOM_DB_QUERIES: { key: string; label: string; sql: string }[] = [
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

interface LiveSampleQueryDrawerProps {
  isOpen: boolean;
  selectedTableKey: string;
  queryLabel: string;
  querySql: string;
  queryRows: Record<string, unknown>[];
  queryError: string | null;
  isRunning: boolean;
  defaultExpanded?: boolean;
  onRunQuery: (tableKey?: string, randomPick?: boolean) => void | Promise<void>;
}

export const LiveSampleQueryDrawer: React.FC<LiveSampleQueryDrawerProps> = ({
  isOpen,
  selectedTableKey,
  queryLabel,
  querySql,
  queryRows,
  queryError,
  isRunning,
  defaultExpanded = false,
  onRunQuery,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);

  useEffect(() => {
    if (!isOpen) {
      setIsExpanded(defaultExpanded);
    }
  }, [isOpen, defaultExpanded]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        marginTop: 12,
        backgroundColor: '#0b0e14',
        color: '#f8fafc',
        border: '1.5px solid #eab308',
        borderRadius: 12,
        padding: 10,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          style={{
            background: 'none',
            border: 'none',
            color: '#facc15',
            fontWeight: 800,
            fontSize: '0.82rem',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span>{isExpanded ? '▾' : '▸'}</span>
          <span>Live Sample Query — {queryLabel}</span>
        </button>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            disabled={isRunning}
            onClick={() => {
              setIsExpanded(true);
              void onRunQuery(selectedTableKey, false);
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
            {isRunning ? '...' : 'Run'}
          </button>
          <button
            type="button"
            disabled={isRunning}
            onClick={() => {
              setIsExpanded(true);
              void onRunQuery(undefined, true);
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

      {isExpanded && (
        <div
          style={{
            marginTop: 8,
            maxHeight: '34vh',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {RANDOM_DB_QUERIES.map((q) => {
              const active = selectedTableKey === q.key;
              return (
                <button
                  key={q.key}
                  type="button"
                  onClick={() => {
                    void onRunQuery(q.key, false);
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

          {querySql && (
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
              {querySql}
            </pre>
          )}

          {queryError ? (
            <div style={{ color: '#f87171', fontSize: '0.76rem', fontWeight: 700 }}>
              {queryError}
            </div>
          ) : queryRows.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {queryRows.map((r, i) => (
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
              {isRunning ? 'Fetching rows...' : 'No rows returned.'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};