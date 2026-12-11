import { useState } from 'react';
import type { InfoTabId, LangCode } from '../types/app';
import { getPsGuideHtml, renderPsBottomWall, renderPsHero } from '../data/psGuide';
import { getDebriefGuideHtml } from '../data/debriefGuide';
import { getBagResetGuideHtml } from '../data/bagResetGuide';
import {
  AUDIT_CATEGORY_OPTIONS,
  getVehicleAuditGuideHtml,
  type AuditCategoryId,
} from '../data/vehicleAuditGuide';
import { getHazmatGuideHtml } from '../data/hazmatGuide';
import { getCretsGuideHtml } from '../data/cretsGuide';
import { HtmlBlock } from './HtmlBlock';

const INFO_TAB_ITEMS: { id: InfoTabId; label: string }[] = [
  { id: 'bags', label: 'Bag Reset' },
  { id: 'debrief', label: 'Debrief' },
  { id: 'vsa', label: 'Vehicle Audit' },
  { id: 'hazmat', label: 'HAZMAT' },
  { id: 'ps', label: 'Problem Solve' },
  { id: 'crets', label: 'CRETS' },
];

interface InfoTabsSectionProps {
  lang: LangCode;
}

export function InfoTabsSection({ lang }: InfoTabsSectionProps) {
  const [activeInfoTab, setActiveInfoTab] = useState<InfoTabId>('ps');
  const [auditCategory, setAuditCategory] = useState<AuditCategoryId>('general');

  const ps = getPsGuideHtml(lang);
  const debrief = getDebriefGuideHtml(lang);

  return (
    <div>
      {/* Sub-tab bar for infoTabs */}
      <div
        role="tablist"
        aria-label="Operational Guides"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: 6,
          marginBottom: 14,
          backgroundColor: '#111418',
          border: '1px solid #2a2f37',
          borderRadius: 10,
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {INFO_TAB_ITEMS.map((item) => {
          const isActive = activeInfoTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveInfoTab(item.id)}
              style={{
                flex: '1 0 auto',
                padding: '8px 12px',
                borderRadius: 7,
                border: isActive
                  ? '1px solid #facc15'
                  : '1px solid transparent',
                background: isActive ? '#facc15' : 'transparent',
                color: isActive ? '#09090b' : '#d4d4d8',
                fontWeight: isActive ? 800 : 600,
                fontSize: '0.8rem',
                letterSpacing: '0.01em',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {activeInfoTab === 'bags' && <HtmlBlock html={getBagResetGuideHtml(lang)} />}

      {activeInfoTab === 'vsa' && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: 5,
              marginBottom: 12,
              backgroundColor: '#111418',
              border: '1px solid #262b33',
              borderRadius: 9,
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {AUDIT_CATEGORY_OPTIONS.map((opt) => {
              const selected = auditCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAuditCategory(opt.id)}
                  style={{
                    flex: '1 0 auto',
                    padding: '6px 10px',
                    borderRadius: 6,
                    border: selected
                      ? '1px solid #38bdf8'
                      : '1px solid transparent',
                    background: selected ? '#38bdf8' : 'transparent',
                    color: selected ? '#09090b' : '#cbd5e1',
                    fontWeight: selected ? 800 : 600,
                    fontSize: '0.78rem',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                  }}
                >
                  {opt.labels[lang] || opt.labels.en}
                </button>
              );
            })}
          </div>
          <HtmlBlock html={getVehicleAuditGuideHtml(lang, auditCategory)} />
        </div>
      )}

      {activeInfoTab === 'hazmat' && <HtmlBlock html={getHazmatGuideHtml(lang)} />}

      {activeInfoTab === 'ps' && (
        <>
          <HtmlBlock html={renderPsHero(lang)} />
          <HtmlBlock html={ps.psTop} />
          <HtmlBlock html={ps.sal} />
          <HtmlBlock html={ps.sortation} />
          <HtmlBlock html={ps.triage} />
          <HtmlBlock html={ps.fixes} />
          <HtmlBlock html={renderPsBottomWall(lang)} />
        </>
      )}

      {activeInfoTab === 'debrief' && (
        <>
          <HtmlBlock html={debrief.general} />
          <HtmlBlock html={debrief.layout} />
          <HtmlBlock html={debrief.induct} />
          <HtmlBlock html={debrief.labels} />
          <HtmlBlock html={debrief.receive} />
          <HtmlBlock html={debrief.scrub} />
        </>
      )}

      {activeInfoTab === 'crets' && <HtmlBlock html={getCretsGuideHtml(lang)} />}
    </div>
  );
}