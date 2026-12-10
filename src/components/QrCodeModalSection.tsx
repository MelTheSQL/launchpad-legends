import { useState } from 'react';
import type { LangCode, QrTabItem } from '../types/app';
import type { UiDictionary } from '../data/dictionary';
import { HtmlBlock } from './HtmlBlock';

type LocalizedText = string | Partial<Record<LangCode | string, string>> | undefined;

interface QrCodeModalSectionProps {
  lang: LangCode;
  t: UiDictionary;
  tabs: QrTabItem[];
  triggerButtonLabel?: string;
}

function resolveLocalized(value: LocalizedText, lang: LangCode): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en || Object.values(value)[0] || '';
}

export function QrCodeModalSection({
  lang,
  t,
  tabs,
  triggerButtonLabel = 'QR Details',
}: QrCodeModalSectionProps) {
  const [selectedTabId, setSelectedTabId] = useState<string>(tabs[0]?.id ?? '');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const activeTab = tabs.find((tab) => tab.id === selectedTabId) ?? tabs[0];

  if (!activeTab) {
    return null;
  }

  const extendedTab = activeTab as QrTabItem & {
    modalTitle?: LocalizedText;
    modalHtml?: LocalizedText;
  };

  const tabHtml = resolveLocalized(extendedTab.html as LocalizedText, lang);
  const activeLabel = resolveLocalized(extendedTab.label as LocalizedText, lang);
  const modalTitle =
    resolveLocalized(extendedTab.modalTitle, lang) || activeLabel;
  const modalBodyHtml =
    resolveLocalized(extendedTab.modalHtml, lang) || tabHtml;

  return (
    <div className="ll-qr-shell">
      <div className="ll-qr-tabs" role="tablist">
        {tabs.map((tab) => {
          const isSelected = tab.id === activeTab.id;
          const label = resolveLocalized(tab.label as LocalizedText, lang);
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`ll-qr-tab-btn ${isSelected ? 'is-active' : ''}`}
              onClick={() => setSelectedTabId(tab.id)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="ll-qr-panel">
        <HtmlBlock html={tabHtml} />

        {/* Single reusable modal trigger button shared across all QR tabs */}
        <button
          type="button"
          className="ll-qr-trigger-btn"
          onClick={() => setIsModalOpen(true)}
        >
          {triggerButtonLabel}
        </button>
      </div>

      {isModalOpen ? (
        <div
          className="ll-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsModalOpen(false)}
        >
          <div className="ll-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ll-modal-top">
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{modalTitle}</h3>
              <button
                type="button"
                className="ll-action-btn"
                onClick={() => setIsModalOpen(false)}
              >
                {t.btnCancel}
              </button>
            </div>
            <HtmlBlock html={modalBodyHtml} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
