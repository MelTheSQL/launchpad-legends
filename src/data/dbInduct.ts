import type { LangCode } from '../types/app';

export const induct: Record<LangCode, string> = {
  en: `<style>
  .ind-wrap {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #e4e4e7;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    padding: 4px 2px 16px;
  }
  details.ind-acc {
    background: #18181b;
    border: 1px solid #3f3f46;
    border-left: 4px solid #fbbf24;
    border-radius: 8px;
    overflow: hidden;
  }
  details.ind-acc.blue {
    border-left-color: #38bdf8;
  }
  details.ind-acc summary {
    list-style: none;
    cursor: pointer;
    padding: 13px 14px;
    font-weight: 700;
    font-size: 14px;
    color: #fbbf24;
    display: flex;
    justify-content: space-between;
    align-items: center;
    user-select: none;
    -webkit-user-select: none;
  }
  details.ind-acc.blue summary {
    color: #38bdf8;
  }
  details.ind-acc summary::-webkit-details-marker {
    display: none;
  }
  details.ind-acc summary::after {
    content: '+';
    font-size: 18px;
    font-weight: 700;
    color: #ffb300;
  }
  details.ind-acc.blue summary::after {
    color: #38bdf8;
  }
  details.ind-acc[open] summary::after {
    content: '−';
  }
  .ind-body {
    padding: 12px 14px 16px;
    border-top: 1px solid #27272a;
    font-size: 13px;
    line-height: 1.5;
    color: #d4d4d8;
  }
  .ind-img-box {
    background: #09090b;
    border: 1px solid #3f3f46;
    border-radius: 6px;
    padding: 4px;
    text-align: center;
    margin: 6px 0 12px;
  }
  .ind-img-box img {
    display: block;
    width: auto;
    max-width: 100%;
    max-height: 210px;
    height: auto;
    border-radius: 4px;
    margin: 0 auto;
  }
  details.ind-main-acc {
    background: #18181b;
    border: 1px solid #3f3f46;
    border-left: 4px solid #ff9900;
    border-radius: 10px;
    overflow: hidden;
  }
  details.ind-main-acc[open] {
    border-color: #ff9900;
  }
  details.ind-main-acc > summary {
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
  details.ind-main-acc > summary::-webkit-details-marker {
    display: none;
  }
  details.ind-main-acc > summary::after {
    content: '▼';
    font-size: 12px;
    color: #ffb300;
    transition: transform 0.2s ease;
    flex-shrink: 0;
  }
  details.ind-main-acc[open] > summary::after {
    transform: rotate(180deg);
  }
  .ind-main-title {
    display: block;
    font-size: 14.5px;
    font-weight: 800;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: #ff9900;
  }
  .ind-main-sub {
    display: block;
    font-size: 11.5px;
    font-weight: 500;
    color: #a1a1aa;
    margin-top: 2px;
    text-transform: none;
    letter-spacing: 0;
  }
  .ind-main-body {
    padding: 10px;
    border-top: 1px solid #27272a;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: #121215;
  }
</style>

<div class="ind-wrap">
  <details class="ind-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="ind-main-title">🏷️ INDUCT</span>
        <span class="ind-main-sub">Avery Setup, On the Device, &amp; Pro Tips</span>
      </div>
    </summary>
    <div class="ind-main-body">
      <!-- TUTORIAL 1: ZEBRA DEVICE -->
      <details class="ind-acc" name="debrief-ind-acc">
        <summary>1. On the Zebra Device</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Inducting on the Zebra Device</div>

          <p style="margin: 0 0 6px;">&bull; Open <strong>Induct</strong> &rarr; Under <em>Select an Induct Task</em>, hit <strong>&ldquo;Receive packages&rdquo;</strong>.</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Device Induct - Options" /></div>

          <p style="margin: 0 0 6px;">&bull; Enter the induct location (<strong>URL1</strong> for Debrief or general RTS work).</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Device Induct - Location" /></div>

          <p style="margin: 0 0 10px; color: #a1a1aa;">RTS is like a mirror to UTR&mdash;these are packages coming back rather than going out.</p>

          <ul style="margin: 0; padding-left: 18px;">
            <li style="margin-bottom: 10px;">
              <span style="color: #81c784; font-weight: 700;">Green success banner</span> = Return (<strong>RTFC</strong>). Avery prints <code>OBFC</code> or <code>RTFC</code> &rarr; stow in Problem Solve pallets or CRETS.
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_return.jpg" alt="Device Induct - RTFC" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ff5252; font-weight: 700;">Red banner</span> = Ready for induct on the next cycle (next crash or left on dock for UTR). Avery prints <code>FWD CYCLE</code>.
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_fwd_cycle.jpg" alt="Device Induct - FWD CYCLE" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ffd54f; font-weight: 700;">Yellow banner</span> = Status issue (scroll down for details, or check in Problem Solve). Avery prints <code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code>, or <code>S-1</code>.
            </li>
            <li style="margin-bottom: 10px;">
              <strong>Damaged packages:</strong> Regardless of banner or SAL, damaged items must go to Problem Solve first.
            </li>
            <li style="margin-bottom: 0;">
              <strong>&ldquo;Cannot be inducted&rdquo;:</strong>
              <ul style="margin: 4px 0 0; padding-left: 18px; color: #a1a1aa;">
                <li><span style="color: #ffd54f;">Yellow banner</span> usually clears if you induct it 1&ndash;2 more times.</li>
                <li><span style="color: #ff5252;">Red banner</span> usually needs to be <strong>Received</strong> first, then inducted again.</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <!-- TUTORIAL 2: AVERY PRINTER -->
      <details class="ind-acc blue" name="debrief-ind-acc">
        <summary>2. The Avery Gun (Setup &amp; SAL Guide)</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Avery Setup</div>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">On the Device:</p>
          <p style="margin: 0 0 6px;">1. Hit <strong>Settings</strong> (three dots, lower right) &rarr; <strong>View in Bluetooth Devices</strong> (top right).</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup_bluetooth_screen.jpg" alt="Avery Setup - Bluetooth" /></div>

          <p style="margin: 0 0 8px;">2. Match the last 4 numbers printed on top of the Avery (or on the sticker inside above the labels)&mdash;in the Bluetooth list it may end in some extra characters like <code>V2</code> or <code>V2.9</code>. Tap it and hit <strong>Pair</strong>.<br/>
          3. Return to the main screen (<em>Task</em>, bottom middle) &rarr; Open <strong>Induct</strong> &rarr; Hit <strong>&ldquo;Print label &amp; receive&rdquo;</strong> and enter your induct location.</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Avery Setup - Induct Options" /></div>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Avery Setup - Induct Location" /></div>

          <div style="font-size: 13px; color: #ffb300; font-weight: 700; text-transform: uppercase; margin: 12px 0 6px;">The Usual Locations</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;"><strong>URL1:</strong> Most RTS operations (packages coming back for the night).</li>
            <li><strong>DRS1:</strong> Crash operations (sending packages back out).</li>
          </ul>

          <div style="font-size: 13px; color: #ff8a65; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Avery Tips</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;">Be careful with the device while inducting &ndash; bumping the screen can easily disconnect the Avery and interrupt your work!</li>
            <li style="margin-bottom: 4px;">The label it prints is called the SAL (Sort Assist Label). Cover the old label with the new label, or remove the old label. It is confusing for diverters and stowers, and can cause packages to end up in Problem Solve unnecessarily, if a package has multiple SAL labels on it from different shifts/routes/statuses that are no longer relevant.</li>
            <li>The battery for an Avery does not last long. When you see it at 2 out of 3 bars, you need to change it. It also will not tolerate cold temperatures, which is why we stop inducting with the Avery on the launchpad in the winter.</li>
          </ul>

          <div style="font-size: 13px; color: #ba68c8; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Quick SAL Code Guide</div>
          <div style="background: #222226; padding: 10px 12px; border-radius: 6px; border: 1px solid #333338; display: flex; flex-direction: column; gap: 6px;">
            <div><strong style="color: #81c784;">FWD CYCLE</strong> &ndash; Normal package &rarr; dock or next crash</div>
            <div><strong style="color: #e1bee7;">OBFC</strong> &ndash; Return/canceled (RTFC) &rarr; Problem Solve pallets or CRETS</div>
            <div><strong style="color: #ce93d8;">RTFC</strong> &ndash; Customer pickup &rarr; CRETS</div>
            <div><strong style="color: #64b5f6;">AMZL</strong> &ndash; Status issue &rarr; receive &amp; induct again (usually becomes <code>FWD CYCLE</code>)</div>
            <div><strong style="color: #4db6ac;">C-PLAN</strong> &ndash; Receive &amp; induct again (usually becomes <code>OBFC_SORTABLE</code>)</div>
            <div><strong style="color: #ff8a65;">DS</strong> &ndash; Different station (SWA/missort) &rarr; hand off to leadership or Problem Solve</div>
            <div><strong style="color: #ff5252;">3P ID</strong> &ndash; Third-party shipper/seller (SWA/missort) &rarr; hand off to leadership or Problem Solve</div>
            <div><strong style="color: #ffd54f;">Cycle</strong> &ndash; Cycle discrepancy &rarr; receive &amp; induct again (or send to Problem Solve)</div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  es: `
<div class="ind-wrap">
  <details class="ind-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="ind-main-title">🏷️ INDUCT</span>
        <span class="ind-main-sub">Configuraci&oacute;n de Avery, en el dispositivo y consejos pro</span>
      </div>
    </summary>
    <div class="ind-main-body">
      <!-- TUTORIAL 1: ZEBRA DEVICE -->
      <details class="ind-acc" name="debrief-ind-acc">
        <summary>1. En el dispositivo Zebra</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Hacer Induct en el dispositivo Zebra</div>

          <p style="margin: 0 0 6px;">&bull; Abre <strong>Induct</strong> &rarr; Bajo <em>Select an Induct Task</em>, presiona <strong>&ldquo;Receive packages&rdquo;</strong>.</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Device Induct - Options" /></div>

          <p style="margin: 0 0 6px;">&bull; Ingresa la ubicaci&oacute;n de induct (<strong>URL1</strong> para Debrief o trabajo general de RTS).</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Device Induct - Location" /></div>

          <p style="margin: 0 0 10px; color: #a1a1aa;">RTS es como un espejo de UTR&mdash;son paquetes que regresan en lugar de salir.</p>

          <ul style="margin: 0; padding-left: 18px;">
            <li style="margin-bottom: 10px;">
              <span style="color: #81c784; font-weight: 700;">Banner verde de &eacute;xito</span> = Devoluci&oacute;n (<strong>RTFC</strong>). La Avery imprime <code>OBFC</code> o <code>RTFC</code> &rarr; estiba (stow) en tarimas de Problem Solve o CRETS.
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_return.jpg" alt="Device Induct - RTFC" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ff5252; font-weight: 700;">Banner rojo</span> = Listo para induct en el pr&oacute;ximo ciclo (pr&oacute;ximo crash o se deja en el muelle para UTR). La Avery imprime <code>FWD CYCLE</code>.
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_fwd_cycle.jpg" alt="Device Induct - FWD CYCLE" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ffd54f; font-weight: 700;">Banner amarillo</span> = Problema de estado (despl&aacute;zate hacia abajo para ver detalles o rev&iacute;salo en Problem Solve). La Avery imprime <code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code> o <code>S-1</code>.
            </li>
            <li style="margin-bottom: 10px;">
              <strong>Paquetes da&ntilde;ados:</strong> Sin importar el banner o el SAL, los art&iacute;culos da&ntilde;ados deben ir primero a Problem Solve.
            </li>
            <li style="margin-bottom: 0;">
              <strong>&ldquo;Cannot be inducted&rdquo;:</strong>
              <ul style="margin: 4px 0 0; padding-left: 18px; color: #a1a1aa;">
                <li>El <span style="color: #ffd54f;">banner amarillo</span> normalmente se quita si le haces induct 1 o 2 veces m&aacute;s.</li>
                <li>El <span style="color: #ff5252;">banner rojo</span> normalmente requiere hacerle <strong>Receive</strong> primero y luego volver a hacer induct.</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <!-- TUTORIAL 2: AVERY PRINTER -->
      <details class="ind-acc blue" name="debrief-ind-acc">
        <summary>2. La pistola Avery (Configuraci&oacute;n y gu&iacute;a SAL)</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Configuraci&oacute;n de Avery</div>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">En el dispositivo:</p>
          <p style="margin: 0 0 6px;">1. Presiona <strong>Settings</strong> (tres puntos, abajo a la derecha) &rarr; <strong>View in Bluetooth Devices</strong> (arriba a la derecha).</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup_bluetooth_screen.jpg" alt="Avery Setup - Bluetooth" /></div>

          <p style="margin: 0 0 8px;">2. Busca los &uacute;ltimos 4 n&uacute;meros impresos en la parte superior de la Avery (o en la calcoman&iacute;a interior sobre las etiquetas)&mdash;en la lista Bluetooth puede terminar con caracteres extra como <code>V2</code> o <code>V2.9</code>. T&oacute;calo y presiona <strong>Pair</strong>.<br/>
          3. Regresa a la pantalla principal (<em>Task</em>, abajo al centro) &rarr; Abre <strong>Induct</strong> &rarr; Presiona <strong>&ldquo;Print label &amp; receive&rdquo;</strong> e ingresa tu ubicaci&oacute;n de induct.</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Avery Setup - Induct Options" /></div>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Avery Setup - Induct Location" /></div>

          <div style="font-size: 13px; color: #ffb300; font-weight: 700; text-transform: uppercase; margin: 12px 0 6px;">Ubicaciones habituales</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;"><strong>URL1:</strong> La mayor&iacute;a de las operaciones RTS (paquetes que regresan por la noche).</li>
            <li><strong>DRS1:</strong> Operaciones de crash (paquetes que vuelven a salir).</li>
          </ul>

          <div style="font-size: 13px; color: #ff8a65; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Consejos sobre la Avery</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;">Ten cuidado con el dispositivo mientras haces induct: golpear la pantalla puede desconectar f&aacute;cilmente la Avery e interrumpir tu trabajo.</li>
            <li style="margin-bottom: 4px;">La etiqueta que imprime se llama SAL (Sort Assist Label). Cubre la etiqueta vieja con la nueva o quita la vieja. Confunde a los diverters y stowers, y puede hacer que los paquetes terminen innecesariamente en Problem Solve si tienen varias etiquetas SAL de turnos/rutas/estados anteriores que ya no aplican.</li>
            <li>La bater&iacute;a de la Avery no dura mucho. Cuando veas que baja a 2 de 3 rayas, c&aacute;mbiala. Tampoco tolera temperaturas fr&iacute;as, por eso dejamos de hacer induct con la Avery en el launchpad en invierno.</li>
          </ul>

          <div style="font-size: 13px; color: #ba68c8; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Gu&iacute;a r&aacute;pida de c&oacute;digos SAL</div>
          <div style="background: #222226; padding: 10px 12px; border-radius: 6px; border: 1px solid #333338; display: flex; flex-direction: column; gap: 6px;">
            <div><strong style="color: #81c784;">FWD CYCLE</strong> &ndash; Paquete normal &rarr; muelle o pr&oacute;ximo crash</div>
            <div><strong style="color: #e1bee7;">OBFC</strong> &ndash; Devoluci&oacute;n/cancelado (RTFC) &rarr; tarimas de Problem Solve o CRETS</div>
            <div><strong style="color: #ce93d8;">RTFC</strong> &ndash; Recolecci&oacute;n de cliente &rarr; CRETS</div>
            <div><strong style="color: #64b5f6;">AMZL</strong> &ndash; Problema de estado &rarr; hacer receive e induct de nuevo (normalmente pasa a <code>FWD CYCLE</code>)</div>
            <div><strong style="color: #4db6ac;">C-PLAN</strong> &ndash; Hacer receive e induct de nuevo (normalmente pasa a <code>OBFC_SORTABLE</code>)</div>
            <div><strong style="color: #ff8a65;">DS</strong> &ndash; Estaci&oacute;n diferente (SWA/missort) &rarr; entregar a liderazgo o Problem Solve</div>
            <div><strong style="color: #ff5252;">3P ID</strong> &ndash; Remitente/vendedor externo (SWA/missort) &rarr; entregar a liderazgo o Problem Solve</div>
            <div><strong style="color: #ffd54f;">Cycle</strong> &ndash; Discrepancia de ciclo &rarr; hacer receive e induct de nuevo (o enviar a Problem Solve)</div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  fr: `
<div class="ind-wrap">
  <details class="ind-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="ind-main-title">🏷️ INDUCT</span>
        <span class="ind-main-sub">Configuration Avery, sur l&rsquo;appareil et astuces pro</span>
      </div>
    </summary>
    <div class="ind-main-body">
      <!-- TUTORIAL 1: ZEBRA DEVICE -->
      <details class="ind-acc" name="debrief-ind-acc">
        <summary>1. Sur l&rsquo;appareil Zebra</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Faire l&rsquo;Induct sur l&rsquo;appareil Zebra</div>

          <p style="margin: 0 0 6px;">&bull; Ouvrez <strong>Induct</strong> &rarr; Sous <em>Select an Induct Task</em>, appuyez sur <strong>&laquo; Receive packages &raquo;</strong>.</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Device Induct - Options" /></div>

          <p style="margin: 0 0 6px;">&bull; Saisissez l&rsquo;emplacement d&rsquo;induct (<strong>URL1</strong> pour le Debrief ou le travail RTS g&eacute;n&eacute;ral).</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Device Induct - Location" /></div>

          <p style="margin: 0 0 10px; color: #a1a1aa;">Le RTS est comme le miroir de l&rsquo;UTR&mdash;ce sont des colis qui reviennent plut&ocirc;t que de partir.</p>

          <ul style="margin: 0; padding-left: 18px;">
            <li style="margin-bottom: 10px;">
              <span style="color: #81c784; font-weight: 700;">Banni&egrave;re verte de succ&egrave;s</span> = Retour (<strong>RTFC</strong>). L&rsquo;Avery imprime <code>OBFC</code> ou <code>RTFC</code> &rarr; placez en stow sur les palettes Problem Solve ou CRETS.
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_return.jpg" alt="Device Induct - RTFC" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ff5252; font-weight: 700;">Banni&egrave;re rouge</span> = Pr&ecirc;t pour l&rsquo;induct au prochain cycle (prochain crash ou laiss&eacute; sur le quai pour l&rsquo;UTR). L&rsquo;Avery imprime <code>FWD CYCLE</code>.
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_fwd_cycle.jpg" alt="Device Induct - FWD CYCLE" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ffd54f; font-weight: 700;">Banni&egrave;re jaune</span> = Probl&egrave;me de statut (faites d&eacute;filer vers le bas pour les d&eacute;tails ou v&eacute;rifiez dans Problem Solve). L&rsquo;Avery imprime <code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code> ou <code>S-1</code>.
            </li>
            <li style="margin-bottom: 10px;">
              <strong>Colis endommag&eacute;s :</strong> Quelle que soit la banni&egrave;re ou l&rsquo;&eacute;tiquette SAL, les articles endommag&eacute;s doivent d&rsquo;abord passer par Problem Solve.
            </li>
            <li style="margin-bottom: 0;">
              <strong>&laquo; Cannot be inducted &raquo; :</strong>
              <ul style="margin: 4px 0 0; padding-left: 18px; color: #a1a1aa;">
                <li>La <span style="color: #ffd54f;">banni&egrave;re jaune</span> dispara&icirc;t g&eacute;n&eacute;ralement si vous relancez l&rsquo;induct 1 &agrave; 2 fois.</li>
                <li>La <span style="color: #ff5252;">banni&egrave;re rouge</span> n&eacute;cessite g&eacute;n&eacute;ralement de faire d&rsquo;abord <strong>Receive</strong>, puis de refaire l&rsquo;induct.</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <!-- TUTORIAL 2: AVERY PRINTER -->
      <details class="ind-acc blue" name="debrief-ind-acc">
        <summary>2. Le pistolet Avery (Configuration &amp; guide SAL)</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Configuration Avery</div>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">Sur l&rsquo;appareil :</p>
          <p style="margin: 0 0 6px;">1. Appuyez sur <strong>Settings</strong> (trois points, en bas &agrave; droite) &rarr; <strong>View in Bluetooth Devices</strong> (en haut &agrave; droite).</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup_bluetooth_screen.jpg" alt="Avery Setup - Bluetooth" /></div>

          <p style="margin: 0 0 8px;">2. Faites correspondre les 4 derniers chiffres imprim&eacute;s sur le dessus de l&rsquo;Avery (ou sur l&rsquo;autocollant &agrave; l&rsquo;int&eacute;rieur au-dessus des &eacute;tiquettes)&mdash;dans la liste Bluetooth, le nom peut se terminer par des caract&egrave;res suppl&eacute;mentaires comme <code>V2</code> ou <code>V2.9</code>. Appuyez dessus puis sur <strong>Pair</strong>.<br/>
          3. Revenez &agrave; l&rsquo;&eacute;cran principal (<em>Task</em>, en bas au milieu) &rarr; Ouvrez <strong>Induct</strong> &rarr; Appuyez sur <strong>&laquo; Print label &amp; receive &raquo;</strong> et saisissez votre emplacement d&rsquo;induct.</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Avery Setup - Induct Options" /></div>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Avery Setup - Induct Location" /></div>

          <div style="font-size: 13px; color: #ffb300; font-weight: 700; text-transform: uppercase; margin: 12px 0 6px;">Emplacements habituels</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;"><strong>URL1 :</strong> La plupart des op&eacute;rations RTS (colis qui reviennent pour la nuit).</li>
            <li><strong>DRS1 :</strong> Op&eacute;rations de crash (colis renvoy&eacute;s en livraison).</li>
          </ul>

          <div style="font-size: 13px; color: #ff8a65; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Astuces Avery</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;">Faites attention &agrave; l&rsquo;appareil pendant l&rsquo;induct &ndash; heurter l&rsquo;&eacute;cran peut facilement d&eacute;connecter l&rsquo;Avery et interrompre votre travail !</li>
            <li style="margin-bottom: 4px;">L&rsquo;&eacute;tiquette imprim&eacute;e s&rsquo;appelle SAL (Sort Assist Label). Recouvrez l&rsquo;ancienne &eacute;tiquette avec la nouvelle ou retirez l&rsquo;ancienne. La pr&eacute;sence de plusieurs &eacute;tiquettes SAL d&rsquo;anciens shifts/tourn&eacute;es/statuts obsol&egrave;tes d&eacute;soriente les diverters et stowers et peut envoyer inutilement les colis en Problem Solve.</li>
            <li>La batterie d&rsquo;une Avery ne dure pas longtemps. D&egrave;s qu&rsquo;elle descend &agrave; 2 barres sur 3, remplacez-la. Elle ne supporte pas non plus le froid, c&rsquo;est pourquoi nous arr&ecirc;tons d&rsquo;utiliser l&rsquo;Avery sur le launchpad en hiver.</li>
          </ul>

          <div style="font-size: 13px; color: #ba68c8; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Guide rapide des codes SAL</div>
          <div style="background: #222226; padding: 10px 12px; border-radius: 6px; border: 1px solid #333338; display: flex; flex-direction: column; gap: 6px;">
            <div><strong style="color: #81c784;">FWD CYCLE</strong> &ndash; Colis normal &rarr; quai ou prochain crash</div>
            <div><strong style="color: #e1bee7;">OBFC</strong> &ndash; Retour/annul&eacute; (RTFC) &rarr; palettes Problem Solve ou CRETS</div>
            <div><strong style="color: #ce93d8;">RTFC</strong> &ndash; Ramassage client &rarr; CRETS</div>
            <div><strong style="color: #64b5f6;">AMZL</strong> &ndash; Probl&egrave;me de statut &rarr; faire receive &amp; induct de nouveau (devient g&eacute;n&eacute;ralement <code>FWD CYCLE</code>)</div>
            <div><strong style="color: #4db6ac;">C-PLAN</strong> &ndash; Faire receive &amp; induct de nouveau (devient g&eacute;n&eacute;ralement <code>OBFC_SORTABLE</code>)</div>
            <div><strong style="color: #ff8a65;">DS</strong> &ndash; Autre station (SWA/missort) &rarr; remettre aux responsables ou &agrave; Problem Solve</div>
            <div><strong style="color: #ff5252;">3P ID</strong> &ndash; Exp&eacute;diteur/vendeur tiers (SWA/missort) &rarr; remettre aux responsables ou &agrave; Problem Solve</div>
            <div><strong style="color: #ffd54f;">Cycle</strong> &ndash; &Eacute;cart de cycle &rarr; faire receive &amp; induct de nouveau (ou envoyer &agrave; Problem Solve)</div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  ht: `
<div class="ind-wrap">
  <details class="ind-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="ind-main-title">🏷️ INDUCT</span>
        <span class="ind-main-sub">Konfigirasyon Avery, sou apar&egrave;y la ak kons&egrave;y pro</span>
      </div>
    </summary>
    <div class="ind-main-body">
      <!-- TUTORIAL 1: ZEBRA DEVICE -->
      <details class="ind-acc" name="debrief-ind-acc">
        <summary>1. Sou apar&egrave;y Zebra a</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">F&egrave; Induct sou apar&egrave;y Zebra a</div>

          <p style="margin: 0 0 6px;">&bull; Ouvri <strong>Induct</strong> &rarr; Anba <em>Select an Induct Task</em>, peze <strong>&ldquo;Receive packages&rdquo;</strong>.</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Device Induct - Options" /></div>

          <p style="margin: 0 0 6px;">&bull; Antre kote induct la (<strong>URL1</strong> pou Debrief oswa travay RTS jeneral).</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Device Induct - Location" /></div>

          <p style="margin: 0 0 10px; color: #a1a1aa;">RTS se tankou yon glas pou UTR&mdash;se pak&egrave; k ap tounen olye pak&egrave; k ap soti.</p>

          <ul style="margin: 0; padding-left: 18px;">
            <li style="margin-bottom: 10px;">
              <span style="color: #81c784; font-weight: 700;">Bany&egrave; v&egrave; siks&egrave;</span> = Retou (<strong>RTFC</strong>). Avery enprime <code>OBFC</code> oswa <code>RTFC</code> &rarr; mete nan stow sou pal&egrave;t Problem Solve oswa CRETS.
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_return.jpg" alt="Device Induct - RTFC" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ff5252; font-weight: 700;">Bany&egrave; wouj</span> = Pare pou induct nan pwochen sik la (pwochen crash oswa rete sou waf la pou UTR). Avery enprime <code>FWD CYCLE</code>.
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_fwd_cycle.jpg" alt="Device Induct - FWD CYCLE" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ffd54f; font-weight: 700;">Bany&egrave; j&ograve;n</span> = Pwobl&egrave;m estati (desann anba pou detay oswa tcheke nan Problem Solve). Avery enprime <code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code>, oswa <code>S-1</code>.
            </li>
            <li style="margin-bottom: 10px;">
              <strong>Pak&egrave; ki andomaje:</strong> K&egrave;lkeswa bany&egrave; a oswa etik&egrave;t SAL la, atik ki andomaje yo dwe ale nan Problem Solve anvan.
            </li>
            <li style="margin-bottom: 0;">
              <strong>&ldquo;Cannot be inducted&rdquo;:</strong>
              <ul style="margin: 4px 0 0; padding-left: 18px; color: #a1a1aa;">
                <li><span style="color: #ffd54f;">Bany&egrave; j&ograve;n</span> nan konn pase si ou f&egrave; induct sou li 1&ndash;2 fwa ank&ograve;.</li>
                <li><span style="color: #ff5252;">Bany&egrave; wouj</span> la konn bezwen f&egrave; <strong>Receive</strong> anvan, epi f&egrave; induct ank&ograve;.</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <!-- TUTORIAL 2: AVERY PRINTER -->
      <details class="ind-acc blue" name="debrief-ind-acc">
        <summary>2. Zam Avery a (Konfigirasyon &amp; Gid SAL)</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Konfigirasyon Avery</div>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">Sou apar&egrave;y la:</p>
          <p style="margin: 0 0 6px;">1. Peze <strong>Settings</strong> (twa pwen, anba adwat) &rarr; <strong>View in Bluetooth Devices</strong> (anwo adwat).</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup_bluetooth_screen.jpg" alt="Avery Setup - Bluetooth" /></div>

          <p style="margin: 0 0 8px;">2. Matche 4 d&egrave;nye chif ki enprime anwo Avery a (oswa sou otokolan anndan an anwo etik&egrave;t yo)&mdash;nan lis Bluetooth la li ka fini ak k&egrave;k karakt&egrave; siplemant&egrave; tankou <code>V2</code> oswa <code>V2.9</code>. Peze sou li epi peze <strong>Pair</strong>.<br/>
          3. Retounen sou ekran prensipal la (<em>Task</em>, anba nan mitan) &rarr; Ouvri <strong>Induct</strong> &rarr; Peze <strong>&ldquo;Print label &amp; receive&rdquo;</strong> epi antre kote induct ou a.</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Avery Setup - Induct Options" /></div>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Avery Setup - Induct Location" /></div>

          <div style="font-size: 13px; color: #ffb300; font-weight: 700; text-transform: uppercase; margin: 12px 0 6px;">Kote abity&egrave;l yo</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;"><strong>URL1:</strong> Pif&ograve; operasyon RTS (pak&egrave; k ap tounen pou lannuit lan).</li>
            <li><strong>DRS1:</strong> Operasyon crash (voye pak&egrave; yo dey&ograve; ank&ograve;).</li>
          </ul>

          <div style="font-size: 13px; color: #ff8a65; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Kons&egrave;y pou Avery</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;">F&egrave; atansyon ak apar&egrave;y la pandan w ap f&egrave; induct &ndash; frape ekran an ka dekonekte Avery a fasil epi ent&egrave;wonp travay ou!</li>
            <li style="margin-bottom: 4px;">Etik&egrave;t li enprime a rele SAL (Sort Assist Label). Kouvri ansyen etik&egrave;t la ak nouvo a, oswa retire ansyen an. Sa konn konfonn diverter ak stower yo, epi li ka f&egrave; pak&egrave; yo ale nan Problem Solve san nesesite si gen plizy&egrave; etik&egrave;t SAL ki soti nan l&ograve;t chift/wout/estati ki pa valab ank&ograve;.</li>
            <li>Batri Avery a pa dire lontan. L&egrave; ou w&egrave; li desann a 2 ba sou 3, ou bezwen chanje l. Li pa sip&ograve;te tanperati fr&egrave;t nonplis, se pout&egrave;t sa nou sispann f&egrave; induct ak Avery sou launchpad la nan sezon fredi.</li>
          </ul>

          <div style="font-size: 13px; color: #ba68c8; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Gid rapid k&ograve;d SAL</div>
          <div style="background: #222226; padding: 10px 12px; border-radius: 6px; border: 1px solid #333338; display: flex; flex-direction: column; gap: 6px;">
            <div><strong style="color: #81c784;">FWD CYCLE</strong> &ndash; Pak&egrave; n&ograve;mal &rarr; waf oswa pwochen crash</div>
            <div><strong style="color: #e1bee7;">OBFC</strong> &ndash; Retou/anile (RTFC) &rarr; pal&egrave;t Problem Solve oswa CRETS</div>
            <div><strong style="color: #ce93d8;">RTFC</strong> &ndash; Ramase kliyan &rarr; CRETS</div>
            <div><strong style="color: #64b5f6;">AMZL</strong> &ndash; Pwobl&egrave;m estati &rarr; f&egrave; receive &amp; induct ank&ograve; (anjeneral li vin <code>FWD CYCLE</code>)</div>
            <div><strong style="color: #4db6ac;">C-PLAN</strong> &ndash; F&egrave; receive &amp; induct ank&ograve; (anjeneral li vin <code>OBFC_SORTABLE</code>)</div>
            <div><strong style="color: #ff8a65;">DS</strong> &ndash; L&ograve;t estasyon (SWA/missort) &rarr; rem&egrave;t bay sip&egrave;viz&egrave; yo oswa Problem Solve</div>
            <div><strong style="color: #ff5252;">3P ID</strong> &ndash; Vand&egrave;/ekspedit&egrave; ty&egrave;s (SWA/missort) &rarr; rem&egrave;t bay sip&egrave;viz&egrave; yo oswa Problem Solve</div>
            <div><strong style="color: #ffd54f;">Cycle</strong> &ndash; Diferans sik &rarr; f&egrave; receive &amp; induct ank&ograve; (oswa voye nan Problem Solve)</div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  hi: `
<div class="ind-wrap">
  <details class="ind-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="ind-main-title">🏷️ INDUCT</span>
        <span class="ind-main-sub">Avery सेटअप, डिवाइस पर प्रक्रिया और प्रो टिप्स</span>
      </div>
    </summary>
    <div class="ind-main-body">
      <!-- TUTORIAL 1: ZEBRA DEVICE -->
      <details class="ind-acc" name="debrief-ind-acc">
        <summary>1. Zebra डिवाइस पर</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Zebra डिवाइस पर Induct करना</div>

          <p style="margin: 0 0 6px;">&bull; <strong>Induct</strong> खोलें &rarr; <em>Select an Induct Task</em> के अंतर्गत <strong>&ldquo;Receive packages&rdquo;</strong> दबाएं।</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Device Induct - Options" /></div>

          <p style="margin: 0 0 6px;">&bull; इंडक्ट स्थान दर्ज करें (Debrief या सामान्य RTS कार्य के लिए <strong>URL1</strong>)।</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Device Induct - Location" /></div>

          <p style="margin: 0 0 10px; color: #a1a1aa;">RTS, UTR के दर्पण जैसा है&mdash;ये वे पैकेज हैं जो बाहर जाने के बजाय वापस आ रहे हैं।</p>

          <ul style="margin: 0; padding-left: 18px;">
            <li style="margin-bottom: 10px;">
              <span style="color: #81c784; font-weight: 700;">हरा सफलता बैनर</span> = रिटर्न (<strong>RTFC</strong>)। Avery <code>OBFC</code> या <code>RTFC</code> प्रिंट करता है &rarr; Problem Solve पैलेट या CRETS में Stow करें।
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_return.jpg" alt="Device Induct - RTFC" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ff5252; font-weight: 700;">लाल बैनर</span> = अगले साइकिल पर इंडक्ट के लिए तैयार (अगला क्रैश या UTR के लिए डॉक पर छोड़ा गया)। Avery <code>FWD CYCLE</code> प्रिंट करता है।
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_fwd_cycle.jpg" alt="Device Induct - FWD CYCLE" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ffd54f; font-weight: 700;">पीला बैनर</span> = स्टेटस समस्या (विवरण के लिए नीचे स्क्रॉल करें, या Problem Solve में जांचें)। Avery <code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code>, या <code>S-1</code> प्रिंट करता है।
            </li>
            <li style="margin-bottom: 10px;">
              <strong>क्षतिग्रस्त पैकेज:</strong> बैनर या SAL की परवाह किए बिना, क्षतिग्रस्त वस्तुएं पहले Problem Solve में जानी चाहिए।
            </li>
            <li style="margin-bottom: 0;">
              <strong>&ldquo;Cannot be inducted&rdquo;:</strong>
              <ul style="margin: 4px 0 0; padding-left: 18px; color: #a1a1aa;">
                <li><span style="color: #ffd54f;">पीला बैनर</span> आमतौर पर 1&ndash;2 बार और इंडक्ट करने पर हट जाता है।</li>
                <li><span style="color: #ff5252;">लाल बैनर</span> के लिए आमतौर पर पहले <strong>Receive</strong> करना होता है, फिर दोबारा इंडक्ट करें।</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <!-- TUTORIAL 2: AVERY PRINTER -->
      <details class="ind-acc blue" name="debrief-ind-acc">
        <summary>2. Avery गन (सेटअप और SAL गाइड)</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Avery सेटअप</div>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">डिवाइस पर:</p>
          <p style="margin: 0 0 6px;">1. <strong>Settings</strong> (नीचे दाईं ओर तीन बिंदु) &rarr; <strong>View in Bluetooth Devices</strong> (ऊपर दाईं ओर) दबाएं।</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup_bluetooth_screen.jpg" alt="Avery Setup - Bluetooth" /></div>

          <p style="margin: 0 0 8px;">2. Avery के ऊपर छपे अंतिम 4 नंबरों (या लेबल के ऊपर अंदर लगे स्टिकर) का मिलान करें&mdash;Bluetooth सूची में इसके अंत में <code>V2</code> या <code>V2.9</code> जैसे अतिरिक्त अक्षर हो सकते हैं। उस पर टैप करें और <strong>Pair</strong> दबाएं।<br/>
          3. मुख्य स्क्रीन पर लौटें (<em>Task</em>, नीचे बीच में) &rarr; <strong>Induct</strong> खोलें &rarr; <strong>&ldquo;Print label &amp; receive&rdquo;</strong> दबाएं और अपना इंडक्ट स्थान दर्ज करें।</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Avery Setup - Induct Options" /></div>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Avery Setup - Induct Location" /></div>

          <div style="font-size: 13px; color: #ffb300; font-weight: 700; text-transform: uppercase; margin: 12px 0 6px;">सामान्य स्थान</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;"><strong>URL1:</strong> अधिकांश RTS संचालन (रात में वापस आने वाले पैकेज)।</li>
            <li><strong>DRS1:</strong> क्रैश संचालन (पैकेजों को वापस बाहर भेजना)।</li>
          </ul>

          <div style="font-size: 13px; color: #ff8a65; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Avery टिप्स</div>
          <ul style="margin: 0 0 12px; padding-left: 18px;">
            <li style="margin-bottom: 4px;">इंडक्ट करते समय डिवाइस का ध्यान रखें &ndash; स्क्रीन से टकराने पर Avery आसानी से डिस्कनेक्ट हो सकती है और आपका काम रुक सकता है!</li>
            <li style="margin-bottom: 4px;">यह जो लेबल प्रिंट करता है उसे SAL (Sort Assist Label) कहा जाता है। पुराने लेबल को नए लेबल से ढक दें या पुराना लेबल हटा दें। यदि किसी पैकेज पर अलग-अलग शिफ्ट/रूट/स्टेटस के कई पुराने SAL लेबल लगे हों जो अब प्रासंगिक नहीं हैं, तो यह डाइवर्टर और स्टोअर को भ्रमित करता है और पैकेज अनावश्यक रूप से Problem Solve में जा सकते हैं।</li>
            <li>Avery की बैटरी लंबे समय तक नहीं चलती। जब आप इसे 3 में से 2 बार पर देखें, तो इसे बदल दें। यह ठंडे तापमान को भी सहन नहीं कर पाती, इसलिए हम सर्दियों में लॉन्चपैड पर Avery से इंडक्ट करना बंद कर देते हैं।</li>
          </ul>

          <div style="font-size: 13px; color: #ba68c8; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">त्वरित SAL कोड गाइड</div>
          <div style="background: #222226; padding: 10px 12px; border-radius: 6px; border: 1px solid #333338; display: flex; flex-direction: column; gap: 6px;">
            <div><strong style="color: #81c784;">FWD CYCLE</strong> &ndash; सामान्य पैकेज &rarr; डॉक या अगला क्रैश</div>
            <div><strong style="color: #e1bee7;">OBFC</strong> &ndash; रिटर्न/रद्द (RTFC) &rarr; Problem Solve पैलेट या CRETS</div>
            <div><strong style="color: #ce93d8;">RTFC</strong> &ndash; ग्राहक पिकअप &rarr; CRETS</div>
            <div><strong style="color: #64b5f6;">AMZL</strong> &ndash; स्टेटस समस्या &rarr; दोबारा receive और induct करें (आमतौर पर <code>FWD CYCLE</code> बन जाता है)</div>
            <div><strong style="color: #4db6ac;">C-PLAN</strong> &ndash; दोबारा receive और induct करें (आमतौर पर <code>OBFC_SORTABLE</code> बन जाता है)</div>
            <div><strong style="color: #ff8a65;">DS</strong> &ndash; अलग स्टेशन (SWA/missort) &rarr; लीडरशिप या Problem Solve को सौंपें</div>
            <div><strong style="color: #ff5252;">3P ID</strong> &ndash; थर्ड-पार्टी शिपर/विक्रेता (SWA/missort) &rarr; लीडरशिप या Problem Solve को सौंपें</div>
            <div><strong style="color: #ffd54f;">Cycle</strong> &ndash; साइकिल विसंगति &rarr; दोबारा receive और induct करें (या Problem Solve में भेजें)</div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  ur: `
<div class="ind-wrap" dir="rtl">
  <details class="ind-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="ind-main-title">🏷️ INDUCT</span>
        <span class="ind-main-sub">Avery سیٹ اپ، ڈیوائس پر طریقہ کار اور پرو ٹپس</span>
      </div>
    </summary>
    <div class="ind-main-body">
      <!-- TUTORIAL 1: ZEBRA DEVICE -->
      <details class="ind-acc" name="debrief-ind-acc" style="border-right: 4px solid #fbbf24; border-left: 1px solid #3f3f46;">
        <summary>1. Zebra ڈیوائس پر</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Zebra ڈیوائس پر Induct کرنا</div>

          <p style="margin: 0 0 6px;">&bull; <strong>Induct</strong> کھولیں &rarr; <em>Select an Induct Task</em> کے تحت <strong>&ldquo;Receive packages&rdquo;</strong> دبائیں۔</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Device Induct - Options" /></div>

          <p style="margin: 0 0 6px;">&bull; انڈکٹ مقام درج کریں (Debrief یا عمومی RTS کام کے لیے <strong>URL1</strong>)۔</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Device Induct - Location" /></div>

          <p style="margin: 0 0 10px; color: #a1a1aa;">RTS، UTR کے آئینے کی طرح ہے&mdash;یہ وہ پیکجز ہیں جو باہر جانے کے بجائے واپس آ رہے ہیں۔</p>

          <ul style="margin: 0; padding-right: 18px; padding-left: 0;">
            <li style="margin-bottom: 10px;">
              <span style="color: #81c784; font-weight: 700;">سبز کامیابی بینر</span> = ریٹرن (<strong>RTFC</strong>)۔ Avery <code>OBFC</code> یا <code>RTFC</code> پرنٹ کرتا ہے &rarr; Problem Solve پیلٹس یا CRETS میں Stow کریں۔
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_return.jpg" alt="Device Induct - RTFC" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ff5252; font-weight: 700;">سرخ بینر</span> = اگلے سائیکل پر انڈکٹ کے لیے تیار (اگلا کریش یا UTR کے لیے ڈاک پر چھوڑا گیا)۔ Avery <code>FWD CYCLE</code> پرنٹ کرتا ہے۔
              <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/device_induct_fwd_cycle.jpg" alt="Device Induct - FWD CYCLE" /></div>
            </li>
            <li style="margin-bottom: 10px;">
              <span style="color: #ffd54f; font-weight: 700;">پیلا بینر</span> = اسٹیٹس مسئلہ (تفصیلات کے لیے نیچے اسکرول کریں، یا Problem Solve میں چیک کریں)۔ Avery <code>AMZL</code>، <code>C-PLAN</code>، <code>Cycle</code>، یا <code>S-1</code> پرنٹ کرتا ہے۔
            </li>
            <li style="margin-bottom: 10px;">
              <strong>خراب پیکجز:</strong> بینر یا SAL سے قطع نظر، خراب اشیاء پہلے Problem Solve میں جانی چاہئیں۔
            </li>
            <li style="margin-bottom: 0;">
              <strong>&ldquo;Cannot be inducted&rdquo;:</strong>
              <ul style="margin: 4px 0 0; padding-right: 18px; padding-left: 0; color: #a1a1aa;">
                <li><span style="color: #ffd54f;">پیلا بینر</span> عام طور پر 1&ndash;2 بار مزید انڈکٹ کرنے پر ختم ہو جاتا ہے۔</li>
                <li><span style="color: #ff5252;">سرخ بینر</span> کے لیے عام طور پر پہلے <strong>Receive</strong> کرنا ضروری ہوتا ہے، پھر دوبارہ انڈکٹ کریں۔</li>
              </ul>
            </li>
          </ul>
        </div>
      </details>

      <!-- TUTORIAL 2: AVERY PRINTER -->
      <details class="ind-acc blue" name="debrief-ind-acc" style="border-right: 4px solid #38bdf8; border-left: 1px solid #3f3f46;">
        <summary>2. Avery گن (سیٹ اپ اور SAL گائیڈ)</summary>
        <div class="ind-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Avery سیٹ اپ</div>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">ڈیوائس پر:</p>
          <p style="margin: 0 0 6px;">1. <strong>Settings</strong> (نیچے دائیں جانب تین نقطے) &rarr; <strong>View in Bluetooth Devices</strong> (اوپر دائیں جانب) دبائیں۔</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup_bluetooth_screen.jpg" alt="Avery Setup - Bluetooth" /></div>

          <p style="margin: 0 0 8px;">2. Avery کے اوپر پرنٹ شدہ آخری 4 نمبروں (یا اندر لیبلز کے اوپر لگے اسٹیکر) کو ملائیں&mdash;Bluetooth فہرست میں اس کے آخر میں <code>V2</code> یا <code>V2.9</code> جیسے اضافی حروف ہو سکتے ہیں۔ اس پر ٹیپ کریں اور <strong>Pair</strong> دبائیں۔<br/>
          3. مرکزی اسکرین پر واپس آئیں (<em>Task</em>، نیچے درمیان میں) &rarr; <strong>Induct</strong> کھولیں &rarr; <strong>&ldquo;Print label &amp; receive&rdquo;</strong> دبائیں اور اپنا انڈکٹ مقام درج کریں۔</p>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Avery Setup - Induct Options" /></div>
          <div class="ind-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Avery Setup - Induct Location" /></div>

          <div style="font-size: 13px; color: #ffb300; font-weight: 700; text-transform: uppercase; margin: 12px 0 6px;">معمول کے مقامات</div>
          <ul style="margin: 0 0 12px; padding-right: 18px; padding-left: 0;">
            <li style="margin-bottom: 4px;"><strong>URL1:</strong> زیادہ تر RTS آپریشنز (رات کو واپس آنے والے پیکجز)۔</li>
            <li><strong>DRS1:</strong> کریش آپریشنز (پیکجز کو واپس باہر بھیجنا)۔</li>
          </ul>

          <div style="font-size: 13px; color: #ff8a65; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">Avery ٹپس</div>
          <ul style="margin: 0 0 12px; padding-right: 18px; padding-left: 0;">
            <li style="margin-bottom: 4px;">انڈکٹ کرتے وقت ڈیوائس کا خیال رکھیں &ndash; اسکرین سے ٹکرانے پر Avery آسانی سے منقطع ہو سکتی ہے اور آپ کا کام رک سکتا ہے!</li>
            <li style="margin-bottom: 4px;">یہ جو لیبل پرنٹ کرتا ہے اسے SAL (Sort Assist Label) کہا جاتا ہے۔ پرانے لیبل کو نئے لیبل سے ڈھانپ دیں یا پرانا لیبل اتار دیں۔ اگر کسی پیکج پر مختلف شفٹس/روٹس/اسٹیٹس کے متعدد پرانے SAL لیبل لگے ہوں جو اب غیر متعلقہ ہیں، تو یہ ڈائیورٹرز اور اسٹوورز کو الجھاتا ہے اور پیکج غیر ضروری طور پر Problem Solve میں جا سکتے ہیں۔</li>
            <li>Avery کی بیٹری زیادہ دیر نہیں چلتی۔ جب آپ اسے 3 میں سے 2 بارز پر دیکھیں، تو اسے تبدیل کر دیں۔ یہ ٹھنڈے درجہ حرارت کو بھی برداشت نہیں کرتی، اسی لیے ہم سردیوں میں لانچ پیڈ پر Avery سے انڈکٹ کرنا بند کر دیتے ہیں۔</li>
          </ul>

          <div style="font-size: 13px; color: #ba68c8; font-weight: 700; text-transform: uppercase; margin: 0 0 6px;">فوری SAL کوڈ گائیڈ</div>
          <div style="background: #222226; padding: 10px 12px; border-radius: 6px; border: 1px solid #333338; display: flex; flex-direction: column; gap: 6px;">
            <div><strong style="color: #81c784;">FWD CYCLE</strong> &ndash; عام پیکج &rarr; ڈاک یا اگلا کریش</div>
            <div><strong style="color: #e1bee7;">OBFC</strong> &ndash; ریٹرن/منسوخ شدہ (RTFC) &rarr; Problem Solve پیلٹس یا CRETS</div>
            <div><strong style="color: #ce93d8;">RTFC</strong> &ndash; کسٹمر پک اپ &rarr; CRETS</div>
            <div><strong style="color: #64b5f6;">AMZL</strong> &ndash; اسٹیٹس مسئلہ &rarr; دوبارہ receive اور induct کریں (عموماً <code>FWD CYCLE</code> بن جاتا ہے)</div>
            <div><strong style="color: #4db6ac;">C-PLAN</strong> &ndash; دوبارہ receive اور induct کریں (عموماً <code>OBFC_SORTABLE</code> بن جاتا ہے)</div>
            <div><strong style="color: #ff8a65;">DS</strong> &ndash; مختلف اسٹیشن (SWA/missort) &rarr; لیڈرشپ یا Problem Solve کے حوالے کریں</div>
            <div><strong style="color: #ff5252;">3P ID</strong> &ndash; تھرڈ پارٹی شپر/سیلر (SWA/missort) &rarr; لیڈرشپ یا Problem Solve کے حوالے کریں</div>
            <div><strong style="color: #ffd54f;">Cycle</strong> &ndash; سائیکل تضاد &rarr; دوبارہ receive اور induct کریں (یا Problem Solve میں بھیجیں)</div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,
};