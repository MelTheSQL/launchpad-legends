import type { LangCode } from '../types/app';

const HAZMAT_STYLES = `<style>
  .haz-acc-wrap,
  .haz-acc-wrap *,
  .haz-acc-wrap *::before,
  .haz-acc-wrap *::after {
    box-sizing: border-box;
  }
  .haz-acc-wrap {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #e4e4e7;
    padding: 4px 2px 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    max-width: 100%;
  }
  .haz-links-bar {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 2px;
  }
  .haz-link-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    background: #18181b;
    border: 1px solid #3f3f46;
    color: #e4e4e7;
    font-size: 12.5px;
    font-weight: 600;
    padding: 8px 12px;
    border-radius: 6px;
    text-decoration: none;
    line-height: 1.3;
  }
  .haz-link-row span:first-child {
    flex: 1;
    min-width: 0;
  }
  .haz-link-row span.tag {
    color: #ffb300;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .haz-link-row.alert {
    border-left: 3px solid #ef4444;
  }
  .haz-link-row.alert span.tag {
    color: #f87171;
  }
  details.haz-acc {
    background: #18181b;
    border: 1px solid #3f3f46;
    border-left: 4px solid #ffb300;
    border-radius: 8px;
    overflow: hidden;
  }
  details.haz-acc[open] {
    border-color: #ffb300;
  }
  details.haz-acc.safety {
    border-left-color: #ef4444;
  }
  details.haz-acc.safety[open] {
    border-color: #ef4444;
  }
  details.haz-acc summary {
    list-style: none;
    cursor: pointer;
    padding: 13px 14px;
    font-weight: 700;
    font-size: 14px;
    color: #ffb300;
    display: flex;
    justify-content: space-between;
    align-items: center;
    user-select: none;
    -webkit-user-select: none;
  }
  details.haz-acc.safety summary {
    color: #f87171;
  }
  details.haz-acc summary::-webkit-details-marker {
    display: none;
  }
  details.haz-acc summary::after {
    content: '+';
    font-size: 18px;
    font-weight: 700;
    color: #ffb300;
  }
  details.haz-acc.safety summary::after {
    color: #f87171;
  }
  details.haz-acc[open] summary::after {
    content: '-';
  }
  .haz-acc-body {
    padding: 12px 14px 16px;
    border-top: 1px solid #27272a;
    font-size: 13.5px;
    line-height: 1.55;
    color: #d4d4d8;
  }
  .haz-card {
    background: #222226;
    border: 1px solid #333338;
    border-radius: 6px;
    padding: 11px 12px;
    margin-bottom: 10px;
  }
  .haz-card:last-child {
    margin-bottom: 0;
  }
  .haz-card-title {
    font-weight: 700;
    font-size: 13.5px;
    margin-bottom: 4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .haz-badge {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 4px;
    white-space: nowrap;
  }
  .haz-reg-code {
    display: inline-block;
    background: #1a2634;
    color: #60a5fa;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: monospace;
    font-weight: 700;
    font-size: 11.5px;
    margin: 4px 4px 6px 0;
  }
  .haz-reg-code.purple {
    background: #2d1e38;
    color: #c084fc;
  }
  .haz-chart-box {
    background: #09090b;
    border: 1px solid #3f3f46;
    border-radius: 6px;
    padding: 6px;
    margin-bottom: 14px;
    text-align: center;
  }
  .haz-chart-box img {
    display: block;
    width: 100%;
    max-width: 100%;
    height: auto;
    border-radius: 4px;
  }
  .haz-zoom-link {
    display: inline-block;
    margin-top: 6px;
    font-size: 12px;
    font-weight: 600;
    color: #60a5fa;
    text-decoration: none;
  }
</style>`;

