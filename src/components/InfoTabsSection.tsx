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
        style={{
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap',
          marginBottom: 14,
        }}
      >
        {INFO_TAB_ITEMS.map((item) => {
          const isActive = activeInfoTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveInfoTab(item.id)}
              style={{
                padding: '7px 11px',
                borderRadius: 8,
                border: '1px solid #363c45',
                background: isActive ? '#facc15' : '#1b1f24',
                color: isActive ? '#000000' : '#ffffff',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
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
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 12,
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
                    padding: '6px 10px',
                    borderRadius: 8,
                    border: '1px solid #363c45',
                    background: selected ? '#38bdf8' : '#16191d',
                    color: selected ? '#000000' : '#e4e4e7',
                    fontWeight: 700,
                    fontSize: '0.8rem',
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