import { useCallback, useEffect, useRef, useState } from 'react';
import type { LangCode } from '../types/app';
import { getDictionary } from '../data/dictionary';
import { AddVehicleModal, type VehicleLookupRow } from './AddVehicleModal';

interface VsaTabSectionProps {
  lang: LangCode;
  defaultEmployeeId?: string;
  proxyUrl?: string;
  onShowAlert?: (
    severity: 'info' | 'warning' | 'error' | 'success',
    message: string
  ) => void;
}

interface DetectedBarcode {
  rawValue?: string;
}

interface BarcodeDetectorInstance {
  detect: (source: ImageBitmapSource | HTMLVideoElement) => Promise<DetectedBarcode[]>;
}

interface BarcodeDetectorConstructor {
  new (options?: { formats?: string[] }): BarcodeDetectorInstance;
}

function getBarcodeDetectorConstructor(): BarcodeDetectorConstructor | null {
  const g = globalThis as unknown as { BarcodeDetector?: BarcodeDetectorConstructor };
  return g.BarcodeDetector ?? null;
}

function sqlEscape(val: string): string {
  return (val || '').replace(/'/g, "''");
}

export function buildLookUpVehicleByVinSql(vinOrVan: string): string {
  const clean = sqlEscape((vinOrVan || '').trim());
  return `SELECT VIN, VanNumber, Make, Model, Color, DSP FROM Vehicles WHERE UPPER(VIN) = UPPER('${clean}') OR UPPER(VanNumber) = UPPER('${clean}')`;
}

export function buildInsertVsaAuditSql(params: {
  vin: string;
  vanNumber: string;
  dsp: string;
  employeeId: string;
  result: string;
  reason: string | string[];
  notes: string;
}): string {
  const vinVal = sqlEscape((params.vin || '').trim().toUpperCase());
  const empVal = sqlEscape((params.employeeId || '').trim());
  const resVal = sqlEscape((params.result || '').trim());
  const vanVal = sqlEscape((params.vanNumber || '').trim());
  const dspVal = sqlEscape((params.dsp || '').trim());
  const notesVal = sqlEscape((params.notes || '').trim());

  const rawReason = Array.isArray(params.reason)
    ? params.reason.join(', ')
    : params.reason || '';
  const reasonVal = sqlEscape(
    rawReason.trim() ||
      (params.result === 'Active' ? 'Passed Inspection' : 'Unspecified')
  );
  const statusVal = params.result === 'Grounded' ? 'GROUNDED' : 'ACTIVE';

  return `INSERT INTO VSA (VIN, EmployeeID, Result, Week, Date, VanNumber, DSP, Reason, Notes, Status) VALUES ('${vinVal}', '${empVal}', '${resVal}', WEEK(CURRENT_DATE()), CURRENT_DATE(), NULLIF('${vanVal}', ''), NULLIF('${dspVal}', ''), '${reasonVal}', NULLIF('${notesVal}', ''), '${statusVal}');`;
}

export function VsaTabSection({
  lang,
  defaultEmployeeId = '',
  proxyUrl =
    import.meta.env.VITE_TIDB_PROXY_URL ||
    'https://tidb-proxy.vercel.app/api/query',
  onShowAlert,
}: VsaTabSectionProps) {
  const t = getDictionary(lang) as unknown as Record<string, string>;

  const [vsaVIN, setVsaVIN] = useState('');
  const [vsaVanNumber, setVsaVanNumber] = useState('');
  const [vsaDSP, setVsaDSP] = useState('');
  const [vsaResult, setVsaResult] = useState('');
  const [vsaCategory, setVsaCategory] = useState('');
  const [vsaID, setVsaID] = useState(defaultEmployeeId);
  const [vsaNotes, setVsaNotes] = useState('');

  const [lookupMatches, setLookupMatches] = useState<VehicleLookupRow[]>([]);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanInput, setScanInput] = useState('');
  const [cameraStatus, setCameraStatus] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (defaultEmployeeId && !vsaID) {
      setVsaID(defaultEmployeeId);
    }
  }, [defaultEmployeeId, vsaID]);

  const lookUpVehicleByVIN = useCallback(
    async (queryValue: string, sourceField: 'vin' | 'van') => {
      const trimmed = (queryValue || '').trim();
      if (trimmed.length < 2) {
        setLookupMatches([]);
        return;
      }
      setIsLookingUp(true);
      try {
        const statement = buildLookUpVehicleByVinSql(trimmed);
        const res = await fetch(proxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ statement }),
        });
        if (!res.ok) {
          setLookupMatches([]);
          return;
        }
        const json = await res.json();
        const rows: VehicleLookupRow[] = Array.isArray(json)
          ? json
          : Array.isArray(json?.data)
            ? json.data
            : Array.isArray(json?.rows)
              ? json.rows
              : [];
        setLookupMatches(rows);

        if (rows[0]) {
          const match = rows[0];
          if (sourceField === 'van' && match.VIN) {
            setVsaVIN(String(match.VIN).toUpperCase());
          }
          if (sourceField === 'vin' && match.VanNumber) {
            setVsaVanNumber(String(match.VanNumber));
          }
          if (match.DSP) {
            setVsaDSP(String(match.DSP));
          }
        }
      } catch {
        setLookupMatches([]);
      } finally {
        setIsLookingUp(false);
      }
    },
    [proxyUrl]
  );

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    if (!scannerOpen) {
      stopCamera();
      setCameraStatus(null);
      return;
    }

    let cancelled = false;

    const startCamera = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraStatus(
          'Camera API not available in this browser. Paste or enter VIN below.'
        );
        return;
      }

      setCameraStatus('Requesting camera access...');
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        const videoEl = videoRef.current;
        if (videoEl) {
          videoEl.srcObject = stream;
          await videoEl.play();
        }

        const DetectorClass = getBarcodeDetectorConstructor();
        if (!DetectorClass) {
          setCameraStatus(
            'Camera active — auto-decode unsupported on this browser, type/paste VIN or apply below.'
          );
          return;
        }

        const detector = new DetectorClass({
          formats: ['qr_code', 'code_128', 'code_39', 'data_matrix', 'ean_13', 'ean_8', 'upc_a', 'upc_e'],
        });

        setCameraStatus('Point camera at QR code or VIN barcode...');

        const scanFrame = async () => {
          if (cancelled || !videoRef.current) return;
          if (videoRef.current.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
            try {
              const codes = await detector.detect(videoRef.current);
              const raw = codes.find((c) => c.rawValue && c.rawValue.trim())?.rawValue?.trim();
              if (raw && !cancelled) {
                const cleaned = raw.toUpperCase();
                setVsaVIN(cleaned);
                setScanInput(cleaned);
                void lookUpVehicleByVIN(cleaned, 'vin');
                setScannerOpen(false);
                return;
              }
            } catch {
              // Ignore transient frame read errors and keep scanning
            }
          }
          rafRef.current = requestAnimationFrame(scanFrame);
        };

        rafRef.current = requestAnimationFrame(scanFrame);
      } catch (err) {
        if (!cancelled) {
          setCameraStatus(
            err instanceof Error && err.message
              ? `Camera unavailable (${err.message}). Use manual VIN input below.`
              : 'Camera permission denied or unavailable. Use manual VIN input below.'
          );
        }
      }
    };

    void startCamera();

    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [scannerOpen, lookUpVehicleByVIN, stopCamera]);

  const handleSaveVsaAudit = async () => {
    const cleanVin = vsaVIN.trim().toUpperCase();
    if (!cleanVin) {
      setFeedbackMessage('Enter or scan a VIN before saving VSA.');
      return;
    }

    setIsSaving(true);
    setFeedbackMessage(null);
    try {
      const statement = buildInsertVsaAuditSql({
        vin: cleanVin,
        vanNumber: vsaVanNumber,
        dsp: vsaDSP,
        employeeId: vsaID,
        result: vsaResult,
        reason: vsaCategory,
        notes: vsaNotes,
      });
      const res = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statement }),
      });
      if (!res.ok) {
        throw new Error(`Save failed (${res.status})`);
      }
      const msg = 'VSA audit saved to database.';
      setFeedbackMessage(msg);
      onShowAlert?.('success', msg);
      setVsaNotes('');
    } catch (err) {
      const errMsg =
        err instanceof Error ? err.message : 'Failed to save VSA audit.';
      setFeedbackMessage(errMsg);
      onShowAlert?.('error', errMsg);
    } finally {
      setIsSaving(false);
    }
  };

  const resultOptions = [
    {
      label: t.resActive || 'Active',
      value: 'Active',
      subLabel: t.resActiveSub || 'Pass / Good',
    },
    {
      label: t.resGrounded || 'Grounded',
      value: 'Grounded',
      subLabel: t.resGroundedSub || 'Fail / Out of Service',
    },
    {
      label: t.resIncomplete || 'Incomplete/Not Sure',
      value: 'Incomplete/Not Sure',
      subLabel: t.resIncompleteSub || 'Follow Up Later',
    },
  ];

  const reasonOptions = [
    { label: t.catTires || 'Tires/Wheels', value: 'Tires/Wheels' },
    { label: t.catMirrors || 'Mirrors/Windows', value: 'Mirrors/Windows' },
    { label: t.catLights || 'Lights/Signals', value: 'Lights/Signals' },
    { label: t.catBody || 'Body Damage/Doors', value: 'Body Damage/Doors' },
    { label: t.catSafety || 'Safety/Equipment', value: 'Safety/Equipment' },
    { label: t.catPlates || 'Plates/Registration', value: 'Plates/Registration' },
    { label: t.catNone || 'None', value: 'None' },
  ];

  const showVinFeedback = (vsaVIN || vsaVanNumber).trim().length >= 3;
  const matchedVehicle = lookupMatches[0];

  const fieldStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid #2b3544',
    backgroundColor: '#05080f',
    color: '#f8fafc',
    fontSize: '0.94rem',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.86rem',
    fontWeight: 700,
    color: '#f1f5f9',
    marginBottom: 5,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Hero Banner */}
      <div
        style={{
          background:
            'linear-gradient(135deg, #0b1c2d 0%, #07121e 65%, #0c233a 100%)',
          border: '1px solid #1e3a5f',
          borderRadius: 12,
          padding: 16,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: '0.7rem',
            fontWeight: 800,
            letterSpacing: '0.06em',
            padding: '4px 10px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid #334155',
            color: '#e2e8f0',
            marginBottom: 8,
          }}
        >
          🔩 IS THAT A NAIL IN THE TIRE?
        </div>
        <h2
          style={{
            margin: 0,
            fontSize: '1.35rem',
            fontWeight: 900,
            color: '#ffffff',
            letterSpacing: '0.02em',
          }}
        >
          THE VSA PAGE
        </h2>
        <p
          style={{
            margin: '4px 0 0',
            fontSize: '0.78rem',
            fontWeight: 800,
            letterSpacing: '0.04em',
            color: '#93c5fd',
            textTransform: 'uppercase',
          }}
        >
          SCAN OR ENTER A VIN • LOG A VSA • OR ADD A VAN TO THE DATABASE
        </p>
      </div>

      {/* Add New Vehicle Button -> modalAddNewVehicle */}
      <button
        type="button"
        onClick={() => setIsAddVehicleOpen(true)}
        style={{
          width: '100%',
          padding: '12px 16px',
          borderRadius: 8,
          border: 'none',
          backgroundColor: '#eab308',
          color: '#050608',
          fontSize: '0.98rem',
          fontWeight: 900,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          cursor: 'pointer',
        }}
      >
        <span aria-hidden="true">🚚</span>
        <span>{t.btnAddNewVehicle || 'Add New Vehicle'}</span>
      </button>

      {/* Main VSA Form */}
      <div
        style={{
          backgroundColor: '#040811',
          border: '1px solid #172030',
          borderRadius: 12,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Top Row: VIN + QR Scanner */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 126px',
            gap: 12,
            alignItems: 'start',
          }}
        >
          <div>
            <label htmlFor="vsa-vin-input" style={labelStyle}>
              {t.labelVIN || 'VIN'}
            </label>
            <input
              id="vsa-vin-input"
              type="text"
              value={vsaVIN}
              onChange={(e) => {
                const next = e.target.value.toUpperCase();
                setVsaVIN(next);
                void lookUpVehicleByVIN(next, 'vin');
              }}
              onBlur={() => void lookUpVehicleByVIN(vsaVIN, 'vin')}
              placeholder={t.placeholderVIN || 'Leave blank if unknown'}
              style={fieldStyle}
            />

            {showVinFeedback && (
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  lineHeight: 1.2,
                  marginTop: 4,
                  opacity: 0.9,
                }}
              >
                {isLookingUp ? (
                  <span style={{ color: '#94a3b8' }}>Checking database...</span>
                ) : matchedVehicle ? (
                  <span style={{ color: '#4ade80' }}>
                    &#10004; {t.vsaInDb || 'In database:'}{' '}
                    {matchedVehicle.VanNumber || t.vsaNoVan || 'No Van #'}{' '}
                    ({matchedVehicle.DSP || t.vsaNoDsp || 'No DSP'})
                  </span>
                ) : (
                  <span style={{ color: '#f87171' }}>
                    &#9888; {t.vsaNotInDb || 'Not in database yet'}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* QR Scanner Trigger */}
          <button
            type="button"
            aria-label={scannerOpen ? 'Close VIN Camera Scanner' : 'Scan VIN QR Code'}
            title={scannerOpen ? 'Close VIN Camera Scanner' : 'Scan VIN QR Code'}
            onClick={() => setScannerOpen((prev) => !prev)}
            style={{
              height: 112,
              borderRadius: 8,
              border: scannerOpen ? '1px solid #eab308' : '1px solid #262b34',
              backgroundColor: '#121316',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              cursor: 'pointer',
              marginTop: 4,
              color: '#f8fafc',
              fontSize: '0.72rem',
              fontWeight: 800,
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                border: '3px solid #dc2626',
                display: 'inline-block',
              }}
            />
            <span>{scannerOpen ? 'STOP CAM' : 'SCAN'}</span>
          </button>
        </div>

        {scannerOpen && (
          <div
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #2b3544',
              backgroundColor: '#0b101b',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <video
              ref={videoRef}
              playsInline
              muted
              style={{
                width: '100%',
                maxHeight: 220,
                borderRadius: 6,
                backgroundColor: '#020409',
                objectFit: 'cover',
              }}
            />
            {cameraStatus && (
              <div style={{ fontSize: '0.78rem', color: '#93c5fd', fontWeight: 600 }}>
                {cameraStatus}
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="text"
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value.toUpperCase())}
                placeholder="Scan / paste VIN barcode..."
                style={{ ...fieldStyle, flex: 1 }}
              />
              <button
                type="button"
                onClick={() => {
                  const code = scanInput.trim().toUpperCase();
                  if (code) {
                    setVsaVIN(code);
                    void lookUpVehicleByVIN(code, 'vin');
                  }
                  setScannerOpen(false);
                }}
                style={{
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Apply
              </button>
            </div>
          </div>
        )}

        {/* Van Number */}
        <div>
          <label htmlFor="vsa-van-number" style={labelStyle}>
            {t.labelVanNumber || 'Van Number'}
          </label>
          <input
            id="vsa-van-number"
            type="text"
            value={vsaVanNumber}
            onChange={(e) => {
              const next = e.target.value;
              setVsaVanNumber(next);
              void lookUpVehicleByVIN(next, 'van');
            }}
            onBlur={() => void lookUpVehicleByVIN(vsaVanNumber, 'van')}
            placeholder={t.placeholderLeaveBlank || 'Leave blank if unknown'}
            style={fieldStyle}
          />
        </div>

        {/* DSP */}
        <div>
          <label htmlFor="vsa-dsp" style={labelStyle}>
            {t.labelDSP || 'DSP'}
          </label>
          <input
            id="vsa-dsp"
            type="text"
            value={vsaDSP}
            onChange={(e) => setVsaDSP(e.target.value)}
            placeholder={t.placeholderLeaveBlank || 'Leave blank if unknown'}
            style={fieldStyle}
          />
        </div>

        {/* RESULT (vsaResult) */}
        <div>
          <label htmlFor="vsa-result" style={labelStyle}>
            {t.labelResult || 'RESULT'}
          </label>
          <select
            id="vsa-result"
            value={vsaResult}
            onChange={(e) => setVsaResult(e.target.value)}
            style={fieldStyle}
          >
            <option value="">
              {t.selectOptionPlaceholder || 'Select an option'}
            </option>
            {resultOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label} — {opt.subLabel}
              </option>
            ))}
          </select>
        </div>

        {/* REASON (vsaCategory) */}
        <div>
          <label htmlFor="vsa-reason" style={labelStyle}>
            {t.labelReason || 'REASON'}
          </label>
          <select
            id="vsa-reason"
            value={vsaCategory}
            onChange={(e) => setVsaCategory(e.target.value)}
            style={fieldStyle}
          >
            <option value="">
              {t.selectOptionsPlaceholder || 'Select the options'}
            </option>
            {reasonOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Employee ID (vsaID) */}
        <div>
          <label htmlFor="vsa-emp-id" style={labelStyle}>
            {t.labelEmployeeId || 'Employee ID'}
          </label>
          <input
            id="vsa-emp-id"
            type="text"
            value={vsaID}
            onChange={(e) => setVsaID(e.target.value)}
            placeholder={t.placeholderEmployeeId || 'Enter Name or Login'}
            style={fieldStyle}
          />
        </div>

        {/* NOTES (vsaNotes) */}
        <div>
          <label htmlFor="vsa-notes" style={labelStyle}>
            {t.labelNotes || 'NOTES'}
          </label>
          <textarea
            id="vsa-notes"
            rows={3}
            value={vsaNotes}
            onChange={(e) => setVsaNotes(e.target.value)}
            placeholder={t.placeholderNotes || 'Anything to Add?'}
            style={{ ...fieldStyle, resize: 'vertical' }}
          />
        </div>

        {feedbackMessage && (
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#facc15' }}>
            {feedbackMessage}
          </div>
        )}

        {/* Save VSA to Database -> insertVsaAudit */}
        <button
          type="button"
          disabled={isSaving}
          onClick={() => void handleSaveVsaAudit()}
          style={{
            width: '100%',
            padding: '13px 16px',
            borderRadius: 8,
            border: 'none',
            backgroundColor: '#eab308',
            color: '#050608',
            fontSize: '0.98rem',
            fontWeight: 900,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            cursor: isSaving ? 'wait' : 'pointer',
          }}
        >
          <span aria-hidden="true">🗄️</span>
          <span>
            {isSaving
              ? 'Saving...'
              : t.btnSaveVsa || 'Save VSA to Database'}
          </span>
        </button>
      </div>

      {/* modalAddNewVehicle */}
      <AddVehicleModal
        isOpen={isAddVehicleOpen}
        onClose={() => setIsAddVehicleOpen(false)}
        lang={lang}
        fallbackVin={vsaVIN}
        proxyUrl={proxyUrl}
        onVehicleRegistered={(row) => {
          setVsaVIN(row.VIN || vsaVIN);
          if (row.VanNumber) setVsaVanNumber(row.VanNumber);
          if (row.DSP) setVsaDSP(row.DSP);
          setLookupMatches([row]);
          onShowAlert?.('success', 'Vehicle registered in Vehicles table.');
        }}
      />
    </div>
  );
}