import type { LangCode, DebriefGuideBundle } from '../types/app';
import { general } from './dbGeneral';
import { layout } from './dbLayout';
import { induct } from './dbInduct';
import { labels } from './dbLabels';
import { receive } from './dbReceive';
import { scrub } from './dbScrub';

export const debriefSections: Record<LangCode, Partial<DebriefGuideBundle>> = {
  en: { general: general.en, layout: layout.en, induct: induct.en, labels: labels.en, receive: receive.en, scrub: scrub.en },
  es: { general: general.es, layout: layout.es, induct: induct.es, labels: labels.es, receive: receive.es, scrub: scrub.es },
  fr: { general: general.fr, layout: layout.fr, induct: induct.fr, labels: labels.fr, receive: receive.fr, scrub: scrub.fr },
  ht: { general: general.ht, layout: layout.ht, induct: induct.ht, labels: labels.ht, receive: receive.ht, scrub: scrub.ht },
  hi: { general: general.hi, layout: layout.hi, induct: induct.hi, labels: labels.hi, receive: receive.hi, scrub: scrub.hi },
  ur: { general: general.ur, layout: layout.ur, induct: induct.ur, labels: labels.ur, receive: receive.ur, scrub: scrub.ur },
};

export function getDebriefGuideHtml(lang: LangCode): DebriefGuideBundle {
  const active = debriefSections[lang] || {};
  const fallback = debriefSections.en;
  return {
    general: active.general || fallback.general || '',
    layout: active.layout || fallback.layout || '',
    induct: active.induct || fallback.induct || '',
    labels: active.labels || fallback.labels || '',
    receive: active.receive || fallback.receive || '',
    scrub: active.scrub || fallback.scrub || '',
  };
}










