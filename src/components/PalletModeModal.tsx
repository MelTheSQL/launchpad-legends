import { useState } from 'react';
import type { UiDictionary } from '../data/dictionary';
import { QR_CODES } from '../data/qrCodes';

export interface PalletQrOption {
  id: string;
  label: string;
  qrKey: string;
}

export const STOW_OPTIONS: PalletQrOption[] = [
  { id: 'hardlines', label: 'HARDLINES (SORTABLE/A)', qrKey: 'RTFC_SORTABLE' },
  { id: 'softlines', label: 'SOFTLINES (B)', qrKey: 'RTFC_SOFTLINE' },
  { id: 'dtd', label: 'DTD', qrKey: 'RTFC_DTD' },
  { id: 'nonsort', label: 'NONSORT (CRETS)', qrKey: 'RTFC_NONSORT' },
  { id: 'obfc-ps', label: 'OBFC (Problem Solve)', qrKey: 'RTFC_PROBLEM_SOLVE' },
  { id: 'obfc-nonsort-ps', label: 'OBFC Nonsort (PS)', qrKey: 'OBFC_NONSORT' },
  { id: 'replan', label: 'REPLAN (Missorts)', qrKey: 'SC-REPLAN' },
  { id: '3p-ground', label: '3P GROUND (Missorts)', qrKey: 'SC-REPLAN-3P-GROUND' },
  { id: '3p-air', label: '3P AIR (Missorts)', qrKey: 'SC-REPLAN-3P-AIR' },
  { id: 'replan-hb', label: 'REPLAN HB (Missorts)', qrKey: 'SC-REPLAN-HB' },
  { id: 's1-a', label: 'S1-A (SWA)', qrKey: 'S1-A' },
];

export const STAGING_OPTIONS: PalletQrOption[] = [
  { id: 'rtfc-staging', label: 'RTFC_STAGING', qrKey: 'RTFC_STAGING' },
  { id: 'dd-210', label: 'DD 210', qrKey: 'DD 210' },
  { id: 'dd-209', label: 'DD 209', qrKey: 'DD 209' },
  { id: 'swa-cdw5-staging', label: 'SWA-CDW5-STAGING', qrKey: 'SWA-CDW5-STAGING' },
];

interface PalletModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: UiDictionary;
}

