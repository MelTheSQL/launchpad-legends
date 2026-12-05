import { useEffect, useState } from 'react';
import type { LangCode } from './types/app';
import { dictionary, downloadAppBtn } from './data/dictionary';
import { getPsGuideHtml, renderPsBottomWall, renderPsHero } from './data/psGuide';
import { getDebriefGuideHtml } from './data/debriefGuide';
import { HtmlBlock } from './components/HtmlBlock';
import { DatabaseBridgePanel } from './components/DatabaseBridgePanel';

const LANG_OPTIONS: { code: LangCode; label: string }[] = [
  { code: 'en', label: 'English (en)' },
  { code: 'es', label: 'Español (es)' },
  { code: 'fr', label: 'Français (fr)' },
  { code: 'ht', label: 'Kreyòl Ayisyen (ht)' },
  { code: 'hi', label: 'हिन्दी (hi)' },
  { code: 'ur', label: 'اردو (ur)' },
];

export function App() {
  const [lang, setLang] = useState<LangCode>(() => {
    const saved =
      typeof window !== 'undefined' ? window.localStorage.getItem('app_lang') : null;
    return (saved as LangCode) || 'en';
  });
  const [activeTab, setActiveTab] = useState<'ps' | 'debrief' | 'db'>('ps');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    window.localStorage.setItem('app_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  const t = dictionary[lang] || dictionary.en;
  const ps = getPsGuideHtml(lang);
  const debrief = getDebriefGuideHtml(lang);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0d0d0d',
        color: '#ffffff',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        padding: '14px 12px 64px',
      }}
    >
      <div style={{ maxWidth: 740, margin: '0 auto' }}>
        {/* Top Bar: Language + Primary Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setActiveTab('ps')}
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                border: '1px solid #363c45',
                background: activeTab === 'ps' ? '#ff6b00' : '#1b1f24',
                color: activeTab === 'ps' ? '#000' : '#fff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Problem Solve
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('debrief')}
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                border: '1px solid #363c45',
                background: activeTab === 'debrief' ? '#ccff00' : '#1b1f24',
                color: activeTab === 'debrief' ? '#000' : '#fff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Debrief Guide
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('db')}
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                border: '1px solid #363c45',
                background: activeTab === 'db' ? '#38bdf8' : '#1b1f24',
                color: activeTab === 'db' ? '#000' : '#fff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              TiDB / 17 Tables
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as LangCode)}
              style={{
                padding: '8px 10px',
                borderRadius: 8,
                border: '1px solid #363c45',
                background: '#1b1f24',
                color: '#fff',
              }}
            >
              {LANG_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                background: '#22262c',
                border: '1px solid #363c45',
                fontSize: '0.82rem',
                fontWeight: 700,
              }}
            >
              {downloadAppBtn[lang]}
            </span>
          </div>
        </div>

        {/* Search Input Driven by Dictionary */}
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t.searchPlaceholder}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 8,
            border: '1px solid #363c45',
            background: '#16191d',
            color: '#fff',
            marginBottom: 14,
            boxSizing: 'border-box',
          }}
        />

        {activeTab === 'ps' && (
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

        {activeTab === 'debrief' && (
          <>
             
            <HtmlBlock html={debrief.general} />
            <HtmlBlock html={debrief.layout} />
            <HtmlBlock html={debrief.induct} />
            <HtmlBlock html={debrief.labels} />
            <HtmlBlock html={debrief.receive} />
            <HtmlBlock html={debrief.scrub} />
          </>
        )}

        {activeTab === 'db' && <DatabaseBridgePanel />}
      </div>
    </div>
  );
}

export default App;