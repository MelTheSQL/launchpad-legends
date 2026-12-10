import { useState } from 'react';
import type { UiDictionary } from '../data/dictionary';
import {
  htmlQrInduct,
  htmlQrCrets,
  htmlQrSwaMissorts,
  htmlQrProblemSolve,
  htmlQrStaging,
} from '../data/qrCodes';
import { HtmlBlock } from './HtmlBlock';
import { PalletModeModal } from './PalletModeModal';

const QR_TABS = [
  { id: 'induct', label: 'INDUCT', html: htmlQrInduct },
  { id: 'crets', label: 'CRETS', html: htmlQrCrets },
  { id: 'swa', label: 'SWA & MISSORTS', html: htmlQrSwaMissorts },
  { id: 'ps', label: 'PROBLEM SOLVE', html: htmlQrProblemSolve },
  { id: 'staging', label: 'STAGING', html: htmlQrStaging },
] as const;

interface QrCodesModalProps {
  isOpen: boolean;
  onClose: () => void;
  t?: Partial<UiDictionary> & Record<string, string>;
}

export function QrCodesModal({ isOpen, onClose, t }: QrCodesModalProps) {
  const [selectedTabId, setSelectedTabId] =
    useState<(typeof QR_TABS)[number]['id']>('induct');
  const [isPalletModeOpen, setIsPalletModeOpen] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentTab =
    QR_TABS.find((tab) => tab.id === selectedTabId) ?? QR_TABS[0];
  const cancelLabel = t?.btnCancel || 'Close';

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.82)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#111115',
          color: '#ffffff',
          border: '1px solid #3a3a48',
          borderRadius: 12,
          width: '100%',
          maxWidth: 780,
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: 14,
          boxSizing: 'border-box',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontWeight: 800,
              fontSize: '0.95rem',
              color: '#ccff00',
            }}
          >
            QR CODES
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
            {cancelLabel}
          </button>
        </div>

        {/* 5 QR Tabs */}
        <div
          style={{
            display: 'flex',
            gap: 6,
            overflowX: 'auto',
            paddingBottom: 8,
            marginBottom: 10,
            borderBottom: '1px solid #262630',
          }}
        >
          {QR_TABS.map((tab) => {
            const active = tab.id === currentTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedTabId(tab.id)}
                style={{
                  padding: '8px 11px',
                  borderRadius: 8,
                  border: active ? '1px solid #ccff00' : '1px solid #2f2f3b',
                  background: active ? '#1e2412' : '#18181f',
                  color: active ? '#ccff00' : '#d4d4d8',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Pallet Mode Button Above the Tab HTML */}
        <button
          type="button"
          onClick={() => setIsPalletModeOpen(true)}
          style={{
            width: '100%',
            padding: '11px 14px',
            borderRadius: 8,
            border: '1px solid #424250',
            background: '#1e1e26',
            color: '#facc15',
            fontWeight: 800,
            fontSize: '0.88rem',
            letterSpacing: '0.5px',
            marginBottom: 10,
            cursor: 'pointer',
          }}
        >
          PALLET MODE
        </button>

        {/* Active QR Tab HTML */}
        <HtmlBlock html={currentTab.html} />

        <PalletModeModal
          isOpen={isPalletModeOpen}
          onClose={() => setIsPalletModeOpen(false)}
          t={t as UiDictionary}
        />
      </div>
    </div>
  );
}