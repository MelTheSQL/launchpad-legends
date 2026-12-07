import type { LangCode } from '../types/app';

export type AuditCategoryId = 'general' | 'cdv' | 'vans';

export const AUDIT_CATEGORY_OPTIONS: { id: AuditCategoryId; labels: Record<LangCode, string> }[] = [
  {
    id: 'general',
    labels: {
      en: 'General Information',
      es: 'Información General',
      fr: 'Informations Générales',
      ht: 'Enfòmasyon Jeneral',
      hi: 'सामान्य जानकारी',
      ur: 'عمومی معلومات',
    },
  },
  {
    id: 'cdv',
    labels: {
      en: 'Custom & Electric Vans',
      es: 'Furgonetas Personalizadas y Eléctricas',
      fr: 'Fourgons Personnalisés et Électriques',
      ht: 'Van Pèsonalize ak Elektrik',
      hi: 'कस्टम और इलेक्ट्रिक वैन',
      ur: 'کسٹم اور الیکٹرک وینز',
    },
  },
  {
    id: 'vans',
    labels: {
      en: 'Standard & Step Vans',
      es: 'Furgonetas Estándar y Step Vans',
      fr: 'Fourgons Standard et Step Vans',
      ht: 'Van Estanda ak Step Vans',
      hi: 'स्टैंडर्ड और स्टेप वैन',
      ur: 'اسٹینڈرڈ اور اسٹیپ وینز',
    },
  },
];

const AUDIT_STYLES = `<style>
  .vsa-wrap {
    font-family: system-ui, -apple-system, sans-serif;
    color: #f4f4f5;
    padding: 4px 2px 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .vsa-card {
    background: #18181b;
    border: 1px solid #3f3f46;
    border-left: 4px solid #38bdf8;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .vsa-card.cdv {
    border-left-color: #22d3ee;
  }
  .vsa-card.vans {
    border-left-color: #f59e0b;
  }
  .vsa-hdr {
    margin: 0 0 6px;
    font-size: 1.05rem;
    font-weight: 800;
    color: #f8fafc;
  }
  .vsa-sub {
    margin: 0 0 12px;
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: #38bdf8;
  }
  .vsa-card.cdv .vsa-sub {
    color: #22d3ee;
  }
  .vsa-card.vans .vsa-sub {
    color: #fbbf24;
  }
  .vsa-meta {
    background: #111114;
    border: 1px solid #27272a;
    border-radius: 8px;
    padding: 10px 12px;
    margin-bottom: 12px;
    font-size: 0.88rem;
    line-height: 1.55;
    color: #e4e4e7;
  }
  .vsa-meta p {
    margin: 0 0 6px;
  }
  .vsa-meta p:last-child {
    margin-bottom: 0;
  }
  .vsa-sec-title {
    margin: 14px 0 8px;
    font-size: 0.92rem;
    font-weight: 800;
    color: #facc15;
  }
  .vsa-list {
    margin: 0;
    padding-left: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 0.9rem;
    line-height: 1.6;
    color: #e4e4e7;
  }
  .vsa-wrap[dir="rtl"] .vsa-list {
    padding-left: 0;
    padding-right: 20px;
  }
  .vsa-list strong {
    color: #ffffff;
  }
  .vsa-ground {
    color: #fca5a5;
    font-weight: 700;
  }
</style>`;

