import type { LangCode } from '../types/app';

export const labels: Record<LangCode, string> = {
  en: `<style>
.lbl-wrap, .lbl-wrap * {
  box-sizing: border-box;
}
.lbl-wrap {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #e4e4e7;
  width: 100%;
  max-width: 100%;
  padding: 2px;
}
details.lbl-main-acc {
  background: #18181b;
  border: 1px solid #3f3f46;
  border-left: 4px solid #facc15;
  border-radius: 10px;
  overflow: hidden;
}
details.lbl-main-acc[open] {
  border-color: #facc15;
}
details.lbl-main-acc > summary {
  list-style: none;
  cursor: pointer;
  padding: 12px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  user-select: none;
  -webkit-user-select: none;
}
details.lbl-main-acc > summary::-webkit-details-marker {
  display: none;
}
details.lbl-main-acc > summary::after {
  content: '▼';
  font-size: 12px;
  color: #facc15;
  transition: transform 0.2s ease;
  flex-shrink: 0;
}
details.lbl-main-acc[open] > summary::after {
  transform: rotate(180deg);
}
.lbl-main-title {
  display: block;
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: #facc15;
}
.lbl-main-sub {
  display: block;
  font-size: 11.5px;
  font-weight: 500;
  color: #a1a1aa;
  margin-top: 2px;
  text-transform: none;
  letter-spacing: 0;
}
.lbl-main-body {
  padding: 10px;
  border-top: 1px solid #27272a;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: #121215;
}
.lbl-card {
  background: #18181b;
  border: 1px solid #3f3f46;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.lbl-imgs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  background: #09090b;
  border: 1px solid #27272a;
  border-radius: 6px;
  padding: 6px;
}
.lbl-imgs img {
  display: block;
  width: auto;
  max-width: 48%;
  max-height: 95px;
  height: auto;
  border-radius: 4px;
  object-fit: contain;
}
.lbl-imgs.single img {
  max-width: 75%;
  max-height: 115px;
}
.lbl-title {
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 4px 0;
}
.lbl-text {
  font-size: 13px;
  line-height: 1.45;
  color: #d4d4d8;
  margin: 0;
}
.lbl-text ul {
  margin: 5px 0 0;
  padding-left: 18px;
}
</style>

<div class="lbl-wrap">
  <details class="lbl-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="lbl-main-title">🏷️ COMMON SAL LABELS</span>
        <span class="lbl-main-sub">And What They Mean</span>
      </div>
    </summary>
    <div class="lbl-main-body">
      <!-- 1. FWD CYCLE -->
      <div class="lbl-card" style="border-left: 4px solid #4ade80;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_fwd_cycle.jpg" alt="FWD CYCLE Label" />
        </div>
        <div>
          <div class="lbl-title" style="color: #4ade80;">FWD CYCLE means the package is good.</div>
          <p class="lbl-text">It is now waiting to be inducted on the next open cycle.</p>
        </div>
      </div>

      <!-- 2. AMZL & C-PLAN -->
      <div class="lbl-card" style="border-left: 4px solid #facc15;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL Label" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan Label" />
        </div>
        <div>
          <div class="lbl-title" style="color: #facc15;">AMZL / C-Plan &rarr; RECEIVE, then INDUCT again.</div>
          <p class="lbl-text">Package had a status change, or the system can't find its associated container.</p>
          <ul class="lbl-text">
            <li><strong>AMZL</strong> usually becomes <strong>FWD CYCLE</strong>.</li>
            <li><strong>C-PLAN</strong> usually becomes <strong>OBFC (return)</strong>.</li>
            <li>If <strong>RECEIVE</strong> did not work, it is a less common issue&ndash;hand off to Problem Solve.</li>
          </ul>
        </div>
      </div>

      <!-- 3. OBFC_SORT & OBFC_NONSORT -->
      <div class="lbl-card" style="border-left: 4px solid #fb923c;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable Label" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort Label" />
        </div>
        <div>
          <div class="lbl-title" style="color: #fb923c;">Cancelled &ndash; Return to Fulfillment Center</div>
          <p class="lbl-text">Stow to the pallets in Problem Solve. <em>*Packages under 25 lbs and under 18 inches long are classified as Sortable; bigger or heavier ones are Nonsort (though weird misclassified ones come up sometimes).</em></p>
        </div>
      </div>

      <!-- 4. CRETS PURPLE LABEL -->
      <div class="lbl-card" style="border-left: 4px solid #c084fc;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/crets_purple_label.jpg" alt="CRETS Customer Return Purple Label" />
        </div>
        <div>
          <div class="lbl-title" style="color: #c084fc;">CRETS Customer Pickup</div>
          <p class="lbl-text">Stow to CRETS, usually Hardlines (<code>RTFC_SORTABLE</code>) or Softlines (<code>RTFC_SOFTLINE</code>).</p>
          <ul class="lbl-text">
            <li><strong>Scan the purple label</strong>, not the old shipping label.</li>
          </ul>
        </div>
      </div>

      <!-- 5. TRK ID -->
      <div class="lbl-card" style="border-left: 4px solid #f87171;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID Label" />
        </div>
        <div>
          <div class="lbl-title" style="color: #f87171;">You missed. Scan it again!</div>
          <p class="lbl-text">This means the Avery cannot identify what you just scanned (probably caught another barcode/text on the package, or the label is dirty/blocked).</p>
          <ul class="lbl-text">
            <li>It is <strong>not</strong> a status or location, and it is <strong>not</strong> for Problem Solve.</li>
          </ul>
        </div>
      </div>
    </div>
  </details>
</div>`,

  es: `
<div class="lbl-wrap">
  <details class="lbl-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="lbl-main-title">🏷️ ETIQUETAS SAL COMUNES</span>
        <span class="lbl-main-sub">Y lo que significan</span>
      </div>
    </summary>
    <div class="lbl-main-body">
      <!-- 1. FWD CYCLE -->
      <div class="lbl-card" style="border-left: 4px solid #4ade80;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_fwd_cycle.jpg" alt="Etiqueta FWD CYCLE" />
        </div>
        <div>
          <div class="lbl-title" style="color: #4ade80;">FWD CYCLE significa que el paquete est&aacute; bien.</div>
          <p class="lbl-text">Ahora est&aacute; esperando a pasar por Induct en el pr&oacute;ximo ciclo abierto.</p>
        </div>
      </div>

      <!-- 2. AMZL & C-PLAN -->
      <div class="lbl-card" style="border-left: 4px solid #facc15;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="Etiqueta AMZL" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="Etiqueta C-Plan" />
        </div>
        <div>
          <div class="lbl-title" style="color: #facc15;">AMZL / C-Plan &rarr; RECEIVE, luego INDUCT de nuevo.</div>
          <p class="lbl-text">El paquete tuvo un cambio de estado o el sistema no encuentra su contenedor asociado.</p>
          <ul class="lbl-text">
            <li><strong>AMZL</strong> normalmente se convierte en <strong>FWD CYCLE</strong>.</li>
            <li><strong>C-PLAN</strong> normalmente se convierte en <strong>OBFC (devoluci&oacute;n)</strong>.</li>
            <li>Si <strong>RECEIVE</strong> no funcion&oacute;, es un problema menos com&uacute;n&ndash;entr&eacute;galo a Problem Solve.</li>
          </ul>
        </div>
      </div>

      <!-- 3. OBFC_SORT & OBFC_NONSORT -->
      <div class="lbl-card" style="border-left: 4px solid #fb923c;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="Etiqueta OBFC Sortable" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="Etiqueta OBFC Nonsort" />
        </div>
        <div>
          <div class="lbl-title" style="color: #fb923c;">Cancelado &ndash; Devoluci&oacute;n al Centro de Distribuci&oacute;n (FC)</div>
          <p class="lbl-text">Haz Stow en las tarimas de Problem Solve. <em>*Los paquetes de menos de 25 lb y menos de 18 pulgadas de largo se clasifican como Sortable; los m&aacute;s grandes o pesados son Nonsort (aunque a veces aparecen algunos mal clasificados).</em></p>
        </div>
      </div>

      <!-- 4. CRETS PURPLE LABEL -->
      <div class="lbl-card" style="border-left: 4px solid #c084fc;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/crets_purple_label.jpg" alt="Etiqueta Morada de Devoluci&oacute;n CRETS" />
        </div>
        <div>
          <div class="lbl-title" style="color: #c084fc;">Recolecci&oacute;n de Cliente CRETS</div>
          <p class="lbl-text">Haz Stow en CRETS, normalmente en Hardlines (<code>RTFC_SORTABLE</code>) o Softlines (<code>RTFC_SOFTLINE</code>).</p>
          <ul class="lbl-text">
            <li><strong>Escanea la etiqueta morada</strong>, no la etiqueta de env&iacute;o anterior.</li>
          </ul>
        </div>
      </div>

      <!-- 5. TRK ID -->
      <div class="lbl-card" style="border-left: 4px solid #f87171;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Etiqueta Trk ID" />
        </div>
        <div>
          <div class="lbl-title" style="color: #f87171;">Fallaste el escaneo. &iexcl;Escan&eacute;alo de nuevo!</div>
          <p class="lbl-text">Esto significa que la Avery no puede identificar lo que acabas de escanear (probablemente capt&oacute; otro c&oacute;digo de barras/texto en el paquete, o la etiqueta est&aacute; sucia o tapada).</p>
          <ul class="lbl-text">
            <li><strong>No</strong> es un estado ni una ubicaci&oacute;n, y <strong>no</strong> va a Problem Solve.</li>
          </ul>
        </div>
      </div>
    </div>
  </details>
</div>`,

  fr: `
<div class="lbl-wrap">
  <details class="lbl-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="lbl-main-title">🏷️ &Eacute;TIQUETTES SAL COURANTES</span>
        <span class="lbl-main-sub">Et leur signification</span>
      </div>
    </summary>
    <div class="lbl-main-body">
      <!-- 1. FWD CYCLE -->
      <div class="lbl-card" style="border-left: 4px solid #4ade80;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_fwd_cycle.jpg" alt="&Eacute;tiquette FWD CYCLE" />
        </div>
        <div>
          <div class="lbl-title" style="color: #4ade80;">FWD CYCLE signifie que le colis est bon.</div>
          <p class="lbl-text">Il attend maintenant de passer en Induct lors du prochain cycle ouvert.</p>
        </div>
      </div>

      <!-- 2. AMZL & C-PLAN -->
      <div class="lbl-card" style="border-left: 4px solid #facc15;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="&Eacute;tiquette AMZL" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="&Eacute;tiquette C-Plan" />
        </div>
        <div>
          <div class="lbl-title" style="color: #facc15;">AMZL / C-Plan &rarr; RECEIVE, puis INDUCT &agrave; nouveau.</div>
          <p class="lbl-text">Le colis a subi un changement de statut ou le syst&egrave;me ne trouve pas son conteneur associ&eacute;.</p>
          <ul class="lbl-text">
            <li><strong>AMZL</strong> devient g&eacute;n&eacute;ralement <strong>FWD CYCLE</strong>.</li>
            <li><strong>C-PLAN</strong> devient g&eacute;n&eacute;ralement <strong>OBFC (retour)</strong>.</li>
            <li>Si <strong>RECEIVE</strong> n&rsquo;a pas fonctionn&eacute;, il s&rsquo;agit d&rsquo;un probl&egrave;me plus rare&ndash;remettez-le &agrave; Problem Solve.</li>
          </ul>
        </div>
      </div>

      <!-- 3. OBFC_SORT & OBFC_NONSORT -->
      <div class="lbl-card" style="border-left: 4px solid #fb923c;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="&Eacute;tiquette OBFC Sortable" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="&Eacute;tiquette OBFC Nonsort" />
        </div>
        <div>
          <div class="lbl-title" style="color: #fb923c;">Annul&eacute; &ndash; Retour au Centre de Distribution (FC)</div>
          <p class="lbl-text">Placez en Stow sur les palettes de Problem Solve. <em>*Les colis de moins de 25 lb et de moins de 18 pouces de long sont class&eacute;s Sortable ; les plus grands ou plus lourds sont Nonsort (m&ecirc;me si quelques erreurs de classement arrivent parfois).</em></p>
        </div>
      </div>

      <!-- 4. CRETS PURPLE LABEL -->
      <div class="lbl-card" style="border-left: 4px solid #c084fc;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/crets_purple_label.jpg" alt="&Eacute;tiquette Violette Retour Client CRETS" />
        </div>
        <div>
          <div class="lbl-title" style="color: #c084fc;">Ramassage Client CRETS</div>
          <p class="lbl-text">Placez en Stow dans CRETS, g&eacute;n&eacute;ralement Hardlines (<code>RTFC_SORTABLE</code>) ou Softlines (<code>RTFC_SOFTLINE</code>).</p>
          <ul class="lbl-text">
            <li><strong>Scannez l&rsquo;&eacute;tiquette violette</strong>, pas l&rsquo;ancienne &eacute;tiquette d&rsquo;exp&eacute;dition.</li>
          </ul>
        </div>
      </div>

      <!-- 5. TRK ID -->
      <div class="lbl-card" style="border-left: 4px solid #f87171;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="&Eacute;tiquette Trk ID" />
        </div>
        <div>
          <div class="lbl-title" style="color: #f87171;">Vous avez rat&eacute; le scan. Scannez-le &agrave; nouveau !</div>
          <p class="lbl-text">Cela signifie que l&rsquo;Avery ne peut pas identifier ce que vous venez de scanner (elle a probablement capt&eacute; un autre code-barres/texte sur le colis, ou l&rsquo;&eacute;tiquette est sale/masqu&eacute;e).</p>
          <ul class="lbl-text">
            <li>Ce n&rsquo;est <strong>ni</strong> un statut ni un emplacement, et ce n&rsquo;est <strong>pas</strong> pour Problem Solve.</li>
          </ul>
        </div>
      </div>
    </div>
  </details>
</div>`,

  ht: `
<div class="lbl-wrap">
  <details class="lbl-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="lbl-main-title">🏷️ ETIK&Egrave;T SAL KI PI KOURAN YO</span>
        <span class="lbl-main-sub">Ak sa yo vle di</span>
      </div>
    </summary>
    <div class="lbl-main-body">
      <!-- 1. FWD CYCLE -->
      <div class="lbl-card" style="border-left: 4px solid #4ade80;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_fwd_cycle.jpg" alt="Etik&egrave;t FWD CYCLE" />
        </div>
        <div>
          <div class="lbl-title" style="color: #4ade80;">FWD CYCLE vle di pak&egrave; a bon.</div>
          <p class="lbl-text">Kounye a li ap tann pou l f&egrave; Induct nan pwochen sik ki ouv&egrave; a.</p>
        </div>
      </div>

      <!-- 2. AMZL & C-PLAN -->
      <div class="lbl-card" style="border-left: 4px solid #facc15;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="Etik&egrave;t AMZL" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="Etik&egrave;t C-Plan" />
        </div>
        <div>
          <div class="lbl-title" style="color: #facc15;">AMZL / C-Plan &rarr; RECEIVE, epi INDUCT ank&ograve;.</div>
          <p class="lbl-text">Pak&egrave; a te gen yon chanjman estati, oswa sist&egrave;m nan pa ka jwenn konten&egrave; ki asosye av&egrave; l la.</p>
          <ul class="lbl-text">
            <li><strong>AMZL</strong> anjeneral vin tounen <strong>FWD CYCLE</strong>.</li>
            <li><strong>C-PLAN</strong> anjeneral vin tounen <strong>OBFC (retou)</strong>.</li>
            <li>Si <strong>RECEIVE</strong> pa t mache, se yon pwobl&egrave;m ki mwens komen&ndash;rem&egrave;t li bay Problem Solve.</li>
          </ul>
        </div>
      </div>

      <!-- 3. OBFC_SORT & OBFC_NONSORT -->
      <div class="lbl-card" style="border-left: 4px solid #fb923c;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="Etik&egrave;t OBFC Sortable" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="Etik&egrave;t OBFC Nonsort" />
        </div>
        <div>
          <div class="lbl-title" style="color: #fb923c;">Anile &ndash; Retounen nan Sant Distribisyon (FC)</div>
          <p class="lbl-text">Mete nan Stow sou pal&egrave;t Problem Solve yo. <em>*Pak&egrave; ki peze mwens pase 25 liv epi ki mezire mwens pase 18 pous long&egrave; klase k&ograve;m Sortable; sa ki pi gwo oswa pi lou yo se Nonsort (menm si pafwa gen k&egrave;k ki mal klase ki par&egrave;t).</em></p>
        </div>
      </div>

      <!-- 4. CRETS PURPLE LABEL -->
      <div class="lbl-card" style="border-left: 4px solid #c084fc;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/crets_purple_label.jpg" alt="Etik&egrave;t Vyol&egrave;t Retou Kliyan CRETS" />
        </div>
        <div>
          <div class="lbl-title" style="color: #c084fc;">Ramase Kliyan CRETS</div>
          <p class="lbl-text">Mete nan Stow nan CRETS, anjeneral Hardlines (<code>RTFC_SORTABLE</code>) oswa Softlines (<code>RTFC_SOFTLINE</code>).</p>
          <ul class="lbl-text">
            <li><strong>Eskane etik&egrave;t vyol&egrave;t la</strong>, pa ansyen etik&egrave;t livrezon an.</li>
          </ul>
        </div>
      </div>

      <!-- 5. TRK ID -->
      <div class="lbl-card" style="border-left: 4px solid #f87171;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Etik&egrave;t Trk ID" />
        </div>
        <div>
          <div class="lbl-title" style="color: #f87171;">Ou rate eskan&egrave; a. Eskane l ank&ograve;!</div>
          <p class="lbl-text">Sa vle di Avery a pa ka idantifye sa ou f&egrave;k eskane a (li pwobableman pran yon l&ograve;t k&ograve;d-ba/t&egrave;ks sou pak&egrave; a, oswa etik&egrave;t la sal/bloke).</p>
          <ul class="lbl-text">
            <li>Li <strong>pa</strong> yon estati ni yon kote, epi li <strong>pa</strong> pou Problem Solve.</li>
          </ul>
        </div>
      </div>
    </div>
  </details>
</div>`,

  hi: `
<div class="lbl-wrap">
  <details class="lbl-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="lbl-main-title">🏷️ सामान्य SAL लेबल</span>
        <span class="lbl-main-sub">और उनका क्या अर्थ है</span>
      </div>
    </summary>
    <div class="lbl-main-body">
      <!-- 1. FWD CYCLE -->
      <div class="lbl-card" style="border-left: 4px solid #4ade80;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_fwd_cycle.jpg" alt="FWD CYCLE लेबल" />
        </div>
        <div>
          <div class="lbl-title" style="color: #4ade80;">FWD CYCLE का अर्थ है कि पैकेज ठीक है।</div>
          <p class="lbl-text">यह अब अगले खुले साइकिल पर Induct होने की प्रतीक्षा कर रहा है।</p>
        </div>
      </div>

      <!-- 2. AMZL & C-PLAN -->
      <div class="lbl-card" style="border-left: 4px solid #facc15;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL लेबल" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan लेबल" />
        </div>
        <div>
          <div class="lbl-title" style="color: #facc15;">AMZL / C-Plan &rarr; RECEIVE करें, फिर दोबारा INDUCT करें।</div>
          <p class="lbl-text">पैकेज की स्थिति (status) बदली है, या सिस्टम को इसका संबंधित कंटेनर नहीं मिल रहा है।</p>
          <ul class="lbl-text">
            <li><strong>AMZL</strong> आमतौर पर <strong>FWD CYCLE</strong> बन जाता है।</li>
            <li><strong>C-PLAN</strong> आमतौर पर <strong>OBFC (रिटर्न)</strong> बन जाता है।</li>
            <li>यदि <strong>RECEIVE</strong> काम नहीं करता है, तो यह एक कम सामान्य समस्या है&ndash;इसे Problem Solve को सौंप दें।</li>
          </ul>
        </div>
      </div>

      <!-- 3. OBFC_SORT & OBFC_NONSORT -->
      <div class="lbl-card" style="border-left: 4px solid #fb923c;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable लेबल" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort लेबल" />
        </div>
        <div>
          <div class="lbl-title" style="color: #fb923c;">रद्द (Cancelled) &ndash; फ़ुलफ़िलमेंट सेंटर (FC) वापस भेजें</div>
          <p class="lbl-text">Problem Solve में पैलेट्स पर Stow करें। <em>*25 पाउंड से कम वज़न और 18 इंच से कम लंबाई वाले पैकेज Sortable के रूप में वर्गीकृत हैं; बड़े या भारी पैकेज Nonsort होते हैं (हालांकि कभी-कभी अजीब गलत वर्गीकृत पैकेज भी आ जाते हैं)।</em></p>
        </div>
      </div>

      <!-- 4. CRETS PURPLE LABEL -->
      <div class="lbl-card" style="border-left: 4px solid #c084fc;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/crets_purple_label.jpg" alt="CRETS ग्राहक रिटर्न बैंगनी लेबल" />
        </div>
        <div>
          <div class="lbl-title" style="color: #c084fc;">CRETS ग्राहक पिकअप</div>
          <p class="lbl-text">CRETS में Stow करें, आमतौर पर Hardlines (<code>RTFC_SORTABLE</code>) या Softlines (<code>RTFC_SOFTLINE</code>)।</p>
          <ul class="lbl-text">
            <li><strong>बैंगनी लेबल स्कैन करें</strong>, पुराना शिपिंग लेबल नहीं।</li>
          </ul>
        </div>
      </div>

      <!-- 5. TRK ID -->
      <div class="lbl-card" style="border-left: 4px solid #f87171;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID लेबल" />
        </div>
        <div>
          <div class="lbl-title" style="color: #f87171;">स्कैन चूक गया। इसे दोबारा स्कैन करें!</div>
          <p class="lbl-text">इसका अर्थ है कि Avery यह पहचान नहीं पा रही कि आपने अभी क्या स्कैन किया है (संभवतः पैकेज पर कोई अन्य बारकोड/टेक्स्ट स्कैन हो गया है, या लेबल गंदा/ढका हुआ है)।</p>
          <ul class="lbl-text">
            <li>यह <strong>न</strong> तो कोई स्टेटस है, न ही कोई स्थान, और यह Problem Solve के लिए <strong>नहीं</strong> है।</li>
          </ul>
        </div>
      </div>
    </div>
  </details>
</div>`,

  ur: `
<div class="lbl-wrap" dir="rtl">
  <details class="lbl-main-acc" name="debrief-sec-acc" style="border-right: 4px solid #facc15; border-left: 1px solid #3f3f46;">
    <summary>
      <div>
        <span class="lbl-main-title">🏷️ عام SAL لیبلز</span>
        <span class="lbl-main-sub">اور ان کا کیا مطلب ہے</span>
      </div>
    </summary>
    <div class="lbl-main-body">
      <!-- 1. FWD CYCLE -->
      <div class="lbl-card" style="border-right: 4px solid #4ade80; border-left: 1px solid #3f3f46;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_fwd_cycle.jpg" alt="FWD CYCLE لیبل" />
        </div>
        <div>
          <div class="lbl-title" style="color: #4ade80;">FWD CYCLE کا مطلب ہے کہ پیکج ٹھیک ہے۔</div>
          <p class="lbl-text">یہ اب اگلے کھلے سائیکل پر Induct ہونے کا انتظار کر رہا ہے۔</p>
        </div>
      </div>

      <!-- 2. AMZL & C-PLAN -->
      <div class="lbl-card" style="border-right: 4px solid #facc15; border-left: 1px solid #3f3f46;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL لیبل" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan لیبل" />
        </div>
        <div>
          <div class="lbl-title" style="color: #facc15;">AMZL / C-Plan &rarr; RECEIVE کریں، پھر دوبارہ INDUCT کریں۔</div>
          <p class="lbl-text">پیکج کی اسٹیٹس تبدیل ہوئی ہے، یا سسٹم کو اس سے منسلک کنٹینر نہیں مل رہا ہے۔</p>
          <ul class="lbl-text" style="padding-right: 18px; padding-left: 0;">
            <li><strong>AMZL</strong> عام طور پر <strong>FWD CYCLE</strong> بن جاتا ہے۔</li>
            <li><strong>C-PLAN</strong> عام طور پر <strong>OBFC (ریٹرن)</strong> بن جاتا ہے۔</li>
            <li>اگر <strong>RECEIVE</strong> کام نہ کرے، تو یہ کم عام مسئلہ ہے&ndash;اسے Problem Solve کے حوالے کر دیں۔</li>
          </ul>
        </div>
      </div>

      <!-- 3. OBFC_SORT & OBFC_NONSORT -->
      <div class="lbl-card" style="border-right: 4px solid #fb923c; border-left: 1px solid #3f3f46;">
        <div class="lbl-imgs">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable لیبل" />
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort لیبل" />
        </div>
        <div>
          <div class="lbl-title" style="color: #fb923c;">منسوخ (Cancelled) &ndash; فلفلمنٹ سینٹر (FC) واپس بھیجیں</div>
          <p class="lbl-text">Problem Solve میں پیلٹس پر Stow کریں۔ <em>*25 پاؤنڈ سے کم وزن اور 18 انچ سے کم لمبائی والے پیکجز Sortable کے طور پر درجہ بند ہیں؛ بڑے یا بھاری پیکجز Nonsort ہوتے ہیں (اگرچہ کبھی کبھار غلط درجہ بند پیکجز بھی آ جاتے ہیں)۔</em></p>
        </div>
      </div>

      <!-- 4. CRETS PURPLE LABEL -->
      <div class="lbl-card" style="border-right: 4px solid #c084fc; border-left: 1px solid #3f3f46;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/crets_purple_label.jpg" alt="CRETS کسٹمر ریٹرن جامنی لیبل" />
        </div>
        <div>
          <div class="lbl-title" style="color: #c084fc;">CRETS کسٹمر پک اپ</div>
          <p class="lbl-text">CRETS میں Stow کریں، عام طور پر Hardlines (<code>RTFC_SORTABLE</code>) یا Softlines (<code>RTFC_SOFTLINE</code>)۔</p>
          <ul class="lbl-text" style="padding-right: 18px; padding-left: 0;">
            <li><strong>جامنی لیبل اسکین کریں</strong>، پرانا شپنگ لیبل نہیں۔</li>
          </ul>
        </div>
      </div>

      <!-- 5. TRK ID -->
      <div class="lbl-card" style="border-right: 4px solid #f87171; border-left: 1px solid #3f3f46;">
        <div class="lbl-imgs single">
          <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID لیبل" />
        </div>
        <div>
          <div class="lbl-title" style="color: #f87171;">اسکین چوک گیا۔ اسے دوبارہ اسکین کریں!</div>
          <p class="lbl-text">اس کا مطلب ہے کہ Avery یہ شناخت نہیں کر پا رہی کہ آپ نے ابھی کیا اسکین کیا ہے (غالباً پیکج پر کوئی اور بارکوڈ/تحریر اسکین ہو گئی ہے، یا لیبل گندا/ڈھکا ہوا ہے)۔</p>
          <ul class="lbl-text" style="padding-right: 18px; padding-left: 0;">
            <li>یہ <strong>نہ</strong> تو کوئی اسٹیٹس ہے اور نہ ہی کوئی مقام، اور یہ Problem Solve کے لیے <strong>نہیں</strong> ہے۔</li>
          </ul>
        </div>
      </div>
    </div>
  </details>
</div>`,
};