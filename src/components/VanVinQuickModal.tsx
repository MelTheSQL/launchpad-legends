import { useCallback, useEffect, useState } from 'react';
import type { LangCode } from '../types/app';

export interface VanVinCandidate {
  VIN: string;
  VanNumber?: string | null;
  Make?: string | null;
  Model?: string | null;
  Color?: string | null;
  DSP?: string | null;
}

interface VanVinQuickModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LangCode;
  proxyUrl: string;
  submittedBy?: string;
  onShowToast?: (type: 'success' | 'warning' | 'error', text: string) => void;
}

function sqlEscape(val: string): string {
  return (val || '').replace(/'/g, "''");
}

export function buildPartialVinLookupSql(
  partialVin: string,
  vanNumber: string
): string {
  const cleanVin = sqlEscape(partialVin.trim().toUpperCase());
  const cleanVan = sqlEscape(vanNumber.trim().toUpperCase());

  const clauses: string[] = [];
  if (cleanVin.length >= 2) {
    clauses.push(`UPPER(VIN) LIKE '%${cleanVin}%'`);
  }
  if (cleanVan.length >= 2) {
    clauses.push(`UPPER(VanNumber) LIKE '%${cleanVan}%'`);
  }

  return `
    SELECT VIN, VanNumber, Make, Model, Color, DSP
    FROM Vehicles
    WHERE ${clauses.join(' OR ')}
    ORDER BY
      CASE WHEN UPPER(VIN) LIKE '%${cleanVin}' THEN 0 ELSE 1 END,
      VIN ASC
    LIMIT 12;
  `;
}

export function buildAssignVanNumberSql(
  exactVin: string,
  vanNumber: string
): string {
  const vinVal = sqlEscape(exactVin.trim().toUpperCase());
  const vanVal = sqlEscape(vanNumber.trim().toUpperCase());
  return `
    UPDATE Vehicles
    SET VanNumber = '${vanVal}'
    WHERE UPPER(TRIM(VIN)) = '${vinVal}';
  `;
}

export function buildSavePartialVinClueSql(params: {
  vanNumber: string;
  partialVin: string;
  dsp: string;
  notes: string;
  submittedBy: string;
}): string {
  const vanVal = sqlEscape(params.vanNumber.trim().toUpperCase());
  const vinVal = sqlEscape(params.partialVin.trim().toUpperCase());
  const dspVal = sqlEscape(params.dsp.trim());
  const notesVal = sqlEscape(params.notes.trim());
  const actorVal = sqlEscape(params.submittedBy.trim() || 'GUEST');

  return `
    CREATE TABLE IF NOT EXISTS van_vin_clues (
      clue_id INT AUTO_INCREMENT PRIMARY KEY,
      van_number VARCHAR(32) NOT NULL,
      partial_vin VARCHAR(32) DEFAULT NULL,
      dsp VARCHAR(64) DEFAULT NULL,
      notes VARCHAR(255) DEFAULT NULL,
      submitted_by VARCHAR(64) DEFAULT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'OPEN',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    INSERT INTO van_vin_clues (van_number, partial_vin, dsp, notes, submitted_by)
    VALUES (
      '${vanVal}',
      NULLIF('${vinVal}', ''),
      NULLIF('${dspVal}', ''),
      NULLIF('${notesVal}', ''),
      '${actorVal}'
    );
  `;
}

export function VanVinQuickModal({
  isOpen,
  onClose,
  proxyUrl,
  submittedBy = 'GUEST',
  onShowToast,
}: VanVinQuickModalProps) {
  const [vanNumber, setVanNumber] = useState('');
  const [partialVin, setPartialVin] = useState('');
  const [dsp, setDsp] = useState('');
  const [notes, setNotes] = useState('');

  const [candidates, setCandidates] = useState<VanVinCandidate[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const runSql = useCallback(
    async (statement: string) => {
      const res = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statement }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.details || json?.error || `HTTP ${res.status}`);
      }
      return Array.isArray(json)
        ? json
        : Array.isArray(json?.rows)
          ? json.rows
          : Array.isArray(json?.data)
            ? json.data
            : [];
    },
    [proxyUrl]
  );

  useEffect(() => {
    if (!isOpen) return;
    const cleanVin = partialVin.trim();
    const cleanVan = vanNumber.trim();
    if (cleanVin.length < 2 && cleanVan.length < 2) {
      setCandidates([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      setIsSearching(true);
      try {
        const sql = buildPartialVinLookupSql(cleanVin, cleanVan);
        const rows = (await runSql(sql)) as VanVinCandidate[];
        setCandidates(rows);
      } catch {
        setCandidates([]);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => window.clearTimeout(timer);
  }, [isOpen, partialVin, vanNumber, runSql]);

  if (!isOpen) return null;

  const handleLinkToVehicle = async (vehicle: VanVinCandidate) => {
    const cleanVan = vanNumber.trim().toUpperCase();
    if (!cleanVan) {
      setStatusNote('Enter the Van Number first before linking to a VIN.');
      return;
    }

    setIsSaving(true);
    setStatusNote(null);
    try {
      await runSql(buildAssignVanNumberSql(vehicle.VIN, cleanVan));
      const msg = `Linked Van #${cleanVan} to VIN ${vehicle.VIN}`;
      onShowToast?.('success', msg);
      setStatusNote(msg);
      setCandidates((prev) =>
        prev.map((row) =>
          row.VIN === vehicle.VIN ? { ...row, VanNumber: cleanVan } : row
        )
      );
    } catch (err) {
      const errMsg =
        err instanceof Error ? err.message : 'Failed to update Vehicles table.';
      setStatusNote(errMsg);
      onShowToast?.('error', errMsg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveClue = async () => {
    const cleanVan = vanNumber.trim().toUpperCase();
    const cleanVin = partialVin.trim().toUpperCase();
    if (!cleanVan) {
      setStatusNote('Enter a Van Number first.');
      return;
    }

    setIsSaving(true);
    setStatusNote(null);
    try {
      await runSql(
        buildSavePartialVinClueSql({
          vanNumber: cleanVan,
          partialVin: cleanVin,
          dsp,
          notes,
          submittedBy,
        })
      );
      const msg = cleanVin
        ? `Saved clue: Van #${cleanVan} (VIN clue: ${cleanVin})`
        : `Saved Van #${cleanVan} clue for review`;
      onShowToast?.('success', msg);
      setVanNumber('');
      setPartialVin('');
      setDsp('');
      setNotes('');
      setCandidates([]);
      onClose();
    } catch (err) {
      const errMsg =
        err instanceof Error ? err.message : 'Failed to save Van/VIN clue.';
      setStatusNote(errMsg);
      onShowToast?.('error', errMsg);
    } finally {
      setIsSaving(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid #334155',
    backgroundColor: '#05080f',
    color: '#f8fafc',
    fontSize: '0.95rem',
    boxSizing: 'border-box' as const,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Log Van Number and Partial VIN"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10500,
        backgroundColor: 'rgba(0, 0, 0, 0.78)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 440,
          maxHeight: '88vh',
          overflowY: 'auto',
          backgroundColor: '#0b0d12',
          border: '1.5px solid #eab308',
          borderRadius: 14,
          padding: 16,
          color: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.75)',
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
          <div>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>
              Van # + Partial VIN Quick-Log
            </h3>
            <p
              style={{
                margin: '2px 0 0',
                fontSize: '0.78rem',
                color: '#94a3b8',
              }}
            >
              Match an existing VIN or save a partial VIN clue for later.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              background: '#18181b',
              border: '1px solid #3f3f46',
              borderRadius: 8,
              color: '#e2e8f0',
              fontWeight: 700,
              padding: '6px 10px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>

        <div>
          <label
            htmlFor="quick-van-number"
            style={{
              display: 'block',
              fontSize: '0.8rem',
              fontWeight: 700,
              marginBottom: 4,
              color: '#facc15',
            }}
          >
            Van Number *
          </label>
          <input
            id="quick-van-number"
            type="text"
            value={vanNumber}
            onChange={(e) => setVanNumber(e.target.value.toUpperCase())}
            placeholder="e.g. DV-104 or 412"
            style={inputStyle}
          />
        </div>

        <div>
          <label
            htmlFor="quick-partial-vin"
            style={{
              display: 'block',
              fontSize: '0.8rem',
              fontWeight: 700,
              marginBottom: 4,
              color: '#e2e8f0',
            }}
          >
            Full or Partial VIN (last 4–8 chars or any known part)
          </label>
          <input
            id="quick-partial-vin"
            type="text"
            value={partialVin}
            onChange={(e) => setPartialVin(e.target.value.toUpperCase())}
            placeholder="e.g. 9B4128 or 1FTBW..."
            style={inputStyle}
          />
        </div>

        {/* Live Candidate Matches from Vehicles */}
        {(isSearching || candidates.length > 0) && (
          <div
            style={{
              backgroundColor: '#12151e',
              border: '1px solid #262b36',
              borderRadius: 10,
              padding: 10,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: '#93c5fd',
                textTransform: 'uppercase',
              }}
            >
              {isSearching
                ? 'Searching Vehicles...'
                : `Matching Vehicles (${candidates.length})`}
            </div>

            {candidates.map((v) => (
              <div
                key={v.VIN}
                style={{
                  backgroundColor: '#090b10',
                  border: '1px solid #2b3544',
                  borderRadius: 8,
                  padding: 9,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 8,
                    fontSize: '0.82rem',
                  }}
                >
                  <strong style={{ color: '#f8fafc', wordBreak: 'break-all' }}>
                    {v.VIN}
                  </strong>
                  <span style={{ color: '#facc15', fontWeight: 700 }}>
                    {v.VanNumber ? `Van #${v.VanNumber}` : 'No Van #'}
                  </span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  {[v.DSP, v.Color, v.Make, v.Model].filter(Boolean).join(' • ') ||
                    'No extra vehicle info'}
                </div>
                <button
                  type="button"
                  disabled={isSaving || !vanNumber.trim()}
                  onClick={() => void handleLinkToVehicle(v)}
                  style={{
                    padding: '7px 10px',
                    borderRadius: 7,
                    border: 'none',
                    backgroundColor: vanNumber.trim() ? '#22c55e' : '#334155',
                    color: vanNumber.trim() ? '#050608' : '#94a3b8',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: vanNumber.trim() ? 'pointer' : 'not-allowed',
                  }}
                >
                  {vanNumber.trim()
                    ? `Link Van #${vanNumber.trim().toUpperCase()} to This VIN`
                    : 'Enter Van # Above to Link'}
                </button>
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 8,
          }}
        >
          <div>
            <label
              htmlFor="quick-van-dsp"
              style={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: 700,
                marginBottom: 4,
                color: '#cbd5e1',
              }}
            >
              DSP (optional)
            </label>
            <input
              id="quick-van-dsp"
              type="text"
              value={dsp}
              onChange={(e) => setDsp(e.target.value)}
              placeholder="e.g. ABCD"
              style={inputStyle}
            />
          </div>
          <div>
            <label
              htmlFor="quick-van-notes"
              style={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: 700,
                marginBottom: 4,
                color: '#cbd5e1',
              }}
            >
              Clue / Note (optional)
            </label>
            <input
              id="quick-van-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="White Ford, dent..."
              style={inputStyle}
            />
          </div>
        </div>

        {statusNote && (
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#facc15' }}>
            {statusNote}
          </div>
        )}

        <button
          type="button"
          disabled={isSaving || !vanNumber.trim()}
          onClick={() => void handleSaveClue()}
          style={{
            width: '100%',
            padding: '11px 14px',
            borderRadius: 8,
            border: 'none',
            backgroundColor: '#eab308',
            color: '#050608',
            fontWeight: 900,
            fontSize: '0.9rem',
            cursor: isSaving || !vanNumber.trim() ? 'not-allowed' : 'pointer',
          }}
        >
          {isSaving
            ? 'Saving...'
            : 'Save as Partial VIN Clue (No Exact Match Yet)'}
        </button>
      </div>
    </div>
  );
}