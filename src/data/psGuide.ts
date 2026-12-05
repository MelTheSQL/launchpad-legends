import type { LangCode, PsGuideBundle } from '../types/app';
import { psTop } from './psTop';
import { sal } from './psSal';
import { sortation } from './psSortation';
import { triage } from './psTriage';
import { fixes } from './psFixes';

export function renderPsHero(lang: LangCode): string {
  const t: Record<LangCode, { topTag: string; mantra: string }> = {
    en: {
      topTag: 'WELCOME TO',
      mantra: '&ldquo;PROBLEM SOLVE, NOT PROBLEM CREATE! &rdquo; &ndash;  the one and only Connor 💖'
    },
    es: {
      topTag: 'BIENVENIDO A',
      mantra: '&ldquo;¡RESOLVER PROBLEMAS, NO CREAR PROBLEMAS!&rdquo; &ndash; Connor 💖'
    },
    fr: {
      topTag: 'BIENVENUE DANS',
      mantra: '&laquo; RÉSOUDRE LES PROBLÈMES, PAS EN CRÉER ! &raquo; &ndash; Connor 💖'
    },
    ht: {
      topTag: 'BYENVENI NAN',
      mantra: '&ldquo;REZOU PWOBLÈM, PA KREYE PWOBLÈM!&rdquo; &ndash; Connor 💖'
    },
    hi: {
      topTag: 'आपका स्वागत है',
      mantra: '&ldquo;समस्या सुलझाएँ, समस्या पैदा न करें!&rdquo; &ndash; Connor 💖'
    },
    ur: {
      topTag: 'خوش آمدید',
      mantra: '&ldquo;مسئلہ حل کریں، مسئلہ پیدا نہ کریں!&rdquo; &ndash; Connor 💖'
    }
  };

  const active = t[lang] || t.en;

  return `
<div style="background: linear-gradient(180deg, #0d0d0d 0%, #141414 100%); border: 1px solid #2b2b2b; border-top: 4px solid #ccff00; border-bottom: 3px solid #ff6b00; border-radius: 10px; padding: 16px 14px 18px 14px; margin-bottom: 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; box-sizing: border-box; width: 100%; position: relative; overflow: hidden;">

  <!-- Custom SVG Logo: Oily Puddles, Dripping Broken Letters & Scraps of Tape -->
  <div style="width: 100%; max-width: 680px; margin: 0 auto 10px auto;">
    <svg viewBox="0 0 680 155" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="display: block; overflow: visible;">
      <defs>
        <!-- Oily sheen gradient -->
        <linearGradient id="oilSheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="35%" stop-color="#3b2647"/>
          <stop offset="70%" stop-color="#16302b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
        <!-- Dripping lime/orange text gradient -->
        <linearGradient id="psGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ccff00"/>
          <stop offset="55%" stop-color="#e5ff54"/>
          <stop offset="100%" stop-color="#ff6b00"/>
        </linearGradient>
      </defs>

      <!-- Oily Puddles underneath -->
      <ellipse cx="185" cy="136" rx="145" ry="12" fill="url(#oilSheen)" opacity="0.9"/>
      <ellipse cx="475" cy="138" rx="155" ry="11" fill="url(#oilSheen)" opacity="0.85"/>
      <ellipse cx="330" cy="141" rx="95" ry="8" fill="#18222f" opacity="0.95"/>
      <circle cx="95" cy="143" r="6" fill="url(#oilSheen)"/>
      <circle cx="595" cy="133" r="5" fill="url(#oilSheen)"/>

      <!-- Torn Packing / Water Tape Scraps -->
      <g transform="rotate(-7 62 28)">
        <rect x="18" y="14" width="88" height="22" fill="#d6c59a" opacity="0.72" stroke="#b3a174" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="22" y1="21" x2="102" y2="21" stroke="#8c7a53" stroke-width="0.8" opacity="0.5"/>
        <line x1="22" y1="29" x2="102" y2="29" stroke="#8c7a53" stroke-width="0.8" opacity="0.5"/>
      </g>
      <g transform="rotate(8 615 32)">
        <rect x="570" y="18" width="92" height="22" fill="#d6c59a" opacity="0.72" stroke="#b3a174" stroke-width="1" stroke-dasharray="4,2"/>
        <line x1="574" y1="25" x2="658" y2="25" stroke="#8c7a53" stroke-width="0.8" opacity="0.5"/>
        <line x1="574" y1="33" x2="658" y2="33" stroke="#8c7a53" stroke-width="0.8" opacity="0.5"/>
      </g>
      <g transform="rotate(-4 540 112)">
        <rect x="495" y="102" width="76" height="16" fill="#ccff00" opacity="0.18" stroke="#ccff00" stroke-width="0.8"/>
      </g>

      <!-- Top Tag: WELCOME TO -->
      <text x="340" y="34" text-anchor="middle" fill="#aaaaaa" font-family="Impact, 'Arial Black', sans-serif" font-size="18" letter-spacing="6">${active.topTag}</text>

      <!-- Main Broken / Dripping Title: PROBLEM SOLVE -->
      <text x="340" y="94" text-anchor="middle" fill="url(#psGrad)" font-family="Impact, 'Arial Black', sans-serif" font-size="64" font-weight="900" letter-spacing="3">
        PROB<tspan dy="4" rotate="4">L</tspan><tspan dy="-4" rotate="0">EM </tspan><tspan dy="3" rotate="-3">S</tspan><tspan dy="-3" rotate="0">OLVE</tspan>
      </text>

      <!-- Cracks / Fracture Lines across letters -->
      <polyline points="178,48 186,66 179,80 188,96" fill="none" stroke="#121212" stroke-width="2.5"/>
      <polyline points="304,50 298,70 307,84 301,98" fill="none" stroke="#121212" stroke-width="2.5"/>
      <polyline points="462,48 470,68 460,82 468,97" fill="none" stroke="#121212" stroke-width="2.5"/>

      <!-- Dripping Slime / Oily Drips hanging from letters -->
      <path d="M132,94 Q132,118 129,124 A4,4 0 1,0 135,124 Q132,118 132,94 Z" fill="#ccff00"/>
      <path d="M236,96 Q236,126 233,132 A4.5,4.5 0 1,0 239,132 Q236,126 236,96 Z" fill="#d9ff3b"/>
      <path d="M352,94 Q352,114 350,119 A3.5,3.5 0 1,0 354,119 Q352,114 352,94 Z" fill="#e5ff54"/>
      <path d="M448,96 Q448,128 445,135 A4.5,4.5 0 1,0 451,135 Q448,128 448,96 Z" fill="#ff8c1a"/>
      <path d="M548,94 Q548,116 545,122 A4,4 0 1,0 551,122 Q548,116 548,94 Z" fill="#ff6b00"/>
    </svg>
  </div>

  <!-- Connor's Prominent Mantra -->
  <div style="background: rgba(255, 193, 7, 0.08); border: 1px solid rgba(255, 193, 7, 0.35); border-radius: 8px; padding: 12px 16px; text-align: center; max-width: 640px; margin: 0 auto;">
    <div style="font-size: 0.75rem; font-weight: 800; font-style: italic; color: #f5b800; letter-spacing: 0.4px; line-height: 1.35;">
      ${active.mantra}
    </div>
  </div>
</div>`;
}



