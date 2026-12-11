import type { LangCode } from '../types/app';

export interface DbPreviewStats {
  vehicles_count?: number | string | null;
  vsa_count?: number | string | null;
  dsp_count?: number | string | null;
  employees_count?: number | string | null;
  leadership_count?: number | string | null;
  profiles_count?: number | string | null;
  acronyms_count?: number | string | null;
  nodes_count?: number | string | null;
  posts_count?: number | string | null;
  messages_count?: number | string | null;
  scores_count?: number | string | null;
}

export interface DbPreviewTranslations {
  dbModalBadge?: string;
  dbModalTitle?: string;
  dbModalIntro?: string;
  dbZoomHint?: string;
  dbEerTitle?: string;
  dbEerSub?: string;
  dbTerm1Title?: string;
  dbTerm2Title?: string;
  dbTerm3Title?: string;
  dbLiveCountsTitle?: string;
  dbStackTitle?: string;
  dbStackIntro?: string;
  dbStackSql?: string;
  dbStackJs?: string;
  dbStackHtml?: string;
  dbStackApi?: string;
  dbStackQueries?: string;
  dbVscodeTitle?: string;
  dbVscodeSub?: string;
  dbLegendTitle?: string;
  dbLegAppTitle?: string;
  dbLegAppDesc?: string;
  dbLegDbTitle?: string;
  dbLegDbDesc?: string;
  dbLegKeysTitle?: string;
  dbLegKeysDesc?: string;
  dbLegStandaloneTitle?: string;
  dbLegStandaloneDesc?: string;
  dbSqlJokeTitle?: string;
  dbSqlJokeBody?: string;
}

export const DOWNLOAD_APP_BTN_LABELS: Record<LangCode, string> = {
  en: 'Download the App',
  es: 'Descargar la app',
  fr: 'Télécharger l’application',
  ht: 'Telechaje aplikasyon an',
  hi: 'ऐप डाउनलोड करें',
  ur: 'ایپ ڈاؤن لوڈ کریں',
};

export const ATTRIBUTIONS_BTN_LABELS: Record<LangCode, string> = {
  en: 'Attributions & Licenses',
  es: 'Atribuciones y licencias',
  fr: 'Attributions et licences',
  ht: 'Atribisyon ak lisans',
  hi: 'एट्रिब्यूशन और लाइसेंस',
  ur: 'انتساب اور لائسنس',
};

