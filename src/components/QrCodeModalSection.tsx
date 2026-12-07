import { useState } from 'react';
import type { LangCode, QrTabItem } from '../types/app';
import type { UiDictionary } from '../data/dictionary';
import { HtmlBlock } from './HtmlBlock';

interface QrCodeModalSectionProps {
  lang: LangCode;
  t: UiDictionary;
  tabs: QrTabItem[];
  triggerButtonLabel?: string;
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

  const tabHtml = activeTab.html[lang] || activeTab.html.en || '';
  const modalTitle =
    activeTab.modalTitle?.[lang] ||
    activeTab.modalTitle?.en ||
    activeTab.label[lang] ||
    activeTab.label.en;
  const modalBodyHtml =
    activeTab.modalHtml?.[lang] || activeTab.modalHtml?.en || tabHtml;

  return (
    <div className="ll-qr-shell">
      <div className="ll-qr-tabs" role="tablist">
        {tabs.map((tab) => {
          const isSelected = tab.id === activeTab.id;
          const label = tab.label[lang] || tab.label.en;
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