import { useState, type MouseEvent } from 'react';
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

interface ZoomedQrState {
  src?: string;
  svgHtml?: string;
  label: string;
}

interface QrCodesModalProps {
  isOpen: boolean;
  onClose: () => void;
  t?: Partial<UiDictionary> & Record<string, string>;
}

export function QrCodesModal({ isOpen, onClose, t }: QrCodesModalProps) {
  const [selectedTabId, setSelectedTabId] =
    useState<(typeof QR_TABS)[number]['id']>('induct');
  const [isPalletModeOpen, setIsPalletModeOpen] = useState<boolean>(false);
  const [zoomedQr, setZoomedQr] = useState<ZoomedQrState | null>(null);

  if (!isOpen) return null;

  const currentTab =
    QR_TABS.find((tab) => tab.id === selectedTabId) ?? QR_TABS[0];
  const cancelLabel = t?.btnCancel || 'Close';

  const handleQrContainerClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const cardEl = target.closest(
      '[data-qr-card], .qr-card, .qr-item, figure, div'
    ) as HTMLElement | null;
    const labelText =
      cardEl?.querySelector('h3, h4, .qr-label, strong, span')?.textContent?.trim() ||
      `${currentTab.label} QR Code`;

    const imgEl = target.closest('img') as HTMLImageElement | null;
    if (imgEl?.src) {
      e.preventDefault();
      e.stopPropagation();
      setZoomedQr({
        src: imgEl.src,
        label: imgEl.alt || labelText,
      });
      return;
    }

    const svgEl = target.closest('svg') as SVGSVGElement | null;
    if (svgEl) {
      e.preventDefault();
      e.stopPropagation();
      const clone = svgEl.cloneNode(true) as SVGSVGElement;
      clone.removeAttribute('width');
      clone.removeAttribute('height');
      clone.style.width = '100%';
      clone.style.height = '100%';
      clone.style.maxWidth = '340px';
      clone.style.maxHeight = '340px';
      clone.style.display = 'block';
      setZoomedQr({
        svgHtml: clone.outerHTML,
        label: labelText,
      });
    }
  };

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
        <div onClickCapture={handleQrContainerClick}>
          <HtmlBlock html={currentTab.html} />
        </div>

        <PalletModeModal
          isOpen={isPalletModeOpen}
          onClose={() => setIsPalletModeOpen(false)}
          t={t as UiDictionary}
        />
      </div>

      {/* Zoomed QR Lightbox */}
      {zoomedQr && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed QR Code"
          onClick={(e) => {
            e.stopPropagation();
            setZoomedQr(null);
          }}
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
              position: 'relative',
              background: '#ffffff',
              color: '#111115',
              padding: '38px 20px 20px',
              borderRadius: 12,
              width: 'min(84vw, 380px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.75)',
              boxSizing: 'border-box',
            }}
          >
            <button
              type="button"
              aria-label="Close zoomed QR code"
              onClick={(e) => {
                e.stopPropagation();
                setZoomedQr(null);
              }}
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: '#18181b',
                color: '#ffffff',
                border: '1px solid #3f3f46',
                borderRadius: 6,
                padding: '3px 7px',
                fontWeight: 700,
                fontSize: '0.72rem',
                lineHeight: 1.2,
                cursor: 'pointer',
              }}
            >
              ✕
            </button>

            <div
              style={{
                fontSize: '0.9rem',
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              {zoomedQr.label}
            </div>

            {zoomedQr.src ? (
              <img
                src={zoomedQr.src}
                alt={zoomedQr.label}
                style={{
                  width: '100%',
                  maxWidth: 320,
                  aspectRatio: '1 / 1',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            ) : zoomedQr.svgHtml ? (
              <div
                style={{
                  width: '100%',
                  maxWidth: 320,
                  aspectRatio: '1 / 1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                dangerouslySetInnerHTML={{ __html: zoomedQr.svgHtml }}
              />
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