const DOWNLOAD_APP_HTML_BY_LANG: Record<LangCode, string> = {
  en: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #f3f4f6; background-color: #111827; padding: 14px; border-radius: 10px; box-sizing: border-box; width: 100%; line-height: 1.45;">
  <p style="margin: 0 0 14px 0; font-size: 13px; color: #9ca3af;">
    Save a shortcut to your phone for one-tap access&ndash;no app store download required.
  </p>

  <!-- iPhone Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #60a5fa;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>iPhone (Safari)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">Open this link in <strong>Safari</strong> <em>(not an in-app browser)</em>.</li>
      <li style="margin-bottom: 5px;">Tap the <strong>Share</strong> icon at the bottom (square with an up arrow).</li>
      <li style="margin-bottom: 5px;">Scroll down and tap <strong>Add to Home Screen</strong>.</li>
      <li style="margin-bottom: 0;">Tap <strong>Add</strong> in the top-right corner.</li>
    </ol>
  </div>

  <!-- Android / Pixel Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #34d399;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>Google Pixel &amp; Android (Chrome)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">Open this link in <strong>Chrome</strong>.</li>
      <li style="margin-bottom: 5px;">Tap the <strong>three-dot menu</strong> in the top-right corner.</li>
      <li style="margin-bottom: 5px;">Tap <strong>Add to Home screen</strong> <em>(or <strong>Install app</strong>)</em>.</li>
      <li style="margin-bottom: 0;">Tap <strong>Add</strong> (or <strong>Install</strong>) to confirm.</li>
    </ol>
  </div>
</div>`,
  es: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #f3f4f6; background-color: #111827; padding: 14px; border-radius: 10px; box-sizing: border-box; width: 100%; line-height: 1.45;">
  <p style="margin: 0 0 14px 0; font-size: 13px; color: #9ca3af;">
    Guarda un acceso directo en tu tel&eacute;fono para entrar con un solo toque, sin necesidad de descargar desde la tienda de aplicaciones.
  </p>

  <!-- iPhone Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #60a5fa;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>iPhone (Safari)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">Abre este enlace en <strong>Safari</strong> <em>(no en un navegador integrado dentro de otra app)</em>.</li>
      <li style="margin-bottom: 5px;">Toca el &iacute;cono de <strong>Compartir</strong> en la parte inferior (un cuadrado con una flecha hacia arriba).</li>
      <li style="margin-bottom: 5px;">Despl&aacute;zate hacia abajo y toca <strong>Agregar a inicio</strong>.</li>
      <li style="margin-bottom: 0;">Toca <strong>Agregar</strong> en la esquina superior derecha.</li>
    </ol>
  </div>

  <!-- Android / Pixel Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #34d399;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>Google Pixel y Android (Chrome)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">Abre este enlace en <strong>Chrome</strong>.</li>
      <li style="margin-bottom: 5px;">Toca el <strong>men&uacute; de tres puntos</strong> en la esquina superior derecha.</li>
      <li style="margin-bottom: 5px;">Toca <strong>Agregar a la pantalla principal</strong> <em>(o <strong>Instalar aplicaci&oacute;n</strong>)</em>.</li>
      <li style="margin-bottom: 0;">Toca <strong>Agregar</strong> (o <strong>Instalar</strong>) para confirmar.</li>
    </ol>
  </div>
</div>`,
  fr: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #f3f4f6; background-color: #111827; padding: 14px; border-radius: 10px; box-sizing: border-box; width: 100%; line-height: 1.45;">
  <p style="margin: 0 0 14px 0; font-size: 13px; color: #9ca3af;">
    Enregistrez un raccourci sur votre t&eacute;l&eacute;phone pour un acc&egrave;s en un seul toucher&mdash;aucun t&eacute;l&eacute;chargement sur un magasin d&rsquo;applications n&rsquo;est requis.
  </p>

  <!-- iPhone Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #60a5fa;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>iPhone (Safari)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">Ouvrez ce lien dans <strong>Safari</strong> <em>(pas dans un navigateur int&eacute;gr&eacute; &agrave; une application)</em>.</li>
      <li style="margin-bottom: 5px;">Touchez l&rsquo;ic&ocirc;ne <strong>Partager</strong> en bas (carr&eacute; avec une fl&egrave;che vers le haut).</li>
      <li style="margin-bottom: 5px;">Faites d&eacute;filer vers le bas et touchez <strong>Sur l&rsquo;&eacute;cran d&rsquo;accueil</strong>.</li>
      <li style="margin-bottom: 0;">Touchez <strong>Ajouter</strong> dans le coin sup&eacute;rieur droit.</li>
    </ol>
  </div>

  <!-- Android / Pixel Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #34d399;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>Google Pixel et Android (Chrome)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">Ouvrez ce lien dans <strong>Chrome</strong>.</li>
      <li style="margin-bottom: 5px;">Touchez le <strong>menu &agrave; trois points</strong> dans le coin sup&eacute;rieur droit.</li>
      <li style="margin-bottom: 5px;">Touchez <strong>Ajouter &agrave; l&rsquo;&eacute;cran d&rsquo;accueil</strong> <em>(ou <strong>Installer l&rsquo;application</strong>)</em>.</li>
      <li style="margin-bottom: 0;">Touchez <strong>Ajouter</strong> (ou <strong>Installer</strong>) pour confirmer.</li>
    </ol>
  </div>
</div>`,
  ht: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #f3f4f6; background-color: #111827; padding: 14px; border-radius: 10px; box-sizing: border-box; width: 100%; line-height: 1.45;">
  <p style="margin: 0 0 14px 0; font-size: 13px; color: #9ca3af;">
    Anrejistre yon rakousi sou telef&ograve;n ou pou w ka antre ak yon s&egrave;l touche&mdash;ou pa bezwen telechaje anyen nan magazen aplikasyon.
  </p>

  <!-- iPhone Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #60a5fa;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>iPhone (Safari)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">Ouvri lyen sa a nan <strong>Safari</strong> <em>(pa nan yon navigat&egrave; ki anndan yon l&ograve;t aplikasyon)</em>.</li>
      <li style="margin-bottom: 5px;">Touche ik&ograve;n <strong>Pataje (Share)</strong> anba a (kare ki gen yon fl&egrave;ch ki monte).</li>
      <li style="margin-bottom: 5px;">Desann anba epi touche <strong>Add to Home Screen</strong> (Ajoute sou ekran lakay).</li>
      <li style="margin-bottom: 0;">Touche <strong>Add</strong> (Ajoute) nan kwen anwo adwat la.</li>
    </ol>
  </div>

  <!-- Android / Pixel Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #34d399;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>Google Pixel ak Android (Chrome)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">Ouvri lyen sa a nan <strong>Chrome</strong>.</li>
      <li style="margin-bottom: 5px;">Touche <strong>meni twa pwen an</strong> nan kwen anwo adwat la.</li>
      <li style="margin-bottom: 5px;">Touche <strong>Add to Home screen</strong> <em>(oswa <strong>Install app</strong>)</em>.</li>
      <li style="margin-bottom: 0;">Touche <strong>Add</strong> (oswa <strong>Install</strong>) pou konfime.</li>
    </ol>
  </div>
</div>`,
  hi: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #f3f4f6; background-color: #111827; padding: 14px; border-radius: 10px; box-sizing: border-box; width: 100%; line-height: 1.45;">
  <p style="margin: 0 0 14px 0; font-size: 13px; color: #9ca3af;">
    एक-टैप एक्सेस के लिए अपने फ़ोन पर शॉर्टकट सेव करें&mdash;किसी ऐप स्टोर से डाउनलोड करने की आवश्यकता नहीं है।
  </p>

  <!-- iPhone Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #60a5fa;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>iPhone (Safari)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">इस लिंक को <strong>Safari</strong> में खोलें <em>(किसी इन-ऐप ब्राउज़र में नहीं)</em>।</li>
      <li style="margin-bottom: 5px;">नीचे <strong>Share</strong> आइकन पर टैप करें (ऊपर की ओर तीर वाला चौकोर आइकन)।</li>
      <li style="margin-bottom: 5px;">नीचे स्क्रॉल करें और <strong>Add to Home Screen</strong> पर टैप करें।</li>
      <li style="margin-bottom: 0;">ऊपर दाएं कोने में <strong>Add</strong> पर टैप करें।</li>
    </ol>
  </div>

  <!-- Android / Pixel Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #34d399;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>Google Pixel और Android (Chrome)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">इस लिंक को <strong>Chrome</strong> में खोलें।</li>
      <li style="margin-bottom: 5px;">ऊपर दाएं कोने में <strong>तीन-बिंदु वाले मेनू</strong> पर टैप करें।</li>
      <li style="margin-bottom: 5px;"><strong>Add to Home screen</strong> <em>(या <strong>Install app</strong>)</em> पर टैप करें।</li>
      <li style="margin-bottom: 0;">पुष्टि करने के लिए <strong>Add</strong> (या <strong>Install</strong>) पर टैप करें।</li>
    </ol>
  </div>
</div>`,
  ur: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #f3f4f6; background-color: #111827; padding: 14px; border-radius: 10px; box-sizing: border-box; width: 100%; line-height: 1.45;">
  <p style="margin: 0 0 14px 0; font-size: 13px; color: #9ca3af;">
    ون ٹیپ رسائی کے لیے اپنے فون پر شارٹ کٹ محفوظ کریں&mdash;کسی ایپ اسٹور سے ڈاؤن لوڈ کرنے کی ضرورت نہیں ہے۔
  </p>

  <!-- iPhone Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #60a5fa;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>iPhone (Safari)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">اس لنک کو <strong>Safari</strong> میں کھولیں <em>(کسی ان ایپ براؤزر میں نہیں)</em>۔</li>
      <li style="margin-bottom: 5px;">نیچے موجود <strong>Share</strong> آئیکن پر ٹیپ کریں (اوپر کی طرف تیر والا چوکور آئیکن)۔</li>
      <li style="margin-bottom: 5px;">نیچے اسکرول کریں اور <strong>Add to Home Screen</strong> پر ٹیپ کریں۔</li>
      <li style="margin-bottom: 0;">اوپر دائیں کونے میں <strong>Add</strong> پر ٹیپ کریں۔</li>
    </ol>
  </div>

  <!-- Android / Pixel Section -->
  <div style="background-color: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 12px;">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: #34d399;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
      <span>Google Pixel اور Android (Chrome)</span>
    </div>
    <ol style="margin: 0; padding-left: 18px; font-size: 13px; color: #e5e7eb;">
      <li style="margin-bottom: 5px;">اس لنک کو <strong>Chrome</strong> میں کھولیں۔</li>
      <li style="margin-bottom: 5px;">اوپر دائیں کونے میں <strong>تین نقطوں والے مینو</strong> پر ٹیپ کریں۔</li>
      <li style="margin-bottom: 5px;"><strong>Add to Home screen</strong> <em>(یا <strong>Install app</strong>)</em> پر ٹیپ کریں۔</li>
      <li style="margin-bottom: 0;">تصدیق کرنے کے لیے <strong>Add</strong> (یا <strong>Install</strong>) پر ٹیپ کریں۔</li>
    </ol>
  </div>
</div>`
};

