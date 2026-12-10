import type { LangCode } from '../types/app';

export const layout: Record<LangCode, string> = {
  en: `<style>
.db-layout-wrap, .db-layout-wrap * {
  box-sizing: border-box;
}
.db-layout-wrap {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: #f3f4f6;
  width: 100%;
  max-width: 100%;
  padding: 2px;
}
details.db-layout-main {
  background-color: #18181b;
  border: 1px solid #3f3f46;
  border-left: 4px solid #00e676;
  border-radius: 10px;
  overflow: hidden;
}
details.db-layout-main[open] {
  border-color: #00e676;
}
details.db-layout-main > summary {
  list-style: none;
  cursor: pointer;
  background-color: #18181b;
  padding: 12px 14px;
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  user-select: none;
  -webkit-user-select: none;
}
details.db-layout-main > summary::-webkit-details-marker {
  display: none;
}
details.db-layout-main > summary::after {
  content: '▼';
  font-size: 12px;
  color: #ffcc00;
  text-shadow: 0 1px 2px #000000;
  transition: transform 0.2s ease;
  flex-shrink: 0;
}
details.db-layout-main[open] > summary::after {
  transform: rotate(180deg);
}
.db-rainbow-title {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0 5px;
  text-shadow: -1px -1px 0 #000000, 1px -1px 0 #000000, -1px 1px 0 #000000, 1px 1px 0 #000000, 0 2px 3px rgba(0, 0, 0, 0.9);
}
.c-grn { color: #00e676; }
.c-blu { color: #38bdf8; }
.c-yel { color: #ffcc00; }
.c-pur { color: #ba68c8; }
.c-org { color: #ff9900; }

.db-layout-body {
  padding: 10px 10px 24px;
  border-top: 1px solid #27272a;
  background-color: #121215;
  line-height: 1.4;
}
/* Quick Jump Navigation Bar */
.db-layout-body .quick-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  gap: 8px;
  overflow-x: auto;
  background: rgba(22, 25, 29, 0.92);
  backdrop-filter: blur(8px);
  padding: 8px 4px;
  margin-bottom: 14px;
  border-bottom: 1px solid #363c45;
  scrollbar-width: none;
}
.db-layout-body .quick-nav::-webkit-scrollbar {
  display: none;
}
.db-layout-body .quick-nav a {
  flex: 0 0 auto;
  text-decoration: none;
  color: #f3f4f6;
  background-color: #22262c;
  border: 1px solid #363c45;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  transition: border-color 0.2s, background-color 0.2s;
}
.db-layout-body .quick-nav a:active {
  border-color: #ff9900;
  background-color: #2d333b;
}
/* Main Container */
.db-layout-body .feed {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 680px;
  margin: 0 auto;
}
/* Section Card */
.db-layout-body .guide-card {
  background-color: #22262c;
  border: 1px solid #363c45;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  scroll-margin-top: 56px;
}
.db-layout-body .card-header {
  padding: 12px 14px;
  border-bottom: 1px solid #363c45;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.db-layout-body .card-title {
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: #f3f4f6;
  margin: 0;
}
.db-layout-body .card-subtitle {
  display: block;
  font-size: 0.78rem;
  font-weight: 500;
  color: #ff9900;
  margin-top: 2px;
}
/* Image Wrapper */
.db-layout-body .img-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  background-color: #1b1f24;
}
.db-layout-body .img-container img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
  border: 1px solid #2e343d;
}
/* Section 4: Station Functions Flow Diagram */
.db-layout-body .flow-container {
  padding: 12px;
  background-color: #1b1f24;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.db-layout-body .step-box {
  background-color: #242931;
  border: 1px solid #383f4a;
  border-left-width: 5px;
  border-radius: 10px;
  padding: 12px 13px;
}
.db-layout-body .step-receive { border-left-color: #a855f7; }
.db-layout-body .step-induct  { border-left-color: #ff9900; }
.db-layout-body .step-stow    { border-left-color: #22c55e; }
.db-layout-body .step-stage   { border-left-color: #38bdf8; }
.db-layout-body .step-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.db-layout-body .step-badge {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 6px;
  text-transform: uppercase;
  color: #111827;
}
.db-layout-body .badge-receive { background-color: #d8b4fe; }
.db-layout-body .badge-induct  { background-color: #fdba74; }
.db-layout-body .badge-stow    { background-color: #86efac; }
.db-layout-body .badge-stage   { background-color: #7dd3fc; }
.db-layout-body .step-heading {
  font-size: 0.92rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}
.db-layout-body .step-text {
  font-size: 0.84rem;
  color: #d1d5db;
  margin: 0 0 6px 0;
}
.db-layout-body .step-text:last-child {
  margin-bottom: 0;
}
.db-layout-body .callout-warning {
  margin-top: 8px;
  padding: 8px 10px;
  background-color: rgba(239, 68, 68, 0.14);
  border: 1px solid rgba(239, 68, 68, 0.45);
  border-radius: 7px;
  font-size: 0.8rem;
  color: #fecaca;
}
.db-layout-body .callout-warning strong {
  color: #fca5a5;
}
.db-layout-body .induct-split {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
}
.db-layout-body .loc-pill-box {
  background-color: #1b1f24;
  border: 1px solid #363c45;
  border-radius: 8px;
  padding: 9px 10px;
  font-size: 0.82rem;
  color: #e5e7eb;
}
.db-layout-body .loc-tag {
  display: inline-block;
  font-family: monospace;
  font-weight: 700;
  font-size: 0.78rem;
  padding: 1px 6px;
  border-radius: 4px;
  margin-right: 4px;
}
.db-layout-body .tag-url1 {
  background-color: rgba(168, 85, 247, 0.22);
  color: #e9d5ff;
  border: 1px solid rgba(168, 85, 247, 0.5);
}
.db-layout-body .tag-drs1 {
  background-color: rgba(255, 153, 0, 0.2);
  color: #fed7aa;
  border: 1px solid rgba(255, 153, 0, 0.5);
}
.db-layout-body .flow-arrow {
  text-align: center;
  color: #9ca3af;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1;
}
</style>

<div class="db-layout-wrap">
  <details class="db-layout-main" name="debrief-sec-acc">
    <summary>
      <span class="db-rainbow-title">
        <span class="c-grn">🗺️</span>
        <span class="c-yel">LAYOUT</span>
        <span class="c-blu">&amp;</span>
        <span class="c-pur">EXPLANATIONS</span>
      </span>
    </summary>
    <div class="db-layout-body">
      <nav class="quick-nav" aria-label="Section navigation">
        <a href="#debrief-layout">1. Debrief Layout</a>
        <a href="#debrief-legend">2. Color &amp; Sorting Guide</a>
        <a href="#package-journey">3. Order to Delivery</a>
        <a href="#station-roles">4. Station Functions</a>
      </nav>

      <main class="feed">
        <section id="debrief-layout" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">DEBRIEF LAYOUT</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795877169/debrief_gemini.jpg"
              alt="Debrief Layout showing Problem Solve and Re-Induct carts"
              loading="lazy"
            />
          </div>
        </section>

        <section id="debrief-legend" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">DEBRIEF COLOR SYSTEM &amp; SORTING GUIDE</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795879054/debrief_legend.jpg"
              alt="Debrief Color System and Sorting Guide legend"
              loading="lazy"
            />
          </div>
        </section>

        <section id="package-journey" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">FROM ORDER TO DELIVERY &amp; THE ROLE WE PLAY</h2>
              <span class="card-subtitle">(A Quick Summary)</span>
            </div>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875837/package_journey.jpg"
              alt="Cartoon map of a package journey from order to doorstep delivery with You Are Here marker at Delivery Station"
              loading="lazy"
            />
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875851/package_journey_legend.jpg"
              alt="Package Journey Legend explaining each step from Order to RTS"
              loading="lazy"
            />
          </div>
        </section>

        <section id="station-roles" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">INSIDE THE STATION: HOW EACH FUNCTION WORKS</h2>
              <span class="card-subtitle">Receive vs. Induct, Stow &amp; Pick &amp; Stage</span>
            </div>
          </div>
          <div class="flow-container">
            <div class="step-box step-receive">
              <div class="step-top">
                <span class="step-badge badge-receive">Step 1</span>
                <h3 class="step-heading">RECEIVE (Custody &amp; Cycle Reset)</h3>
              </div>
              <p class="step-text">
                <strong>Role in the Journey:</strong> Claims physical and virtual custody of a package into the building—or pulls a package off a previous shift's manifest onto the current cycle.
              </p>
              <div class="callout-warning">
                <strong>RECEIVE &ne; INDUCT:</strong> Receive is its own separate scanner function. Use Receive to wipe stale status data before inducting carryover packages into a new sort, or anytime a returning package throws an <strong>AMZL / "cannot be inducted"</strong> error.
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-induct">
              <div class="step-top">
                <span class="step-badge badge-induct">Step 2</span>
                <h3 class="step-heading">INDUCT (Sort Registration &amp; SAL Label)</h3>
              </div>
              <p class="step-text">
                <strong>Role in the Journey:</strong> Scans the package into the active sortation plan, links its dimensions/weight, and prints the <strong>SAL (Sort Assist Label)</strong> showing where it belongs.
              </p>
              <div class="induct-split">
                <div class="loc-pill-box">
                  <span class="loc-tag tag-url1">INDUCT: URL1</span>
                  <strong>RTS Return Induct Location:</strong> Used when inducting packages coming back off the road into RTS. It acts like accepting returns back into the building's sort flow—<em>still strictly under the <strong>Induct</strong> function, not Receive.</em> No prior Receive scan is needed here unless the package comes up <strong>AMZL / cannot be inducted</strong> (then Receive it first to clear the status, and induct again).
                </div>
                <div class="loc-pill-box">
                  <span class="loc-tag tag-drs1">INDUCT: DRS1</span>
                  <strong>Crash Sort Induct Location:</strong> Used when inducting packages for an ad-hoc <strong>Crash Sort</strong> so the system generates fresh routes and SAL labels for <strong>Amazon Flex</strong> drivers. <em>(Receive carryover/returned packages first before inducting under DRS1 so stale route data doesn't trigger errors).</em>
                </div>
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stow">
              <div class="step-top">
                <span class="step-badge badge-stow">Step 3</span>
                <h3 class="step-heading">STOW (Physical-to-Virtual Bag Mapping)</h3>
              </div>
              <p class="step-text">
                <strong>Role in the Journey:</strong> Places the package into its assigned route bag or oversize (OV) rack and scans the container QR code. This builds a digital twin of the physical bag so all stowed packages automatically attach to the driver's route at load-out.
              </p>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stage">
              <div class="step-top">
                <span class="step-badge badge-stage">Step 4</span>
                <h3 class="step-heading">PICK &amp; STAGE (Route Consolidation)</h3>
              </div>
              <p class="step-text">
                <strong>Role in the Journey:</strong> Pulls completed route bags and OVs onto pick carts and maps them to launchpad staging lanes—grouping individual containers into complete routes for fast DSP and Flex driver load-out.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </details>
</div>`,

  es: `
<div class="db-layout-wrap">
  <details class="db-layout-main" name="debrief-sec-acc">
    <summary>
      <span class="db-rainbow-title">
        <span class="c-grn">🗺️</span>
        <span class="c-yel">DISTRIBUCI&Oacute;N</span>
        <span class="c-blu">Y</span>
        <span class="c-pur">EXPLICACIONES</span>
      </span>
    </summary>
    <div class="db-layout-body">
      <nav class="quick-nav" aria-label="Navegaci&oacute;n de secciones">
        <a href="#debrief-layout">1. Distribuci&oacute;n de Debrief</a>
        <a href="#debrief-legend">2. Gu&iacute;a de Colores y Clasificaci&oacute;n</a>
        <a href="#package-journey">3. Del Pedido a la Entrega</a>
        <a href="#station-roles">4. Funciones de la Estaci&oacute;n</a>
      </nav>

      <main class="feed">
        <section id="debrief-layout" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">DISTRIBUCI&Oacute;N DE DEBRIEF</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795877169/debrief_gemini.jpg"
              alt="Distribuci&oacute;n de Debrief mostrando los carritos de Problem Solve y Re-Induct"
              loading="lazy"
            />
          </div>
        </section>

        <section id="debrief-legend" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">SISTEMA DE COLORES Y GU&Iacute;A DE CLASIFICACI&Oacute;N</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795879054/debrief_legend.jpg"
              alt="Leyenda del sistema de colores y gu&iacute;a de clasificaci&oacute;n de Debrief"
              loading="lazy"
            />
          </div>
        </section>

        <section id="package-journey" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">DEL PEDIDO A LA ENTREGA Y NUESTRO PAPEL</h2>
              <span class="card-subtitle">(Resumen r&aacute;pido)</span>
            </div>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875837/package_journey.jpg"
              alt="Mapa ilustrado del recorrido de un paquete desde el pedido hasta la entrega con marcador Est&aacute;s Aqu&iacute; en la estaci&oacute;n de entrega"
              loading="lazy"
            />
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875851/package_journey_legend.jpg"
              alt="Leyenda del recorrido del paquete explicando cada paso desde Pedido hasta RTS"
              loading="lazy"
            />
          </div>
        </section>

        <section id="station-roles" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">DENTRO DE LA ESTACI&Oacute;N: C&Oacute;MO FUNCIONA CADA &Aacute;REA</h2>
              <span class="card-subtitle">Receive vs. Induct, Stow y Pick &amp; Stage</span>
            </div>
          </div>
          <div class="flow-container">
            <div class="step-box step-receive">
              <div class="step-top">
                <span class="step-badge badge-receive">Paso 1</span>
                <h3 class="step-heading">RECEIVE (Custodia y reinicio de ciclo)</h3>
              </div>
              <p class="step-text">
                <strong>Papel en el recorrido:</strong> Reclama la custodia f&iacute;sica y virtual de un paquete dentro del edificio&mdash;o pasa un paquete del manifiesto de un turno anterior al ciclo actual.
              </p>
              <div class="callout-warning">
                <strong>RECEIVE &ne; INDUCT:</strong> Receive es una funci&oacute;n independiente del esc&aacute;ner. Usa Receive para borrar datos de estado obsoletos antes de hacer induct a paquetes rezagados en un nuevo sort, o cada vez que un paquete devuelto arroje un error <strong>AMZL / &ldquo;cannot be inducted&rdquo;</strong>.
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-induct">
              <div class="step-top">
                <span class="step-badge badge-induct">Paso 2</span>
                <h3 class="step-heading">INDUCT (Registro de sort y etiqueta SAL)</h3>
              </div>
              <p class="step-text">
                <strong>Papel en el recorrido:</strong> Escanea el paquete dentro del plan activo de clasificaci&oacute;n, vincula sus dimensiones/peso e imprime la <strong>SAL (Sort Assist Label)</strong> que indica d&oacute;nde va.
              </p>
              <div class="induct-split">
                <div class="loc-pill-box">
                  <span class="loc-tag tag-url1">INDUCT: URL1</span>
                  <strong>Ubicaci&oacute;n de Induct para devoluciones RTS:</strong> Se usa al hacer induct a paquetes que regresan de la ruta hacia RTS. Funciona como aceptar devoluciones de vuelta al flujo de clasificaci&oacute;n del edificio&mdash;<em>sigue siendo estrictamente bajo la funci&oacute;n <strong>Induct</strong>, no Receive.</em> Aqu&iacute; no se necesita escanear Receive antes, a menos que el paquete salga <strong>AMZL / cannot be inducted</strong> (entonces hazle Receive primero para limpiar el estado y vuelve a hacer induct).
                </div>
                <div class="loc-pill-box">
                  <span class="loc-tag tag-drs1">INDUCT: DRS1</span>
                  <strong>Ubicaci&oacute;n de Induct para Crash Sort:</strong> Se usa al hacer induct a paquetes para un <strong>Crash Sort</strong> adicional para que el sistema genere rutas nuevas y etiquetas SAL para conductores de <strong>Amazon Flex</strong>. <em>(Haz Receive primero a los paquetes rezagados/devueltos antes de hacer induct bajo DRS1 para que los datos de ruta antiguos no generen errores).</em>
                </div>
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stow">
              <div class="step-top">
                <span class="step-badge badge-stow">Paso 3</span>
                <h3 class="step-heading">STOW (Vinculaci&oacute;n f&iacute;sica a virtual de bolsa)</h3>
              </div>
              <p class="step-text">
                <strong>Papel en el recorrido:</strong> Coloca el paquete en su bolsa de ruta asignada o estante de sobredimensionados (OV) y escanea el c&oacute;digo QR del contenedor. Esto crea un gemelo digital de la bolsa f&iacute;sica para que todos los paquetes guardados se asocien autom&aacute;ticamente a la ruta del conductor al cargar.
              </p>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stage">
              <div class="step-top">
                <span class="step-badge badge-stage">Paso 4</span>
                <h3 class="step-heading">PICK &amp; STAGE (Consolidaci&oacute;n de rutas)</h3>
              </div>
              <p class="step-text">
                <strong>Papel en el recorrido:</strong> Lleva las bolsas de ruta terminadas y los OV en carritos de pick y los asigna a los carriles de carga del launchpad&mdash;agrupando contenedores individuales en rutas completas para una carga r&aacute;pida de conductores DSP y Flex.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </details>
</div>`,

  fr: `
<div class="db-layout-wrap">
  <details class="db-layout-main" name="debrief-sec-acc">
    <summary>
      <span class="db-rainbow-title">
        <span class="c-grn">🗺️</span>
        <span class="c-yel">PLAN</span>
        <span class="c-blu">ET</span>
        <span class="c-pur">EXPLICATIONS</span>
      </span>
    </summary>
    <div class="db-layout-body">
      <nav class="quick-nav" aria-label="Navigation des sections">
        <a href="#debrief-layout">1. Plan du Debrief</a>
        <a href="#debrief-legend">2. Guide Couleurs &amp; Tri</a>
        <a href="#package-journey">3. De la Commande &agrave; la Livraison</a>
        <a href="#station-roles">4. Fonctions de la Station</a>
      </nav>

      <main class="feed">
        <section id="debrief-layout" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">PLAN DU DEBRIEF</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795877169/debrief_gemini.jpg"
              alt="Plan du Debrief montrant les chariots Problem Solve et Re-Induct"
              loading="lazy"
            />
          </div>
        </section>

        <section id="debrief-legend" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">SYST&Egrave;ME DE COULEURS ET GUIDE DE TRI</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795879054/debrief_legend.jpg"
              alt="L&eacute;gende du syst&egrave;me de couleurs et guide de tri du Debrief"
              loading="lazy"
            />
          </div>
        </section>

        <section id="package-journey" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">DE LA COMMANDE &Agrave; LA LIVRAISON ET NOTRE R&Ocirc;LE</h2>
              <span class="card-subtitle">(Bref r&eacute;sum&eacute;)</span>
            </div>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875837/package_journey.jpg"
              alt="Carte illustr&eacute;e du parcours d'un colis de la commande &agrave; la livraison avec rep&egrave;re Vous &ecirc;tes ici &agrave; la station de livraison"
              loading="lazy"
            />
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875851/package_journey_legend.jpg"
              alt="L&eacute;gende du parcours du colis expliquant chaque &eacute;tape de la commande jusqu'au RTS"
              loading="lazy"
            />
          </div>
        </section>

        <section id="station-roles" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">&Agrave; L&rsquo;INT&Eacute;RIEUR DE LA STATION : FONCTIONNEMENT DE CHAQUE &Eacute;TAPE</h2>
              <span class="card-subtitle">Receive vs. Induct, Stow et Pick &amp; Stage</span>
            </div>
          </div>
          <div class="flow-container">
            <div class="step-box step-receive">
              <div class="step-top">
                <span class="step-badge badge-receive">&Eacute;tape 1</span>
                <h3 class="step-heading">RECEIVE (Prise en charge et r&eacute;initialisation de cycle)</h3>
              </div>
              <p class="step-text">
                <strong>R&ocirc;le dans le parcours :</strong> Prend la garde physique et virtuelle d&rsquo;un colis dans le b&acirc;timent&mdash;ou transf&egrave;re un colis du manifeste d&rsquo;un shift pr&eacute;c&eacute;dent vers le cycle actuel.
              </p>
              <div class="callout-warning">
                <strong>RECEIVE &ne; INDUCT :</strong> Receive est une fonction distincte du scanner. Utilisez Receive pour effacer les donn&eacute;es de statut p&eacute;rim&eacute;es avant d&rsquo;inducter des colis report&eacute;s dans un nouveau tri, ou chaque fois qu&rsquo;un colis retourn&eacute; affiche une erreur <strong>AMZL / &laquo; cannot be inducted &raquo;</strong>.
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-induct">
              <div class="step-top">
                <span class="step-badge badge-induct">&Eacute;tape 2</span>
                <h3 class="step-heading">INDUCT (Enregistrement au tri et &eacute;tiquette SAL)</h3>
              </div>
              <p class="step-text">
                <strong>R&ocirc;le dans le parcours :</strong> Scanne le colis dans le plan de tri actif, associe ses dimensions/son poids et imprime l&rsquo;&eacute;tiquette <strong>SAL (Sort Assist Label)</strong> indiquant sa destination.
              </p>
              <div class="induct-split">
                <div class="loc-pill-box">
                  <span class="loc-tag tag-url1">INDUCT: URL1</span>
                  <strong>Emplacement d&rsquo;Induct retours RTS :</strong> Utilis&eacute; lors de l&rsquo;induct des colis revenant de tourn&eacute;e vers RTS. Cela permet de r&eacute;int&eacute;grer les retours dans le flux de tri du b&acirc;timent&mdash;<em>toujours strictement sous la fonction <strong>Induct</strong>, et non Receive.</em> Aucun scan Receive pr&eacute;alable n&rsquo;est requis ici sauf si le colis sort en <strong>AMZL / cannot be inducted</strong> (passez-le alors d&rsquo;abord en Receive pour effacer le statut, puis refaites l&rsquo;induct).
                </div>
                <div class="loc-pill-box">
                  <span class="loc-tag tag-drs1">INDUCT: DRS1</span>
                  <strong>Emplacement d&rsquo;Induct Crash Sort :</strong> Utilis&eacute; lors de l&rsquo;induct des colis pour un <strong>Crash Sort</strong> ponctuel afin que le syst&egrave;me g&eacute;n&egrave;re de nouvelles tourn&eacute;es et &eacute;tiquettes SAL pour les chauffeurs <strong>Amazon Flex</strong>. <em>(Passez d&rsquo;abord en Receive les colis report&eacute;s/retourn&eacute;s avant de les inducter sous DRS1 afin que d&rsquo;anciennes donn&eacute;es de tourn&eacute;e ne provoquent pas d&rsquo;erreurs).</em>
                </div>
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stow">
              <div class="step-top">
                <span class="step-badge badge-stow">&Eacute;tape 3</span>
                <h3 class="step-heading">STOW (Association physique-virtuelle des sacs)</h3>
              </div>
              <p class="step-text">
                <strong>R&ocirc;le dans le parcours :</strong> Place le colis dans son sac de tourn&eacute;e assign&eacute; ou sur l&rsquo;&eacute;tag&egrave;re hors-format (OV) et scanne le QR code du conteneur. Cela cr&eacute;e un jumeau num&eacute;rique du sac physique afin que tous les colis rang&eacute;s soient automatiquement rattach&eacute;s &agrave; la tourn&eacute;e du chauffeur au chargement.
              </p>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stage">
              <div class="step-top">
                <span class="step-badge badge-stage">&Eacute;tape 4</span>
                <h3 class="step-heading">PICK &amp; STAGE (Regroupement des tourn&eacute;es)</h3>
              </div>
              <p class="step-text">
                <strong>R&ocirc;le dans le parcours :</strong> R&eacute;cup&egrave;re les sacs de tourn&eacute;e termin&eacute;s et les OV sur des chariots de picking et les associe aux voies de pr&eacute;paration du launchpad&mdash;regroupant les conteneurs individuels en tourn&eacute;es compl&egrave;tes pour un chargement rapide des chauffeurs DSP et Flex.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </details>
</div>`,

  ht: `
<div class="db-layout-wrap">
  <details class="db-layout-main" name="debrief-sec-acc">
    <summary>
      <span class="db-rainbow-title">
        <span class="c-grn">🗺️</span>
        <span class="c-yel">PLAN</span>
        <span class="c-blu">AK</span>
        <span class="c-pur">EKSPLIKASYON</span>
      </span>
    </summary>
    <div class="db-layout-body">
      <nav class="quick-nav" aria-label="Navigasyon seksyon yo">
        <a href="#debrief-layout">1. Plan Debrief</a>
        <a href="#debrief-legend">2. Gid Koul&egrave; ak Triyaj</a>
        <a href="#package-journey">3. Soti nan K&ograve;mand rive nan Livrezon</a>
        <a href="#station-roles">4. Fonksyon Estasyon an</a>
      </nav>

      <main class="feed">
        <section id="debrief-layout" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">PLAN DEBRIEF LA</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795877169/debrief_gemini.jpg"
              alt="Plan Debrief ki montre charyo Problem Solve ak Re-Induct yo"
              loading="lazy"
            />
          </div>
        </section>

        <section id="debrief-legend" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">SIST&Egrave;M KOUL&Egrave; AK GID TRIYAJ DEBRIEF</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795879054/debrief_legend.jpg"
              alt="Lejann sist&egrave;m koul&egrave; ak gid triyaj Debrief"
              loading="lazy"
            />
          </div>
        </section>

        <section id="package-journey" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">SOTI NAN K&Ograve;MAND RIVE NAN LIVREZON AK W&Ograve;L NOU JWE</h2>
              <span class="card-subtitle">(Yon ti rezime)</span>
            </div>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875837/package_journey.jpg"
              alt="Kat desen ki montre vwayaj yon pak&egrave; soti nan k&ograve;mand rive devan p&ograve;t kliyan ak mak&egrave; Ou La nan estasyon livrezon an"
              loading="lazy"
            />
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875851/package_journey_legend.jpg"
              alt="Lejann vwayaj pak&egrave; a ki eksplike chak etap soti nan K&ograve;mand rive nan RTS"
              loading="lazy"
            />
          </div>
        </section>

        <section id="station-roles" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">ANDAN ESTASYON AN: KIJAN CHAK FONKSYON MACHE</h2>
              <span class="card-subtitle">Receive vs. Induct, Stow ak Pick &amp; Stage</span>
            </div>
          </div>
          <div class="flow-container">
            <div class="step-box step-receive">
              <div class="step-top">
                <span class="step-badge badge-receive">Etap 1</span>
                <h3 class="step-heading">RECEIVE (Pran chaj ak reset sik)</h3>
              </div>
              <p class="step-text">
                <strong>W&ograve;l nan vwayaj la:</strong> Reklame responsabilite fizik ak vity&egrave;l yon pak&egrave; nan bilding nan&mdash;oswa rale yon pak&egrave; soti nan manif&egrave;s yon chift anvan pou mete l sou sik akty&egrave;l la.
              </p>
              <div class="callout-warning">
                <strong>RECEIVE &ne; INDUCT:</strong> Receive se pw&ograve;p fonksyon separe pa l sou eskan&egrave; a. S&egrave;vi ak Receive pou efase vye done estati anvan ou f&egrave; induct pak&egrave; ki rete yo nan yon nouvo sort, oswa nenp&ograve;t l&egrave; yon pak&egrave; ki retounen bay yon er&egrave; <strong>AMZL / &ldquo;cannot be inducted&rdquo;</strong>.
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-induct">
              <div class="step-top">
                <span class="step-badge badge-induct">Etap 2</span>
                <h3 class="step-heading">INDUCT (Anrejistreman nan sort ak etik&egrave;t SAL)</h3>
              </div>
              <p class="step-text">
                <strong>W&ograve;l nan vwayaj la:</strong> Eskane pak&egrave; a nan plan triyaj aktif la, konekte dimansyon/pwa li, epi enprime <strong>SAL (Sort Assist Label)</strong> ki montre ki kote li dwe ale.
              </p>
              <div class="induct-split">
                <div class="loc-pill-box">
                  <span class="loc-tag tag-url1">INDUCT: URL1</span>
                  <strong>Kote Induct pou retou RTS:</strong> Yo s&egrave;vi av&egrave; l l&egrave; y ap f&egrave; induct pak&egrave; ki soti sou wout la tounen nan RTS. Li aji k&ograve;m aksepte retou yo tounen nan sikilasyon triyaj bilding nan&mdash;<em>li toujou rete estrikteman anba fonksyon <strong>Induct</strong>, pa Receive.</em> Ou pa bezwen eskane Receive anvan isit la amwens pak&egrave; a par&egrave;t <strong>AMZL / cannot be inducted</strong> (l&egrave; sa a f&egrave; Receive sou li anvan pou netwaye estati a, epi f&egrave; induct ank&ograve;).
                </div>
                <div class="loc-pill-box">
                  <span class="loc-tag tag-drs1">INDUCT: DRS1</span>
                  <strong>Kote Induct pou Crash Sort:</strong> Yo s&egrave;vi av&egrave; l l&egrave; y ap f&egrave; induct pak&egrave; pou yon <strong>Crash Sort</strong> siplemant&egrave; pou sist&egrave;m nan ka kreye nouvo wout ak etik&egrave;t SAL pou chof&egrave; <strong>Amazon Flex</strong> yo. <em>(F&egrave; Receive anvan sou pak&egrave; ki rete/retounen yo anvan ou f&egrave; induct anba DRS1 pou vye done wout yo pa lak&ograve;z er&egrave;).</em>
                </div>
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stow">
              <div class="step-top">
                <span class="step-badge badge-stow">Etap 3</span>
                <h3 class="step-heading">STOW (Koneksyon fizik-a-vity&egrave;l sak yo)</h3>
              </div>
              <p class="step-text">
                <strong>W&ograve;l nan vwayaj la:</strong> Mete pak&egrave; a nan sak wout ki asiyen pou li a oswa sou etaj&egrave; gwo gwos&egrave; (OV) epi eskane k&ograve;d QR konten&egrave; a. Sa kreye yon kopi dijital sak fizik la pou tout pak&egrave; ki plase ladan l yo konekte otomatikman ak wout chof&egrave; a l&egrave; chajman.
              </p>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stage">
              <div class="step-top">
                <span class="step-badge badge-stage">Etap 4</span>
                <h3 class="step-heading">PICK &amp; STAGE (Rasanbleman wout yo)</h3>
              </div>
              <p class="step-text">
                <strong>W&ograve;l nan vwayaj la:</strong> Rale sak wout ki fini yo ak OV yo sou charyo pick epi plase yo nan liy preparasyon launchpad yo&mdash;regwoupe konten&egrave; endividy&egrave;l yo an wout konpl&egrave; pou chajman rapid chof&egrave; DSP ak Flex yo.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </details>
</div>`,

  hi: `
<div class="db-layout-wrap">
  <details class="db-layout-main" name="debrief-sec-acc">
    <summary>
      <span class="db-rainbow-title">
        <span class="c-grn">🗺️</span>
        <span class="c-yel">लेआउट</span>
        <span class="c-blu">और</span>
        <span class="c-pur">व्याख्याएं</span>
      </span>
    </summary>
    <div class="db-layout-body">
      <nav class="quick-nav" aria-label="अनुभाग नेविगेशन">
        <a href="#debrief-layout">1. डीब्रीफ लेआउट</a>
        <a href="#debrief-legend">2. रंग और सॉर्टिंग गाइड</a>
        <a href="#package-journey">3. ऑर्डर से डिलीवरी तक</a>
        <a href="#station-roles">4. स्टेशन के कार्य</a>
      </nav>

      <main class="feed">
        <section id="debrief-layout" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">डीब्रीफ लेआउट (DEBRIEF LAYOUT)</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795877169/debrief_gemini.jpg"
              alt="Problem Solve और Re-Induct कार्ट दिखाता हुआ डीब्रीफ लेआउट"
              loading="lazy"
            />
          </div>
        </section>

        <section id="debrief-legend" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">डीब्रीफ रंग प्रणाली और सॉर्टिंग गाइड</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795879054/debrief_legend.jpg"
              alt="डीब्रीफ रंग प्रणाली और सॉर्टिंग गाइड लेजेंड"
              loading="lazy"
            />
          </div>
        </section>

        <section id="package-journey" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">ऑर्डर से डिलीवरी तक और हमारी भूमिका</h2>
              <span class="card-subtitle">(एक संक्षिप्त सारांश)</span>
            </div>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875837/package_journey.jpg"
              alt="ऑर्डर से डिलीवरी तक पैकेज की यात्रा का कार्टून मैप जिसमें डिलीवरी स्टेशन पर आप यहाँ हैं चिह्न है"
              loading="lazy"
            />
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875851/package_journey_legend.jpg"
              alt="ऑर्डर से RTS तक प्रत्येक चरण की व्याख्या करने वाला पैकेज यात्रा लेजेंड"
              loading="lazy"
            />
          </div>
        </section>

        <section id="station-roles" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">स्टेशन के अंदर: प्रत्येक कार्य कैसे काम करता है</h2>
              <span class="card-subtitle">Receive बनाम Induct, Stow और Pick &amp; Stage</span>
            </div>
          </div>
          <div class="flow-container">
            <div class="step-box step-receive">
              <div class="step-top">
                <span class="step-badge badge-receive">चरण 1</span>
                <h3 class="step-heading">RECEIVE (कस्टडी और साइकिल रीसेट)</h3>
              </div>
              <p class="step-text">
                <strong>यात्रा में भूमिका:</strong> बिल्डिंग में पैकेज की भौतिक और वर्चुअल कस्टडी लेता है&mdash;या पिछली शिफ्ट के मैनिफ़ेस्ट से पैकेज को वर्तमान साइकिल पर लाता है।
              </p>
              <div class="callout-warning">
                <strong>RECEIVE &ne; INDUCT:</strong> Receive एक अलग स्कैनर फ़ंक्शन है। कैरीओवर पैकेजों को नए सॉर्ट में induct करने से पहले पुराने स्टेटस डेटा को मिटाने के लिए, या जब भी कोई लौटता हुआ पैकेज <strong>AMZL / &ldquo;cannot be inducted&rdquo;</strong> त्रुटि दिखाए, तब Receive का उपयोग करें।
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-induct">
              <div class="step-top">
                <span class="step-badge badge-induct">चरण 2</span>
                <h3 class="step-heading">INDUCT (सॉर्ट पंजीकरण और SAL लेबल)</h3>
              </div>
              <p class="step-text">
                <strong>यात्रा में भूमिका:</strong> पैकेज को सक्रिय सॉर्टेशन प्लान में स्कैन करता है, उसके आयाम/वज़न को जोड़ता है, और <strong>SAL (Sort Assist Label)</strong> प्रिंट करता है जो दिखाता है कि यह कहां जाएगा।
              </p>
              <div class="induct-split">
                <div class="loc-pill-box">
                  <span class="loc-tag tag-url1">INDUCT: URL1</span>
                  <strong>RTS रिटर्न Induct स्थान:</strong> सड़क से वापस RTS में आने वाले पैकेजों को induct करते समय उपयोग किया जाता है। यह बिल्डिंग के सॉर्ट फ़्लो में रिटर्न को वापस स्वीकार करने जैसा काम करता है&mdash;<em>यह अभी भी पूरी तरह <strong>Induct</strong> फ़ंक्शन के अंतर्गत आता है, Receive नहीं।</em> यहां पहले से Receive स्कैन की आवश्यकता नहीं है जब तक कि पैकेज <strong>AMZL / cannot be inducted</strong> न दिखाए (तब स्टेटस साफ़ करने के लिए पहले Receive करें, और फिर दोबारा induct करें)।
                </div>
                <div class="loc-pill-box">
                  <span class="loc-tag tag-drs1">INDUCT: DRS1</span>
                  <strong>क्रैश सॉर्ट (Crash Sort) Induct स्थान:</strong> अतिरिक्त <strong>Crash Sort</strong> के लिए पैकेजों को induct करते समय उपयोग किया जाता है ताकि सिस्टम <strong>Amazon Flex</strong> ड्राइवरों के लिए नए रूट और SAL लेबल बना सके। <em>(DRS1 के अंतर्गत induct करने से पहले कैरीओवर/लौटाए गए पैकेजों को पहले Receive करें ताकि पुराने रूट डेटा से त्रुटियां न आएं)।</em>
                </div>
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stow">
              <div class="step-top">
                <span class="step-badge badge-stow">चरण 3</span>
                <h3 class="step-heading">STOW (भौतिक-से-वर्चुअल बैग मैपिंग)</h3>
              </div>
              <p class="step-text">
                <strong>यात्रा में भूमिका:</strong> पैकेज को उसके निर्धारित रूट बैग या ओवरसाइज़ (OV) रैक में रखता है और कंटेनर का QR कोड स्कैन करता है। यह भौतिक बैग का एक डिजिटल ट्विन बनाता है ताकि लोड-आउट के समय सभी stowed पैकेज अपने आप ड्राइवर के रूट से जुड़ जाएं।
              </p>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stage">
              <div class="step-top">
                <span class="step-badge badge-stage">चरण 4</span>
                <h3 class="step-heading">PICK &amp; STAGE (रूट एकत्रीकरण)</h3>
              </div>
              <p class="step-text">
                <strong>यात्रा में भूमिका:</strong> तैयार रूट बैग और OV को पिक कार्ट पर लाता है और उन्हें लॉन्चपैड स्टेजिंग लेन से जोड़ता है&mdash;तेज़ DSP और Flex ड्राइवर लोड-आउट के लिए अलग-अलग कंटेनरों को पूर्ण रूट में समूहित करता है।
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </details>
</div>`,

  ur: `
<div class="db-layout-wrap" dir="rtl">
  <details class="db-layout-main" name="debrief-sec-acc" style="border-right: 4px solid #00e676; border-left: 1px solid #3f3f46;">
    <summary>
      <span class="db-rainbow-title">
        <span class="c-grn">🗺️</span>
        <span class="c-yel">لے آؤٹ</span>
        <span class="c-blu">اور</span>
        <span class="c-pur">وضاحتیں</span>
      </span>
    </summary>
    <div class="db-layout-body">
      <nav class="quick-nav" aria-label="سیکشن نیویگیشن">
        <a href="#debrief-layout">1. ڈیبریف لے آؤٹ</a>
        <a href="#debrief-legend">2. رنگ اور سورٹنگ گائیڈ</a>
        <a href="#package-journey">3. آرڈر سے ڈیلیوری تک</a>
        <a href="#station-roles">4. اسٹیشن کے افعال</a>
      </nav>

      <main class="feed">
        <section id="debrief-layout" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">ڈیبریف لے آؤٹ (DEBRIEF LAYOUT)</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795877169/debrief_gemini.jpg"
              alt="Problem Solve اور Re-Induct کارٹس دکھانے والا ڈیبریف لے آؤٹ"
              loading="lazy"
            />
          </div>
        </section>

        <section id="debrief-legend" class="guide-card">
          <div class="card-header">
            <h2 class="card-title">ڈیبریف کلر سسٹم اور سورٹنگ گائیڈ</h2>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795879054/debrief_legend.jpg"
              alt="ڈیبریف کلر سسٹم اور سورٹنگ گائیڈ لیجنڈ"
              loading="lazy"
            />
          </div>
        </section>

        <section id="package-journey" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">آرڈر سے ڈیلیوری تک اور ہمارا کردار</h2>
              <span class="card-subtitle">(ایک مختصر خلاصہ)</span>
            </div>
          </div>
          <div class="img-container">
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875837/package_journey.jpg"
              alt="آرڈر سے ڈیلیوری تک پیکج کے سفر کا کارٹون نقشہ جس میں ڈیلیوری اسٹیشن پر آپ یہاں ہیں کا نشان ہے"
              loading="lazy"
            />
            <img
              src="https://res.cloudinary.com/melthesql/image/upload/v1795875851/package_journey_legend.jpg"
              alt="آرڈر سے RTS تک ہر مرحلے کی وضاحت کرنے والا پیکج سفر لیجنڈ"
              loading="lazy"
            />
          </div>
        </section>

        <section id="station-roles" class="guide-card">
          <div class="card-header">
            <div>
              <h2 class="card-title">اسٹیشن کے اندر: ہر فنکشن کیسے کام کرتا ہے</h2>
              <span class="card-subtitle">Receive بمقابلہ Induct، Stow اور Pick &amp; Stage</span>
            </div>
          </div>
          <div class="flow-container">
            <div class="step-box step-receive" style="border-right-width: 5px; border-left-width: 1px;">
              <div class="step-top">
                <span class="step-badge badge-receive">مرحلہ 1</span>
                <h3 class="step-heading">RECEIVE (تحویل اور سائیکل ری سیٹ)</h3>
              </div>
              <p class="step-text">
                <strong>سفر میں کردار:</strong> عمارت میں پیکج کی جسمانی اور ورچوئل تحویل حاصل کرتا ہے&mdash;یا پچھلی شفٹ کے مینی فیسٹ سے پیکج کو موجودہ سائیکل پر لاتا ہے۔
              </p>
              <div class="callout-warning">
                <strong>RECEIVE &ne; INDUCT:</strong> Receive ایک الگ اسکینر فنکشن ہے۔ کیری اوور پیکجز کو نئے سورٹ میں induct کرنے سے پہلے پرانے اسٹیٹس ڈیٹا کو صاف کرنے کے لیے، یا جب بھی کوئی واپس آنے والا پیکج <strong>AMZL / &ldquo;cannot be inducted&rdquo;</strong> ایرر دے، تو Receive استعمال کریں۔
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-induct" style="border-right-width: 5px; border-left-width: 1px;">
              <div class="step-top">
                <span class="step-badge badge-induct">مرحلہ 2</span>
                <h3 class="step-heading">INDUCT (سورٹ رجسٹریشن اور SAL لیبل)</h3>
              </div>
              <p class="step-text">
                <strong>سفر میں کردار:</strong> پیکج کو فعال سورٹیشن پلان میں اسکین کرتا ہے، اس کے سائز/وزن کو منسلک کرتا ہے، اور <strong>SAL (Sort Assist Label)</strong> پرنٹ کرتا ہے جو دکھاتا ہے کہ اسے کہاں جانا ہے۔
              </p>
              <div class="induct-split">
                <div class="loc-pill-box">
                  <span class="loc-tag tag-url1" style="margin-left: 4px; margin-right: 0;">INDUCT: URL1</span>
                  <strong>RTS ریٹرن Induct مقام:</strong> سڑک سے واپس RTS میں آنے والے پیکجز کو induct کرتے وقت استعمال ہوتا ہے۔ یہ عمارت کے سورٹ فلو میں ریٹرنز کو واپس قبول کرنے جیسا کام کرتا ہے&mdash;<em>یہ اب بھی مکمل طور پر <strong>Induct</strong> فنکشن کے تحت آتا ہے، Receive نہیں۔</em> یہاں پہلے سے Receive اسکین کی ضرورت نہیں ہے جب تک کہ پیکج <strong>AMZL / cannot be inducted</strong> نہ دکھائے (تب اسٹیٹس صاف کرنے کے لیے پہلے Receive کریں، اور پھر دوبارہ induct کریں)۔
                </div>
                <div class="loc-pill-box">
                  <span class="loc-tag tag-drs1" style="margin-left: 4px; margin-right: 0;">INDUCT: DRS1</span>
                  <strong>کریش سورٹ (Crash Sort) Induct مقام:</strong> اضافی <strong>Crash Sort</strong> کے لیے پیکجز کو induct کرتے وقت استعمال ہوتا ہے تاکہ سسٹم <strong>Amazon Flex</strong> ڈرائیورز کے لیے نئے روٹس اور SAL لیبلز تیار کر سکے۔ <em>(DRS1 کے تحت induct کرنے سے پہلے کیری اوور/واپس کیے گئے پیکجز کو پہلے Receive کریں تاکہ پرانے روٹ ڈیٹا سے ایررز نہ آئیں)۔</em>
                </div>
              </div>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stow" style="border-right-width: 5px; border-left-width: 1px;">
              <div class="step-top">
                <span class="step-badge badge-stow">مرحلہ 3</span>
                <h3 class="step-heading">STOW (جسمانی سے ورچوئل بیگ میپنگ)</h3>
              </div>
              <p class="step-text">
                <strong>سفر میں کردار:</strong> پیکج کو اس کے مقررہ روٹ بیگ یا اوور سائز (OV) ریک میں رکھتا ہے اور کنٹینر کا QR کوڈ اسکین کرتا ہے۔ یہ جسمانی بیگ کا ایک ڈیجیٹل جڑواں بناتا ہے تاکہ لوڈ آؤٹ کے وقت تمام stowed پیکجز خودکار طور پر ڈرائیور کے روٹ سے منسلک ہو جائیں۔
              </p>
            </div>

            <div class="flow-arrow">&blacktriangledown;</div>

            <div class="step-box step-stage" style="border-right-width: 5px; border-left-width: 1px;">
              <div class="step-top">
                <span class="step-badge badge-stage">مرحلہ 4</span>
                <h3 class="step-heading">PICK &amp; STAGE (روٹ یکجا کرنا)</h3>
              </div>
              <p class="step-text">
                <strong>سفر میں کردار:</strong> مکمل شدہ روٹ بیگز اور OVs کو پک کارٹس پر لاتا ہے اور انہیں لانچ پیڈ اسٹیجنگ لینز سے منسلک کرتا ہے&mdash;تیز رفتار DSP اور Flex ڈرائیور لوڈ آؤٹ کے لیے انفرادی کنٹینرز کو مکمل روٹس میں یکجا کرتا ہے۔
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </details>
</div>`,
};