const AUDIT_HTML_BY_LANG: Record<LangCode, Record<AuditCategoryId, string>> = {
  en: {
    general: `
<div class="vsa-wrap">
  <div class="vsa-card">
    <div class="vsa-sub">What to Look For in General</div>
    <h2 class="vsa-hdr">🛑 VSA &mdash; Vehicle Safety Audit</h2>
    <ul class="vsa-list">
      <li><strong>DASHBOARD:</strong> Any active, glowing, or flashing <strong>Red Warning Lights</strong>. If the dashboard looks like a neon rave, that&rsquo;s a problem.</li>
      <li><strong>TIRES:</strong> If they&rsquo;re flat, bulging, showing exposed metal cords, have a nail in them (that Juan somehow hasn&rsquo;t noticed yet), or have a tread depth <strong>under 2/32&rdquo; (1.6mm)</strong>, <span class="vsa-ground">ground it</span>.</li>
      <li><strong>FLUID LEAKS:</strong> Active puddles or drips of <strong>literally any colorful fluid</strong> under the engine area. If the van is bleeding, it&rsquo;s not fine.</li>
      <li><strong>BLIND SPOT GLASS:</strong> Any windshield crack, starburst, or bullseye sitting <strong>directly in the driver&rsquo;s line of sight</strong>, or any crack <strong>larger than 1 inch</strong> anywhere else on the glass.</li>
      <li><strong>DRIVING BLIND:</strong> A dangling, disconnected, or completely missing <strong>Netradyne camera</strong> or a broken backup monitor.</li>
      <li><strong>STEALTH MODE:</strong> Cracked, smashed, or non-functional headlights, taillights, turn signals, or license plate bulbs.</li>
    </ul>
  </div>
</div>`,
    cdv: `
<div class="vsa-wrap">
  <div class="vsa-card cdv">
    <div class="vsa-sub">Custom Delivery Vehicles (CDVs)</div>
    <h2 class="vsa-hdr">Custom &amp; Electric Vans</h2>
    <div class="vsa-meta">
      <p><strong>Target Models:</strong> <strong>Rivian EDV</strong> (The creepy spaceships).</p>
      <p><strong>What&rsquo;s Interesting About Them:</strong> Because these are high-tech, drivers treat them like they&rsquo;re invincible, but the body panels fold like wet cardboard.</p>
    </div>
    <div class="vsa-sec-title">🔍 Specific CDV Issues</div>
    <ul class="vsa-list">
      <li><strong>CURB VS MUDFLAP NEVER ENDS WELL:</strong> CDV mud flaps are allergic to curbs. If a mud flap is missing, torn, or held together with a zip tie, <span class="vsa-ground">ground it</span>.</li>
      <li><strong>EXTERIOR CAMERA EXPOSURE:</strong> Because of the custom hull, the camera housings stick out and get damaged easily. Check if the external rearview mounts are cracked or rattling loose.</li>
      <li><strong>FIBERGLASS FRACTURES:</strong> The lower plastic side steps and bumpers crack if a driver even <em>looks</em> at a curb too hard. Check underneath the steps to make sure they aren&rsquo;t physically dangling.</li>
    </ul>
  </div>
</div>`,
    vans: `
<div class="vsa-wrap">
  <div class="vsa-card vans">
    <div class="vsa-sub">Cargo &amp; Step Vans</div>
    <h2 class="vsa-hdr">Standard &amp; Step Vans</h2>
    <div class="vsa-meta">
      <p><strong>Target Models:</strong> <strong>Ford Transit, Ram ProMaster, Mercedes Sprinter, Ford F59 / Freightliner MT45</strong>.</p>
      <p><strong>What&rsquo;s Interesting About Them:</strong> The commercial workhorses of destruction. These things take an ungodly amount of abuse, get wedged into narrow alleys, and carry massive structural weight.</p>
    </div>
    <div class="vsa-sec-title">🔍 Standard Cargo Van Checkpoints</div>
    <ul class="vsa-list">
      <li><strong>THE MIRRORS TAKE A BEATING:</strong> Standard van side mirrors stick out like handles on a bowling ball. Look for shattered mirror glass, missing housings, or mirrors taped back onto the door frame with electrical tape.</li>
      <li><strong>REAR DOOR DAMAGE:</strong> The back slam doors get utterly destroyed from being thrown open and slammed 200 times a day. If the rear door handles are broken, or the doors <strong>do not lock or open normally</strong>, <span class="vsa-ground">ground it</span>.</li>
    </ul>
    <div class="vsa-sec-title">🔍 Heavy Step Van Checkpoints</div>
    <ul class="vsa-list">
      <li><strong>THE SLIDING GUILLOTINE:</strong> Step van cab doors slide horizontally into the body panels. The tracks get messed up over time. If a sliding door is jammed, derailed, or <strong>refuses to open and close smoothly</strong>, <span class="vsa-ground">ground it</span>.</li>
      <li><strong>UNDERBODY SAG:</strong> Because of extreme weight loads, the frames warp. Look under the van&mdash;if the exhaust pipe is hanging low or the entire truck has a noticeable leaning slant while sitting empty, it can&rsquo;t go back on the road.</li>
      <li><strong>THE DOT PAPERWORK:</strong> Step vans are legally regulated commercial vehicles. Look at the bumpers and windows&mdash;if their specific <strong>DOT registration tags or vehicle inspection stickers</strong> are missing, defaced, or expired, <span class="vsa-ground">ground it immediately</span>. Even if it&rsquo;s close to expired, let the manager know so they can follow up with the DSP.</li>
    </ul>
  </div>
</div>`,
  },
  es: {
    general: `
<div class="vsa-wrap">
  <div class="vsa-card">
    <div class="vsa-sub">Qué Buscar en General</div>
    <h2 class="vsa-hdr">🛑 VSA &mdash; Auditoría de Seguridad Vehicular</h2>
    <ul class="vsa-list">
      <li><strong>TABLERO:</strong> Cualquier <strong>Luz Roja de Advertencia</strong> activa, encendida o parpadeando. Si el tablero parece una fiesta rave de neón, eso es un problema.</li>
      <li><strong>NEUMÁTICOS:</strong> Si están desinflados, abultados, muestran cables metálicos expuestos, tienen un clavo (que Juan de alguna manera aún no ha notado), o tienen una profundidad de dibujo <strong>menor a 2/32&rdquo; (1.6mm)</strong>, <span class="vsa-ground">déjalo fuera de servicio (ground)</span>.</li>
      <li><strong>FUGAS DE FLUIDOS:</strong> Charcos activos o goteos de <strong>literalmente cualquier fluido de color</strong> debajo del área del motor. Si la camioneta está sangrando, no está bien.</li>
      <li><strong>VIDRIO EN PUNTO CIEGO:</strong> Cualquier grieta, estrella o impacto en el parabrisas ubicado <strong>directamente en la línea de visión del conductor</strong>, o cualquier grieta <strong>mayor de 1 pulgada</strong> en cualquier otra parte del vidrio.</li>
      <li><strong>CONDUCIENDO A CIEGAS:</strong> Una <strong>cámara Netradyne</strong> colgando, desconectada o completamente ausente, o un monitor de reversa roto.</li>
      <li><strong>MODO SIGILO:</strong> Faros delanteros, luces traseras, direccionales o focos de matrícula agrietados, destrozados o que no funcionan.</li>
    </ul>
  </div>
</div>`,
    cdv: `
<div class="vsa-wrap">
  <div class="vsa-card cdv">
    <div class="vsa-sub">Vehículos de Entrega Personalizados (CDVs)</div>
    <h2 class="vsa-hdr">Furgonetas Personalizadas y Eléctricas</h2>
    <div class="vsa-meta">
      <p><strong>Modelos Objetivo:</strong> <strong>Rivian EDV</strong> (Las naves espaciales espeluznantes).</p>
      <p><strong>Lo Interesante de Ellos:</strong> Como son de alta tecnología, los conductores los tratan como si fueran invencibles, pero los paneles de la carrocería se doblan como cartón mojado.</p>
    </div>
    <div class="vsa-sec-title">🔍 Problemas Específicos de CDV</div>
    <ul class="vsa-list">
      <li><strong>BORDILLO VS GUARDABARROS NUNCA TERMINA BIEN:</strong> Los guardabarros de los CDV son alérgicos a los bordillos. Si falta un guardabarros, está roto o sujeto con un cincho plástico, <span class="vsa-ground">déjalo fuera de servicio</span>.</li>
      <li><strong>EXPOSICIÓN DE CÁMARAS EXTERIORES:</strong> Debido al casco personalizado, las carcasas de las cámaras sobresalen y se dañan fácilmente. Revisa si los soportes retrovisores externos están agrietados o sueltos.</li>
      <li><strong>FRACTURAS DE FIBRA DE VIDRIO:</strong> Los estribos laterales inferiores de plástico y los parachoques se agrietan si el conductor siquiera <em>mira</em> un bordillo muy fuerte. Revisa debajo de los estribos para asegurarte de que no estén colgando físicamente.</li>
    </ul>
  </div>
</div>`,
    vans: `
<div class="vsa-wrap">
  <div class="vsa-card vans">
    <div class="vsa-sub">Furgonetas de Carga y Step Vans</div>
    <h2 class="vsa-hdr">Furgonetas Estándar y Step Vans</h2>
    <div class="vsa-meta">
      <p><strong>Modelos Objetivo:</strong> <strong>Ford Transit, Ram ProMaster, Mercedes Sprinter, Ford F59 / Freightliner MT45</strong>.</p>
      <p><strong>Lo Interesante de Ellos:</strong> Los caballos de batalla comerciales de la destrucción. Estas unidades aguantan un abuso increíble, se meten en callejones estrechos y cargan un peso estructural masivo.</p>
    </div>
    <div class="vsa-sec-title">🔍 Puntos de Control de Furgonetas de Carga Estándar</div>
    <ul class="vsa-list">
      <li><strong>LOS ESPEJOS RECIBEN UNA PALIZA:</strong> Los espejos laterales estándar sobresalen como asas en una bola de boliche. Busca vidrios rotos, carcasas faltantes o espejos pegados al marco de la puerta con cinta aislante.</li>
      <li><strong>DAÑO EN PUERTAS TRASERAS:</strong> Las puertas traseras de golpe quedan completamente destruidas de abrirse y azotarse 200 veces al día. Si las manijas traseras están rotas, o las puertas <strong>no cierran con seguro ni abren normalmente</strong>, <span class="vsa-ground">déjala fuera de servicio</span>.</li>
    </ul>
    <div class="vsa-sec-title">🔍 Puntos de Control de Step Vans Pesadas</div>
    <ul class="vsa-list">
      <li><strong>LA GUILLOTINA CORREDIZA:</strong> Las puertas de cabina de las Step Van se deslizan horizontalmente dentro de los paneles de la carrocería. Los rieles se estropean con el tiempo. Si una puerta corrediza está atascada, descarrilada o <strong>no abre ni cierra suavemente</strong>, <span class="vsa-ground">déjala fuera de servicio</span>.</li>
      <li><strong>HUNDIENDO LA PARTE INFERIOR:</strong> Debido a cargas de peso extremo, los chasis se deforman. Mira debajo de la camioneta: si el tubo de escape cuelga bajo o todo el camión tiene una inclinación notable estando vacío, no puede volver a la carretera.</li>
      <li><strong>EL PAPELEO DEL DOT:</strong> Las Step Vans son vehículos comerciales regulados por ley. Mira los parachoques y ventanas: si faltan sus <strong>etiquetas específicas de registro DOT o calcomanías de inspección vehicular</strong>, están borradas o vencidas, <span class="vsa-ground">déjala fuera de servicio de inmediato</span>. Incluso si está próxima a vencer, avisa al gerente para que haga seguimiento con el DSP.</li>
    </ul>
  </div>
</div>`,
  },
  fr: {
    general: `
<div class="vsa-wrap">
  <div class="vsa-card">
    <div class="vsa-sub">Ce Qu&rsquo;il Faut Vérifier en Général</div>
    <h2 class="vsa-hdr">🛑 VSA &mdash; Audit de Sécurité des Véhicules</h2>
    <ul class="vsa-list">
      <li><strong>TABLEAU DE BORD :</strong> Tout <strong>voyant d&rsquo;alerte rouge</strong> actif, allumé ou clignotant. Si le tableau de bord ressemble à une soirée rave néon, c&rsquo;est un problème.</li>
      <li><strong>PNEUS :</strong> S&rsquo;ils sont à plat, déformés, laissent apparaître des câbles métalliques, ont un clou (que Juan n&rsquo;a bizarrement pas encore remarqué) ou ont une profondeur de sculpture <strong>inférieure à 2/32&rdquo; (1,6 mm)</strong>, <span class="vsa-ground">immobilisez le véhicule (ground)</span>.</li>
      <li><strong>FUITES DE LIQUIDES :</strong> Flaques actives ou gouttes de <strong>littéralement n&rsquo;importe quel liquide coloré</strong> sous le moteur. Si le fourgon saigne, ce n&rsquo;est pas normal.</li>
      <li><strong>VITRE EN ANGLE MORT :</strong> Toute fissure, étoile ou impact sur le pare-brise situé <strong>directement dans le champ de vision du conducteur</strong>, ou toute fissure <strong>de plus de 1 pouce</strong> ailleurs sur le vitrage.</li>
      <li><strong>CONDUITE À L&rsquo;AVEUGLE :</strong> Une <strong>caméra Netradyne</strong> qui pend, débranchée ou totalement manquante, ou un écran de recul cassé.</li>
      <li><strong>MODE FURTIF :</strong> Phares, feux arrière, clignotants ou éclairages de plaque fissurés, cassés ou non fonctionnels.</li>
    </ul>
  </div>
</div>`,
    cdv: `
<div class="vsa-wrap">
  <div class="vsa-card cdv">
    <div class="vsa-sub">Véhicules de Livraison Personnalisés (CDVs)</div>
    <h2 class="vsa-hdr">Fourgons Personnalisés et Électriques</h2>
    <div class="vsa-meta">
      <p><strong>Modèles Ciblés :</strong> <strong>Rivian EDV</strong> (Les vaisseaux spatiaux flippants).</p>
      <p><strong>Ce Qui Est Intéressant :</strong> Comme ils sont high-tech, les chauffeurs les traitent comme s&rsquo;ils étaient invincibles, mais les panneaux de carrosserie se plient comme du carton mouillé.</p>
    </div>
    <div class="vsa-sec-title">🔍 Problèmes Spécifiques aux CDV</div>
    <ul class="vsa-list">
      <li><strong>TROTTOIR CONTRE BAVETTE NE FINIT JAMAIS BIEN :</strong> Les bavettes de CDV sont allergiques aux trottoirs. Si une bavette est manquante, déchirée ou tenue avec un collier de serrage, <span class="vsa-ground">immobilisez le véhicule</span>.</li>
      <li><strong>EXPOSITION DES CAMÉRAS EXTÉRIEURES :</strong> En raison de la coque sur mesure, les boîtiers de caméra dépassent et s&rsquo;abîment facilement. Vérifiez si les supports de rétroviseurs extérieurs sont fissurés ou desserrés.</li>
      <li><strong>FRACTURES DE FIBRE DE VERRE :</strong> Les marchepieds latéraux inférieurs en plastique et les pare-chocs se fissurent si le chauffeur <em>regarde</em> un trottoir de trop près. Vérifiez sous les marchepieds qu&rsquo;ils ne pendent pas physiquement.</li>
    </ul>
  </div>
</div>`,
    vans: `
<div class="vsa-wrap">
  <div class="vsa-card vans">
    <div class="vsa-sub">Fourgons de Fret et Step Vans</div>
    <h2 class="vsa-hdr">Fourgons Standard et Step Vans</h2>
    <div class="vsa-meta">
      <p><strong>Modèles Ciblés :</strong> <strong>Ford Transit, Ram ProMaster, Mercedes Sprinter, Ford F59 / Freightliner MT45</strong>.</p>
      <p><strong>Ce Qui Est Intéressant :</strong> Les bêtes de somme commerciales de la destruction. Ces engins subissent des abus incroyables, se coincent dans des ruelles étroites et supportent un poids structurel massif.</p>
    </div>
    <div class="vsa-sec-title">🔍 Points de Contrôle des Fourgons Standard</div>
    <ul class="vsa-list">
      <li><strong>LES RÉTROVISEURS EN PRENNENT UN COUP :</strong> Les rétroviseurs latéraux standard dépassent comme des poignées sur une boule de bowling. Recherchez des miroirs brisés, des coques manquantes ou des rétroviseurs scotchés au cadre de porte avec du ruban isolant.</li>
      <li><strong>DÉGÂTS AUX PORTES ARRIÈRE :</strong> Les portes battantes arrière sont complètement détruites à force d&rsquo;être ouvertes à la volée et claquées 200 fois par jour. Si les poignées arrière sont cassées, ou si les portes <strong>ne se verrouillent pas ou ne s&rsquo;ouvrent pas normalement</strong>, <span class="vsa-ground">immobilisez le véhicule</span>.</li>
    </ul>
    <div class="vsa-sec-title">🔍 Points de Contrôle des Step Vans Lourds</div>
    <ul class="vsa-list">
      <li><strong>LA GUILLOTINE COULISSANTE :</strong> Les portes de cabine des Step Vans coulissent horizontalement dans les panneaux de carrosserie. Les rails s&rsquo;abîment avec le temps. Si une porte coulissante est bloquée, déraillée ou <strong>refuse de s&rsquo;ouvrir et de se fermer en douceur</strong>, <span class="vsa-ground">immobilisez le véhicule</span>.</li>
      <li><strong>AFFAISSEMENT DU CHÂSSIS :</strong> En raison de charges extrêmes, les châssis se déforment. Regardez sous le fourgon : si le tuyau d&rsquo;échappement pend bas ou si tout le camion penche visiblement à vide, il ne peut pas reprendre la route.</li>
      <li><strong>LES DOCUMENTS DOT :</strong> Les Step Vans sont des véhicules commerciaux réglementés par la loi. Regardez les pare-chocs et les vitres : si leurs <strong>vignettes d&rsquo;enregistrement DOT ou autocollants d&rsquo;inspection</strong> sont manquants, illisibles ou expirés, <span class="vsa-ground">immobilisez immédiatement le véhicule</span>. Même s&rsquo;ils arrivent bientôt à expiration, prévenez le responsable pour qu&rsquo;il fasse le suivi avec le DSP.</li>
    </ul>
  </div>
</div>`,
  },
  ht: {
    general: `
<div class="vsa-wrap">
  <div class="vsa-card">
    <div class="vsa-sub">Kisa Pou Chèche an Jeneral</div>
    <h2 class="vsa-hdr">🛑 VSA &mdash; Enspeksyon Sekirite Machin</h2>
    <ul class="vsa-list">
      <li><strong>TABLO BÒ:</strong> Nenpòt <strong>Limyè Avètisman Wouj</strong> ki limen oswa k ap flache. Si tablo bò a sanble ak yon fèt neyon, sa se yon pwoblèm.</li>
      <li><strong>KAWOTCHOU (TIRES):</strong> Si yo plat, gonfle, montre fil metal deyò, gen yon klou ladan yo (ke Juan poko remake), oswa pwofondè kawotchou a <strong>anba 2/32&rdquo; (1.6mm)</strong>, <span class="vsa-ground">mete l atè (ground)</span>.</li>
      <li><strong>FWIT LIKID:</strong> Ti flak dlo aktif oswa gout <strong>nenpòt likid ki gen koulè</strong> anba zòn motè a. Si van an ap senyen, li pa anfòm.</li>
      <li><strong>VIT NAN PÒT AVÈG:</strong> Nenpòt fant, etwal, oswa mak enpak sou vit devan an ki <strong>dirèkteman nan liy vizyon chofè a</strong>, oswa nenpòt fant <strong>pi gwo pase 1 pous</strong> nenpòt lòt kote sou vit la.</li>
      <li><strong>KONDI AVÈG:</strong> Yon <strong>kamera Netradyne</strong> k ap pandye, dekonekte, oswa ki manke nèt, oswa yon ekran bak ki kase.</li>
      <li><strong>MÒD KACHÈT:</strong> Limyè devan, limyè dèyè, siyal vire, oswa anpoul plak ki fann, kraze, oswa ki pa mache.</li>
    </ul>
  </div>
</div>`,
    cdv: `
<div class="vsa-wrap">
  <div class="vsa-card cdv">
    <div class="vsa-sub">Machin Livrezon Pèsonalize (CDVs)</div>
    <h2 class="vsa-hdr">Van Pèsonalize ak Elektrik</h2>
    <div class="vsa-meta">
      <p><strong>Modèl Sible:</strong> <strong>Rivian EDV</strong> (Veso espasyal dwòl yo).</p>
      <p><strong>Sa Ki Enteresan Sou Yo:</strong> Paske yo gen gwo teknoloji, chofè yo trete yo tankou yo pa ka kraze, men panno kò yo pliye tankou katon mouye.</p>
    </div>
    <div class="vsa-sec-title">🔍 Pwoblèm Espesifik CDV</div>
    <ul class="vsa-list">
      <li><strong>TWOTWA CONTRE PARBOU PA JANM FINI BYEN:</strong> Parbou CDV yo alèjik ak twotwa. Si yon parbou manke, chire, oswa kenbe ak yon zip tie, <span class="vsa-ground">mete l atè (ground)</span>.</li>
      <li><strong>EKPOZISYON KAMERA DEYÒ:</strong> Poutèt kò pèsonalize a, bwat kamera yo soti deyò epi yo domaje fasil. Tcheke si sipò retwovizè deyò yo fann oswa ap tranble.</li>
      <li><strong>FRAKTI FIB VÈ:</strong> Machpye plastik anba yo ak chok yo fann si yon chofè menm <em>gade</em> yon twotwa twò di. Tcheke anba machpye yo pou asire yo pa ap pandye fizikman.</li>
    </ul>
  </div>
</div>`,
    vans: `
<div class="vsa-wrap">
  <div class="vsa-card vans">
    <div class="vsa-sub">Van Kago ak Step Vans</div>
    <h2 class="vsa-hdr">Van Estanda ak Step Vans</h2>
    <div class="vsa-meta">
      <p><strong>Modèl Sible:</strong> <strong>Ford Transit, Ram ProMaster, Mercedes Sprinter, Ford F59 / Freightliner MT45</strong>.</p>
      <p><strong>Sa Ki Enteresan Sou Yo:</strong> Gwo chwal travay komèsyal destriksyon yo. Machin sa yo pran anpil abi, yo antre nan ti ri etwat, epi yo pote yon gwo pwa estriktirèl.</p>
    </div>
    <div class="vsa-sec-title">🔍 Pwen Kontwòl Van Kago Estanda</div>
    <ul class="vsa-list">
      <li><strong>MIWA YO PRAN GWO KOU:</strong> Miwa bò van estanda yo soti deyò tankou manch sou yon boul bowling. Chèche vit miwa ki kraze, bwat ki manke, oswa miwa ki kole ak tep elektrik sou ankadreman pòt la.</li>
      <li><strong>DOMAJ PÒT DÈYÈ:</strong> Pòt dèyè yo kraze nèt fòs yo louvri yo epi frape yo 200 fwa pa jou. Si manch pòt dèyè yo kase, ou pòt yo <strong>pa fèmen ak kle oswa louvri nòmalman</strong>, <span class="vsa-ground">mete l atè (ground)</span>.</li>
    </ul>
    <div class="vsa-sec-title">🔍 Pwen Kontwòl Gwo Step Van</div>
    <ul class="vsa-list">
      <li><strong>GIYOTIN K AP GLISE A:</strong> Pòt kabin Step Van yo glise orizontalman nan panno kò yo. Ray yo gate avèk tan. Si yon pòt glisman bloke, soti nan ray, oswa <strong>refize louvri epi fèmen dousman</strong>, <span class="vsa-ground">mete l atè (ground)</span>.</li>
      <li><strong>ANBA MACHIN NAN K AP PANCHE:</strong> Poutèt chay pwa ekstrèm, chasi yo defòme. Gade anba van an&mdash;si tiyo echapman an ap pandye ba oswa tout kamyon an gen yon panche vizib pandan l vid, li pa ka retounen sou wout la.</li>
      <li><strong>PAPYE DOT YO:</strong> Step Van yo se machin komèsyal lalwa reglemante. Gade chok yo ak fenèt yo&mdash;si <strong>etikèt anrejistreman DOT espesifik yo oswa otokolan enspeksyon machin yo</strong> manke, efase, oswa ekspire, <span class="vsa-ground">mete l atè (ground) imedyatman</span>. Menm si li prèske ekspire, fè manadjè a konnen pou yo ka fè swivi ak DSP a.</li>
    </ul>
  </div>
</div>`,
  },
  hi: {
    general: `
<div class="vsa-wrap">
  <div class="vsa-card">
    <div class="vsa-sub">सामान्य रूप से क्या देखना है</div>
    <h2 class="vsa-hdr">🛑 VSA &mdash; वाहन सुरक्षा ऑडिट</h2>
    <ul class="vsa-list">
      <li><strong>डैशबोर्ड:</strong> कोई भी सक्रिय, चमकती या ब्लिंक करती <strong>लाल चेतावनी लाइट (Red Warning Lights)</strong>। यदि डैशबोर्ड नियॉन रेव पार्टी जैसा दिख रहा है, तो यह एक समस्या है।</li>
      <li><strong>टायर:</strong> यदि वे पिचके हैं, फूले हुए हैं, धातु के तार दिख रहे हैं, उनमें कील लगी है (जिस पर जुआन ने किसी तरह अभी तक ध्यान नहीं दिया है), या ट्रेड की गहराई <strong>2/32&rdquo; (1.6mm) से कम</strong> है, तो <span class="vsa-ground">इसे ग्राउंड करें</span>।</li>
      <li><strong>तरल पदार्थ का रिसाव:</strong> इंजन क्षेत्र के नीचे <strong>किसी भी रंगीन तरल पदार्थ</strong> के सक्रिय पोखर या टपकना। यदि वैन से रिसाव हो रहा है, तो यह ठीक नहीं है।</li>
      <li><strong>ब्लाइंड स्पॉट ग्लास:</strong> विंडशील्ड में कोई भी दरार, स्टारबर्स्ट या बुल्सआई जो <strong>सीधे ड्राइवर की नज़र की रेखा में</strong> हो, या शीशे पर कहीं और <strong>1 इंच से बड़ी</strong> कोई भी दरार।</li>
      <li><strong>अंधी ड्राइविंग (DRIVING BLIND):</strong> लटकता हुआ, डिस्कनेक्ट या पूरी तरह से गायब <strong>Netradyne कैमरा</strong> या टूटा हुआ बैकअप मॉनिटर।</li>
      <li><strong>स्टील्थ मोड:</strong> फटी, टूटी हुई या काम न करने वाली हेडलाइट्स, टेललाइट्स, टर्न सिग्नल या लाइसेंस प्लेट बल्ब।</li>
    </ul>
  </div>
</div>`,
    cdv: `
<div class="vsa-wrap">
  <div class="vsa-card cdv">
    <div class="vsa-sub">कस्टम डिलीवरी वाहन (CDVs)</div>
    <h2 class="vsa-hdr">कस्टम और इलेक्ट्रिक वैन</h2>
    <div class="vsa-meta">
      <p><strong>लक्ष्य मॉडल:</strong> <strong>Rivian EDV</strong> (अजीब स्पेसशिप जैसी गाड़ियाँ)।</p>
      <p><strong>इनके बारे में क्या खास है:</strong> क्योंकि ये हाई-टेक हैं, ड्राइवर इनके साथ ऐसा व्यवहार करते हैं जैसे ये अजेय हों, लेकिन बॉडी पैनल गीले कार्डबोर्ड की तरह मुड़ जाते हैं।</p>
    </div>
    <div class="vsa-sec-title">🔍 विशिष्ट CDV समस्याएँ</div>
    <ul class="vsa-list">
      <li><strong>कर्ब बनाम मडफ्लैप कभी अच्छा नहीं होता:</strong> CDV के मडफ्लैप को कर्ब से एलर्जी है। यदि मडफ्लैप गायब है, फटा हुआ है या ज़िप टाई से बंधा है, तो <span class="vsa-ground">इसे ग्राउंड करें</span>।</li>
      <li><strong>बाहरी कैमरे का खुलापन:</strong> कस्टम बॉडी के कारण, कैमरा हाउसिंग बाहर निकली रहती हैं और आसानी से क्षतिग्रस्त हो जाती हैं। जाँचें कि क्या बाहरी रियरव्यू माउंट टूटे हुए हैं या ढीले होकर खड़खड़ा रहे हैं।</li>
      <li><strong>फाइबरग्लास फ्रैक्चर:</strong> निचले प्लास्टिक साइड स्टेप्स और बंपर तब भी चटक जाते हैं जब ड्राइवर कर्ब की ओर ज़रा सा <em>देख</em> भी ले। स्टेप्स के नीचे जाँच करें कि वे भौतिक रूप से लटक तो नहीं रहे हैं।</li>
    </ul>
  </div>
</div>`,
    vans: `
<div class="vsa-wrap">
  <div class="vsa-card vans">
    <div class="vsa-sub">कार्गो और स्टेप वैन</div>
    <h2 class="vsa-hdr">स्टैंडर्ड और स्टेप वैन</h2>
    <div class="vsa-meta">
      <p><strong>लक्ष्य मॉडल:</strong> <strong>Ford Transit, Ram ProMaster, Mercedes Sprinter, Ford F59 / Freightliner MT45</strong>।</p>
      <p><strong>इनके बारे में क्या खास है:</strong> तबाही के व्यावसायिक वर्कहॉर्स। ये गाड़ियाँ बेहिसाब मार झेलती हैं, संकरी गलियों में फँस जाती हैं, और भारी संरचनात्मक भार उठाती हैं।</p>
    </div>
    <div class="vsa-sec-title">🔍 मानक कार्गो वैन जाँच बिंदु</div>
    <ul class="vsa-list">
      <li><strong>शीशों की खूब पिटाई होती है:</strong> मानक वैन के साइड मिरर बॉलिंग बॉल के हैंडल की तरह बाहर निकले रहते हैं। टूटे हुए शीशे, गायब हाउसिंग या बिजली के टेप से दरवाज़े के फ्रेम पर चिपकाए गए शीशों की जाँच करें।</li>
      <li><strong>पिछले दरवाज़े की क्षति:</strong> दिन में 200 बार झटके से खोलने और पटकने के कारण पीछे के दरवाज़े पूरी तरह बर्बाद हो जाते हैं। यदि पिछले दरवाज़े के हैंडल टूटे हुए हैं, या दरवाज़े <strong>सामान्य रूप से लॉक या खुलते नहीं हैं</strong>, तो <span class="vsa-ground">इसे ग्राउंड करें</span>।</li>
    </ul>
    <div class="vsa-sec-title">🔍 हैवी स्टेप वैन जाँच बिंदु</div>
    <ul class="vsa-list">
      <li><strong>स्लाइडिंग गिलोटिन:</strong> स्टेप वैन के कैब दरवाज़े बॉडी पैनल के अंदर क्षैतिज रूप से स्लाइड करते हैं। समय के साथ ट्रैक खराब हो जाते हैं। यदि स्लाइडिंग दरवाज़ा जाम है, पटरी से उतरा है, या <strong>सुचारू रूप से खुलने और बंद होने से मना करता है</strong>, तो <span class="vsa-ground">इसे ग्राउंड करें</span>।</li>
      <li><strong>अंडरबॉडी सैग (नीचे से झुकना):</strong> अत्यधिक वजन के कारण फ्रेम मुड़ जाते हैं। वैन के नीचे देखें&mdash;यदि एग्जॉस्ट पाइप नीचे लटक रहा है या खाली खड़े होने पर पूरा ट्रक एक तरफ झुका हुआ दिखता है, तो यह वापस सड़क पर नहीं जा सकता।</li>
      <li><strong>DOT कागज़ी कार्रवाई:</strong> स्टेप वैन कानूनी रूप से विनियमित व्यावसायिक वाहन हैं। बंपर और खिड़कियों पर देखें&mdash;यदि उनके विशिष्ट <strong>DOT पंजीकरण टैग या वाहन निरीक्षण स्टिकर</strong> गायब हैं, खराब हो गए हैं या समाप्त (expired) हो गए हैं, तो <span class="vsa-ground">इसे तुरंत ग्राउंड करें</span>। भले ही यह समाप्त होने के करीब हो, मैनेजर को सूचित करें ताकि वे DSP के साथ फॉलो-अप कर सकें।</li>
    </ul>
  </div>
</div>`,
  },
  ur: {
    general: `
<div class="vsa-wrap" dir="rtl">
  <div class="vsa-card">
    <div class="vsa-sub">عمومی طور پر کیا دیکھنا ہے</div>
    <h2 class="vsa-hdr">🛑 VSA &mdash; وہیکل سیفٹی آڈٹ</h2>
    <ul class="vsa-list">
      <li><strong>ڈیش بورڈ:</strong> کوئی بھی فعال، چمکتی یا بلنک کرتی <strong>سرخ وارننگ لائٹس (Red Warning Lights)</strong>۔ اگر ڈیش بورڈ نیون ریو پارٹی جیسا لگ رہا ہے، تو یہ ایک مسئلہ ہے۔</li>
      <li><strong>ٹائر:</strong> اگر وہ پچکے ہوئے ہیں، پھولے ہوئے ہیں، دھاتی تار نظر آ رہے ہیں، ان میں کیل لگی ہے (جس پر جوآن نے کسی طرح ابھی تک توجہ نہیں دی)، یا ٹریڈ کی گہرائی <strong>2/32&rdquo; (1.6mm) سے کم</strong> ہے، تو <span class="vsa-ground">اسے گراؤنڈ کریں</span>۔</li>
      <li><strong>مائع کا اخراج:</strong> انجن کے حصے کے نیچے <strong>کسی بھی رنگین مائع</strong> کے فعال جوہڑ یا ٹپکنا۔ اگر وین سے رساؤ ہو رہا ہے، تو یہ ٹھیک نہیں ہے۔</li>
      <li><strong>بلائنڈ اسپاٹ گلاس:</strong> ونڈ شیلڈ میں کوئی بھی دراڑ، اسٹار برسٹ یا بلز آئی جو <strong>براہ راست ڈرائیور کی نظر کی سیدھ میں</strong> ہو، یا شیشے پر کہیں اور <strong>1 انچ سے بڑی</strong> کوئی بھی دراڑ۔</li>
      <li><strong>اندھی ڈرائیونگ:</strong> لٹکتا ہوا، منقطع یا مکمل طور پر غائب <strong>Netradyne کیمرہ</strong> یا ٹوٹا ہوا بیک اپ مانیٹر۔</li>
      <li><strong>اسٹیلتھ موڈ:</strong> پھٹی، ٹوٹی ہوئی یا کام نہ کرنے والی ہیڈ لائٹس، ٹیل لائٹس، ٹرن سگنلز یا لائسنس پلیٹ بلب۔</li>
    </ul>
  </div>
</div>`,
    cdv: `
<div class="vsa-wrap" dir="rtl">
  <div class="vsa-card cdv">
    <div class="vsa-sub">کسٹم ڈیلیوری وہیکلز (CDVs)</div>
    <h2 class="vsa-hdr">کسٹم اور الیکٹرک وینز</h2>
    <div class="vsa-meta">
      <p><strong>ہدف ماڈلز:</strong> <strong>Rivian EDV</strong> (عجیب خلائی جہاز جیسی گاڑیاں)۔</p>
      <p><strong>ان کے بارے میں کیا دلچسپ ہے:</strong> چونکہ یہ ہائی ٹیک ہیں، ڈرائیور ان کے ساتھ ایسا سلوک کرتے ہیں جیسے یہ ناقابل تسخیر ہوں، لیکن باڈی پینلز گیلے گتے کی طرح مڑ جاتے ہیں۔</p>
    </div>
    <div class="vsa-sec-title">🔍 مخصوص CDV مسائل</div>
    <ul class="vsa-list">
      <li><strong>کرب بمقابلہ مڈ فلیپ کبھی اچھا نہیں ہوتا:</strong> CDV کے مڈ فلیپس کو کرب سے الرجی ہے۔ اگر مڈ فلیپ غائب ہے، پھٹا ہوا ہے یا زپ ٹائی سے بندھا ہے، تو <span class="vsa-ground">اسے گراؤنڈ کریں</span>۔</li>
      <li><strong>بیرونی کیمرے کا کھلا پن:</strong> کسٹم باڈی کی وجہ سے کیمرہ ہاؤسنگ باہر نکلی رہتی ہیں اور آسانی سے خراب ہو جاتی ہیں۔ چیک کریں کہ آیا بیرونی ریئر ویو ماؤنٹس ٹوٹے ہوئے ہیں یا ڈھیلے ہو کر کھڑکھڑا رہے ہیں۔</li>
      <li><strong>فائبر گلاس فریکچرز:</strong> نچلے پلاسٹک سائیڈ اسٹیپس اور بمپر تب بھی چٹخ جاتے ہیں جب ڈرائیور کرب کی طرف ذرا سا <em>دیکھ</em> بھی لے۔ اسٹیپس کے نیچے چیک کریں کہ وہ جسمانی طور پر لٹک تو نہیں رہے ہیں۔</li>
    </ul>
  </div>
</div>`,
    vans: `
<div class="vsa-wrap" dir="rtl">
  <div class="vsa-card vans">
    <div class="vsa-sub">کارگو اور اسٹیپ وینز</div>
    <h2 class="vsa-hdr">اسٹینڈرڈ اور اسٹیپ وینز</h2>
    <div class="vsa-meta">
      <p><strong>ہدف ماڈلز:</strong> <strong>Ford Transit, Ram ProMaster, Mercedes Sprinter, Ford F59 / Freightliner MT45</strong>۔</p>
      <p><strong>ان کے بارے میں کیا دلچسپ ہے:</strong> تباہی کے تجارتی ورک ہارسز۔ یہ گاڑیاں بے حساب مار جھیلتی ہیں، تنگ گلیوں میں پھنس جاتی ہیں، اور بھاری ساختی وزن اٹھاتی ہیں۔</p>
    </div>
    <div class="vsa-sec-title">🔍 معیاری کارگو وین چیک پوائنٹس</div>
    <ul class="vsa-list">
      <li><strong>شیشوں کی خوب پٹائی ہوتی ہے:</strong> معیاری وین کے سائیڈ مررز باؤلنگ بال کے ہینڈلز کی طرح باہر نکلے رہتے ہیں۔ ٹوٹے ہوئے شیشے، غائب ہاؤسنگ یا بجلی کے ٹیپ سے دروازے کے فریم پر چپکائے گئے شیشوں کی جانچ کریں۔</li>
      <li><strong>پچھلے دروازے کا نقصان:</strong> دن میں 200 بار جھٹکے سے کھولنے اور پٹخنے کی وجہ سے پچھلے دروازے مکمل طور پر تباہ ہو جاتے ہیں۔ اگر پچھلے دروازے کے ہینڈل ٹوٹے ہوئے ہیں، یا دروازے <strong>عام طور پر لاک یا کھلتے نہیں ہیں</strong>، تو <span class="vsa-ground">اسے گراؤنڈ کریں</span>۔</li>
    </ul>
    <div class="vsa-sec-title">🔍 ہیوی اسٹیپ وین چیک پوائنٹس</div>
    <ul class="vsa-list">
      <li><strong>سلائیڈنگ گلوٹین:</strong> اسٹیپ وین کے کیب دروازے باڈی پینلز کے اندر افقی طور پر سلائیڈ کرتے ہیں۔ وقت کے ساتھ ٹریکس خراب ہو جاتے ہیں۔ اگر سلائیڈنگ دروازہ جام ہے، پٹری سے اترا ہے، یا <strong>ہموار طریقے سے کھلنے اور بند ہونے سے انکار کرتا ہے</strong>، تو <span class="vsa-ground">اسے گراؤنڈ کریں</span>۔</li>
      <li><strong>انڈر باڈی سیگ (نیچے سے جھکنا):</strong> انتہائی وزن کے باعث فریم مڑ جاتے ہیں۔ وین کے نیچے دیکھیں&mdash;اگر ایگزاسٹ پائپ نیچے لٹک رہا ہے یا خالی کھڑے ہونے پر پورا ٹرک ایک طرف جھکا ہوا نظر آتا ہے، تو یہ واپس سڑک پر نہیں جا سکتا۔</li>
      <li><strong>DOT کاغذی کارروائی:</strong> اسٹیپ وینز قانونی طور پر منظم تجارتی گاڑیاں ہیں۔ بمپرز اور کھڑکیوں پر دیکھیں&mdash;اگر ان کے مخصوص <strong>DOT رجسٹریشن ٹیگز یا گاڑی کے معائنہ کے اسٹیکرز</strong> غائب ہیں، خراب ہو گئے ہیں یا زائد المیعاد (expired) ہو گئے ہیں، تو <span class="vsa-ground">اسے فوری طور پر گراؤنڈ کریں</span>۔ چاہے یہ زائد المیعاد ہونے کے قریب ہو، مینیجر کو مطلع کریں تاکہ وہ DSP کے ساتھ فالو اپ کر سکیں۔</li>
    </ul>
  </div>
</div>`,
  },
};

export function getVehicleAuditGuideHtml(
  lang: LangCode,
  category: AuditCategoryId = 'general'
): string {
  const langSet = AUDIT_HTML_BY_LANG[lang] || AUDIT_HTML_BY_LANG.en;
  return `${AUDIT_STYLES}${langSet[category] || langSet.general}`;
}