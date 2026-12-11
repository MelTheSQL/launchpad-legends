import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type { LangCode } from '../types/app';
import { getDictionary } from '../data/dictionary';
import { buildLookUpVehicleByVinSql } from './VsaTabSection';

export interface VehicleLookupRow {
  VIN: string;
  VanNumber?: string | null;
  Make?: string | null;
  Model?: string | null;
  Color?: string | null;
  DSP?: string | null;
}

interface AddVehicleModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LangCode;
  fallbackVin?: string;
  proxyUrl?: string;
  onVehicleRegistered?: (row: VehicleLookupRow) => void;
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

export function buildRegisterNewVehicleSql(params: {
  vin: string;
  vanNumber: string;
  dsp: string;
  color: string;
}): string {
  const vinVal = sqlEscape((params.vin || '').trim().toUpperCase());
  const vanVal = sqlEscape((params.vanNumber || '').trim());
  const dspVal = sqlEscape((params.dsp || '').trim());
  const colorVal = sqlEscape((params.color || '').trim());

  return `INSERT INTO Vehicles (VIN, VanNumber, DSP, Color) VALUES ('${vinVal}', NULLIF('${vanVal}', ''), NULLIF('${dspVal}', ''), NULLIF('${colorVal}', ''));`;
}

export function AddVehicleModal({
  isOpen,
  onClose,
  lang,
  fallbackVin = '',
  proxyUrl =
    import.meta.env.VITE_TIDB_PROXY_URL ||
    'https://tidb-proxy.vercel.app/api/query',
  onVehicleRegistered,
}: AddVehicleModalProps) {
  const t = getDictionary(lang) as unknown as Record<string, string>;

  const [inputVIN, setInputVIN] = useState(fallbackVin);
  const [inputVanNumber, setInputVanNumber] = useState('');
  const [inputDSP, setInputDSP] = useState('');
  const [inputColor, setInputColor] = useState('');

  const [lookupRows, setLookupRows] = useState<VehicleLookupRow[]>([]);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanText, setScanText] = useState('');
  const [cameraStatus, setCameraStatus] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen && fallbackVin && !inputVIN) {
      setInputVIN(fallbackVin.toUpperCase());
    }
  }, [isOpen, fallbackVin, inputVIN]);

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
    if (!isOpen) {
      setScannerOpen(false);
      stopCamera();
    }
  }, [isOpen, stopCamera]);

  const runLookup = useCallback(
    async (value: string, source: 'vin' | 'van') => {
      const trimmed = (value || '').trim();
      if (trimmed.length < 2) {
        setLookupRows([]);
        return;
      }
      setIsLookingUp(true);
      try {
        const res = await fetch(proxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ statement: buildLookUpVehicleByVinSql(trimmed) }),
        });
        if (!res.ok) {
          setLookupRows([]);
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
        setLookupRows(rows);
        if (rows[0]) {
          if (source === 'van' && rows[0].VIN) {
            setInputVIN(String(rows[0].VIN).toUpperCase());
          }
          if (source === 'vin' && rows[0].VanNumber) {
            setInputVanNumber(String(rows[0].VanNumber));
          }
          if (rows[0].DSP && !inputDSP) {
            setInputDSP(String(rows[0].DSP));
          }
          if (rows[0].Color && !inputColor) {
            setInputColor(String(rows[0].Color));
          }
        }
      } catch {
        setLookupRows([]);
      } finally {
        setIsLookingUp(false);
      }
    },
    [proxyUrl, inputDSP, inputColor]
  );

  useEffect(() => {
    if (!scannerOpen || !isOpen) {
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
            'Camera active — auto-decode unsupported on this browser, type/paste VIN or use below.'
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
                setInputVIN(cleaned);
                setScanText(cleaned);
                void runLookup(cleaned, 'vin');
                setScannerOpen(false);
                return;
              }
            } catch {
              // Ignore transient frame errors and keep scanning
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
  }, [scannerOpen, isOpen, runLookup, stopCamera]);

  if (!isOpen) return null;

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const cleanVin = (inputVIN || fallbackVin || '').trim().toUpperCase();
    if (!cleanVin) {
      setErrorMsg('Enter or scan a VIN before saving.');
      return;
    }

    setIsSaving(true);
    setErrorMsg(null);
    try {
      const statement = buildRegisterNewVehicleSql({
        vin: cleanVin,
        vanNumber: inputVanNumber,
        dsp: inputDSP,
        color: inputColor,
      });
      const res = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statement }),
      });
      if (!res.ok) {
        throw new Error(`Register failed (${res.status})`);
      }
      onVehicleRegistered?.({
        VIN: cleanVin,
        VanNumber: inputVanNumber.trim() || null,
        DSP: inputDSP.trim() || null,
        Color: inputColor.trim() || null,
      });
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to save vehicle.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const showFeedback = (inputVIN || inputVanNumber).trim().length >= 3;
  const matched = lookupRows[0];

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid #2b3544',
    backgroundColor: '#05080f',
    color: '#ffffff',
    fontSize: '0.92rem',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.84rem',
    fontWeight: 700,
    color: '#f8fafc',
    marginBottom: 5,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add a New VIN or Van Number to the Database"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
      }}
    >
      <form
        onSubmit={handleSave}
        style={{
          width: '100%',
          maxWidth: 450,
          backgroundColor: '#040811',
          border: '1px solid #1e293b',
          borderRadius: 12,
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 10,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: '1.15rem',
              fontWeight: 900,
              color: '#facc15',
              lineHeight: 1.2,
              textTransform: 'uppercase',
            }}
          >
            ADD A NEW VIN OR VAN NUMBER TO THE DATABASE
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#e2e8f0',
              fontSize: '1.25rem',
              cursor: 'pointer',
              padding: 2,
            }}
          >
            &#8617;
          </button>
        </div>

        {/* VIN + QR Scanner */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 118px',
            gap: 10,
            alignItems: 'start',
          }}
        >
          <div>
            <label htmlFor="modal-input-vin" style={labelStyle}>
              {t.labelVIN || 'VIN'}
            </label>
            <input
              id="modal-input-vin"
              type="text"
              value={inputVIN}
              onChange={(e) => {
                const next = e.target.value.toUpperCase();
                setInputVIN(next);
                void runLookup(next, 'vin');
              }}
              onBlur={() => void runLookup(inputVIN, 'vin')}
              placeholder={t.placeholderLeaveBlank || 'Leave blank if unknown'}
              style={inputStyle}
            />

            {showFeedback && (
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
                ) : matched ? (
                  <span style={{ color: '#4ade80' }}>
                    &#10004; {t.vsaInDb || 'In database:'}{' '}
                    {matched.VanNumber || t.vsaNoVan || 'No Van #'}{' '}
                    ({matched.DSP || t.vsaNoDsp || 'No DSP'})
                  </span>
                ) : (
                  <span style={{ color: '#f87171' }}>
                    &#9888; {t.vsaNotInDb || 'Not in database yet'}
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label={scannerOpen ? 'Close VIN Camera Scanner' : 'Scan VIN QR Code'}
            onClick={() => setScannerOpen((prev) => !prev)}
            style={{
              height: 104,
              borderRadius: 8,
              border: scannerOpen ? '1px solid #eab308' : '1px solid #262b34',
              backgroundColor: '#121316',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              cursor: 'pointer',
              color: '#f8fafc',
              fontSize: '0.7rem',
              fontWeight: 800,
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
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
                maxHeight: 200,
                borderRadius: 6,
                backgroundColor: '#020409',
                objectFit: 'cover',
              }}
            />
            {cameraStatus && (
              <div style={{ fontSize: '0.76rem', color: '#93c5fd', fontWeight: 600 }}>
                {cameraStatus}
              </div>
            )}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={scanText}
                onChange={(e) => setScanText(e.target.value.toUpperCase())}
                placeholder="Scan / paste VIN..."
                style={{ ...inputStyle, flex: 1 }}
              />
              <button
                type="button"
                onClick={() => {
                  const v = scanText.trim().toUpperCase();
                  if (v) {
                    setInputVIN(v);
                    void runLookup(v, 'vin');
                  }
                  setScannerOpen(false);
                }}
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: '#eab308',
                  color: '#050608',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Use
              </button>
            </div>
          </div>
        )}

        {/* VAN NUMBER */}
        <div>
          <label htmlFor="modal-input-van" style={labelStyle}>
            {t.labelVanNumberUpper || 'VAN NUMBER'}
          </label>
          <input
            id="modal-input-van"
            type="text"
            value={inputVanNumber}
            onChange={(e) => {
              const next = e.target.value;
              setInputVanNumber(next);
              void runLookup(next, 'van');
            }}
            onBlur={() => void runLookup(inputVanNumber, 'van')}
            placeholder={t.placeholderLeaveBlank || 'Leave blank if unknown'}
            style={inputStyle}
          />
        </div>

        {/* DSP */}
        <div>
          <label htmlFor="modal-input-dsp" style={labelStyle}>
            {t.labelDSP || 'DSP'}
          </label>
          <input
            id="modal-input-dsp"
            type="text"
            value={inputDSP}
            onChange={(e) => setInputDSP(e.target.value)}
            placeholder={t.placeholderLeaveBlank || 'Leave blank if unknown'}
            style={inputStyle}
          />
        </div>

        {/* COLOR */}
        <div>
          <label htmlFor="modal-input-color" style={labelStyle}>
            {t.labelColor || 'COLOR'}
          </label>
          <input
            id="modal-input-color"
            type="text"
            value={inputColor}
            onChange={(e) => setInputColor(e.target.value)}
            placeholder={t.placeholderLeaveBlank || 'Leave blank if unknown'}
            style={inputStyle}
          />
        </div>

        {errorMsg && (
          <div style={{ color: '#f87171', fontSize: '0.82rem', fontWeight: 700 }}>
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={isSaving}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: 8,
            border: 'none',
            backgroundColor: '#eab308',
            color: '#050608',
            fontSize: '0.96rem',
            fontWeight: 900,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginTop: 4,
            cursor: isSaving ? 'wait' : 'pointer',
          }}
        >
          <span aria-hidden="true">🗄️</span>
          <span>
            {isSaving ? 'Saving...' : t.btnSaveToDatabase || 'Save to Database'}
          </span>
        </button>
      </form>
    </div>
  );
}