export function getDownloadAppHtml(lang: LangCode): string {
  return DOWNLOAD_APP_HTML_BY_LANG[lang] || DOWNLOAD_APP_HTML_BY_LANG.en;
}

export function getDbPreviewHtml(options?: {
  stats?: DbPreviewStats;
  translations?: DbPreviewTranslations;
  theme?: 'dark' | 'light' | string | null;
}): string {
  const t = options?.translations || {};
  const s = options?.stats || {};
  const isLight = options?.theme === 'light';
  const bg = isLight ? '#f8fafc' : '#090d16';
  const card = isLight ? '#ffffff' : '#111827';
  const border = isLight ? '#cbd5e1' : '#1f2937';
  const text = isLight ? '#0f172a' : '#f8fafc';
  const muted = isLight ? '#475569' : '#94a3b8';

  const eerUrl = 'https://res.cloudinary.com/melthesql/image/upload/v1795801398/LPL_EER_Diagram.mwb.png';
  const tablesUrl = 'https://res.cloudinary.com/melthesql/image/upload/v1795801853/RTS_DB_SHOW_TABLES.png';
  const descUrl = 'https://res.cloudinary.com/melthesql/image/upload/v1795802070/RTS_DB_DESCRIBE_VehiclesVSA.png';
  const joinUrl = 'https://res.cloudinary.com/melthesql/image/upload/v1795802295/RTS_DB_JOIN_QUERY.png';
  const vscodeUrl = 'https://res.cloudinary.com/melthesql/image/upload/v1795806118/LPL_JSON_EXPORT.png';

  const imgCard = (title: string, sub: string | null, url: string, accent: string) => `
    <div style="background:${card};border:1px solid ${border};border-left:4px solid ${accent};border-radius:10px;padding:10px;margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
        <div style="font-size:12px;font-weight:800;color:${text};">${title}</div>
        <a href="${url}" target="_blank" rel="noopener noreferrer" style="font-size:10px;font-weight:800;color:${accent};text-decoration:none;background:rgba(56,189,248,0.12);padding:2px 7px;border-radius:5px;white-space:nowrap;">&#128269; Full Res &#8599;</a>
      </div>
      ${sub ? `<div style="font-size:10.5px;color:${muted};margin-bottom:8px;line-height:1.35;">${sub}</div>` : ''}
      <div data-db-zoom-url="${url}" style="cursor:zoom-in;border-radius:8px;overflow:hidden;border:1px solid ${border};background:#000;">
        <img src="${url}" alt="${title}" style="width:100%;height:auto;display:block;" />
      </div>
    </div>
  `;

  const pad = (label: string, val: number | string | null | undefined) => {
    const k = `${label}                 `.slice(0, 17);
    const displayVal = val !== undefined && val !== null ? String(val) : 'loading';
    const v = `${displayVal}       `.slice(0, 7);
    return `| ${k} | ${v} |`;
  };

  return `
  <div style="background:${bg};color:${text};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:10px;border-radius:12px;box-sizing:border-box;">

    <!-- Header Banner -->
    <div style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 100%);border:1px solid #38bdf8;border-left:5px solid #0284c7;border-radius:10px;padding:12px;margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:5px;">
        <span style="font-size:9px;font-weight:800;letter-spacing:0.6px;color:#38bdf8;">&#128274; ${t.dbModalBadge || 'READ-ONLY ARCHITECTURE & SQL BLUEPRINT'}</span>
        <span style="font-size:9px;font-weight:800;padding:2px 7px;border-radius:999px;background:rgba(74,222,128,0.15);color:#4ade80;">mysql&gt; USE RTS;</span>
      </div>
      <div style="font-size:17px;font-weight:900;color:#f8fafc;">${t.dbModalTitle || 'UNDER THE HOOD: THE RTS DATABASE'}</div>
      <div style="font-size:11px;color:#cbd5e1;margin-top:4px;line-height:1.45;">${t.dbModalIntro || 'This app is just the dashboard you tap on. Underneath it sits a 17-table relational MySQL/TiDB database engineered from scratch—storing every van, VSA, profile, photo, message, and score across every device in real time.'}</div>
      <div style="margin-top:7px;font-size:10px;font-weight:700;color:#fbbf24;">&#128070; ${t.dbZoomHint || 'Tap any diagram or terminal shot to zoom in full-screen'}</div>
    </div>

    <!-- 1. MySQL Workbench EER Diagram -->
    ${imgCard(
      t.dbEerTitle || '1. Entity-Relationship Diagram (EER Blueprint)',
      t.dbEerSub || 'Reverse-engineered from the live RTS schema in MySQL Workbench. Every line maps a real Primary Key → Foreign Key relationship.',
      eerUrl,
      '#38bdf8'
    )}

    <!-- 2, 3, 4. Raw Terminal Screenshots -->
    ${imgCard(t.dbTerm1Title || '2. Raw Terminal: SHOW TABLES (All 17 Tables)', null, tablesUrl, '#4ade80')}
    ${imgCard(t.dbTerm2Title || '3. Raw Terminal: DESCRIBE vehicles & VSA', null, descUrl, '#fbbf24')}
    ${imgCard(t.dbTerm3Title || '4. Raw Terminal: Live 3-Table SQL JOIN', null, joinUrl, '#a78bfa')}

    <!-- 5. Raw ASCII Terminal Live Row Count Box -->
    <div style="background:#05080f !important;border:1px solid #334155;border-left:4px solid #4ade80;border-radius:10px;padding:10px;margin-bottom:12px;">
      <div style="font-size:11.5px;font-weight:800;color:#4ade80;margin-bottom:6px;">${t.dbLiveCountsTitle || '5. Live Read-Only Row Counts (TiDB Cloud)'}</div>
      <div style="background:#05080f !important;font-family:'Courier New',Consolas,monospace;font-size:10.5px;line-height:1.38;color:#4ade80;white-space:pre;overflow-x:auto;">mysql&gt; SELECT COUNT(*) FROM RTS.*;
+-------------------+---------+
| Table             | Rows    |
+-------------------+---------+
${pad('vehicles', s.vehicles_count)}
${pad('VSA', s.vsa_count)}
${pad('dsp', s.dsp_count)}
${pad('employees', s.employees_count)}
${pad('leadership', s.leadership_count)}
${pad('user_profiles', s.profiles_count)}
${pad('Acronyms', s.acronyms_count)}
${pad('Nodes', s.nodes_count)}
${pad('gallery_posts', s.posts_count)}
${pad('group_messages', s.messages_count)}
${pad('GameLeaderboard', s.scores_count)}
+-------------------+---------+
11 core tables queried (0.02 sec)</div>
    </div>

    <!-- 6. What This App Is Actually Made Of -->
    <div style="background:${card};border:1px solid ${border};border-left:4px solid #f472b6;border-radius:10px;padding:11px;margin-bottom:12px;">
      <div style="font-size:12.5px;font-weight:900;color:${text};margin-bottom:4px;">&#128736;&#65039; ${t.dbStackTitle || '6. Built From Scratch: The Tech Stack Behind the Curtain'}</div>
      <div style="font-size:10.5px;color:${muted};margin-bottom:8px;line-height:1.4;">${t.dbStackIntro || 'Not a drag-and-drop template—every screen is powered by custom code, APIs, and database queries written and wired by hand:'}</div>
      <div style="font-size:10.5px;line-height:1.45;color:${muted};margin-bottom:5px;">&#128452;&#65039; <strong style="color:${text};">${t.dbStackSql || 'SQL (MySQL / TiDB Cloud): 17 normalized tables, composite keys, foreign keys, views, and live JOIN queries.'}</strong></div>
      <div style="font-size:10.5px;line-height:1.45;color:${muted};margin-bottom:5px;">&#9889; <strong style="color:${text};">${t.dbStackJs || 'JavaScript (ES6+ & WebAuthn): Custom game engines, VIN checksum validation, biometric Face ID auth, 6-language dictionary routing, and state management.'}</strong></div>
      <div style="font-size:10.5px;line-height:1.45;color:${muted};margin-bottom:5px;">&#127912; <strong style="color:${text};">${t.dbStackHtml || 'HTML5 & CSS3: Custom responsive dark/light themes, dynamic profile banners, inline translation cards, and interactive SVG/HTML layouts.'}</strong></div>
      <div style="font-size:10.5px;line-height:1.45;color:${muted};margin-bottom:5px;">&#128279; <strong style="color:${text};">${t.dbStackApi || 'REST API & Node.js Proxy (Vercel): Secure server-side bridge translating frontend requests into parameterized SQL without exposing database credentials.'}</strong></div>
      <div style="font-size:10.5px;line-height:1.45;color:#38bdf8;font-weight:700;">&#128200; ${t.dbStackQueries || 'Queries & Logic: 60+ custom SQL & JavaScript queries at v1 launch (and counting with every update).'}</div>
    </div>

    <!-- 7. Optional VS Code Exported Blueprint Screenshot -->
    ${imgCard(
      t.dbVscodeTitle || '7. Inside the Exported App Blueprint (VS Code JSON)',
      t.dbVscodeSub || 'What an exported ToolJet app snapshot actually looks like under the hood—thousands of lines of structured JSON defining every component, event handler, and query.',
      vscodeUrl,
      '#38bdf8'
    )}

    <!-- Field Guide & Tongue-in-Cheek Legend -->
    <div style="background:${card};border:1px solid ${border};border-radius:10px;padding:11px;">
      <div style="font-size:13px;font-weight:900;color:${text};margin-bottom:8px;">&#129517; ${t.dbLegendTitle || 'Field Guide & Decoder Key'}</div>

      <div style="font-size:11px;line-height:1.45;color:${muted};margin-bottom:7px;">
        <strong style="color:#38bdf8;">&#128241; ${t.dbLegAppTitle || 'The App (ToolJet Frontend)'}:</strong> ${t.dbLegAppDesc || 'The steering wheel and buttons. It has zero memory of its own—every screen queries the database over an API.'}
      </div>

      <div style="font-size:11px;line-height:1.45;color:${muted};margin-bottom:7px;">
        <strong style="color:#4ade80;">&#128452;&#65039; ${t.dbLegDbTitle || 'The Database (TiDB Cloud / MySQL)'}:</strong> ${t.dbLegDbDesc || 'The 17-table filing cabinet underneath. Nothing is typed onto the screen by magic; every action runs structured SQL.'}
      </div>

      <div style="font-size:11px;line-height:1.45;color:${muted};margin-bottom:7px;">
        <strong style="color:#fbbf24;">&#128279; ${t.dbLegKeysTitle || "PK, FK & Crow's-Foot Lines (1:n)"}:</strong> ${t.dbLegKeysDesc || 'Primary Keys (PK) uniquely identify a row (like a VIN). Foreign Keys (FK) link tables together—one DSP owns many vans (1:n), and one van logs many VSAs (1:n).'}
      </div>

      <div style="font-size:11px;line-height:1.45;color:${muted};margin-bottom:9px;">
        <strong style="color:#22d3ee;">&#128218; ${t.dbLegStandaloneTitle || 'Why Nodes & Acronyms Sit Standalone'}:</strong> ${t.dbLegStandaloneDesc || 'Pure reference lookup tables—no foreign keys needed, just indexed encyclopedias waiting to be searched.'}
      </div>

      <!-- SEQUEL Pronunciation Easter Egg -->
      <div style="background:rgba(251,191,36,0.1);border:1px dashed #fbbf24;border-radius:8px;padding:8px 10px;font-size:10.5px;line-height:1.4;color:${text};">
        <strong>&#127897;&#65039; ${t.dbSqlJokeTitle || "Bonus Trivia: How Do You Pronounce 'SQL'?"}</strong><br/>
        <span style="color:${muted};">${t.dbSqlJokeBody || "Both 'S-Q-L' and 'Sequel' are right. IBM originally named it SEQUEL (Structured English Query Language) in the 1970s, then dropped the vowels because another company already owned the trademark. Either way, it still doesn't read minds."}</span>
      </div>
    </div>

  </div>
  `;
}