export function PalletModeModal({ isOpen, onClose, t }: PalletModeModalProps) {
  const [selectedStowId, setSelectedStowId] = useState<string>(STOW_OPTIONS[0].id);
  const [selectedStagingId, setSelectedStagingId] = useState<string>(STAGING_OPTIONS[0].id);
  const [zoomedQr, setZoomedQr] = useState<{ title: string; src: string } | null>(null);

  if (!isOpen) return null;

  const activeStow = STOW_OPTIONS.find((o) => o.id === selectedStowId) ?? STOW_OPTIONS[0];
  const activeStaging =
    STAGING_OPTIONS.find((o) => o.id === selectedStagingId) ?? STAGING_OPTIONS[0];

  const stowSrc = QR_CODES[activeStow.qrKey] ?? '';
  const stagingSrc = QR_CODES[activeStaging.qrKey] ?? '';

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.84)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        zIndex: 10000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#0d0d10',
          color: '#ffffff',
          border: '1px solid #3a3a48',
          borderRadius: 12,
          width: '100%',
          maxWidth: 860,
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: 14,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#ccff00' }}>
            PALLET MODE
          </span>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '5px 10px',
              borderRadius: 6,
              border: '1px solid #3a3a48',
              background: '#1c1c24',
              color: '#fff',
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            {t.btnCancel}
          </button>
        </div>

        {/* Two columns: spreads out across horizontal phone rotation */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 12,
            alignItems: 'start',
          }}
        >
          {/* Left: What Are We Working On? */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label
                htmlFor="stow-loc-select"
                style={{
                  display: 'block',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#e4e4e7',
                  marginBottom: 5,
                }}
              >
                What Are We Working On?
              </label>
              <select
                id="stow-loc-select"
                value={activeStow.id}
                onChange={(e) => setSelectedStowId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid #444954',
                  background: '#1a1d24',
                  color: '#ccff00',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                }}
              >
                {STOW_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {stowSrc ? (
              <img
                src={stowSrc}
                alt={activeStow.qrKey}
                onClick={() => setZoomedQr({ title: activeStow.qrKey, src: stowSrc })}
                style={{
                  width: '100%',
                  maxWidth: 220,
                  aspectRatio: '1 / 1',
                  alignSelf: 'center',
                  objectFit: 'contain',
                  background: '#ffffff',
                  border: '3px solid #ccff00',
                  borderRadius: 8,
                  padding: 8,
                  boxSizing: 'border-box',
                  cursor: 'zoom-in',
                  imageRendering: 'pixelated',
                }}
              />
            ) : null}
          </div>

          {/* Right: Where Are We Staging This? */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label
                htmlFor="staging-loc-select"
                style={{
                  display: 'block',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#e4e4e7',
                  marginBottom: 5,
                }}
              >
                Where Are We Staging This?
              </label>
              <select
                id="staging-loc-select"
                value={activeStaging.id}
                onChange={(e) => setSelectedStagingId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid #444954',
                  background: '#1a1d24',
                  color: '#ff6b00',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                }}
              >
                {STAGING_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {stagingSrc ? (
              <img
                src={stagingSrc}
                alt={activeStaging.qrKey}
                onClick={() => setZoomedQr({ title: activeStaging.qrKey, src: stagingSrc })}
                style={{
                  width: '100%',
                  maxWidth: 220,
                  aspectRatio: '1 / 1',
                  alignSelf: 'center',
                  objectFit: 'contain',
                  background: '#ffffff',
                  border: '3px solid #ff6b00',
                  borderRadius: 8,
                  padding: 8,
                  boxSizing: 'border-box',
                  cursor: 'zoom-in',
                  imageRendering: 'pixelated',
                }}
              />
            ) : null}
          </div>
        </div>

        {/* Subdued bottom readouts so dropdowns stay visually dominant */}
        <div
          style={{
            marginTop: 12,
            background: '#131317',
            border: '1px solid #24242c',
            borderRadius: 8,
            padding: '7px 10px',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 10,
            opacity: 0.65,
          }}
        >
          <div style={{ borderLeft: '2px solid #ccff00', paddingLeft: 7 }}>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#ccff00' }}>
              1. STOW / TARGET
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#d4d4d8' }}>
              {activeStow.qrKey}
            </div>
          </div>

          <div style={{ borderLeft: '2px solid #ff6b00', paddingLeft: 7 }}>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#ff6b00' }}>
              2. STAGE LOCATION
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#d4d4d8' }}>
              {activeStaging.qrKey}
            </div>
          </div>
        </div>

        {/* Zoom Modal */}
        {zoomedQr ? (
          <div
            onClick={() => setZoomedQr(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.88)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 16,
              zIndex: 10010,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                background: '#ffffff',
                borderRadius: 12,
                padding: 14,
                maxWidth: '92vw',
                maxHeight: '86vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#111111',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                }}
              >
                <span>{zoomedQr.title}</span>
                <button
                  type="button"
                  onClick={() => setZoomedQr(null)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    border: '1px solid #cbd5e1',
                    background: '#f1f5f9',
                    color: '#111111',
                    cursor: 'pointer',
                  }}
                >
                  {t.btnCancel}
                </button>
              </div>
              <img
                src={zoomedQr.src}
                alt={zoomedQr.title}
                style={{
                  width: 260,
                  height: 260,
                  maxWidth: '78vw',
                  maxHeight: '68vh',
                  objectFit: 'contain',
                  imageRendering: 'pixelated',
                  filter: 'none',
                }}
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}