const HAZMAT_CONTENT_BY_LANG: Record<LangCode, string> = {
  en: `
<div class="haz-acc-wrap">
  <!-- Clean Full-Width Quick Links -->
  <div class="haz-links-bar">
    <a class="haz-link-row alert" href="https://osha.gov" target="_blank" rel="noopener noreferrer">
      <span>⚠️ File an Official OSHA Safety Complaint ↗</span>
    </a>
    <a class="haz-link-row" href="https://whistleblowers.gov" target="_blank" rel="noopener noreferrer">
      <span>⚖️ File a Whistleblower Retaliation Claim ↗</span>
    </a>
    <a class="haz-link-row" href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer">
      <span>📋 Read Official OSHA 1910.1200 HazCom Standards ↗</span>
    </a>
  </div>

  <!-- SECTION 1: DEFINITION OF HAZMAT -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>1. What Is HAZMAT? (Official Definition)</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ff5252; padding: 12px; border-radius: 0 6px 6px 0; border-top: 1px solid #442525; border-right: 1px solid #442525; border-bottom: 1px solid #442525;">
        <div style="font-size: 13px; font-weight: 700; color: #ff8a8a; text-transform: uppercase; margin-bottom: 6px;">⚖️ Official OSHA Standard 1910.1200</div>
        <p style="margin: 0; font-style: italic; color: #f4f4f5;">
          Under <strong>OSHA (Occupational Safety and Health Administration)</strong> Standard 1910.1200, a <strong>Hazardous Material (HAZMAT)</strong> is defined as any chemical or substance classified as a physical hazard or a health hazard, a simple asphyxiant, a combustible dust, a pyrophoric gas, or a hazard not otherwise classified.
        </p>
        <p style="margin: 10px 0 0; color: #fecaca;">
          <strong>In plain English:</strong> Any substance capable of causing harm to people, property, or the environment during handling or transport.
        </p>
      </div>
    </div>
  </details>

  <!-- SECTION 2: KEY TERMS & DEFINITIONS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>2. Key Terms &amp; Definitions</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title" style="color: #e1bee7;">🏢 OSHA (Occupational Safety and Health Administration)</div>
        <div>A regulatory agency under the U.S. Department of Labor whose mission is to assure safe and healthful working conditions by setting and enforcing mandatory workplace standards, training, and education protocols.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #64b5f6;">📄 SDS (Safety Data Sheet)</div>
        <div>A standardized 16-section document required by law for any hazardous substance detailing chemical properties, physical/health/environmental hazards, protective measures, and spill precautions. <strong>Always review this before managing a spill.</strong><br>
        <a href="https://osha.gov" target="_blank" rel="noopener noreferrer" style="color: #60a5fa; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 View OSHA SDS QuickCard Guide &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ba68c8;">⚠️ HCS (Hazard Communication Standard)</div>
        <div>An OSHA regulation requiring companies to maintain a complete inventory of hazardous chemicals, clearly label containers, distribute standardized data sheets, and properly train staff to handle those substances.<br>
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #c084fc; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 View Official OSHA HazCom Page &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4db6ac;">🌐 GHS (Globally Harmonized System)</div>
        <div>The <em>Globally Harmonized System of Classification and Labelling of Chemicals</em>—an international framework standardizing how chemical hazards are defined, classified, and communicated worldwide using uniform pictograms and warning formats.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ffb300;">🔥 Physical Hazard vs. Health Hazard 🧠</div>
        <ul style="margin: 4px 0 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Physical Hazard:</strong> A chemical that is a combustible liquid, compressed gas, explosive, flammable, organic peroxide, oxidizer, pyrophoric, or unstable/reactive.</li>
          <li><strong>Health Hazard:</strong> A chemical that causes acute or chronic health effects upon exposure, including carcinogens, toxic agents, reproductive toxins, irritants, corrosives, or sensitizers.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #81c784;">🛡️ PPE (Personal Protective Equipment)</div>
        <div>Specialized clothing, garments, or gear worn for protection against hazardous materials—ranging from safety glasses and nitrile gloves to respirators and chemical-resistant suits depending on the hazard level on the SDS.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff8a65;">🚨 RQ (Reportable Quantity)</div>
        <div>The minimum chemical-specific weight or volume quantity that, if spilled or released into the environment, triggers an immediate legal requirement to notify environmental response agencies.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff5252;">📞 NRC (National Response Center)</div>
        <div>The primary federal point of contact for reporting all oil, chemical, radiological, biological, and etiological discharges into the environment within the United States.</div>
      </div>
    </div>
  </details>

  <!-- SECTION 3: COMMON POINTS OF CONFUSION -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>3. Common Points of Confusion (Myths vs. Reality)</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #38bdf8;">🧹 Swiffer Wet Pads &amp; Consumer Cleaning Wipes</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">NON-HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Myth:</em> "A leaking pack of Swiffer WetJet pads is HAZMAT—throwing it in the garbage is illegal!"</div>
        <div>✅ <strong>Reality:</strong> Pre-moistened Swiffer floor pads and standard household cleaning wipes are consumer-grade surfactants and water—<strong>not regulated HAZMAT</strong>. Poly-bag to contain moisture, process as standard damage/Transfer Cart (or dispose of used/damaged wipes in standard trash). Nobody is going to jail over a Swiffer pad.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #f87171;">🛢️ Paint Cans, Solvents &amp; Motor Oil</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">ACTUAL HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Myth:</em> "Paint cans can go in the regular dumpster and spilled motor oil can just sit on the floor."</div>
        <div>✅ <strong>Reality:</strong> Oil-based paints, aerosol paints, paint thinners, and petroleum motor oil are <strong>regulated flammable/environmental hazards</strong>. They must <strong>never</strong> be tossed in general warehouse trash or left pooling on active floors—isolate on the Hazmat cart with proper spill containment.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ff8a65;">💎 Broken Glass &amp; Sharps</span>
          <span class="haz-badge" style="background: #eab30822; color: #fde047; border: 1px solid #eab308;">SHARPS BIN</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Myth:</em> "It's dangerous = Put it on the Hazmat Cart!"</div>
        <div>✅ <strong>Reality:</strong> Physical puncture/cut risk (Sharps), <strong>not</strong> a chemical hazard unless contaminated with a toxic chemical or biohazard. Never handle with bare hands or leave loose glass on Hazmat carts—use a brush/dustpan and place into a puncture-resistant Sharps container or sturdy, clearly labeled box.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #64b5f6;">📱 Damaged Electronic Devices (Lithium Batteries)</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">IS HAZMAT</span>
        </div>
        <div>✅ <strong>Is it HAZMAT?</strong> <strong>YES</strong> if the battery is swollen, punctured, leaking, or crushed. Lithium-ion batteries can enter <em>thermal runaway</em> and catch fire spontaneously.<br>
        <strong>Protocol:</strong> Isolate immediately away from flammables. Place inside a fire-retardant battery bucket or cover with dry sand/CellShield if available. <strong>Never</strong> throw in standard trash or recycling bins.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ba68c8;">🧼 Household Soaps vs. Industrial Chemicals</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">CHECK LABEL</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Myth:</em> "Every leaking dish soap or laundry detergent bottle is HAZMAT."</div>
        <div>✅ <strong>Reality:</strong> Standard consumer-grade soaps (water + mild surfactants) are non-hazmat—poly-bag to contain the leak and process as standard damage/Transfer Cart, never piled on the Hazmat cart. However, <strong>industrial-strength bleach, concentrated acids, or bulk solvents</strong> are strictly hazardous. When in doubt, check the label for <em>"Corrosive," "Flammable," "Toxic,"</em> or a chemical pictogram—if present, treat as HAZMAT.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #4ade80;">🥗 Vinegar &amp; Food Liquids</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">NON-HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Myth:</em> "It stings/smells strong = Chemical Acid!"</div>
        <div>✅ <strong>Reality:</strong> Diluted food-grade acetic acid. Clean up as a standard food spill and dispose in standard trash (or stage in Transfer Cart if held by system).</div>
      </div>

      <div style="margin-top: 10px; padding: 9px; background: #18181b; border: 1px solid #3f3f46; border-radius: 6px; text-align: center;">
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; font-size: 12.5px; font-weight: 700; text-decoration: none;">
          🔗 Receipts Included: Read Official OSHA 1910.1200 Standards Before You Argue ↗
        </a>
      </div>
    </div>
  </details>

  <!-- SECTION 4: HAZMAT CHARTS & LABELS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>4. HAZMAT Charts &amp; Placard Labels</summary>
    <div class="haz-acc-body">
      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">DOT Chart 16 – Understanding Hazmat Placards &amp; Labels</div>
      <div class="haz-chart-box">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" alt="DOT Chart 16 Hazmat Placards Labels" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" target="_blank" rel="noopener noreferrer">🔍 Tap to Open Full-Size Placard Chart ↗</a>
      </div>

      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">Hazardous Materials Shipping Chart (Table 1 &amp; 2)</div>
      <div class="haz-chart-box" style="margin-bottom: 0;">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" alt="Hazardous Materials Shipping Chart" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" target="_blank" rel="noopener noreferrer">🔍 Tap to Open Full-Size Shipping Chart ↗</a>
      </div>
    </div>
  </details>

  <!-- SECTION 5: INDOOR AIR, SANITATION & OSHA VIOLATIONS -->
  <details class="haz-acc safety" name="hazmat-acc">
    <summary>5. Workplace Safety &amp; OSHA Regulations</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ef4444; padding: 11px; border-radius: 4px; margin-bottom: 12px; color: #fecaca; font-size: 13px;">
        <strong style="color: #f87171;">⚠️ Critical Workplace Hazard Alert:</strong> Using <strong>forced-air leaf blowers indoors</strong> to clear floors creates hazardous airborne dust clouds. When the floor contains debris, garbage, or dried biohazards (such as human urine), this practice aerosolizes bacteria, chemical irritants, and particulate matter, exposing workers to severe respiratory risks, skin rashes, and eye injuries.
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">1. Illegal Indoor Cleaning Practices</div>
        <div><span class="haz-reg-code">29 CFR 1910.1053(h)</span><span class="haz-reg-code">1926.1153(f)</span></div>
        <p style="margin: 4px 0 6px;"><strong>The Regulation:</strong> OSHA strictly prohibits using compressed air or forced air (leaf blowers) to clean surfaces or floors unless used in conjunction with a ventilation system that effectively captures the airborne dust cloud, or no other cleaning method is feasible.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Violation Standard:</strong> Using a leaf blower to sweep dry dust into open warehouse space or down active aisles without localized dust-collection equipment is a direct regulatory breach.</li>
          <li><strong>Compliant Alternatives:</strong> HEPA-filtered vacuums, wet sweeping, or sweeping compounds to prevent dust suspension.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">2. Break Room Cross-Contamination</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141</span><span class="haz-reg-code purple">29 CFR 1910.1030</span></div>
        <div style="background: #251b2e; border-left: 3px solid #a855f7; padding: 8px 10px; border-radius: 4px; margin: 4px 0 8px; color: #f3e8ff; font-size: 12.5px;">
          <strong>The Reality &amp; The Law:</strong> Dragging a mop or ride-on floor cleaner through puddles and abandoned bottles of human urine on the floor, and then tracking that exact same equipment into the <strong>employee break room</strong> where we eat is bio-hazardous territory. Period.
        </div>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Sanitation Standard (1910.141):</strong> Workplaces must prevent cross-contamination of bio-wastes into eating and drinking areas.</li>
          <li style="margin-bottom: 4px;"><strong>General Duty Clause (Section 5(a)(1)):</strong> Management and staff are legally bound to keep the workplace free from recognized biological hazards.</li>
          <li><strong>Bloodborne Pathogens (1910.1030):</strong> Any trace of blood requires localized chemical isolation, strict PPE, and targeted biohazard disposal—not a casual pass with the daily floor scrubber.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">3. The Trash Can Cover-Up</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141(a)(4)</span><span class="haz-reg-code purple">29 CFR 1910.1200</span></div>
        <p style="margin: 4px 0 6px;"><strong>The Behavior:</strong> Tossing an abandoned bottle of urine into an open, indoor warehouse trash can like a forgotten Gatorade forces whoever handles or compacts that garbage bag directly into the splash zone of infectious fluids.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Hazard Communication (1910.1200):</strong> Employees have a strict legal "Right to Know" regarding hazardous exposures—tossing unlabeled bio-waste into general trash violates this.</li>
          <li><strong>Sanitation Mandate (1910.141(a)(4)):</strong> Bio-waste containers must be leak-proof with solid, tight-fitting covers and handled with protective biohazard disposal kits.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">4. Personal Protective Equipment (PPE) Failure</div>
        <div><span class="haz-reg-code">29 CFR 1910.132</span><span class="haz-reg-code">1910.134</span></div>
        <p style="margin: 4px 0 0;"><strong>The Regulation:</strong> If engineering controls cannot eliminate hazardous airborne particles, the employer must provide NIOSH-approved respirators and protective eye gear to all affected employees in the exposure zone. Forcing employees to remain in stow aisles while dust and debris are blown directly onto them without PPE violates federal safety standards.</p>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4ade80;">5. Right to Report &amp; Protection from Retaliation</div>
        <div><span class="haz-reg-code">OSHA Act Section 11(c)</span></div>
        <p style="margin: 4px 0 6px;"><strong>The Law:</strong> It is federally illegal for an employer to fire, demote, harass, mock, or negatively penalize an employee in any way for reporting safety hazards, requesting compliant equipment, or pointing out regulatory violations.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Protected Status:</strong> Performance criticism, write-ups for "delayed work," or harassment because an unsafe cleaning practice blocked your path or caused a health hazard violates federal whistleblower protections.</li>
          <li><strong>Right to Safety:</strong> Employees have the legal right to work in an environment free from recognized physical hazards that cause respiratory illness or skin injuries.</li>
        </ul>
      </div>

      <div style="font-size: 11.5px; color: #a1a1aa; text-align: center; margin-top: 10px;">
        Outlines Federal OSHA regulations for private sector commercial environments. Employees experiencing health issues should document incidents and seek medical attention immediately.
      </div>
    </div>
  </details>
</div>`,
  es: `
<div class="haz-acc-wrap">
  <!-- Clean Full-Width Quick Links -->
  <div class="haz-links-bar">
    <a class="haz-link-row alert" href="https://osha.gov" target="_blank" rel="noopener noreferrer">
      <span>⚠️ Presentar una Queja Oficial de Seguridad ante OSHA ↗</span>
    </a>
    <a class="haz-link-row" href="https://whistleblowers.gov" target="_blank" rel="noopener noreferrer">
      <span>⚖️ Presentar un Reclamo por Represalias (Whistleblower) ↗</span>
    </a>
    <a class="haz-link-row" href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer">
      <span>📋 Leer Estándares Oficiales OSHA 1910.1200 HazCom ↗</span>
    </a>
  </div>

  <!-- SECTION 1: DEFINITION OF HAZMAT -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>1. ¿Qué es HAZMAT? (Definición Oficial)</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ff5252; padding: 12px; border-radius: 0 6px 6px 0; border-top: 1px solid #442525; border-right: 1px solid #442525; border-bottom: 1px solid #442525;">
        <div style="font-size: 13px; font-weight: 700; color: #ff8a8a; text-transform: uppercase; margin-bottom: 6px;">⚖️ Estándar Oficial de OSHA 1910.1200</div>
        <p style="margin: 0; font-style: italic; color: #f4f4f5;">
          Según el Estándar 1910.1200 de <strong>OSHA (Administración de Seguridad y Salud Ocupacional)</strong>, un <strong>Material Peligroso (HAZMAT)</strong> se define como cualquier químico o sustancia clasificada como un peligro físico o un peligro para la salud, un asfixiante simple, un polvo combustible, un gas pirofórico o un peligro no clasificado de otra manera.
        </p>
        <p style="margin: 10px 0 0; color: #fecaca;">
          <strong>En español sencillo:</strong> Cualquier sustancia capaz de causar daño a las personas, la propiedad o el medio ambiente durante su manipulación o transporte.
        </p>
      </div>
    </div>
  </details>

  <!-- SECTION 2: KEY TERMS & DEFINITIONS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>2. Términos Clave y Definiciones</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title" style="color: #e1bee7;">🏢 OSHA (Administración de Seguridad y Salud Ocupacional)</div>
        <div>Una agencia reguladora del Departamento de Trabajo de EE. UU. cuya misión es garantizar condiciones de trabajo seguras y saludables estableciendo y haciendo cumplir normas obligatorias en el lugar de trabajo, capacitación y protocolos educativos.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #64b5f6;">📄 SDS (Hoja de Datos de Seguridad)</div>
        <div>Un documento estandarizado de 16 secciones exigido por ley para cualquier sustancia peligrosa que detalla propiedades químicas, peligros físicos/de salud/ambientales, medidas de protección y precauciones contra derrames. <strong>Revisa esto siempre antes de manejar un derrame.</strong><br>
        <a href="https://osha.gov" target="_blank" rel="noopener noreferrer" style="color: #60a5fa; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 Ver Guía QuickCard de SDS de OSHA &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ba68c8;">⚠️ HCS (Estándar de Comunicación de Peligros)</div>
        <div>Una regulación de OSHA que exige a las empresas mantener un inventario completo de químicos peligrosos, etiquetar claramente los contenedores, distribuir hojas de datos estandarizadas y capacitar adecuadamente al personal para manejar esas sustancias.<br>
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #c084fc; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 Ver Página Oficial de HazCom de OSHA &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4db6ac;">🌐 GHS (Sistema Globalmente Armonizado)</div>
        <div>El <em>Sistema Globalmente Armonizado de Clasificación y Etiquetado de Productos Químicos</em>: un marco internacional que estandariza cómo se definen, clasifican y comunican los peligros químicos en todo el mundo utilizando pictogramas y formatos de advertencia uniformes.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ffb300;">🔥 Peligro Físico vs. Peligro para la Salud 🧠</div>
        <ul style="margin: 4px 0 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Peligro Físico:</strong> Un químico que es un líquido combustible, gas comprimido, explosivo, inflamable, peróxido orgánico, oxidante, pirofórico o inestable/reactivo.</li>
          <li><strong>Peligro para la Salud:</strong> Un químico que causa efectos agudos o crónicos en la salud tras la exposición, incluidos carcinógenos, agentes tóxicos, toxinas reproductivas, irritantes, corrosivos o sensibilizantes.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #81c784;">🛡️ PPE (Equipo de Protección Personal)</div>
        <div>Ropa, prendas o equipo especializado que se usa para protegerse contra materiales peligrosos, desde gafas de seguridad y guantes de nitrilo hasta respiradores y trajes resistentes a químicos según el nivel de peligro en la SDS.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff8a65;">🚨 RQ (Cantidad Reportable)</div>
        <div>La cantidad mínima de peso o volumen específica de un químico que, si se derrama o libera al medio ambiente, activa un requisito legal inmediato de notificar a las agencias de respuesta ambiental.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff5252;">📞 NRC (Centro Nacional de Respuesta)</div>
        <div>El punto de contacto federal principal para reportar todas las descargas de petróleo, químicos, materiales radiológicos, biológicos y etiológicos al medio ambiente dentro de los Estados Unidos.</div>
      </div>
    </div>
  </details>

  <!-- SECTION 3: COMMON POINTS OF CONFUSION -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>3. Puntos Comunes de Confusión (Mitos vs. Realidad)</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #38bdf8;">🧹 Paños Húmedos Swiffer y Toallitas de Limpieza</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">NO ES HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mito:</em> "¡Un paquete con fugas de paños Swiffer WetJet es HAZMAT; tirarlo a la basura es ilegal!"</div>
        <div>✅ <strong>Realidad:</strong> Los paños húmedos para pisos Swiffer y las toallitas limpiadoras domésticas estándar son surfactantes de grado consumidor y agua—<strong>no son HAZMAT regulado</strong>. Mételos en una bolsa plástica (poly-bag) para contener la humedad y procésalos como daño estándar/Transfer Cart (o desecha las toallitas usadas/dañadas en la basura normal). Nadie va a ir a la cárcel por un paño Swiffer.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #f87171;">🛢️ Latas de Pintura, Solventes y Aceite de Motor</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">SÍ ES HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mito:</em> "Las latas de pintura pueden ir al contenedor normal y el aceite de motor derramado puede quedarse en el piso."</div>
        <div>✅ <strong>Realidad:</strong> Las pinturas a base de aceite, pinturas en aerosol, diluyentes de pintura y aceite de motor de petróleo son <strong>peligros inflamables/ambientales regulados</strong>. <strong>Nunca</strong> deben tirarse en la basura general del almacén ni dejarse en charcos sobre pisos activos; aíslalos en el carro Hazmat con contención adecuada para derrames.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ff8a65;">💎 Vidrio Roto y Objetos Punzocortantes</span>
          <span class="haz-badge" style="background: #eab30822; color: #fde047; border: 1px solid #eab308;">CONTENEDOR SHARPS</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mito:</em> "Es peligroso = ¡Ponlo en el Carro Hazmat!"</div>
        <div>✅ <strong>Realidad:</strong> Riesgo físico de punción/corte (Sharps), <strong>no</strong> un peligro químico a menos que esté contaminado con un químico tóxico o riesgo biológico. Nunca lo manipules con las manos desnudas ni dejes vidrio suelto en carros Hazmat; usa cepillo/recogedor y colócalo en un contenedor Sharps resistente a punciones o en una caja resistente y claramente etiquetada.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #64b5f6;">📱 Dispositivos Electrónicos Dañados (Baterías de Litio)</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">ES HAZMAT</span>
        </div>
        <div>✅ <strong>¿Es HAZMAT?</strong> <strong>SÍ</strong> si la batería está hinchada, perforada, con fugas o aplastada. Las baterías de iones de litio pueden entrar en <em>fuga térmica (thermal runaway)</em> e incendiarse espontáneamente.<br>
        <strong>Protocolo:</strong> Aísla inmediatamente lejos de materiales inflamables. Colócala dentro de un balde ignífugo para baterías o cúbrela con arena seca/CellShield si está disponible. <strong>Nunca</strong> la tires en botes de basura o reciclaje estándar.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ba68c8;">🧼 Jabones Domésticos vs. Químicos Industriales</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">REVISAR ETIQUETA</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mito:</em> "Toda botella con fugas de jabón para platos o detergente de ropa es HAZMAT."</div>
        <div>✅ <strong>Realidad:</strong> Los jabones estándar de consumo (agua + surfactantes suaves) no son hazmat; mételos en una bolsa plástica para contener la fuga y procésalos como daño estándar/Transfer Cart, nunca apilados en el carro Hazmat. Sin embargo, el <strong>cloro de fuerza industrial, ácidos concentrados o solventes a granel</strong> son estrictamente peligrosos. Ante la duda, revisa la etiqueta buscando <em>"Corrosivo", "Inflamable", "Tóxico"</em> o un pictograma químico; si está presente, trátalo como HAZMAT.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #4ade80;">🥗 Vinagre y Líquidos Alimenticios</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">NO ES HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mito:</em> "¡Arde/huele fuerte = Ácido Químico!"</div>
        <div>✅ <strong>Realidad:</strong> Ácido acético diluido de grado alimenticio. Limpia como un derrame de alimentos estándar y deséchalo en la basura normal (o colócalo en Transfer Cart si el sistema lo retiene).</div>
      </div>

      <div style="margin-top: 10px; padding: 9px; background: #18181b; border: 1px solid #3f3f46; border-radius: 6px; text-align: center;">
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; font-size: 12.5px; font-weight: 700; text-decoration: none;">
          🔗 Pruebas Incluidas: Lee los Estándares Oficiales OSHA 1910.1200 Antes de Discutir ↗
        </a>
      </div>
    </div>
  </details>

  <!-- SECTION 4: HAZMAT CHARTS & LABELS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>4. Tablas HAZMAT y Etiquetas de Carteles</summary>
    <div class="haz-acc-body">
      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">Tabla DOT 16 – Comprensión de Carteles y Etiquetas Hazmat</div>
      <div class="haz-chart-box">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" alt="DOT Chart 16 Hazmat Placards Labels" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" target="_blank" rel="noopener noreferrer">🔍 Toca para Abrir la Tabla de Etiquetas en Tamaño Completo ↗</a>
      </div>

      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">Tabla de Envío de Materiales Peligrosos (Tabla 1 y 2)</div>
      <div class="haz-chart-box" style="margin-bottom: 0;">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" alt="Hazardous Materials Shipping Chart" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" target="_blank" rel="noopener noreferrer">🔍 Toca para Abrir la Tabla de Envío en Tamaño Completo ↗</a>
      </div>
    </div>
  </details>

  <!-- SECTION 5: INDOOR AIR, SANITATION & OSHA VIOLATIONS -->
  <details class="haz-acc safety" name="hazmat-acc">
    <summary>5. Seguridad Laboral y Regulaciones de OSHA</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ef4444; padding: 11px; border-radius: 4px; margin-bottom: 12px; color: #fecaca; font-size: 13px;">
        <strong style="color: #f87171;">⚠️ Alerta Crítica de Peligro Laboral:</strong> Usar <strong>sopladores de hojas de aire forzado en interiores</strong> para limpiar pisos crea nubes de polvo peligrosas en el aire. Cuando el piso contiene escombros, basura o riesgos biológicos secos (como orina humana), esta práctica aerosoliza bacterias, irritantes químicos y partículas, exponiendo a los trabajadores a graves riesgos respiratorios, erupciones cutáneas y lesiones oculares.
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">1. Prácticas Ilegales de Limpieza en Interiores</div>
        <div><span class="haz-reg-code">29 CFR 1910.1053(h)</span><span class="haz-reg-code">1926.1153(f)</span></div>
        <p style="margin: 4px 0 6px;"><strong>La Regulación:</strong> OSHA prohíbe estrictamente usar aire comprimido o aire forzado (sopladores de hojas) para limpiar superficies o pisos, a menos que se use junto con un sistema de ventilación que capture eficazmente la nube de polvo suspendida, o que ningún otro método de limpieza sea viable.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Estándar de Violación:</strong> Usar un soplador de hojas para barrer polvo seco hacia el espacio abierto del almacén o por pasillos activos sin equipo localizado de recolección de polvo es una infracción directa de la normativa.</li>
          <li><strong>Alternativas Conformes:</strong> Aspiradoras con filtro HEPA, barrido húmedo o compuestos de barrido para evitar la suspensión de polvo.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">2. Contaminación Cruzada en la Sala de Descanso</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141</span><span class="haz-reg-code purple">29 CFR 1910.1030</span></div>
        <div style="background: #251b2e; border-left: 3px solid #a855f7; padding: 8px 10px; border-radius: 4px; margin: 4px 0 8px; color: #f3e8ff; font-size: 12.5px;">
          <strong>La Realidad y la Ley:</strong> Arrastrar un trapeador o máquina limpiadora de pisos sobre charcos y botellas abandonadas de orina humana en el piso, y luego meter ese mismo equipo en la <strong>sala de descanso de los empleados</strong> donde comemos es territorio de riesgo biológico. Punto.
        </div>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Estándar de Saneamiento (1910.141):</strong> Los lugares de trabajo deben prevenir la contaminación cruzada de desechos biológicos hacia las áreas para comer y beber.</li>
          <li style="margin-bottom: 4px;"><strong>Cláusula de Deber General (Sección 5(a)(1)):</strong> La gerencia y el personal están legalmente obligados a mantener el lugar de trabajo libre de peligros biológicos reconocidos.</li>
          <li><strong>Patógenos Transmitidos por la Sangre (1910.1030):</strong> Cualquier rastro de sangre requiere aislamiento químico localizado, PPE estricto y eliminación específica de riesgo biológico, no una pasada casual con la fregadora de pisos diaria.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">3. El Encubrimiento del Bote de Basura</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141(a)(4)</span><span class="haz-reg-code purple">29 CFR 1910.1200</span></div>
        <p style="margin: 4px 0 6px;"><strong>El Comportamiento:</strong> Tirar una botella abandonada de orina en un bote de basura abierto dentro del almacén como si fuera un Gatorade olvidado obliga a quien manipule o compacte esa bolsa de basura a entrar directamente en la zona de salpicaduras de fluidos infecciosos.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Comunicación de Peligros (1910.1200):</strong> Los empleados tienen un estricto "Derecho a Saber" legal sobre exposiciones peligrosas; tirar desechos biológicos sin etiquetar en la basura general viola esto.</li>
          <li><strong>Mandato de Saneamiento (1910.141(a)(4)):</strong> Los contenedores de desechos biológicos deben ser a prueba de fugas con tapas sólidas y herméticas, y manipularse con kits de eliminación de riesgo biológico protectores.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">4. Falla de Equipo de Protección Personal (PPE)</div>
        <div><span class="haz-reg-code">29 CFR 1910.132</span><span class="haz-reg-code">1910.134</span></div>
        <p style="margin: 4px 0 0;"><strong>La Regulación:</strong> Si los controles de ingeniería no pueden eliminar las partículas peligrosas en el aire, el empleador debe proporcionar respiradores aprobados por NIOSH y protección ocular a todos los empleados afectados en la zona de exposición. Obligar a los empleados a permanecer en los pasillos de estiba mientras se sopla polvo y escombros directamente sobre ellos sin PPE viola las normas federales de seguridad.</p>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4ade80;">5. Derecho a Reportar y Protección contra Represalias</div>
        <div><span class="haz-reg-code">OSHA Act Section 11(c)</span></div>
        <p style="margin: 4px 0 6px;"><strong>La Ley:</strong> Es ilegal a nivel federal que un empleador despida, demote, acose, se burle o penalice negativamente a un empleado de cualquier manera por reportar peligros de seguridad, solicitar equipo conforme a la norma o señalar violaciones regulatorias.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Estatus Protegido:</strong> Las críticas de desempeño, amonestaciones por "trabajo retrasado" o acoso porque una práctica de limpieza insegura bloqueó tu paso o causó un peligro para la salud violan las protecciones federales para denunciantes (whistleblowers).</li>
          <li><strong>Derecho a la Seguridad:</strong> Los empleados tienen el derecho legal de trabajar en un entorno libre de peligros físicos reconocidos que causen enfermedades respiratorias o lesiones en la piel.</li>
        </ul>
      </div>

      <div style="font-size: 11.5px; color: #a1a1aa; text-align: center; margin-top: 10px;">
        Describe las regulaciones federales de OSHA para entornos comerciales del sector privado. Los empleados que experimenten problemas de salud deben documentar los incidentes y buscar atención médica de inmediato.
      </div>
    </div>
  </details>
</div>`,
  fr: `
<div class="haz-acc-wrap">
  <!-- Clean Full-Width Quick Links -->
  <div class="haz-links-bar">
    <a class="haz-link-row alert" href="https://osha.gov" target="_blank" rel="noopener noreferrer">
      <span>⚠️ Déposer une Plainte Officielle de Sécurité auprès de l'OSHA ↗</span>
    </a>
    <a class="haz-link-row" href="https://whistleblowers.gov" target="_blank" rel="noopener noreferrer">
      <span>⚖️ Déposer une Plainte pour Représailles (Lanceur d'alerte) ↗</span>
    </a>
    <a class="haz-link-row" href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer">
      <span>📋 Lire les Normes Officielles OSHA 1910.1200 HazCom ↗</span>
    </a>
  </div>

  <!-- SECTION 1: DEFINITION OF HAZMAT -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>1. Qu'est-ce que le HAZMAT ? (Définition Officielle)</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ff5252; padding: 12px; border-radius: 0 6px 6px 0; border-top: 1px solid #442525; border-right: 1px solid #442525; border-bottom: 1px solid #442525;">
        <div style="font-size: 13px; font-weight: 700; color: #ff8a8a; text-transform: uppercase; margin-bottom: 6px;">⚖️ Norme Officielle OSHA 1910.1200</div>
        <p style="margin: 0; font-style: italic; color: #f4f4f5;">
          Selon la norme 1910.1200 de l'<strong>OSHA (Occupational Safety and Health Administration)</strong>, une <strong>Matière Dangereuse (HAZMAT)</strong> est définie comme tout produit chimique ou substance classé comme danger physique ou danger pour la santé, asphyxiant simple, poussière combustible, gaz pyrophorique ou danger non classé ailleurs.
        </p>
        <p style="margin: 10px 0 0; color: #fecaca;">
          <strong>En français clair :</strong> Toute substance capable de causer des dommages aux personnes, aux biens ou à l'environnement lors de la manipulation ou du transport.
        </p>
      </div>
    </div>
  </details>

  <!-- SECTION 2: KEY TERMS & DEFINITIONS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>2. Termes Clés et Définitions</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title" style="color: #e1bee7;">🏢 OSHA (Occupational Safety and Health Administration)</div>
        <div>Agence réglementaire relevant du Département du Travail des États-Unis dont la mission est d'assurer des conditions de travail sûres et saines en établissant et en faisant appliquer des normes obligatoires, des formations et des protocoles éducatifs.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #64b5f6;">📄 SDS (Fiche de Données de Sécurité / FDS)</div>
        <div>Document normalisé en 16 sections exigé par la loi pour toute substance dangereuse détaillant les propriétés chimiques, les dangers physiques/sanitaires/environnementaux, les mesures de protection et les précautions en cas de déversement. <strong>Consultez-la toujours avant de gérer un déversement.</strong><br>
        <a href="https://osha.gov" target="_blank" rel="noopener noreferrer" style="color: #60a5fa; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 Voir le Guide QuickCard SDS de l'OSHA &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ba68c8;">⚠️ HCS (Norme de Communication des Dangers)</div>
        <div>Réglementation OSHA obligeant les entreprises à tenir un inventaire complet des produits chimiques dangereux, à étiqueter clairement les conteneurs, à distribuer des fiches de données normalisées et à former correctement le personnel.<br>
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #c084fc; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 Voir la Page Officielle HazCom de l'OSHA &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4db6ac;">🌐 SGH / GHS (Système Général Harmonisé)</div>
        <div>Le <em>Système Général Harmonisé de classification et d'étiquetage des produits chimiques</em> — un cadre international normalisant la définition, la classification et la communication des dangers chimiques dans le monde entier à l'aide de pictogrammes et de formats d'avertissement uniformes.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ffb300;">🔥 Danger Physique vs Danger pour la Santé 🧠</div>
        <ul style="margin: 4px 0 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Danger Physique :</strong> Produit chimique qui est un liquide combustible, gaz comprimé, explosif, inflammable, peroxyde organique, comburant, pyrophorique ou instable/réactif.</li>
          <li><strong>Danger pour la Santé :</strong> Produit chimique qui provoque des effets aigus ou chroniques sur la santé lors de l'exposition, notamment les cancérogènes, agents toxiques, toxiques pour la reproduction, irritants, corrosifs ou sensibilisants.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #81c784;">🛡️ EPI / PPE (Équipement de Protection Individuelle)</div>
        <div>Vêtements, tenues ou équipements spécialisés portés pour se protéger contre les matières dangereuses — allant des lunettes de sécurité et gants en nitrile aux respirateurs et combinaisons résistantes aux produits chimiques selon le niveau de danger indiqué sur la FDS.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff8a65;">🚨 RQ (Quantité Déclarable)</div>
        <div>La quantité minimale spécifique (en poids ou volume) d'un produit chimique qui, en cas de déversement ou de rejet dans l'environnement, déclenche une obligation légale immédiate d'informer les agences d'intervention environnementale.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff5252;">📞 NRC (Centre National d'Intervention)</div>
        <div>Le principal point de contact fédéral pour signaler tous les rejets d'hydrocarbures, produits chimiques, radiologiques, biologiques et étiologiques dans l'environnement aux États-Unis.</div>
      </div>
    </div>
  </details>

  <!-- SECTION 3: COMMON POINTS OF CONFUSION -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>3. Points Fréquents de Confusion (Mythes vs Réalité)</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #38bdf8;">🧹 Lingettes Swiffer et Lingettes Ménagères</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">NON-HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mythe :</em> « Un paquet de lingettes Swiffer WetJet qui fuit est du HAZMAT — le jeter à la poubelle est illégal ! »</div>
        <div>✅ <strong>Réalité :</strong> Les lingettes humides Swiffer et les lingettes nettoyantes ménagères standard contiennent des tensioactifs grand public et de l'eau — <strong>ce n'est pas du HAZMAT réglementé</strong>. Mettez-les dans un sac plastique (poly-bag) pour contenir l'humidité et traitez-les comme dommage standard/Transfer Cart (ou jetez les lingettes usagées/abîmées aux ordures ordinaires). Personne n'ira en prison pour une lingette Swiffer.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #f87171;">🛢️ Pots de Peinture, Solvants et Huile Moteur</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">VRAI HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mythe :</em> « Les pots de peinture vont dans la benne ordinaire et l'huile moteur renversée peut rester au sol. »</div>
        <div>✅ <strong>Réalité :</strong> Les peintures à l'huile, peintures en aérosol, diluants et huiles moteur pétrolières sont des <strong>dangers inflammables/environnementaux réglementés</strong>. Ils ne doivent <strong>jamais</strong> être jetés dans les poubelles générales de l'entrepôt ni laissés en flaque sur les sols actifs — isolez-les sur le chariot Hazmat avec un confinement approprié.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ff8a65;">💎 Verre Brisé et Objets Tranchants</span>
          <span class="haz-badge" style="background: #eab30822; color: #fde047; border: 1px solid #eab308;">BAC SHARPS</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mythe :</em> « C'est dangereux = Mets-le sur le chariot Hazmat ! »</div>
        <div>✅ <strong>Réalité :</strong> Risque physique de perforation/coupure (Sharps), <strong>pas</strong> un danger chimique sauf s'il est contaminé par un produit toxique ou un danger biologique. Ne manipulez jamais à mains nues et ne laissez pas de verre en vrac sur les chariots Hazmat — utilisez une balayette/pelle et placez-le dans un conteneur Sharps résistant à la perforation ou une boîte solide clairement étiquetée.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #64b5f6;">📱 Appareils Électroniques Endommagés (Batteries au Lithium)</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">EST HAZMAT</span>
        </div>
        <div>✅ <strong>Est-ce du HAZMAT ?</strong> <strong>OUI</strong> si la batterie est gonflée, perforée, fuit ou est écrasée. Les batteries lithium-ion peuvent entrer en <em>emballement thermique</em> et prendre feu spontanément.<br>
        <strong>Protocole :</strong> Isolez immédiatement loin des matières inflammables. Placez-la dans un seau ignifuge pour batteries ou couvrez-la de sable sec/CellShield si disponible. <strong>Ne jamais</strong> jeter dans les poubelles ordinaires ou bacs de recyclage.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ba68c8;">🧼 Savons Ménagers vs Produits Chimiques Industriels</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">VÉRIFIER ÉTIQUETTE</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mythe :</em> « Chaque bouteille de liquide vaisselle ou de lessive qui fuit est du HAZMAT. »</div>
        <div>✅ <strong>Réalité :</strong> Les savons grand public standard (eau + tensioactifs doux) ne sont pas du hazmat — mettez en sac plastique pour contenir la fuite et traitez comme dommage standard/Transfer Cart, jamais empilés sur le chariot Hazmat. Cependant, <strong>l'eau de Javel industrielle, les acides concentrés ou solvants en vrac</strong> sont strictement dangereux. En cas de doute, vérifiez la présence de mentions <em>« Corrosif », « Inflammable », « Toxique »</em> ou d'un pictogramme chimique — si présent, traitez comme HAZMAT.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #4ade80;">🥗 Vinaigre et Liquides Alimentaires</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">NON-HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mythe :</em> « Ça pique/sent fort = Acide Chimique ! »</div>
        <div>✅ <strong>Réalité :</strong> Acide acétique dilué de qualité alimentaire. Nettoyez comme un déversement alimentaire ordinaire et jetez aux ordures standard (ou placez dans le Transfer Cart si retenu par le système).</div>
      </div>

      <div style="margin-top: 10px; padding: 9px; background: #18181b; border: 1px solid #3f3f46; border-radius: 6px; text-align: center;">
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; font-size: 12.5px; font-weight: 700; text-decoration: none;">
          🔗 Preuves Incluses : Lisez les Normes Officielles OSHA 1910.1200 Avant de Discuter ↗
        </a>
      </div>
    </div>
  </details>

  <!-- SECTION 4: HAZMAT CHARTS & LABELS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>4. Tableaux HAZMAT et Étiquettes de Placards</summary>
    <div class="haz-acc-body">
      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">Tableau DOT 16 – Comprendre les Placards et Étiquettes Hazmat</div>
      <div class="haz-chart-box">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" alt="DOT Chart 16 Hazmat Placards Labels" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" target="_blank" rel="noopener noreferrer">🔍 Appuyez pour Ouvrir le Tableau des Étiquettes en Taille Réelle ↗</a>
      </div>

      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">Tableau d'Expédition des Matières Dangereuses (Tableaux 1 &amp; 2)</div>
      <div class="haz-chart-box" style="margin-bottom: 0;">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" alt="Hazardous Materials Shipping Chart" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" target="_blank" rel="noopener noreferrer">🔍 Appuyez pour Ouvrir le Tableau d'Expédition en Taille Réelle ↗</a>
      </div>
    </div>
  </details>

  <!-- SECTION 5: INDOOR AIR, SANITATION & OSHA VIOLATIONS -->
  <details class="haz-acc safety" name="hazmat-acc">
    <summary>5. Sécurité au Travail et Réglementations OSHA</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ef4444; padding: 11px; border-radius: 4px; margin-bottom: 12px; color: #fecaca; font-size: 13px;">
        <strong style="color: #f87171;">⚠️ Alerte Critique de Danger au Travail :</strong> L'utilisation de <strong>souffleurs de feuilles à air pulsé en intérieur</strong> pour nettoyer les sols crée des nuages de poussière dangereux en suspension. Lorsque le sol contient des débris, des déchets ou des risques biologiques séchés (tels que de l'urine humaine), cette pratique aérosolise des bactéries, des irritants chimiques et des particules fines, exposant les travailleurs à de graves risques respiratoires, éruptions cutanées et blessures oculaires.
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">1. Pratiques Illégales de Nettoyage Intérieur</div>
        <div><span class="haz-reg-code">29 CFR 1910.1053(h)</span><span class="haz-reg-code">1926.1153(f)</span></div>
        <p style="margin: 4px 0 6px;"><strong>La Réglementation :</strong> L'OSHA interdit strictement l'utilisation d'air comprimé ou d'air pulsé (souffleurs de feuilles) pour nettoyer des surfaces ou des sols, sauf s'ils sont utilisés conjointement avec un système de ventilation captant efficacement le nuage de poussière en suspension, ou si aucune autre méthode de nettoyage n'est réalisable.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Norme d'Infraction :</strong> Utiliser un souffleur de feuilles pour balayer la poussière sèche dans un entrepôt ouvèrt ou le long d'allées actives sans équipement localisé de collecte des poussières constitue une infraction réglementaire directe.</li>
          <li><strong>Alternatives Conformes :</strong> Aspirateurs équipés de filtres HEPA, balayage humide ou produits de balayage anti-poussière.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">2. Contamination Croisée de la Salle de Pause</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141</span><span class="haz-reg-code purple">29 CFR 1910.1030</span></div>
        <div style="background: #251b2e; border-left: 3px solid #a855f7; padding: 8px 10px; border-radius: 4px; margin: 4px 0 8px; color: #f3e8ff; font-size: 12.5px;">
          <strong>La Réalité et la Loi :</strong> Passer une serpillière ou une autolaveuse dans des flaques et bouteilles abandonnées d'urine humaine au sol, puis faire entrer ce même équipement dans la <strong>salle de pause des employés</strong> où nous mangeons relève du danger biologique. Point final.
        </div>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Norme d'Assainissement (1910.141) :</strong> Les lieux de travail doivent empêcher toute contamination croisée des déchets biologiques dans les zones de restauration.</li>
          <li style="margin-bottom: 4px;"><strong>Clause d'Obligation Générale (Section 5(a)(1)) :</strong> La direction et le personnel sont légalement tenus de maintenir le lieu de travail exempt de dangers biologiques reconnus.</li>
          <li><strong>Pathogènes Transmissibles par le Sang (1910.1030) :</strong> Toute trace de sang exige une isolation chimique localisée, un EPI strict et une élimination ciblée des déchets biologiques — pas un simple passage de l'autolaveuse quotidienne.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">3. La Dissimulation dans la Poubelle</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141(a)(4)</span><span class="haz-reg-code purple">29 CFR 1910.1200</span></div>
        <p style="margin: 4px 0 6px;"><strong>Le Comportement :</strong> Jeter une bouteille d'urine abandonnée dans une poubelle ouverte à l'intérieur de l'entrepôt comme un vieux Gatorade expose directement quiconque manipule ou compacte ce sac poubelle aux éclaboussures de fluides infectieux.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Communication des Dangers (1910.1200) :</strong> Les employés ont un « Droit de Savoir » légal strict concernant les expositions dangereuses — jeter des déchets biologiques non étiquetés dans les ordures générales enfreint cette loi.</li>
          <li><strong>Obligation Sanitaire (1910.141(a)(4)) :</strong> Les conteneurs de déchets biologiques doivent être étanches avec des couvercles solides et hermétiques, et manipulés avec des kits de protection adaptés.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">4. Défaut d'Équipement de Protection Individuelle (EPI)</div>
        <div><span class="haz-reg-code">29 CFR 1910.132</span><span class="haz-reg-code">1910.134</span></div>
        <p style="margin: 4px 0 0;"><strong>La Réglementation :</strong> Si les contrôles techniques ne peuvent éliminer les particules dangereuses en suspension dans l'air, l'employeur doit fournir des respirateurs homologués NIOSH et des lunettes de protection à tous les employés exposés. Forcer les employés à rester dans les allées de rangement pendant que de la poussière et des débris sont soufflés directement sur eux sans EPI enfreint les normes fédérales de sécurité.</p>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4ade80;">5. Droit de Signalement et Protection contre les Représailles</div>
        <div><span class="haz-reg-code">OSHA Act Section 11(c)</span></div>
        <p style="margin: 4px 0 6px;"><strong>La Loi :</strong> Il est illégal au niveau fédéral pour un employeur de licencier, rétrograder, harceler, moquer ou pénaliser négativement un employé de quelque manière que ce soit pour avoir signalé des risques de sécurité, demandé un équipement conforme ou relevé des infractions réglementaires.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Statut Protégé :</strong> Les critiques de performance, avertissements pour « retard de travail » ou le harcèlement parce qu'une pratique de nettoyage dangereuse bloquait votre passage ou causait un risque sanitaire violent les protections fédérales des lanceurs d'alerte.</li>
          <li><strong>Droit à la Sécurité :</strong> Les employés ont le droit légal de travailler dans un environnement exempt de dangers physiques reconnus provoquant des maladies respiratoires ou des lésions cutanées.</li>
        </ul>
      </div>

      <div style="font-size: 11.5px; color: #a1a1aa; text-align: center; margin-top: 10px;">
        Présente les réglementations fédérales de l'OSHA pour les environnements commerciaux du secteur privé. Les employés présentant des problèmes de santé doivent documenter les incidents et consulter un médecin immédiatement.
      </div>
    </div>
  </details>
</div>`,
  ht: `
<div class="haz-acc-wrap">
  <!-- Clean Full-Width Quick Links -->
  <div class="haz-links-bar">
    <a class="haz-link-row alert" href="https://osha.gov" target="_blank" rel="noopener noreferrer">
      <span>⚠️ Depoze yon Plent Sekirite Ofisyèl nan OSHA ↗</span>
    </a>
    <a class="haz-link-row" href="https://whistleblowers.gov" target="_blank" rel="noopener noreferrer">
      <span>⚖️ Depoze yon Reklamasyon pou Vanjans (Whistleblower) ↗</span>
    </a>
    <a class="haz-link-row" href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer">
      <span>📋 Li Estanda Ofisyèl OSHA 1910.1200 HazCom yo ↗</span>
    </a>
  </div>

  <!-- SECTION 1: DEFINITION OF HAZMAT -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>1. Kisa HAZMAT Ye? (Definisyon Ofisyèl)</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ff5252; padding: 12px; border-radius: 0 6px 6px 0; border-top: 1px solid #442525; border-right: 1px solid #442525; border-bottom: 1px solid #442525;">
        <div style="font-size: 13px; font-weight: 700; color: #ff8a8a; text-transform: uppercase; margin-bottom: 6px;">⚖️ Estanda Ofisyèl OSHA 1910.1200</div>
        <p style="margin: 0; font-style: italic; color: #f4f4f5;">
          Dapre Estanda 1910.1200 <strong>OSHA (Administrasyon Sekirite ak Sante nan Travay)</strong>, yon <strong>Materyèl Danjere (HAZMAT)</strong> defini kòm nenpòt pwodui chimik oswa sibstans ki klase kòm yon danje fizik oswa yon danje pou sante, yon asfiksyant senp, yon pousyè ki ka pran dife, yon gaz piwoforik, oswa yon danje ki pa klase yon lòt kote.
        </p>
        <p style="margin: 10px 0 0; color: #fecaca;">
          <strong>Nan langaj senp:</strong> Nenpòt sibstans ki kapab fè moun, pwopriyete, oswa anviwònman an mal pandan y ap manyen li oswa transpòte li.
        </p>
      </div>
    </div>
  </details>

  <!-- SECTION 2: KEY TERMS & DEFINITIONS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>2. Tèm Kle ak Definisyon</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title" style="color: #e1bee7;">🏢 OSHA (Administrasyon Sekirite ak Sante nan Travay)</div>
        <div>Yon ajans regilasyon anba Depatman Travay Etazini ki gen misyon pou asire kondisyon travay ki an sekirite epi ki bon pou sante lè li etabli epi fè respekte estanda obligatwa nan travay, fòmasyon, ak pwotokòl edikasyon.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #64b5f6;">📄 SDS (Fèy Done Sekirite)</div>
        <div>Yon dokiman estanda 16 seksyon lalwa egzije pou nenpòt sibstans danjere ki detaye pwopriyete chimik yo, danje fizik/sante/anviwònman, mezi pwoteksyon, ak prekosyon pou debòdman. <strong>Toujou revize sa anvan ou jere yon debòdman.</strong><br>
        <a href="https://osha.gov" target="_blank" rel="noopener noreferrer" style="color: #60a5fa; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 Gade Gid QuickCard SDS OSHA a &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ba68c8;">⚠️ HCS (Estanda Kominikasyon Danje)</div>
        <div>Yon règleman OSHA ki mande konpayi yo kenbe yon envantè konplè pwodui chimik danjere, make veso yo klèman, distribye fèy done estanda, epi fòme anplwaye yo byen pou manyen sibstans sa yo.<br>
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #c084fc; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 Gade Paj Ofisyèl HazCom OSHA a &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4db6ac;">🌐 GHS (Sistèm Globalman Amonize)</div>
        <div><em>Sistèm Globalman Amonize pou Klasifikasyon ak Etiketaj Pwodui Chimik</em>—yon kad entènasyonal ki estandadize fason yo defini, klase, epi kominike danje chimik atravè lemond lè l sèvi avèk piktogram ak fòma avètisman inifòm.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ffb300;">🔥 Danje Fizik kont Danje pou Sante 🧠</div>
        <ul style="margin: 4px 0 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Danje Fizik:</strong> Yon pwodui chimik ki se yon likid ki ka boule, gaz konprese, eksplozif, enflamab, peroksid òganik, oksidan, piwoforik, oswa enstab/reyaktif.</li>
          <li><strong>Danje pou Sante:</strong> Yon pwodui chimik ki lakòz efè egi oswa kwonik sou sante lè yon moun ekspoze a li, tankou kanserojèn, ajan toksik, toksin repwodiktif, iritan, kowozif, oswa sansibilizatè.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #81c784;">🛡️ PPE (Ekipman Pwoteksyon Pèsonèl)</div>
        <div>Rad espesyalize, abiman, oswa ekipman yo mete pou pwoteksyon kont materyèl danjere—soti nan linèt sekirite ak gan nitril rive nan respiratè ak kostim ki reziste pwodui chimik selon nivo danje ki sou SDS la.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff8a65;">🚨 RQ (Kantite ki Dwe Rapòte)</div>
        <div>Kantite pwa oswa volim minimòm espesifik pou yon pwodui chimik ki, si li koule oswa lage nan anviwònman an, deklanche yon obligasyon legal imedya pou avèti ajans entèvansyon anviwònman yo.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff5252;">📞 NRC (Sant Nasyonal Repons)</div>
        <div>Prensipal pwen kontak federal pou rapòte tout debòdman lwil, pwodui chimik, radyoaktif, byolojik, ak etyolojik nan anviwònman an andedan Etazini.</div>
      </div>
    </div>
  </details>

  <!-- SECTION 3: COMMON POINTS OF CONFUSION -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>3. Pwen Konfizyon Komen (Mit kont Reyalite)</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #38bdf8;">🧹 Ti Sèvyèt Mouye Swiffer ak Ti Sèvyèt Netwayaj Kay</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">PA HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mit:</em> "Yon pake ti sèvyèt Swiffer WetJet k ap koule se HAZMAT—jete l nan fatra se ilegal!"</div>
        <div>✅ <strong>Reyalite:</strong> Ti sèvyèt planche Swiffer mouye yo ak ti sèvyèt netwayaj kay estanda yo se savon dou pou konsomatè ak dlo—<strong>pa HAZMAT reglemante</strong>. Mete l nan poly-bag pou kenbe imidite a, trete l kòm domaj estanda/Transfer Cart (oswa jete ti sèvyèt itilize/domaje nan fatra nòmal). Pèsonn p ap ale nan prizon pou yon ti sèvyèt Swiffer.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #f87171;">🛢️ Bwat Penti, Solvan ak Lwil Motè</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">VRE HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mit:</em> "Bwat penti ka ale nan gwo bwat fatra nòmal la epi lwil motè ki koule ka jis rete atè a."</div>
        <div>✅ <strong>Reyalite:</strong> Penti a baz lwil, penti espre, diluant penti, ak lwil motè petwòl se <strong>danje enflamab/anviwònman reglemante</strong>. Yo pa dwe <strong>janm</strong> jete nan fatra jeneral depo a oswa kite ap fè flak dlo sou planche aktif—izole yo sou charyo Hazmat la ak bon jan kontwòl debòdman.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ff8a65;">💎 Vè Kase ak Bagay File (Sharps)</span>
          <span class="haz-badge" style="background: #eab30822; color: #fde047; border: 1px solid #eab308;">BWAT SHARPS</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mit:</em> "Li danjere = Mete l sou Charyo Hazmat la!"</div>
        <div>✅ <strong>Reyalite:</strong> Risk fizik pou pike/koupe (Sharps), <strong>pa</strong> yon danje chimik sof si li kontamine ak yon pwodui chimik toksik oswa danje byolojik. Pa janm manyen l ak men touni oswa kite vè gaye sou charyo Hazmat—sèvi ak yon bwòs/pèl fatra epi mete l nan yon veso Sharps ki reziste pike oswa yon bwat solid ki byen make.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #64b5f6;">📱 Aparèy Elektwonik ki Domaje (Batri Lityòm)</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">SE HAZMAT</span>
        </div>
        <div>✅ <strong>Èske se HAZMAT?</strong> <strong>WI</strong> si batri a anfle, pèse, ap koule, oswa kraze. Batri ityòm-iyon ka antre nan <em>chalè san kontwòl (thermal runaway)</em> epi pran dife poukont yo.<br>
        <strong>Pwotokòl:</strong> Izole imedyatman lwen bagay ki ka pran dife. Mete l andedan yon bokit batri ki reziste dife oswa kouvri l ak sab sèk/CellShield si li disponib. <strong>Pa janm</strong> jete l nan fatra nòmal oswa bwat resiklaj.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ba68c8;">🧼 Savon Kay kont Pwodui Chimik Endistriyèl</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">TCHEKE ETIKÈT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mit:</em> "Chak boutèy savon vèsèl oswa savon lesiv k ap koule se HAZMAT."</div>
        <div>✅ <strong>Reyalite:</strong> Savon estanda pou konsomatè (dlo + savon dou) pa hazmat—mete l nan poly-bag pou kenbe fwit la epi trete l kòm domaj estanda/Transfer Cart, pa janm anpile sou charyo Hazmat la. Sepandan, <strong>klowòks fòs endistriyèl, asid konsantre, oswa solvan an gwo</strong> vrèman danjere. Lè w gen dout, tcheke etikèt la pou wè si gen <em>"Kowozif", "Enflamab", "Toksik"</em> oswa yon piktogram chimik—si li la, trete l kòm HAZMAT.</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #4ade80;">🥗 Vinèg ak Likid Manje</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">PA HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>Mit:</em> "Li pike/santi fò = Asid Chimik!"</div>
        <div>✅ <strong>Reyalite:</strong> Asid asetik dilye pou manje. Netwaye l kòm yon debòdman manje estanda epi jete l nan fatra nòmal (oswa mete l nan Transfer Cart si sistèm nan kenbe l).</div>
      </div>

      <div style="margin-top: 10px; padding: 9px; background: #18181b; border: 1px solid #3f3f46; border-radius: 6px; text-align: center;">
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; font-size: 12.5px; font-weight: 700; text-decoration: none;">
          🔗 Prèv Enkli: Li Estanda Ofisyèl OSHA 1910.1200 yo Anvan Ou Diskite ↗
        </a>
      </div>
    </div>
  </details>

  <!-- SECTION 4: HAZMAT CHARTS & LABELS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>4. Tablo HAZMAT ak Etikèt Afich</summary>
    <div class="haz-acc-body">
      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">Tablo DOT 16 – Konprann Afich ak Etikèt Hazmat</div>
      <div class="haz-chart-box">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" alt="DOT Chart 16 Hazmat Placards Labels" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" target="_blank" rel="noopener noreferrer">🔍 Peze pou Louvri Tablo Etikèt la an Gwo ↗</a>
      </div>

      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">Tablo Ekspedisyon Materyèl Danjere (Tablo 1 &amp; 2)</div>
      <div class="haz-chart-box" style="margin-bottom: 0;">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" alt="Hazardous Materials Shipping Chart" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" target="_blank" rel="noopener noreferrer">🔍 Peze pou Louvri Tablo Ekspedisyon an an Gwo ↗</a>
      </div>
    </div>
  </details>

  <!-- SECTION 5: INDOOR AIR, SANITATION & OSHA VIOLATIONS -->
  <details class="haz-acc safety" name="hazmat-acc">
    <summary>5. Sekirite nan Travay ak Règleman OSHA</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ef4444; padding: 11px; border-radius: 4px; margin-bottom: 12px; color: #fecaca; font-size: 13px;">
        <strong style="color: #f87171;">⚠️ Alèt Kritik Danje nan Travay:</strong> Sèvi ak <strong>souflè fèy ak lè fòse anndan bilding nan</strong> pou netwaye planche kreye nyaj pousyè danjere nan lè a. Lè planche a gen debri, fatra, oswa danje byolojik sèch (tankou pipi moun), pratik sa a voye bakteri, iritan chimik, ak patikil nan lè a, sa ki ekspoze travayè yo a gwo risk respiratwa, gratèl sou po, ak blesi nan je.
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">1. Pratik Netwayaj Anndan ki Ilegal</div>
        <div><span class="haz-reg-code">29 CFR 1910.1053(h)</span><span class="haz-reg-code">1926.1153(f)</span></div>
        <p style="margin: 4px 0 6px;"><strong>Règleman an:</strong> OSHA entèdi estrikteman sèvi ak lè konprese oswa lè fòse (souflè fèy) pou netwaye sifas oswa planche sof si yo itilize l ansanm ak yon sistèm vantilasyon ki kaptire nyaj pousyè a efikasman, oswa pa gen okenn lòt metòd netwayaj ki posib.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Estanda Vyolasyon:</strong> Sèvi ak yon souflè fèy pou bale pousyè sèch nan espas depo ouvè oswa nan ale aktif san ekipman lokalize pou ranmase pousyè se yon vyolasyon regilasyon dirèk.</li>
          <li><strong>Altènatif ki Konfòm:</strong> Aspiratè ak filtè HEPA, bale mouye, oswa pwodui bale pou anpeche pousyè leve nan lè a.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">2. Kontaminasyon Kwaze nan Sal Repo (Break Room)</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141</span><span class="haz-reg-code purple">29 CFR 1910.1030</span></div>
        <div style="background: #251b2e; border-left: 3px solid #a855f7; padding: 8px 10px; border-radius: 4px; margin: 4px 0 8px; color: #f3e8ff; font-size: 12.5px;">
          <strong>Reyalite a ak Lalwa:</strong> Trennen yon mòp oswa yon machin netwayaj planche nan flak dlo ak boutèy pipi moun ki abandone atè a, epi answit mennen menm ekipman sa a nan <strong>sal repo anplwaye yo</strong> kote n ap manje se teritwa danje byolojik. Pwen final.
        </div>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Estanda Sanitasyon (1910.141):</strong> Lye travay yo dwe anpeche kontaminasyon kwaze dechè byolojik antre nan zòn kote moun manje ak bwè.</li>
          <li style="margin-bottom: 4px;"><strong>Kloz Devwa Jeneral (Seksyon 5(a)(1)):</strong> Direksyon an ak anplwaye yo oblije legalman kenbe lye travay la san danje byolojik ki rekonèt.</li>
          <li><strong>Patojèn nan San (1910.1030):</strong> Nenpòt tras san mande izolasyon chimik lokalize, PPE strik, ak eliminasyon sible pou danje byolojik—pa yon senp pasaj ak machin lave planche chak jou a.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">3. Kache Dechè nan Bwat Fatra</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141(a)(4)</span><span class="haz-reg-code purple">29 CFR 1910.1200</span></div>
        <p style="margin: 4px 0 6px;"><strong>Konpòtman an:</strong> Jete yon boutèy pipi abandone nan yon bwat fatra ouvè anndan depo a tankou yon Gatorade bliye fòse nenpòt moun ki manyen oswa konpakte sak fatra sa a antre dirèkteman nan zòn pwojeksyon likid enfektye.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Kominikasyon Danje (1910.1200):</strong> Anplwaye yo gen yon "Dwa pou Konnen" legal strik konsènan ekspozisyon danjere—jete dechè byolojik san etikèt nan fatra jeneral vyole sa.</li>
          <li><strong>Manda Sanitasyon (1910.141(a)(4)):</strong> Veso dechè byolojik yo dwe pa koule ak kouvèti solid ki fèmen byen sere, epi yo dwe manyen ak twous pwoteksyon pou jete danje byolojik.</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">4. Mank Ekipman Pwoteksyon Pèsonèl (PPE)</div>
        <div><span class="haz-reg-code">29 CFR 1910.132</span><span class="haz-reg-code">1910.134</span></div>
        <p style="margin: 4px 0 0;"><strong>Règleman an:</strong> Si kontwòl jeni yo pa ka elimine patikil danjere nan lè a, patwon an dwe bay respiratè NIOSH apwouve ak pwoteksyon pou je bay tout anplwaye ki afekte nan zòn ekspozisyon an. Fòse anplwaye yo rete nan ale stow yo pandan y ap soufle pousyè ak debri dirèkteman sou yo san PPE vyole estanda sekirite federal yo.</p>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4ade80;">5. Dwa pou Rapòte ak Pwoteksyon kont Vanjans</div>
        <div><span class="haz-reg-code">OSHA Act Section 11(c)</span></div>
        <p style="margin: 4px 0 6px;"><strong>Lalwa:</strong> Li ilegal nan nivo federal pou yon patwon revoke, desann grad, asele, pase nan betiz, oswa penalize yon anplwaye negatifman nan okenn fason paske li rapòte danje sekirite, mande ekipman ki konfòm, oswa montre vyolasyon regilasyon.</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>Estati Pwoteje:</strong> Kritik sou pèfòmans, avètisman pou "travay an reta," oswa asèlman paske yon pratik netwayaj ki pa an sekirite te bloke chemen w oswa lakòz yon danje sante vyole pwoteksyon federal pou moun k ap denonse abi (whistleblowers).</li>
          <li><strong>Dwa a Sekirite:</strong> Anplwaye yo gen dwa legal pou travay nan yon anviwònman ki san danje fizik rekonèt ki lakòz maladi respiratwa oswa blesi sou po.</li>
        </ul>
      </div>

      <div style="font-size: 11.5px; color: #a1a1aa; text-align: center; margin-top: 10px;">
        Prezante règleman federal OSHA pou anviwònman komèsyal sektè prive. Anplwaye ki gen pwoblèm sante dwe dokimante ensidan yo epi chèche swen medikal imedyatman.
      </div>
    </div>
  </details>
</div>`,
  hi: `
<div class="haz-acc-wrap">
  <!-- Clean Full-Width Quick Links -->
  <div class="haz-links-bar">
    <a class="haz-link-row alert" href="https://osha.gov" target="_blank" rel="noopener noreferrer">
      <span>⚠️ आधिकारिक OSHA सुरक्षा शिकायत दर्ज करें ↗</span>
    </a>
    <a class="haz-link-row" href="https://whistleblowers.gov" target="_blank" rel="noopener noreferrer">
      <span>⚖️ व्हिसलब्लोअर प्रतिशोध दावा दर्ज करें ↗</span>
    </a>
    <a class="haz-link-row" href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer">
      <span>📋 आधिकारिक OSHA 1910.1200 HazCom मानक पढ़ें ↗</span>
    </a>
  </div>

  <!-- SECTION 1: DEFINITION OF HAZMAT -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>1. HAZMAT क्या है? (आधिकारिक परिभाषा)</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ff5252; padding: 12px; border-radius: 0 6px 6px 0; border-top: 1px solid #442525; border-right: 1px solid #442525; border-bottom: 1px solid #442525;">
        <div style="font-size: 13px; font-weight: 700; color: #ff8a8a; text-transform: uppercase; margin-bottom: 6px;">⚖️ आधिकारिक OSHA मानक 1910.1200</div>
        <p style="margin: 0; font-style: italic; color: #f4f4f5;">
          <strong>OSHA (व्यावसायिक सुरक्षा और स्वास्थ्य प्रशासन)</strong> मानक 1910.1200 के तहत, एक <strong>खतरनाक सामग्री (HAZMAT)</strong> को किसी भी ऐसे रसायन या पदार्थ के रूप में परिभाषित किया गया है जिसे भौतिक खतरे या स्वास्थ्य खतरे, साधारण श्वासावरोधक (simple asphyxiant), ज्वलनशील धूल, पायरोफोरिक गैस, या अन्यथा वर्गीकृत न किए गए खतरे के रूप में वर्गीकृत किया गया है।
        </p>
        <p style="margin: 10px 0 0; color: #fecaca;">
          <strong>सरल शब्दों में:</strong> कोई भी पदार्थ जो हैंडलिंग या परिवहन के दौरान लोगों, संपत्ति या पर्यावरण को नुकसान पहुँचाने में सक्षम है।
        </p>
      </div>
    </div>
  </details>

  <!-- SECTION 2: KEY TERMS & DEFINITIONS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>2. मुख्य शब्द और परिभाषाएँ</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title" style="color: #e1bee7;">🏢 OSHA (व्यावसायिक सुरक्षा और स्वास्थ्य प्रशासन)</div>
        <div>अमेरिकी श्रम विभाग के अधीन एक नियामक एजेंसी जिसका मिशन अनिवार्य कार्यस्थल मानकों, प्रशिक्षण और शिक्षा प्रोटोकॉल को निर्धारित और लागू करके सुरक्षित और स्वस्थ कार्य परिस्थितियों को सुनिश्चित करना है।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #64b5f6;">📄 SDS (सुरक्षा डेटा शीट)</div>
        <div>किसी भी खतरनाक पदार्थ के लिए कानून द्वारा आवश्यक एक मानकीकृत 16-अनुभाग दस्तावेज़ जिसमें रासायनिक गुणों, भौतिक/स्वास्थ्य/पर्यावरणीय खतरों, सुरक्षात्मक उपायों और रिसाव सावधानियों का विवरण होता है। <strong>रिसाव का प्रबंधन करने से पहले हमेशा इसकी समीक्षा करें।</strong><br>
        <a href="https://osha.gov" target="_blank" rel="noopener noreferrer" style="color: #60a5fa; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 OSHA SDS QuickCard गाइड देखें &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ba68c8;">⚠️ HCS (खतरा संचार मानक)</div>
        <div>एक OSHA विनियमन जिसके तहत कंपनियों को खतरनाक रसायनों की पूरी सूची बनाए रखनी होती है, कंटेनरों पर स्पष्ट रूप से लेबल लगाना होता है, मानकीकृत डेटा शीट वितरित करनी होती है, और उन पदार्थों को संभालने के लिए कर्मचारियों को उचित रूप से प्रशिक्षित करना होता है।<br>
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #c084fc; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 आधिकारिक OSHA HazCom पेज देखें &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4db6ac;">🌐 GHS (विश्व स्तर पर सामंजस्यपूर्ण प्रणाली)</div>
        <div><em>रसायनों के वर्गीकरण और लेबलिंग की विश्व स्तर पर सामंजस्यपूर्ण प्रणाली</em>—एक अंतरराष्ट्रीय ढांचा जो समान चित्रलेखों (pictograms) और चेतावनी प्रारूपों का उपयोग करके दुनिया भर में रासायनिक खतरों को परिभाषित, वर्गीकृत और संप्रेषित करने के तरीके को मानकीकृत करता है।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ffb300;">🔥 भौतिक खतरा बनाम स्वास्थ्य खतरा 🧠</div>
        <ul style="margin: 4px 0 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>भौतिक खतरा:</strong> एक रसायन जो ज्वलनशील तरल, संपीड़ित गैस, विस्फोटक, ज्वलनशील, कार्बनिक पेरोक्साइड, ऑक्सीडाइज़र, पायरोफोरिक, या अस्थिर/प्रतिक्रियाशील है।</li>
          <li><strong>स्वास्थ्य खतरा:</strong> एक रसायन जो संपर्क में आने पर तीव्र या दीर्घकालिक स्वास्थ्य प्रभाव पैदा करता है, जिसमें कार्सिनोजेन्स, विषाक्त एजेंट, प्रजनन विषाक्त पदार्थ, जलन पैदा करने वाले, संक्षारक (corrosives), या सेंसिटाइज़र शामिल हैं।</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #81c784;">🛡️ PPE (व्यक्तिगत सुरक्षा उपकरण)</div>
        <div>खतरनाक सामग्रियों से सुरक्षा के लिए पहने जाने वाले विशेष कपड़े, परिधान या गियर—SDS पर खतरे के स्तर के आधार पर सुरक्षा चश्मे और नाइट्राइल दस्ताने से लेकर रेस्पिरेटर और रासायनिक-प्रतिरोधी सूट तक।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff8a65;">🚨 RQ (रिपोर्ट करने योग्य मात्रा)</div>
        <div>न्यूनतम रसायन-विशिष्ट वजन या आयतन मात्रा, जो यदि पर्यावरण में फैलती या निकलती है, तो पर्यावरण प्रतिक्रिया एजेंसियों को सूचित करने की तत्काल कानूनी आवश्यकता को सक्रिय करती है।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff5252;">📞 NRC (राष्ट्रीय प्रतिक्रिया केंद्र)</div>
        <div>संयुक्त राज्य अमेरिका के भीतर पर्यावरण में सभी तेल, रासायनिक, रेडियोलॉजिकल, जैविक और एटियोलॉजिकल निर्वहन की रिपोर्ट करने के लिए प्राथमिक संघीय संपर्क बिंदु।</div>
      </div>
    </div>
  </details>

  <!-- SECTION 3: COMMON POINTS OF CONFUSION -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>3. भ्रम के सामान्य बिंदु (मिथक बनाम वास्तविकता)</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #38bdf8;">🧹 Swiffer वेट पैड्स और घरेलू सफाई वाइप्स</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">गैर-HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>मिथक:</em> "Swiffer WetJet पैड्स का लीक होता पैक HAZMAT है—इसे कचरे में फेंकना गैरकानूनी है!"</div>
        <div>✅ <strong>वास्तविकता:</strong> पहले से गीले Swiffer फ़्लोर पैड और मानक घरेलू सफाई वाइप्स उपभोक्ता-ग्रेड सर्फेक्टेंट और पानी हैं—<strong>विनियमित HAZMAT नहीं</strong>। नमी को रोकने के लिए पॉली-बैग में डालें, मानक क्षति/Transfer Cart के रूप में प्रोसेस करें (या उपयोग किए गए/क्षतिग्रस्त वाइप्स को मानक कचरे में फेंक दें)। Swiffer पैड के कारण कोई जेल नहीं जा रहा है।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #f87171;">🛢️ पेंट के डिब्बे, सॉल्वैंट्स और मोटर ऑयल</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">वास्तविक HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>मिथक:</em> "पेंट के डिब्बे नियमित डंपस्टर में जा सकते हैं और फैला हुआ मोटर ऑयल फर्श पर पड़ा रह सकता है।"</div>
        <div>✅ <strong>वास्तविकता:</strong> तेल-आधारित पेंट, एरोसोल पेंट, पेंट थिनर और पेट्रोलियम मोटर ऑयल <strong>विनियमित ज्वलनशील/पर्यावरणीय खतरे</strong> हैं। इन्हें <strong>कभी भी</strong> सामान्य वेयरहाउस कचरे में नहीं फेंका जाना चाहिए या सक्रिय फर्श पर जमा नहीं रहने देना चाहिए—उचित स्पिल कंटेनमेंट के साथ Hazmat कार्ट पर अलग रखें।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ff8a65;">💎 टूटा हुआ कांच और नुकीली वस्तुएँ (Sharps)</span>
          <span class="haz-badge" style="background: #eab30822; color: #fde047; border: 1px solid #eab308;">SHARPS बिन</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>मिथक:</em> "यह खतरनाक है = इसे Hazmat कार्ट पर रख दें!"</div>
        <div>✅ <strong>वास्तविकता:</strong> शारीरिक चुभन/कटने का जोखिम (Sharps), रासायनिक खतरा <strong>नहीं</strong> है जब तक कि किसी जहरीले रसायन या बायोहाज़र्ड से दूषित न हो। कभी भी नंगे हाथों से न छुएँ या Hazmat कार्ट पर खुला कांच न छोड़ें—ब्रश/डस्टपैन का उपयोग करें और पंचर-प्रतिरोधी Sharps कंटेनर या मजबूत, स्पष्ट रूप से लेबल किए गए बॉक्स में रखें।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #64b5f6;">📱 क्षतिग्रस्त इलेक्ट्रॉनिक उपकरण (लिथियम बैटरी)</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">HAZMAT है</span>
        </div>
        <div>✅ <strong>क्या यह HAZMAT है?</strong> <strong>हाँ</strong> यदि बैटरी फूली हुई है, पंक्चर है, लीक हो रही है या कुचली हुई है। लिथियम-आयन बैटरी <em>थर्मल रनवे (thermal runaway)</em> में जा सकती हैं और अपने आप आग पकड़ सकती हैं।<br>
        <strong>प्रोटोकॉल:</strong> ज्वलनशील पदार्थों से तुरंत दूर अलग करें। यदि उपलब्ध हो तो अग्निरोधक बैटरी बाल्टी के अंदर रखें या सूखी रेत/CellShield से ढक दें। <strong>कभी भी</strong> मानक कचरे या रीसाइक्लिंग डिब्बे में न फेंकें।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ba68c8;">🧼 घरेलू साबुन बनाम औद्योगिक रसायन</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">लेबल जाँचें</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>मिथक:</em> "डिश सोप या कपड़े धोने के डिटर्जेंट की हर लीक होती बोतल HAZMAT है।"</div>
        <div>✅ <strong>वास्तविकता:</strong> मानक उपभोक्ता-ग्रेड साबुन (पानी + हल्के सर्फेक्टेंट) गैर-hazmat हैं—रिसाव को रोकने के लिए पॉली-बैग में डालें और मानक क्षति/Transfer Cart के रूप में प्रोसेस करें, कभी भी Hazmat कार्ट पर ढेर न लगाएँ। हालांकि, <strong>औद्योगिक-शक्ति वाला ब्लीच, सांद्रित एसिड या थोक सॉल्वैंट्स</strong> सख्ती से खतरनाक हैं। संदेह होने पर, लेबल पर <em>"Corrosive," "Flammable," "Toxic,"</em> या रासायनिक चित्रलेख की जाँच करें—यदि मौजूद है, तो HAZMAT मानें।</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #4ade80;">🥗 सिरका और खाद्य तरल पदार्थ</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">गैर-HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>मिथक:</em> "यह चुभता है/तेज़ गंध आती है = रासायनिक एसिड!"</div>
        <div>✅ <strong>वास्तविकता:</strong> पतला खाद्य-ग्रेड एसिटिक एसिड। मानक खाद्य रिसाव के रूप में साफ करें और मानक कचरे में फेंक दें (या सिस्टम द्वारा रोके जाने पर Transfer Cart में स्टेज करें)।</div>
      </div>

      <div style="margin-top: 10px; padding: 9px; background: #18181b; border: 1px solid #3f3f46; border-radius: 6px; text-align: center;">
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; font-size: 12.5px; font-weight: 700; text-decoration: none;">
          🔗 सबूत शामिल हैं: बहस करने से पहले आधिकारिक OSHA 1910.1200 मानक पढ़ें ↗
        </a>
      </div>
    </div>
  </details>

  <!-- SECTION 4: HAZMAT CHARTS & LABELS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>4. HAZMAT चार्ट और प्लाकार्ड लेबल</summary>
    <div class="haz-acc-body">
      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">DOT चार्ट 16 – Hazmat प्लाकार्ड और लेबल को समझना</div>
      <div class="haz-chart-box">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" alt="DOT Chart 16 Hazmat Placards Labels" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" target="_blank" rel="noopener noreferrer">🔍 पूर्ण आकार का प्लाकार्ड चार्ट खोलने के लिए टैप करें ↗</a>
      </div>

      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">खतरनाक सामग्री शिपिंग चार्ट (तालिका 1 और 2)</div>
      <div class="haz-chart-box" style="margin-bottom: 0;">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" alt="Hazardous Materials Shipping Chart" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" target="_blank" rel="noopener noreferrer">🔍 पूर्ण आकार का शिपिंग चार्ट खोलने के लिए टैप करें ↗</a>
      </div>
    </div>
  </details>

  <!-- SECTION 5: INDOOR AIR, SANITATION & OSHA VIOLATIONS -->
  <details class="haz-acc safety" name="hazmat-acc">
    <summary>5. कार्यस्थल सुरक्षा और OSHA विनियम</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-left: 4px solid #ef4444; padding: 11px; border-radius: 4px; margin-bottom: 12px; color: #fecaca; font-size: 13px;">
        <strong style="color: #f87171;">⚠️ गंभीर कार्यस्थल खतरा चेतावनी:</strong> फर्श साफ करने के लिए <strong>घर के अंदर फोर्स्ड-एयर लीफ ब्लोअर</strong> का उपयोग करने से हवा में खतरनाक धूल के बादल बनते हैं। जब फर्श पर मलबा, कचरा या सूखे बायोहाज़र्ड (जैसे मानव मूत्र) होते हैं, तो यह अभ्यास बैक्टीरिया, रासायनिक जलन पैदा करने वाले तत्वों और सूक्ष्म कणों को हवा में फैला देता है, जिससे श्रमिकों को गंभीर श्वसन जोखिम, त्वचा पर चकत्ते और आँखों की चोटों का खतरा होता है।
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">1. अवैध इनडोर सफाई प्रथाएँ</div>
        <div><span class="haz-reg-code">29 CFR 1910.1053(h)</span><span class="haz-reg-code">1926.1153(f)</span></div>
        <p style="margin: 4px 0 6px;"><strong>विनियमन:</strong> OSHA सतहों या फर्शों को साफ करने के लिए संपीड़ित हवा या फोर्स्ड एयर (लीफ ब्लोअर) के उपयोग को सख्ती से प्रतिबंधित करता है, जब तक कि इसका उपयोग वेंटिलेशन सिस्टम के साथ न किया जाए जो हवा में उड़ने वाले धूल के बादल को प्रभावी ढंग से पकड़ लेता है, या कोई अन्य सफाई विधि संभव न हो।</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>उल्लंघन मानक:</strong> स्थानीय धूल-संग्रह उपकरण के बिना खुले वेयरहाउस स्थान या सक्रिय आइल में सूखी धूल झाड़ने के लिए लीफ ब्लोअर का उपयोग करना एक सीधा नियामक उल्लंघन है।</li>
          <li><strong>अनुपालन विकल्प:</strong> धूल को उड़ने से रोकने के लिए HEPA-फ़िल्टर्ड वैक्यूम, गीली झाड़ू या स्वीपिंग कंपाउंड।</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">2. ब्रेक रूम क्रॉस-संदूषण (Cross-Contamination)</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141</span><span class="haz-reg-code purple">29 CFR 1910.1030</span></div>
        <div style="background: #251b2e; border-left: 3px solid #a855f7; padding: 8px 10px; border-radius: 4px; margin: 4px 0 8px; color: #f3e8ff; font-size: 12.5px;">
          <strong>वास्तविकता और कानून:</strong> फर्श पर मानव मूत्र के पोखरों और छोड़ी गई बोतलों के ऊपर से पोंछा या राइड-ऑन फ़्लोर क्लीनर चलाना, और फिर उसी उपकरण को <strong>कर्मचारी ब्रेक रूम</strong> में ले जाना जहाँ हम खाना खाते हैं, जैव-खतरनाक (bio-hazardous) क्षेत्र है। बस।
        </div>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>स्वच्छता मानक (1910.141):</strong> कार्यस्थलों को खाने और पीने के क्षेत्रों में जैव-कचरे के क्रॉस-संदूषण को रोकना चाहिए।</li>
          <li style="margin-bottom: 4px;"><strong>सामान्य कर्तव्य खंड (धारा 5(a)(1)):</strong> प्रबंधन और कर्मचारी कार्यस्थल को मान्यता प्राप्त जैविक खतरों से मुक्त रखने के लिए कानूनी रूप से बाध्य हैं।</li>
          <li><strong>रक्तजनित रोगजनक (1910.1030):</strong> रक्त के किसी भी निशान के लिए स्थानीय रासायनिक अलगाव, सख्त PPE और लक्षित बायोहाज़र्ड निपटान की आवश्यकता होती है—न कि दैनिक फ़्लोर स्क्रबर से सामान्य सफाई।</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">3. कूड़ेदान में छिपाना (The Trash Can Cover-Up)</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141(a)(4)</span><span class="haz-reg-code purple">29 CFR 1910.1200</span></div>
        <p style="margin: 4px 0 6px;"><strong>व्यवहार:</strong> मूत्र की एक छोड़ी हुई बोतल को खुले, इनडोर वेयरहाउस कूड़ेदान में एक भूले हुए Gatorade की तरह फेंकना उस कचरे के बैग को संभालने या दबाने वाले व्यक्ति को सीधे संक्रामक तरल पदार्थों के छींटों के क्षेत्र में धकेल देता है।</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>खतरा संचार (1910.1200):</strong> कर्मचारियों को खतरनाक जोखिमों के बारे में सख्त कानूनी "जानने का अधिकार" (Right to Know) है—सामान्य कचरे में बिना लेबल वाला जैव-कचरा फेंकना इसका उल्लंघन करता है।</li>
          <li><strong>स्वच्छता आदेश (1910.141(a)(4)):</strong> जैव-कचरा कंटेनर ठोस, कसकर बंद होने वाले ढक्कनों के साथ लीक-प्रूफ होने चाहिए और सुरक्षात्मक बायोहाज़र्ड निपटान किट के साथ संभाले जाने चाहिए।</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">4. व्यक्तिगत सुरक्षा उपकरण (PPE) की विफलता</div>
        <div><span class="haz-reg-code">29 CFR 1910.132</span><span class="haz-reg-code">1910.134</span></div>
        <p style="margin: 4px 0 0;"><strong>विनियमन:</strong> यदि इंजीनियरिंग नियंत्रण हवा में मौजूद खतरनाक कणों को समाप्त नहीं कर सकते हैं, तो नियोक्ता को जोखिम क्षेत्र में सभी प्रभावित कर्मचारियों को NIOSH-अनुमोदित रेस्पिरेटर और सुरक्षात्मक नेत्र गियर प्रदान करना होगा। बिना PPE के कर्मचारियों पर सीधे धूल और मलबा उड़ाए जाने के दौरान उन्हें स्टो आइल में रहने के लिए मजबूर करना संघीय सुरक्षा मानकों का उल्लंघन है।</p>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4ade80;">5. रिपोर्ट करने का अधिकार और प्रतिशोध से सुरक्षा</div>
        <div><span class="haz-reg-code">OSHA Act Section 11(c)</span></div>
        <p style="margin: 4px 0 6px;"><strong>कानून:</strong> किसी नियोक्ता के लिए حفاظتی खतरे की रिपोर्ट करने, अनुपालन उपकरण का अनुरोध करने या नियामक उल्लंघनों को इंगित करने के लिए किसी भी तरह से कर्मचारी को नौकरी से निकालना, पदावनत करना, परेशान करना, मज़ाक उड़ाना या नकारात्मक रूप से दंडित करना संघीय रूप से गैरकानूनी है।</p>
        <ul style="margin: 0; padding-left: 18px;">
          <li style="margin-bottom: 4px;"><strong>संरक्षित स्थिति:</strong> प्रदर्शन की आलोचना, "विलंबित कार्य" के लिए राइट-अप, या उत्पीड़न क्योंकि एक असुरक्षित सफाई अभ्यास ने आपका रास्ता रोक दिया या स्वास्थ्य खतरा पैदा किया, संघीय व्हिसलब्लोअर सुरक्षा का उल्लंघन करता है।</li>
          <li><strong>सुरक्षा का अधिकार:</strong> कर्मचारियों को मान्यता प्राप्त भौतिक खतरों से मुक्त वातावरण में काम करने का कानूनी अधिकार है जो श्वसन संबंधी बीमारी या त्वचा की चोटों का कारण बनते हैं।</li>
        </ul>
      </div>

      <div style="font-size: 11.5px; color: #a1a1aa; text-align: center; margin-top: 10px;">
        निजी क्षेत्र के वाणिज्यिक वातावरण के लिए संघीय OSHA नियमों की रूपरेखा प्रस्तुत करता है। स्वास्थ्य समस्याओं का अनुभव करने वाले कर्मचारियों को घटनाओं का दस्तावेजीकरण करना चाहिए और तुरंत चिकित्सा सहायता लेनी चाहिए।
      </div>
    </div>
  </details>
</div>`,
  ur: `
<div class="haz-acc-wrap" dir="rtl">
  <!-- Clean Full-Width Quick Links -->
  <div class="haz-links-bar">
    <a class="haz-link-row alert" href="https://osha.gov" target="_blank" rel="noopener noreferrer">
      <span>⚠️ سرکاری OSHA سیفٹی شکایت درج کریں ↗</span>
    </a>
    <a class="haz-link-row" href="https://whistleblowers.gov" target="_blank" rel="noopener noreferrer">
      <span>⚖️ وسل بلوئر انتقامی کارروائی کا دعویٰ درج کریں ↗</span>
    </a>
    <a class="haz-link-row" href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer">
      <span>📋 سرکاری OSHA 1910.1200 HazCom معیارات پڑھیں ↗</span>
    </a>
  </div>

  <!-- SECTION 1: DEFINITION OF HAZMAT -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>1. HAZMAT کیا ہے؟ (سرکاری تعریف)</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-right: 4px solid #ff5252; padding: 12px; border-radius: 6px 0 0 6px; border-top: 1px solid #442525; border-left: 1px solid #442525; border-bottom: 1px solid #442525;">
        <div style="font-size: 13px; font-weight: 700; color: #ff8a8a; text-transform: uppercase; margin-bottom: 6px;">⚖️ سرکاری OSHA معیار 1910.1200</div>
        <p style="margin: 0; font-style: italic; color: #f4f4f5;">
          <strong>OSHA (پیشہ ورانہ تحفظ اور صحت انتظامیہ)</strong> کے معیار 1910.1200 کے تحت، <strong>خطرناک مواد (HAZMAT)</strong> کی تعریف کسی بھی ایسے کیمیکل یا مادے کے طور پر کی گئی ہے جسے جسمانی خطرے یا صحت کے خطرے، سادہ دم گھونٹنے والے مادے، آتش گیر دھول، پائروفورک گیس، یا بصورت دیگر درجہ بندی نہ کیے گئے خطرے کے طور پر درجہ بندی کیا گیا ہو۔
        </p>
        <p style="margin: 10px 0 0; color: #fecaca;">
          <strong>آسان الفاظ میں:</strong> کوئی بھی مادہ جو ہینڈلنگ یا نقل و حمل کے دوران لوگوں، املاک یا ماحول کو نقصان پہنچانے کی صلاحیت رکھتا ہو۔
        </p>
      </div>
    </div>
  </details>

  <!-- SECTION 2: KEY TERMS & DEFINITIONS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>2. اہم اصطلاحات اور تعریفیں</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title" style="color: #e1bee7;">🏢 OSHA (پیشہ ورانہ تحفظ اور صحت انتظامیہ)</div>
        <div>امریکی محکمہ محنت کے تحت ایک ریگولیٹری ایجنسی جس کا مشن لازمی کام کی جگہ کے معیارات، تربیت، اور تعلیمی پروٹوکول ترتیب دے کر اور نافذ کر کے محفوظ اور صحت مند کام کے حالات کو یقینی بنانا ہے۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #64b5f6;">📄 SDS (سیفٹی ڈیٹا شیٹ)</div>
        <div>کسی بھی خطرناک مادے کے لیے قانون کے تحت مطلوب ایک معیاری 16 سیکشنز پر مشتمل دستاویز جس میں کیمیائی خصوصیات، جسمانی/صحت/ماحولیاتی خطرات، حفاظتی اقدامات، اور اخراج سے بچاؤ کی تفصیلات ہوتی ہیں۔ <strong>کسی بھی اخراج کو سنبھالنے سے پہلے ہمیشہ اس کا جائزہ لیں۔</strong><br>
        <a href="https://osha.gov" target="_blank" rel="noopener noreferrer" style="color: #60a5fa; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 OSHA SDS QuickCard گائیڈ دیکھیں &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ba68c8;">⚠️ HCS (خطرے کے ابلاغ کا معیار)</div>
        <div>ایک OSHA ضابطہ جس کے تحت کمپنیوں کو خطرناک کیمیکلز کی مکمل فہرست برقرار رکھنا، کنٹینرز پر واضح لیبل لگانا، معیاری ڈیٹا شیٹس تقسیم کرنا، اور عملے کو ان مادوں کو سنبھالنے کی مناسب تربیت دینا لازم ہے۔<br>
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #c084fc; font-weight: 700; text-decoration: none; font-size: 12.5px;">🔗 سرکاری OSHA HazCom صفحہ دیکھیں &rarr;</a></div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4db6ac;">🌐 GHS (عالمی سطح پر ہم آہنگ نظام)</div>
        <div><em>کیمیکلز کی درجہ بندی اور لیبلنگ کا عالمی ہم آہنگ نظام</em>—ایک بین الاقوامی فریم ورک جو یکساں علامتوں (pictograms) اور انتباہی فارمیٹس کا استعمال کرتے ہوئے دنیا بھر میں کیمیائی خطرات کی تعریف، درجہ بندی اور ابلاغ کے طریقے کو معیاری بناتا ہے۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ffb300;">🔥 جسمانی خطرہ بمقابلہ صحت کا خطرہ 🧠</div>
        <ul style="margin: 4px 0 0; padding-right: 18px;">
          <li style="margin-bottom: 4px;"><strong>جسمانی خطرہ:</strong> ایک کیمیکل جو آتش گیر مائع، کمپریسڈ گیس، دھماکہ خیز، شعلہ پکڑنے والا، نامیاتی پیرو آکسائیڈ، آکسیڈائزر، پائروفورک، یا غیر مستحکم/متعامل ہو۔</li>
          <li><strong>صحت کا خطرہ:</strong> ایک کیمیکل جو رابطے میں آنے پر شدید یا دائمی صحت کے اثرات پیدا کرتا ہے، بشمول سرطان پیدا کرنے والے اجزاء، زہریلے عوامل، تولیدی زہر، جلن پیدا کرنے والے، کٹاؤ کرنے والے (corrosives)، یا حساسیت پیدا کرنے والے مادے۔</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #81c784;">🛡️ PPE (ذاتی حفاظتی سامان)</div>
        <div>خطرناک مواد سے بچاؤ کے لیے پہنے جانے والے خصوصی کپڑے، ملبوسات یا گیئر—SDS پر خطرے کی سطح کے لحاظ سے حفاظتی چشموں اور نائٹرائل دستانوں سے لے کر ریسپائریٹرز اور کیمیائی مزاحم سوٹ تک۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff8a65;">🚨 RQ (رپورٹ کے قابل مقدار)</div>
        <div>کیمیکل کے لحاظ سے مخصوص کم از کم وزن یا حجم کی مقدار جو، اگر ماحول میں گر جائے یا خارج ہو جائے، تو ماحولیاتی ردعمل کی ایجنسیوں کو مطلع کرنے کی فوری قانونی ضرورت کو متحرک کرتی ہے۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #ff5252;">📞 NRC (نیشنل رسپانس سینٹر)</div>
        <div>ریاستہائے متحدہ کے اندر ماحول میں تیل، کیمیائی، تابکار، حیاتیاتی اور متعدی اخراج کی اطلاع دینے کے لیے بنیادی وفاقی رابطہ مرکز۔</div>
      </div>
    </div>
  </details>

  <!-- SECTION 3: COMMON POINTS OF CONFUSION -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>3. الجھن کے عام نکات (افسانے بمقابلہ حقیقت)</summary>
    <div class="haz-acc-body">
      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #38bdf8;">🧹 Swiffer ویٹ پیڈز اور گھریلو صفائی کے وائپس</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">غیر HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>افسانہ:</em> "Swiffer WetJet پیڈز کا رستا ہوا پیک HAZMAT ہے—اسے کوڑے دان میں پھینکنا غیر قانونی ہے!"</div>
        <div>✅ <strong>حقیقت:</strong> پہلے سے گیلے Swiffer فلور پیڈز اور معیاری گھریلو صفائی کے وائپس صارفین کے درجے کے سرفیکٹنٹس اور پانی ہیں—<strong>باقاعدہ HAZMAT نہیں</strong>۔ نمی کو روکنے کے لیے پولی بیگ میں ڈالیں، معیاری نقصان/Transfer Cart کے طور پر پراسیس کریں (یا استعمال شدہ/خراب وائپس کو عام کوڑے دان میں پھینک دیں)۔ Swiffer پیڈ کی وجہ سے کوئی جیل نہیں جا رہا۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #f87171;">🛢️ پینٹ کے ڈبے، سالوینٹس اور موٹر آئل</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">حقیقی HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>افسانہ:</em> "پینٹ کے ڈبے عام کوڑے دان میں جا سکتے ہیں اور گرا ہوا موٹر آئل فرش پر پڑا رہ سکتا ہے۔"</div>
        <div>✅ <strong>حقیقت:</strong> تیل پر مبنی پینٹس، ایروسول پینٹس، پینٹ تھنرز، اور پیٹرولیم موٹر آئل <strong>منظم آتش گیر/ماحولیاتی خطرات</strong> ہیں۔ انہیں <strong>کبھی بھی</strong> عام ویئر ہاؤس کوڑے میں نہیں پھینکنا چاہیے یا فعال فرشوں پر جمع نہیں رہنے دینا چاہیے—مناسب اسپل کنٹینمنٹ کے ساتھ Hazmat کارٹ پر الگ رکھیں۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ff8a65;">💎 ٹوٹا ہوا شیشہ اور نوکیلی اشیاء (Sharps)</span>
          <span class="haz-badge" style="background: #eab30822; color: #fde047; border: 1px solid #eab308;">SHARPS بن</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>افسانہ:</em> "یہ خطرناک ہے = اسے Hazmat کارٹ پر رکھ دیں!"</div>
        <div>✅ <strong>حقیقت:</strong> جسمانی چبھن/کٹنے کا خطرہ (Sharps)، کیمیائی خطرہ <strong>نہیں</strong> ہے جب تک کہ کسی زہریلے کیمیکل یا بائیو ہازرڈ سے آلودہ نہ ہو۔ کبھی بھی ننگے ہاتھوں سے نہ چھوئیں یا Hazmat کارٹس پر کھلا شیشہ نہ چھوڑیں—برش/ڈस्ट پین استعمال کریں اور پنکچر مزاحم Sharps کنٹینر یا مضبوط، واضح طور پر لیبل شدہ باکس میں رکھیں۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #64b5f6;">📱 خراب الیکٹرانک آلات (لتھیم بیٹریاں)</span>
          <span class="haz-badge" style="background: #ef444422; color: #fca5a5; border: 1px solid #ef4444;">HAZMAT ہے</span>
        </div>
        <div>✅ <strong>کیا یہ HAZMAT ہے؟</strong> <strong>ہاں</strong> اگر بیٹری پھولی ہوئی ہے، پنکچر ہے، رس رہی ہے یا کچلی ہوئی ہے۔ لتھیم آئن بیٹریاں <em>تھرمل رن وے (thermal runaway)</em> میں جا سکتی ہیں اور خود بخود آگ پکڑ سکتی ہیں۔<br>
        <strong>پروٹوکول:</strong> آتش گیر اشیاء سے فوری طور پر دور الگ کریں۔ اگر دستیاب ہو تو آگ سے بچاؤ والی بیٹری بالٹی کے اندر رکھیں یا خشک ریت/CellShield سے ڈھانپ دیں۔ <strong>کبھی بھی</strong> عام کوڑے یا ری سائیکلنگ بن میں نہ پھینکیں۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #ba68c8;">🧼 گھریلو صابن بمقابلہ صنعتی کیمیکلز</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">لیبل چیک کریں</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>افسانہ:</em> "برتن دھونے کے صابن یا لانڈری ڈیٹرجنٹ کی ہر رستی ہوئی بوتل HAZMAT ہے۔"</div>
        <div>✅ <strong>حقیقت:</strong> معیاری صارفین کے درجے کے صابن (پانی + ہلکے سرفیکٹنٹس) غیر hazmat ہیں—رساؤ کو روکنے کے لیے پولی بیگ میں ڈالیں اور معیاری نقصان/Transfer Cart کے طور پر پراسیس کریں، کبھی بھی Hazmat کارٹ پر ڈھیر نہ لگائیں۔ تاہم، <strong>صنعتی طاقت والا بلیچ، مرتکز تیزاب یا تھوک سالوینٹس</strong> سخت خطرناک ہیں۔ شک ہونے پر، لیبل پر <em>"Corrosive," "Flammable," "Toxic,"</em> یا کیمیائی علامت چیک کریں—اگر موجود ہو تو HAZMAT سمجھیں۔</div>
      </div>

      <div class="haz-card">
        <div class="haz-card-title">
          <span style="color: #4ade80;">🥗 سرکہ اور غذائی مائعات</span>
          <span class="haz-badge" style="background: #22c55e22; color: #4ade80; border: 1px solid #22c55e;">غیر HAZMAT</span>
        </div>
        <div style="color: #f87171; font-size: 12.5px; margin-bottom: 4px;">❌ <em>افسانہ:</em> "یہ چبھتا ہے/تیز بو آتی ہے = کیمیائی تیزاب!"</div>
        <div>✅ <strong>حقیقت:</strong> پتلا فوڈ گریڈ ایسیٹک ایسڈ۔ معیاری غذائی اخراج کے طور پر صاف کریں اور عام کوڑے دان میں پھینک دیں (یا اگر سسٹم نے روکا ہو تو Transfer Cart میں اسٹیج کریں)۔</div>
      </div>

      <div style="margin-top: 10px; padding: 9px; background: #18181b; border: 1px solid #3f3f46; border-radius: 6px; text-align: center;">
        <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; font-size: 12.5px; font-weight: 700; text-decoration: none;">
          🔗 ثبوت شامل ہیں: بحث کرنے سے پہلے سرکاری OSHA 1910.1200 معیارات پڑھیں ↗
        </a>
      </div>
    </div>
  </details>

  <!-- SECTION 4: HAZMAT CHARTS & LABELS -->
  <details class="haz-acc" name="hazmat-acc">
    <summary>4. HAZMAT چارٹس اور پلے کارڈ لیبلز</summary>
    <div class="haz-acc-body">
      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">DOT چارٹ 16 – Hazmat پلے کارڈز اور لیبلز کو سمجھنا</div>
      <div class="haz-chart-box">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" alt="DOT Chart 16 Hazmat Placards Labels" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_labels_chart.jpg" target="_blank" rel="noopener noreferrer">🔍 مکمل سائز کا پلے کارڈ چارٹ کھولنے کے لیے ٹیپ کریں ↗</a>
      </div>

      <div style="font-weight: 700; color: #ffb300; margin-bottom: 6px;">خطرناک مواد شپنگ چارٹ (جدول 1 اور 2)</div>
      <div class="haz-chart-box" style="margin-bottom: 0;">
        <img src="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" alt="Hazardous Materials Shipping Chart" />
        <a class="haz-zoom-link" href="https://res.cloudinary.com/melthesql/image/upload/hazmat_chart_shipping.jpg" target="_blank" rel="noopener noreferrer">🔍 مکمل سائز کا شپنگ چارٹ کھولنے کے لیے ٹیپ کریں ↗</a>
      </div>
    </div>
  </details>

  <!-- SECTION 5: INDOOR AIR, SANITATION & OSHA VIOLATIONS -->
  <details class="haz-acc safety" name="hazmat-acc">
    <summary>5. کام کی جگہ کی حفاظت اور OSHA ضوابط</summary>
    <div class="haz-acc-body">
      <div style="background: #2e1a1a; border-right: 4px solid #ef4444; padding: 11px; border-radius: 4px; margin-bottom: 12px; color: #fecaca; font-size: 13px;">
        <strong style="color: #f87171;">⚠️ کام کی جگہ کے سنگین خطرے کا انتباہ:</strong> فرش صاف کرنے کے لیے <strong>عمارت کے اندر فورسڈ ایئر لیف بلوئرز</strong> کا استعمال ہوا میں دھول کے خطرناک بادل پیدا کرتا ہے۔ جب فرش پر ملبہ، کوڑا کرکٹ، یا خشک بائیو ہازرڈز (جیسے انسانی پیشاب) موجود ہوں، تو یہ عمل بیکٹیریا، کیمیائی جلن پیدا کرنے والے مادوں، اور باریک ذرات کو ہوا میں پھیلا دیتا ہے، جس سے کارکنوں کو سانس کے شدید خطرات، جلد پر خارش اور آنکھوں کی چوٹوں کا سامنا کرنا پڑتا ہے۔
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">1. غیر قانونی انڈور صفائی کے طریقے</div>
        <div><span class="haz-reg-code">29 CFR 1910.1053(h)</span><span class="haz-reg-code">1926.1153(f)</span></div>
        <p style="margin: 4px 0 6px;"><strong>ضابطہ:</strong> OSHA سطحوں یا فرشوں کو صاف کرنے کے لیے کمپریسڈ ایئر یا فورسڈ ایئر (لیف بلوئرز) کے استعمال پر سختی سے پابندی عائد کرتا ہے، جب تک کہ اسے ایسے وینٹیلیشن سسٹم کے ساتھ استعمال نہ کیا جائے جو ہوا میں اٹھنے والے دھول کے بادل کو مؤثر طریقے سے پکڑ لے، یا صفائی کا کوئی دوسرا طریقہ ممکن نہ ہو۔</p>
        <ul style="margin: 0; padding-right: 18px;">
          <li style="margin-bottom: 4px;"><strong>خلاف ورزی کا معیار:</strong> مقامی دھول جمع کرنے والے آلات کے بغیر کھلے ویئر ہاؤس کی جگہ یا فعال آئلز میں خشک دھول جھاڑنے کے لیے لیف بلوئر کا استعمال براہ راست ضابطے کی خلاف ورزی ہے۔</li>
          <li><strong>مطابقت رکھنے والے متبادل:</strong> دھول کو اڑنے سے روکنے کے لیے HEPA فلٹر والے ویکیوم، گیلی جھاڑو، یا سویپنگ کمپاؤنڈز۔</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">2. بریک روم کراس آلودگی (Cross-Contamination)</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141</span><span class="haz-reg-code purple">29 CFR 1910.1030</span></div>
        <div style="background: #251b2e; border-right: 3px solid #a855f7; padding: 8px 10px; border-radius: 4px; margin: 4px 0 8px; color: #f3e8ff; font-size: 12.5px;">
          <strong>حقیقت اور قانون:</strong> فرش پر انسانی پیشاب کے جوہڑوں اور چھوڑی گئی بوتلوں کے اوپر سے پونچھا یا رائڈ آن فلور کلینر گزارنا، اور پھر اسی آلے کو <strong>ملازمین کے بریک روم</strong> میں لے جانا جہاں ہم کھانا کھاتے ہیں، حیاتیاتی خطرے (bio-hazardous) کا علاقہ ہے۔ بس۔
        </div>
        <ul style="margin: 0; padding-right: 18px;">
          <li style="margin-bottom: 4px;"><strong>صفائی کا معیار (1910.141):</strong> کام کی جگہوں پر کھانے پینے کے علاقوں میں حیاتیاتی فضلے کی کراس آلودگی کو روکنا ضروری ہے۔</li>
          <li style="margin-bottom: 4px;"><strong>عمومی فرض کی شق (سیکشن 5(a)(1)):</strong> انتظامیہ اور عملہ قانونی طور پر پابند ہیں کہ وہ کام کی جگہ کو تسلیم شدہ حیاتیاتی خطرات سے پاک رکھیں۔</li>
          <li><strong>خون سے پیدا ہونے والے جراثیم (1910.1030):</strong> خون کے کسی بھی نشان کے لیے مقامی کیمیائی علیحدگی، سخت PPE، اور مخصوص بائیو ہازرڈ تلفی کی ضرورت ہوتی ہے—نہ کہ روزانہ کے فلور اسکربر سے عام صفائی۔</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #c084fc;">3. کوڑے دان میں چھپانا (The Trash Can Cover-Up)</div>
        <div><span class="haz-reg-code purple">29 CFR 1910.141(a)(4)</span><span class="haz-reg-code purple">29 CFR 1910.1200</span></div>
        <p style="margin: 4px 0 6px;"><strong>رویّہ:</strong> پیشاب کی ایک چھوڑی ہوئی بوتل کو کھلے، انڈور ویئر ہاؤس کوڑے دان میں بھولے ہوئے Gatorade کی طرح پھینکنا اس کوڑے کے تھیلے کو سنبھالنے یا دبانے والے شخص کو براہ راست متعدی مائعات کے چھینٹوں کی زد میں دھکیل دیتا ہے۔</p>
        <ul style="margin: 0; padding-right: 18px;">
          <li style="margin-bottom: 4px;"><strong>خطرے کا ابلاغ (1910.1200):</strong> ملازمین کو خطرناک نمائش کے بارے میں سخت قانونی "جاننے کا حق" (Right to Know) حاصل ہے—عام کوڑے میں بغیر لیبل والا حیاتیاتی فضلہ پھینکنا اس کی خلاف ورزی کرتا ہے۔</li>
          <li><strong>صفائی کا حکم نامہ (1910.141(a)(4)):</strong> حیاتیاتی فضلے کے کنٹینرز ٹھوس، مضبوطی سے بند ہونے والے ڈھکنوں کے ساتھ لیک پروف ہونے چاہئیں اور حفاظتی بائیو ہازرڈ تلفی کٹس کے ساتھ سنبھالے جانے چاہئیں۔</li>
        </ul>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #60a5fa;">4. ذاتی حفاظتی سامان (PPE) کی ناکامی</div>
        <div><span class="haz-reg-code">29 CFR 1910.132</span><span class="haz-reg-code">1910.134</span></div>
        <p style="margin: 4px 0 0;"><strong>ضابطہ:</strong> اگر انجینئرنگ کنٹرولز ہوا میں موجود خطرناک ذرات کو ختم نہیں کر سکتے، تو آجر کو متاثرہ زون میں تمام متاثرہ ملازمین کو NIOSH سے منظور شدہ ریسپائریٹرز اور آنکھوں کے حفاظتی گیئر فراہم کرنے چاہئیں۔ بغیر PPE کے ملازمین پر براہ راست دھول اور ملبہ اڑائے جانے کے دوران انہیں اسٹو آئلز میں رہنے پر مجبور کرنا وفاقی حفاظتی معیارات کی خلاف ورزی ہے۔</p>
      </div>

      <div class="haz-card">
        <div class="haz-card-title" style="color: #4ade80;">5. رپورٹ کرنے کا حق اور انتقامی کارروائی سے تحفظ</div>
        <div><span class="haz-reg-code">OSHA Act Section 11(c)</span></div>
        <p style="margin: 4px 0 6px;"><strong>قانون:</strong> کسی آجر کے لیے حفاظتی خطرات کی اطلاع دینے، مطابقت رکھنے والے آلات کی درخواست کرنے، یا ضابطے کی خلاف ورزیوں کی نشاندہی کرنے پر کسی بھی طرح سے ملازم کو برطرف کرنا، تنزلی کرنا، ہراساں کرنا، مذاق اڑانا، یا منفی طور پر سزا دینا وفاقی طور پر غیر قانونی ہے۔</p>
        <ul style="margin: 0; padding-right: 18px;">
          <li style="margin-bottom: 4px;"><strong>محفوظ حیثیت:</strong> کارکردگی پر تنقید، "تاخیر سے کام" کے لیے رائٹ اپس، یا ہراسانی کیونکہ ایک غیر محفوظ صفائی کے عمل نے آپ کا راستہ روک دیا یا صحت کا خطرہ پیدا کیا، وفاقی وسل بلوئر تحفظات کی خلاف ورزی کرتا ہے۔</li>
          <li><strong>تحفظ کا حق:</strong> ملازمین کو تسلیم شدہ جسمانی خطرات سے پاک ماحول میں کام کرنے کا قانونی حق حاصل ہے جو سانس کی بیماری یا جلد کی چوٹوں کا سبب بنتے ہیں۔</li>
        </ul>
      </div>

      <div style="font-size: 11.5px; color: #a1a1aa; text-align: center; margin-top: 10px;">
        نجی شعبے کے تجارتی ماحول کے لیے وفاقی OSHA ضوابط کا خاکہ پیش کرتا ہے۔ صحت کے مسائل کا سامنا کرنے والے ملازمین کو واقعات کو دستاویزی شکل دینی چاہیے اور فوری طور پر طبی امداد حاصل کرنی چاہیے۔
      </div>
    </div>
  </details>
</div>`,
};

export function getHazmatGuideHtml(lang: LangCode): string {
  return `${HAZMAT_STYLES}${HAZMAT_CONTENT_BY_LANG[lang] || HAZMAT_CONTENT_BY_LANG.en}`;
}