export function renderPsBottomWall(lang: LangCode): string {
  const quotes: Record<
    LangCode,
    { dir: 'ltr' | 'rtl'; l1: string; l2: string; l3: string; memeCaption: string }
  > = {
    en: {
      dir: 'ltr',
      l1: '&ldquo;Listen, here\'s what I do... &rdquo; &#129464;&#127998;&#8205;&#9792;&#65039;',
      l2: '&ldquo;It\'s all gone when I come back!&rdquo; &#129335;&#127998;&#8205;&#9794;&#65039;',
      l3: '&ldquo;Maybe you didn\'t understand me. I\'ll tell you again!&rdquo; &#127930;',
      memeCaption: '',
    },
    es: {
      dir: 'ltr',
      l1: '&ldquo;Escucha, esto es lo que yo hago... &rdquo; &#129464;&#127998;&#8205;&#9792;&#65039;',
      l2: '&ldquo;&iexcl;Todo desaparece cuando regreso!&rdquo; &#129335;&#127998;&#8205;&#9794;&#65039;',
      l3: '&ldquo;Tal vez no me entendiste. &iexcl;Te lo dir&eacute; otra vez!&rdquo; &#127930;',
      memeCaption: '💬 &ldquo;Si lo intentas y no funciona, int&eacute;ntalo de nuevo. Si sigue sin funcionar, d&eacute;jalo; solo un idiota persiste.&rdquo;',
    },
    fr: {
      dir: 'ltr',
      l1: '&laquo; &Eacute;coute, voil&agrave; ce que je fais... &raquo; &#129464;&#127998;&#8205;&#9792;&#65039;',
      l2: '&laquo; Tout a disparu quand je reviens ! &raquo; &#129335;&#127998;&#8205;&#9794;&#65039;',
      l3: '&laquo; Peut-&ecirc;tre que tu ne m\'as pas compris. Je vais te le redire ! &raquo; &#127930;',
      memeCaption: '💬 &laquo; Si tu essaies et que &ccedil;a ne marche pas, essaie encore. Si &ccedil;a ne marche toujours pas, arr&ecirc;te ; seul un idiot persiste. &raquo;',
    },
    ht: {
      dir: 'ltr',
      l1: '&ldquo;Koute, men sa mwen f&egrave;... &rdquo; &#129464;&#127998;&#8205;&#9792;&#65039;',
      l2: '&ldquo;Tout bagay ale l&egrave; mwen tounen!&rdquo; &#129335;&#127998;&#8205;&#9794;&#65039;',
      l3: '&ldquo;Pet&egrave;t ou pa t konprann mwen. M ap di w li ank&ograve;!&rdquo; &#127930;',
      memeCaption: '💬 &ldquo;Si ou eseye epi li pa mache, eseye ank&ograve;. Si li toujou pa mache, kite l; se s&egrave;lman yon idyo ki p&egrave;siste.&rdquo;',
    },
    hi: {
      dir: 'ltr',
      l1: '&ldquo;सुनो, मैं यही करता हूँ... &rdquo; &#129464;&#127998;&#8205;&#9792;&#65039;',
      l2: '&ldquo;जब मैं वापस आता हूँ तो सब गायब हो जाता है!&rdquo; &#129335;&#127998;&#8205;&#9794;&#65039;',
      l3: '&ldquo;शायद तुम्हें मेरी बात समझ नहीं आई। मैं फिर से बताता हूँ!&rdquo; &#127930;',
      memeCaption: '💬 &ldquo;यदि आप प्रयास करते हैं और यह काम नहीं करता है, तो फिर से प्रयास करें। यदि यह तब भी काम नहीं करता है, तो छोड़ दें; केवल एक मूर्ख ही ज़िद पर अड़ा रहता है।&rdquo;',
    },
    ur: {
      dir: 'rtl',
      l1: '&ldquo;سنو، میں یہی کرتا ہوں... &rdquo; &#129464;&#127998;&#8205;&#9792;&#65039;',
      l2: '&ldquo;جب میں واپس آتا ہوں تو سب غائب ہو چکا ہوتا ہے!&rdquo; &#129335;&#127998;&#8205;&#9794;&#65039;',
      l3: '&ldquo;شاید تم میری بات نہیں سمجھے۔ میں تمہیں دوبارہ بتاتا ہوں!&rdquo; &#127930;',
      memeCaption: '💬 &ldquo;اگر آپ کوشش کرتے ہیں اور یہ کام نہیں کرتا، تو دوبارہ کوشش کریں۔ اگر پھر بھی کام نہ کرے، تو چھوڑ دیں؛ صرف ایک احمق ہی ضد پر اڑا رہتا ہے۔&rdquo;',
    },
  };

  const q = quotes[lang] || quotes.en;
  const captionHtml = q.memeCaption
    ? `<div dir="${q.dir}" style="margin-top: 8px; padding: 6px 8px; background: #161616; border-radius: 4px; font-size: 12px; color: #d4d4d8; font-style: italic; line-height: 1.4;">${q.memeCaption}</div>`
    : '';

  return `
<div class="ps-wrap">
  <details class="ps-acc orange">
    <summary class="ps-sum">🔥 FIELD EVIDENCE &amp; MEME WALL</summary>
    <div class="ps-body">
      <details class="ps-sub">
        <summary class="ps-sum" dir="${q.dir}" style="font-size: 0.82rem; font-style: italic; font-weight: normal; line-height: 1.4;">${q.l1} &middot; ${q.l2} &middot; ${q.l3}</summary>
        <div class="ps-body" style="background-color: #121212; border: 1px solid #2c2c2c; border-left: 5px solid #ff6b00; border-radius: 10px; padding: 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #ffffff; box-sizing: border-box; width: 100%;">

          <!-- Top Evidence Row: Manager Approval & Hidden Damages -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin-bottom: 12px;">
            <div style="background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1793254415/ps_mgr_appr_charlene.jpg" alt="Manager Approval Rack" style="width: 100%; height: 190px; object-fit: cover; border-radius: 4px; display: block;" />
            </div>
            <div style="background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1793254417/ps_hidden_damages.jpg" alt="Hidden Damages" style="width: 100%; height: 190px; object-fit: cover; border-radius: 4px; display: block;" />
            </div>
          </div>

          <!-- Bottom Evidence Row: Concealed Damages & HAZMAT Pile -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin-bottom: 16px;">
            <div style="background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1793254417/ps_concealed_damages.jpg" alt="Concealed Damages" style="width: 100%; height: 190px; object-fit: cover; border-radius: 4px; display: block;" />
            </div>
            <div style="background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1793254417/ps_hazmat_pile.jpg" alt="HAZMAT Pile" style="width: 100%; height: 190px; object-fit: cover; border-radius: 4px; display: block;" />
            </div>
          </div>

          <!-- Department Memes Row -->
          <div style="border-top: 1px solid #2a2a2a; padding-top: 14px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; align-items: center;">
            <div style="background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1792172682/meme_only_an_idiot_persists.jpg" alt="Only An Idiot Persists Meme" style="max-width: 100%; max-height: 240px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
              ${captionHtml}
            </div>
            <div style="background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1793253354/meme_amz_dumpster_fire.jpg" alt="Amazon Dumpster Fire Meme" style="max-width: 100%; max-height: 240px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
            </div>
          </div>

        </div>
      </details>
    </div>
  </details>
</div>`;
}
// Holds your captured getPsGuideHtml sections (fixes, triage, sortation, sal, psTop)
// and falls back cleanly to English when localized variants are not yet pasted.
export const psGuideSections: Record<LangCode, Partial<PsGuideBundle>> = {
  en: {
    hero: renderPsHero('en'),
    psTop: psTop.en,
    fixes: fixes.en,
    triage: triage.en,
    sortation: sortation.en,
    sal: sal.en,
    bottomWall: renderPsBottomWall('en'),
  },
  es: {
    hero: renderPsHero('es'),
    psTop: psTop.es,
    fixes: fixes.es,
    triage: triage.es,
    sortation: sortation.es,
    sal: sal.es,
    bottomWall: renderPsBottomWall('es'),
  },
  fr: {
    hero: renderPsHero('fr'),
    psTop: psTop.fr,
    fixes: fixes.fr,
    triage: triage.fr,
    sortation: sortation.fr,
    sal: sal.fr,
    bottomWall: renderPsBottomWall('fr'),
  },
  ht: {
    hero: renderPsHero('ht'),
    psTop: psTop.ht,
    fixes: fixes.ht,
    triage: triage.ht,
    sortation: sortation.ht,
    sal: sal.ht,
    bottomWall: renderPsBottomWall('ht'),
  },
  hi: {
    hero: renderPsHero('hi'),
    psTop: psTop.hi,
    fixes: fixes.hi,
    triage: triage.hi,
    sortation: sortation.hi,
    sal: sal.hi,
    bottomWall: renderPsBottomWall('hi'),
  },
  ur: {
    hero: renderPsHero('ur'),
    psTop: psTop.ur,
    fixes: fixes.ur,
    triage: triage.ur,
    sortation: sortation.ur,
    sal: sal.ur,
    bottomWall: renderPsBottomWall('ur'),
  },
};

export function getPsGuideHtml(lang: LangCode): PsGuideBundle {
  const active = psGuideSections[lang] || {};
  const fallback = psGuideSections.en;
  return {
    hero: active.hero || fallback.hero || '',
    psTop: active.psTop || fallback.psTop || '',
    fixes: active.fixes || fallback.fixes || '',
    triage: active.triage || fallback.triage || '',
    sortation: active.sortation || fallback.sortation || '',
    sal: active.sal || fallback.sal || '',
    bottomWall: active.bottomWall || fallback.bottomWall || '',
  };
}