# Launchpad Legends — Project Context

- **App:** Launchpad Legends (RTS operations mobile web app built with React + TypeScript + Vite, deployed on Vercel).
- **Languages (`LangCode`):** `en`, `es`, `fr`, `ht`, `hi`, `ur`.
- **Key Files:**
  - `src/types/app.ts`: Defines `LangCode`, `PsGuideBundle`, `DebriefGuideBundle`.
  - `src/data/psGuide.ts`: Exports `renderPsHero`, `psTop`, `sal`, `sortation`, `triage`, `fixes`, `renderPsBottomWall`, `psGuideSections`, `getPsGuideHtml`.
  - `src/data/debriefGuide.ts`: Exports `general`, `layout`, `induct`, `labels`, `receive`, `scrub`, `debriefSections`, `getDebriefGuideHtml`.
  - `src/App.tsx`, `src/App.css`, `src/components/HtmlBlock.tsx`.
- **Editing Rules:**
  - NEVER rewrite, summarize, compress, or paraphrase existing prose/HTML text unless explicitly instructed to rewrite wording.
  - Preserve exact wording verbatim; only edit requested code structure, CSS classes, TypeScript types, or requested translations.
  - Output only the specific section or snippet requested rather than regenerating the entire file unless asked.