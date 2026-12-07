import type { LangCode, QuickSearchCategoryId, SearchEntry } from '../types/app';
import type { UiDictionary } from '../data/dictionary';
import { HtmlBlock } from './HtmlBlock';

interface HomeSearchSectionProps {
  lang: LangCode;
  t: UiDictionary;
  searchTerm: string;
  activeQuickCategory: QuickSearchCategoryId | null;
  entries?: SearchEntry[];
  onSelectQuickCategory: (category: QuickSearchCategoryId) => void;
  onClearSearch: () => void;
  onOpenFeedback?: () => void;
  onOpenProfile?: (profileId: string) => void;
  emptyOverlayHtml?: string;
}

export function HomeSearchSection({
  lang,
  t,
  searchTerm,
  activeQuickCategory,
  entries = [],
  onSelectQuickCategory,
  onClearSearch,
  onOpenFeedback,
  onOpenProfile,
  emptyOverlayHtml,
}: HomeSearchSectionProps) {
  const normalizedQuery = searchTerm.trim().toLowerCase();

  const quickButtons: { id: QuickSearchCategoryId; label: string }[] = [
    { id: 'long-island', label: t.btnLongIsland },
    { id: 'acronyms', label: t.btnAcronyms },
    { id: 'team', label: t.btnTeam },
    { id: 'leaders', label: t.btnLeaders },
    { id: 'grounded', label: t.btnGrounded },
    { id: 'attributions', label: t.btnAttributions },
  ];

  const categoryLabelMap: Record<SearchEntry['category'], string> = {
    vehicle: t.typeVehicle,
    dsp: t.typeDsp,
    leadership: t.typeLeadership,
    employee: t.typeEmployee,
    general: t.typeGeneral,
    node: t.typeNode,
    acronym: t.typeAcronym,
  };

  const filtered = entries.filter((item) => {
    const matchesCategory = !activeQuickCategory || item.category === mapQuickToEntryCategory(activeQuickCategory);
    if (!matchesCategory) return false;
    if (!normalizedQuery) return Boolean(activeQuickCategory);

    const haystack = [
      item.title,
      item.subtitle ?? '',
      item.meta ?? '',
      ...(item.tags ?? []),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const showEmptyState = !normalizedQuery && !activeQuickCategory;

  return (
    <div className="ll-home-wrap" data-lang={lang}>
      {showEmptyState ? (
        <div className="ll-empty-card">
          <h2 className="ll-empty-title">{t.emptyTitle}</h2>
          <p className="ll-empty-body">{t.emptyBody}</p>
          <p className="ll-empty-sub">{t.emptySub}</p>

          {emptyOverlayHtml ? <HtmlBlock html={emptyOverlayHtml} /> : null}

          <div className="ll-quick-grid">
            {quickButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                className="ll-quick-btn"
                onClick={() => onSelectQuickCategory(btn.id)}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
              marginBottom: 10,
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>
              {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
            </span>
            <button type="button" className="ll-action-btn" onClick={onClearSearch}>
              {t.btnCancel}
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="ll-empty-card">
              <p className="ll-empty-body" style={{ marginBottom: 0 }}>
                {t.emptyBody}
              </p>
            </div>
          ) : (
            <div className="ll-results-list">
              {filtered.map((item) => (
                <div key={item.id} className="ll-result-card">
                  <div className="ll-result-header">
                    <strong style={{ fontSize: '0.98rem', color: '#ffffff' }}>{item.title}</strong>
                    <span className="ll-result-badge">{categoryLabelMap[item.category]}</span>
                  </div>

                  {item.subtitle ? (
                    <div style={{ fontSize: '0.88rem', color: '#d4d4d8' }}>{item.subtitle}</div>
                  ) : null}

                  {item.meta ? (
                    <div style={{ fontSize: '0.8rem', color: '#a1a1aa', marginTop: 4 }}>{item.meta}</div>
                  ) : null}

                  {item.category === 'vehicle' ? (
                    <p style={{ fontSize: '0.78rem', color: '#fbbf24', margin: '8px 0 0 0' }}>
                      {t.vehicleDisclaimer}
                    </p>
                  ) : null}

                  {item.category === 'employee' && !item.profileId ? (
                    <p style={{ fontSize: '0.82rem', color: '#f472b6', margin: '8px 0 0 0' }}>
                      {t.noProfileNotice}
                    </p>
                  ) : null}

                  <div className="ll-result-actions">
                    {item.profileId && onOpenProfile ? (
                      <button
                        type="button"
                        className="ll-action-btn"
                        onClick={() => onOpenProfile(item.profileId!)}
                      >
                        {t.btnViewProfile}
                      </button>
                    ) : null}
                    {onOpenFeedback ? (
                      <button type="button" className="ll-action-btn" onClick={onOpenFeedback}>
                        {t.btnFeedback}
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function mapQuickToEntryCategory(
  quick: QuickSearchCategoryId
): SearchEntry['category'] | null {
  switch (quick) {
    case 'long-island':
      return 'node';
    case 'acronyms':
      return 'acronym';
    case 'team':
      return 'employee';
    case 'leaders':
      return 'leadership';
    case 'grounded':
      return 'vehicle';
    case 'attributions':
      return 'general';
    default:
      return null;
  }
}