export const ATTRIBUTIONS_HTML = `
<div style="
  background: #000000;
  border-radius: 8px;
  padding: 24px;
  font-family: system-ui, -apple-system, sans-serif;
  color: #d4d4d8;
  line-height: 1.6;
">
  <!-- Heading & Intro -->
  <h3 style="margin: 0 0 4px 0; color: #ffee00; font-size: 18px; font-weight: 700;">
    Attributions & Open Source Licenses
  </h3>
  <div style="font-size: 12px; color: #9ca3af; margin: 0 0 12px 0;">
    ✨ <em>Inspired by Tyler's tenacity</em>
  </div>
  <hr style="border: 0; border-top: 1px solid #27272a; margin: 0 0 16px 0;" />

  <p style="margin: 0 0 16px 0; font-size: 13px; color: #a1a1aa;">
    This application is powered by open-source technologies, microservice proxies, media delivery APIs, and database infrastructure. Originally prototyped and built on ToolJet, it was rebuilt and deployed as a React + TypeScript web application on Vercel backed by TiDB Cloud / MySQL via the Vercel REST API proxy.
  </p>

  <!-- Technical Stack & Engineering Breakdown -->
  <div style="font-size: 13px; padding-left: 12px; display: flex; flex-direction: column; gap: 10px;">
    <div>
      <strong style="color: #ffffff;">Application & Database Architecture:</strong> Handcrafted relational DB & application build by <strong>Mel Quinn</strong>
    </div>
    <div>
      <strong style="color: #ffffff;">Data & Operational Curation:</strong> Baseline data, vehicle records, and site logic curated by the <strong>2026 RTS Team</strong>
    </div>
    <div>
      <strong style="color: #ffffff;">Frontend & Deployment:</strong> Originally prototyped/built on ToolJet Engine; rebuilt and deployed as a React + TypeScript web application on Vercel
    </div>
    <div>
      <strong style="color: #ffffff;">Database & Proxy:</strong> TiDB Cloud / MySQL Server via Vercel REST API Proxy
    </div>
    <div>
      <strong style="color: #ffffff;">Media & Asset Delivery:</strong> Cloudinary API & Unsplash REST Engine
    </div>
    <div>
      <strong style="color: #ffffff;">Runtime & Utilities:</strong> Node.js, Web Audio API
    </div>
    <div>
      <strong style="color: #ffffff;">Icons, Media & Styling:</strong> Custom SVG, System UI Palette, & Copilot AI Imagery
    </div>
  </div>

  <hr style="border: 0; border-top: 1px solid #27272a; margin: 20px 0 16px 0;" />

  <!-- AI Collaboration & Tooling Breakdown -->
  <div style="font-size: 13px; margin-bottom: 16px;">
    <div style="color: #ffee00; font-weight: 700; font-size: 14px; margin-bottom: 6px;">
      Development & AI Collaboration
    </div>
    <p style="margin: 0 0 12px 0; color: #d4d4d8;">
      Built as a two-part team: I managed the project and essentially played the roles of the entire project team, while <strong>Gemini (by Google)</strong> made that possible by serving as an integral partner in research, coding assistance, and brainstorming sessions. I finally embraced AI for the help it's designed to provide, but I was never going to "just use AI" and magically produce an app I didn't built myself.
    </p>

    <div style="padding-left: 12px; border-left: 2px solid #27272a; display: flex; flex-direction: column; gap: 8px; color: #a1a1aa;">
      <div>
        <strong style="color: #ffffff;">Gemini (Core Language & Code):</strong> Structured raw operational guides into mobile-friendly HTML/CSS and helped troubleshoot layout quirks.
      </div>
      <div>
        <strong style="color: #ffffff;">Nano Banana (Image Generation):</strong> Google’s native image model used to generate and clean up custom visual assets to match the UI.
      </div>
      <div>
        <strong style="color: #ffffff;">Multimodal Vision & OCR:</strong> Analyzed handheld screenshots and hardware setups so visual cues align accurately with floor workflows.
      </div>
    </div>

    <div style="margin-top: 12px; font-size: 11px; color: #71717a; line-height: 1.4; font-style: italic;">
      Every AI model has its benefits and blind spots. I used Gemini for assistance here simply because its multimodal and coding tools fit my specific workflow and communication preferences best.
    </div>
  </div>

  <!-- External Model Comparison Links -->
  <div style="background: #121214; border: 1px solid #27272a; border-radius: 6px; padding: 12px; font-size: 12px; margin-bottom: 16px;">
    <div style="color: #ffffff; font-weight: 600; margin-bottom: 8px;">
      Curious about AI tools? Compare them yourself:
    </div>
    <div style="display: flex; flex-direction: column; gap: 6px; color: #a1a1aa;">
      <div>
        <a href="https://lmarena.ai" target="_blank" rel="noopener noreferrer" style="color: #ffee00; text-decoration: none; font-weight: 600;">LMArena ↗</a> — Crowdsourced pairwise evaluation and blind "Battle Mode" benchmarking.
      </div>
      <div>
        <a href="https://partyrock.aws" target="_blank" rel="noopener noreferrer" style="color: #ffee00; text-decoration: none; font-weight: 600;">Amazon PartyRock ↗</a> — No-code generative AI playground to experiment with and compare foundation models.
      </div>
    </div>
  </div>

  <hr style="border: 0; border-top: 1px solid #27272a; margin: 16px 0;" />

  <!-- Clean Uncrowded Footnotes -->
  <div style="font-size: 11px; color: #71717a;">
    Internal Application • Build v1.0.0
  </div>
</div>
`;