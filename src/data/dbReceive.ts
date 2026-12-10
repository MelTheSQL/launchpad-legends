import type { LangCode } from '../types/app';

export const receive: Record<LangCode, string> = {
  en: `<style>
  .rcv-wrap {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #e4e4e7;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    padding: 4px 2px 16px;
  }
  details.rcv-acc {
    background: #18181b;
    border: 1px solid #3f3f46;
    border-left: 4px solid #fbbf24;
    border-radius: 8px;
    overflow: hidden;
  }
  details.rcv-acc.blue {
    border-left-color: #38bdf8;
  }
  details.rcv-acc summary {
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
  details.rcv-acc.blue summary {
    color: #38bdf8;
  }
  details.rcv-acc summary::-webkit-details-marker {
    display: none;
  }
  details.rcv-acc summary::after {
    content: '+';
    font-size: 18px;
    font-weight: 700;
    color: #ffb300;
  }
  details.rcv-acc.blue summary::after {
    color: #38bdf8;
  }
  details.rcv-acc[open] summary::after {
    content: '−';
  }
  .rcv-body {
    padding: 12px 14px 16px;
    border-top: 1px solid #27272a;
    font-size: 13px;
    line-height: 1.5;
    color: #d4d4d8;
  }
  .rcv-img-box {
    background: #09090b;
    border: 1px solid #3f3f46;
    border-radius: 6px;
    padding: 4px;
    text-align: center;
    margin: 6px 0 12px;
  }
  .rcv-img-box img {
    display: block;
    width: auto;
    max-width: 100%;
    max-height: 210px;
    height: auto;
    border-radius: 4px;
    margin: 0 auto;
  }
  details.rcv-main-acc {
    background: #18181b;
    border: 1px solid #3f3f46;
    border-left: 4px solid #a855f7;
    border-radius: 10px;
    overflow: hidden;
  }
  details.rcv-main-acc[open] {
    border-color: #a855f7;
  }
  details.rcv-main-acc > summary {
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
  details.rcv-main-acc > summary::-webkit-details-marker {
    display: none;
  }
  details.rcv-main-acc > summary::after {
    content: '▼';
    font-size: 12px;
    color: #a855f7;
    transition: transform 0.2s ease;
    flex-shrink: 0;
  }
  details.rcv-main-acc[open] > summary::after {
    transform: rotate(180deg);
  }
  .rcv-main-title {
    display: block;
    font-size: 14.5px;
    font-weight: 800;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: #a855f7;
  }
  .rcv-main-sub {
    display: block;
    font-size: 11.5px;
    font-weight: 500;
    color: #a1a1aa;
    margin-top: 2px;
    text-transform: none;
    letter-spacing: 0;
  }
  .rcv-main-body {
    padding: 10px;
    border-top: 1px solid #27272a;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: #121215;
  }
</style>

<div class="rcv-wrap">
  <details class="rcv-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="rcv-main-title">📥 RECEIVE</span>
        <span class="rcv-main-sub">Receive a Package &amp; Receive From Driver</span>
      </div>
    </summary>
    <div class="rcv-main-body">
      <!-- TUTORIAL 1: RECEIVE A PACKAGE -->
      <details class="rcv-acc" name="debrief-rcv-acc">
        <summary>1. Receive a Package</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Receive on RTS</div>

          <p style="margin: 0 0 6px;">&bull; Open <strong>Receive</strong> (you need Problem Solve access for this).</p>
          <p style="margin: 0 0 6px;">&bull; Hit <strong>&ldquo;Receive packages&rdquo;</strong>.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive Options" /></div>

          <p style="margin: 0 0 6px;">&bull; Scan straight through all packages you need to receive&mdash;no clicking required.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_package.jpg" alt="Receive Scan Screen" /></div>

          <p style="margin: 0 0 10px;">&bull; Scroll down on the screen to see more info about the package you just scanned.</p>

          <p style="margin: 0 0 6px;"><span style="color: #81c784; font-weight: 700;">Green success banner</span> &ndash; package successfully returned and ready for the next cycle.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_success" alt="Receive Success" /></div>

          <p style="margin: 0 0 6px;"><span style="color: #ffd54f; font-weight: 700;">Yellow banner</span> &ndash; package is RTFC or some other Problem Solve situation.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_return" alt="Receive Return" /></div>

          <div style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
            <div>&bull; <strong>First-line fix:</strong> Receive is a great first solution to most package errors and abnormal SAL labels&mdash;even when it doesn't fix the issue, it gives clues to what's wrong.</div>
            <div>&bull; <strong>AMZL labels:</strong> Rarely turns out to be canceled. Receiving these rather than brushing them off as "returns" gives them a chance to be delivered quickly instead of getting lost or damaged.</div>
            <div>&bull; <strong>Stubborn errors:</strong> If it asks for <em>Update Status</em> or <em>Replan</em> when receiving and loops in an error, hand it off to Problem Solve. Otherwise, most packages stuck between statuses (<code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code>) are fixable as you go.</div>
            <div>&bull; <strong>Receive vs. Induct:</strong> Separate functions that go hand-in-hand (people mix them up because of how the Induct screen is worded):</div>
            <div style="padding-left: 10px; border-left: 2px solid #64b5f6;"><strong>Receive:</strong> Accepts the package from outside our site or from another cycle/shift onto the current one, pulling it back from wherever it's stuck.</div>
            <div style="padding-left: 10px; border-left: 2px solid #ba68c8;"><strong>Induct:</strong> Feeds the package into our site's internal system (size, weight, location) and assigns a stow location.</div>
            <div style="background: #222226; padding: 9px 11px; border-radius: 6px; border: 1px solid #333338; font-style: italic; color: #a1a1aa;">
              Example: Packages not received when they arrived&mdash;or sitting too long without delivery&mdash;will induct as <strong>AMZL</strong> or <strong>Cycle</strong> because their data expired. Receive them first, then induct again.
            </div>
          </div>
        </div>
      </details>

      <!-- TUTORIAL 2: RECEIVE FROM A DRIVER -->
      <details class="rcv-acc blue" name="debrief-rcv-acc">
        <summary>2. Receive From a Driver</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">RECEIVE FROM A DRIVER</div>

          <p style="margin: 0 0 8px;">We no longer scan every driver&rsquo;s badge as standard practice, but you still need manual debrief when a driver's phone dies, their app crashes, or a ghost package blocks them from ending their route.</p>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">How to do it from our end:</p>
          <p style="margin: 0 0 8px;">1. If their phone works, try inducting the package(s) under <strong>URL1</strong> first and have them refresh their app. If that doesn&rsquo;t work, ask for their badge and open <strong>Receive</strong>.</p>
          <p style="margin: 0 0 6px;">2. Hit <strong>&ldquo;Receive from driver&rdquo;</strong>.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive Options" /></div>

          <p style="margin: 0 0 6px;">3. Scan their badge (or start typing their name/email to pick from the list).</p>
          <p style="margin: 0 0 6px;">4. Follow the prompts to confirm the driver and begin scanning packages (you can also see the exact count and TBAs expected while this screen is open).</p>
          <p style="margin: 0 0 10px;">5. Hit all final confirmations that you're finished before checking if it cleared on their phone.</p>

          <div style="background: #2e2219; color: #ffccbc; padding: 9px 11px; border-radius: 6px; border: 1px solid #443022;">
            If this doesn&rsquo;t work&mdash;or if a package is listed on their route that they don't physically have&mdash;direct them to their dispatcher and/or Driver Support.
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  es: `
<div class="rcv-wrap">
  <details class="rcv-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="rcv-main-title">📥 RECEIVE</span>
        <span class="rcv-main-sub">Recibir un paquete y recibir de un conductor</span>
      </div>
    </summary>
    <div class="rcv-main-body">
      <!-- TUTORIAL 1: RECEIVE A PACKAGE -->
      <details class="rcv-acc" name="debrief-rcv-acc">
        <summary>1. Recibir un paquete</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Receive en RTS</div>

          <p style="margin: 0 0 6px;">&bull; Abre <strong>Receive</strong> (necesitas acceso de Problem Solve para esto).</p>
          <p style="margin: 0 0 6px;">&bull; Presiona <strong>&ldquo;Receive packages&rdquo;</strong>.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Opciones de Receive" /></div>

          <p style="margin: 0 0 6px;">&bull; Escanea de corrido todos los paquetes que necesites recibir&mdash;no hace falta hacer clic entre cada uno.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_package.jpg" alt="Pantalla de escaneo Receive" /></div>

          <p style="margin: 0 0 10px;">&bull; Despl&aacute;zate hacia abajo en la pantalla para ver m&aacute;s informaci&oacute;n sobre el paquete que acabas de escanear.</p>

          <p style="margin: 0 0 6px;"><span style="color: #81c784; font-weight: 700;">Banner verde de &eacute;xito</span> &ndash; paquete devuelto con &eacute;xito y listo para el pr&oacute;ximo ciclo.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_success" alt="Receive Exitoso" /></div>

          <p style="margin: 0 0 6px;"><span style="color: #ffd54f; font-weight: 700;">Banner amarillo</span> &ndash; el paquete es RTFC o alguna otra situaci&oacute;n de Problem Solve.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_return" alt="Receive Devoluci&oacute;n" /></div>

          <div style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
            <div>&bull; <strong>Primera soluci&oacute;n:</strong> Receive es una excelente primera soluci&oacute;n para la mayor&iacute;a de errores de paquetes y etiquetas SAL anormales&mdash;incluso cuando no resuelve el problema, da pistas sobre qu&eacute; est&aacute; mal.</div>
            <div>&bull; <strong>Etiquetas AMZL:</strong> Rara vez resultan estar canceladas. Hacerles Receive en lugar de descartarlas como &ldquo;devoluciones&rdquo; les da la oportunidad de entregarse r&aacute;pido en lugar de perderse o da&ntilde;arse.</div>
            <div>&bull; <strong>Errores persistentes:</strong> Si pide <em>Update Status</em> o <em>Replan</em> al hacer Receive y entra en un bucle de error, entr&eacute;galo a Problem Solve. De lo contrario, la mayor&iacute;a de los paquetes atascados entre estados (<code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code>) se arreglan sobre la marcha.</div>
            <div>&bull; <strong>Receive vs. Induct:</strong> Funciones separadas que van de la mano (la gente las confunde por c&oacute;mo est&aacute; redactada la pantalla de Induct):</div>
            <div style="padding-left: 10px; border-left: 2px solid #64b5f6;"><strong>Receive:</strong> Acepta el paquete desde fuera de nuestra estaci&oacute;n o desde otro ciclo/turno hacia el actual, sac&aacute;ndolo de donde est&eacute; atascado.</div>
            <div style="padding-left: 10px; border-left: 2px solid #ba68c8;"><strong>Induct:</strong> Ingresa el paquete al sistema interno de nuestra estaci&oacute;n (tama&ntilde;o, peso, ubicaci&oacute;n) y le asigna una ubicaci&oacute;n de stow.</div>
            <div style="background: #222226; padding: 9px 11px; border-radius: 6px; border: 1px solid #333338; font-style: italic; color: #a1a1aa;">
              Ejemplo: Los paquetes a los que no se les hizo Receive al llegar&mdash;o que llevan demasiado tiempo sin entregarse&mdash;saldr&aacute;n en induct como <strong>AMZL</strong> o <strong>Cycle</strong> porque sus datos expiraron. Hazles Receive primero y luego vuelve a hacer Induct.
            </div>
          </div>
        </div>
      </details>

      <!-- TUTORIAL 2: RECEIVE FROM A DRIVER -->
      <details class="rcv-acc blue" name="debrief-rcv-acc">
        <summary>2. Recibir de un conductor</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">RECEIVE FROM A DRIVER</div>

          <p style="margin: 0 0 8px;">Ya no escaneamos el gafete (badge) de cada conductor como pr&aacute;ctica est&aacute;ndar, pero a&uacute;n se necesita debrief manual cuando el tel&eacute;fono del conductor se apaga, su app se bloquea o un paquete fantasma le impide cerrar su ruta.</p>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">C&oacute;mo hacerlo de nuestro lado:</p>
          <p style="margin: 0 0 8px;">1. Si su tel&eacute;fono funciona, intenta hacer induct de los paquetes bajo <strong>URL1</strong> primero y p&iacute;dele que actualice su app. Si eso no funciona, p&iacute;dele su gafete y abre <strong>Receive</strong>.</p>
          <p style="margin: 0 0 6px;">2. Presiona <strong>&ldquo;Receive from driver&rdquo;</strong>.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Opciones de Receive" /></div>

          <p style="margin: 0 0 6px;">3. Escanea su gafete (o empieza a escribir su nombre/correo para elegirlo de la lista).</p>
          <p style="margin: 0 0 6px;">4. Sigue las indicaciones para confirmar al conductor y comienza a escanear los paquetes (tambi&eacute;n puedes ver el conteo exacto y los TBA esperados mientras esta pantalla est&aacute; abierta).</p>
          <p style="margin: 0 0 10px;">5. Presiona todas las confirmaciones finales de que terminaste antes de verificar si ya se limpi&oacute; en su tel&eacute;fono.</p>

          <div style="background: #2e2219; color: #ffccbc; padding: 9px 11px; border-radius: 6px; border: 1px solid #443022;">
            Si esto no funciona&mdash;o si aparece un paquete en su ruta que no tiene f&iacute;sicamente&mdash;dir&iacute;gelo con su despachador y/o Driver Support.
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  fr: `
<div class="rcv-wrap">
  <details class="rcv-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="rcv-main-title">📥 RECEIVE</span>
        <span class="rcv-main-sub">R&eacute;ceptionner un colis et r&eacute;ceptionner d&rsquo;un chauffeur</span>
      </div>
    </summary>
    <div class="rcv-main-body">
      <!-- TUTORIAL 1: RECEIVE A PACKAGE -->
      <details class="rcv-acc" name="debrief-rcv-acc">
        <summary>1. R&eacute;ceptionner un colis</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Receive sur RTS</div>

          <p style="margin: 0 0 6px;">&bull; Ouvrez <strong>Receive</strong> (vous devez avoir l&rsquo;acc&egrave;s Problem Solve pour cela).</p>
          <p style="margin: 0 0 6px;">&bull; Appuyez sur <strong>&laquo; Receive packages &raquo;</strong>.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Options Receive" /></div>

          <p style="margin: 0 0 6px;">&bull; Scannez &agrave; la suite tous les colis &agrave; r&eacute;ceptionner&mdash;aucun clic requis.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_package.jpg" alt="&Eacute;cran de scan Receive" /></div>

          <p style="margin: 0 0 10px;">&bull; Faites d&eacute;filer l&rsquo;&eacute;cran vers le bas pour voir plus d&rsquo;informations sur le colis que vous venez de scanner.</p>

          <p style="margin: 0 0 6px;"><span style="color: #81c784; font-weight: 700;">Banni&egrave;re verte de succ&egrave;s</span> &ndash; colis bien retourn&eacute; et pr&ecirc;t pour le prochain cycle.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_success" alt="Succ&egrave;s Receive" /></div>

          <p style="margin: 0 0 6px;"><span style="color: #ffd54f; font-weight: 700;">Banni&egrave;re jaune</span> &ndash; le colis est en RTFC ou dans une autre situation Problem Solve.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_return" alt="Retour Receive" /></div>

          <div style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
            <div>&bull; <strong>Solution de premi&egrave;re ligne :</strong> Receive est une excellente premi&egrave;re solution pour la plupart des erreurs de colis et des &eacute;tiquettes SAL anormales&mdash;m&ecirc;me lorsqu&rsquo;il ne r&egrave;gle pas le probl&egrave;me, il donne des indices sur ce qui ne va pas.</div>
            <div>&bull; <strong>&Eacute;tiquettes AMZL :</strong> S&rsquo;av&egrave;rent rarement annul&eacute;es. Les passer en Receive au lieu de les &eacute;carter comme des &laquo; retours &raquo; leur donne une chance d&rsquo;&ecirc;tre livr&eacute;es rapidement au lieu d&rsquo;&ecirc;tre perdues ou endommag&eacute;es.</div>
            <div>&bull; <strong>Erreurs tenaces :</strong> S&rsquo;il demande <em>Update Status</em> ou <em>Replan</em> lors du Receive et tourne en boucle sur une erreur, remettez le colis &agrave; Problem Solve. Sinon, la plupart des colis bloqu&eacute;s entre deux statuts (<code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code>) se r&egrave;glent au fur et &agrave; mesure.</div>
            <div>&bull; <strong>Receive vs. Induct :</strong> Deux fonctions distinctes qui vont de pair (on les confond souvent &agrave; cause du libell&eacute; de l&rsquo;&eacute;cran Induct) :</div>
            <div style="padding-left: 10px; border-left: 2px solid #64b5f6;"><strong>Receive :</strong> Accepte le colis provenant de l&rsquo;ext&eacute;rieur de notre site ou d&rsquo;un autre cycle/shift vers le cycle actuel, en le d&eacute;bloquant de l&agrave; o&ugrave; il est coinc&eacute;.</div>
            <div style="padding-left: 10px; border-left: 2px solid #ba68c8;"><strong>Induct :</strong> Int&egrave;gre le colis dans le syst&egrave;me interne de notre site (taille, poids, emplacement) et attribue un emplacement de stow.</div>
            <div style="background: #222226; padding: 9px 11px; border-radius: 6px; border: 1px solid #333338; font-style: italic; color: #a1a1aa;">
              Exemple : Les colis qui n&rsquo;ont pas &eacute;t&eacute; pass&eacute;s en Receive &agrave; leur arriv&eacute;e&mdash;ou qui sont rest&eacute;s trop longtemps sans livraison&mdash;passeront en induct comme <strong>AMZL</strong> ou <strong>Cycle</strong> parce que leurs donn&eacute;es ont expir&eacute;. Passez-les d&rsquo;abord en Receive, puis refaites l&rsquo;induct.
            </div>
          </div>
        </div>
      </details>

      <!-- TUTORIAL 2: RECEIVE FROM A DRIVER -->
      <details class="rcv-acc blue" name="debrief-rcv-acc">
        <summary>2. R&eacute;ceptionner d&rsquo;un chauffeur</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">RECEIVE FROM A DRIVER</div>

          <p style="margin: 0 0 8px;">Nous ne scannons plus le badge de chaque chauffeur par d&eacute;faut, mais un debrief manuel reste n&eacute;cessaire lorsque le t&eacute;l&eacute;phone d&rsquo;un chauffeur n&rsquo;a plus de batterie, que son application plante ou qu&rsquo;un colis fant&ocirc;me l&rsquo;emp&ecirc;che de terminer sa tourn&eacute;e.</p>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">Comment proc&eacute;der de notre c&ocirc;t&eacute; :</p>
          <p style="margin: 0 0 8px;">1. Si son t&eacute;l&eacute;phone fonctionne, essayez d&rsquo;abord de faire l&rsquo;induct des colis sous <strong>URL1</strong> et demandez-lui d&rsquo;actualiser son application. Si cela ne fonctionne pas, demandez son badge et ouvrez <strong>Receive</strong>.</p>
          <p style="margin: 0 0 6px;">2. Appuyez sur <strong>&laquo; Receive from driver &raquo;</strong>.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Options Receive" /></div>

          <p style="margin: 0 0 6px;">3. Scannez son badge (ou commencez &agrave; saisir son nom/e-mail pour le s&eacute;lectionner dans la liste).</p>
          <p style="margin: 0 0 6px;">4. Suivez les invites pour confirmer le chauffeur et commencez &agrave; scanner les colis (vous pouvez &eacute;galement voir le nombre exact et les TBA attendus tant que cet &eacute;cran est ouvert).</p>
          <p style="margin: 0 0 10px;">5. Validez toutes les confirmations finales indiquant que vous avez termin&eacute; avant de v&eacute;rifier si cela s&rsquo;est effac&eacute; sur son t&eacute;l&eacute;phone.</p>

          <div style="background: #2e2219; color: #ffccbc; padding: 9px 11px; border-radius: 6px; border: 1px solid #443022;">
            Si cela ne fonctionne pas&mdash;ou si un colis figure sur sa tourn&eacute;e alors qu&rsquo;il ne l&rsquo;a pas physiquement&mdash;orientez-le vers son dispatcher et/ou Driver Support.
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  ht: `
<div class="rcv-wrap">
  <details class="rcv-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="rcv-main-title">📥 RECEIVE</span>
        <span class="rcv-main-sub">Resevwa yon pak&egrave; ak resevwa nan men yon chof&egrave;</span>
      </div>
    </summary>
    <div class="rcv-main-body">
      <!-- TUTORIAL 1: RECEIVE A PACKAGE -->
      <details class="rcv-acc" name="debrief-rcv-acc">
        <summary>1. Resevwa yon pak&egrave;</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">Receive sou RTS</div>

          <p style="margin: 0 0 6px;">&bull; Ouvri <strong>Receive</strong> (ou bezwen aks&egrave; Problem Solve pou sa).</p>
          <p style="margin: 0 0 6px;">&bull; Peze <strong>&ldquo;Receive packages&rdquo;</strong>.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Opsyon Receive" /></div>

          <p style="margin: 0 0 6px;">&bull; Eskane tout pak&egrave; ou bezwen resevwa yo youn d&egrave;y&egrave; l&ograve;t&mdash;ou pa bezwen klike anyen.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_package.jpg" alt="Ekran Eskan&egrave; Receive" /></div>

          <p style="margin: 0 0 10px;">&bull; Desann anba sou ekran an pou w&egrave; plis enf&ograve;masyon sou pak&egrave; ou f&egrave;k eskane a.</p>

          <p style="margin: 0 0 6px;"><span style="color: #81c784; font-weight: 700;">Bany&egrave; v&egrave; siks&egrave;</span> &ndash; pak&egrave; a byen retounen epi li pare pou pwochen sik la.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_success" alt="Siks&egrave; Receive" /></div>

          <p style="margin: 0 0 6px;"><span style="color: #ffd54f; font-weight: 700;">Bany&egrave; j&ograve;n</span> &ndash; pak&egrave; a se RTFC oswa yon l&ograve;t sitiyasyon Problem Solve.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_return" alt="Retou Receive" /></div>

          <div style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
            <div>&bull; <strong>Premye solisyon:</strong> Receive se yon tr&egrave; bon premye solisyon pou pif&ograve; er&egrave; pak&egrave; ak etik&egrave;t SAL ki pa n&ograve;mal&mdash;menm l&egrave; li pa ranje pwobl&egrave;m nan, li ba ou endis sou sa ki pa mache.</div>
            <div>&bull; <strong>Etik&egrave;t AMZL:</strong> Raman yo konn anile. F&egrave; Receive sou yo olye pou w voye yo jete k&ograve;m &ldquo;retou&rdquo; ba yo yon chans pou yo livre rapid olye pou yo p&egrave;di oswa andomaje.</div>
            <div>&bull; <strong>Er&egrave; ki t&egrave;t di:</strong> Si li mande <em>Update Status</em> oswa <em>Replan</em> l&egrave; w ap f&egrave; Receive epi li rete bloke nan yon er&egrave;, rem&egrave;t li bay Problem Solve. Sinon, pif&ograve; pak&egrave; ki bloke ant de estati (<code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code>) ka ranje pandan w ap travay.</div>
            <div>&bull; <strong>Receive vs. Induct:</strong> De fonksyon separe ki mache men nan men (moun konn melanje yo akoz jan ekran Induct la ekri):</div>
            <div style="padding-left: 10px; border-left: 2px solid #64b5f6;"><strong>Receive:</strong> Aksepte pak&egrave; a ki soti dey&ograve; sit nou an oswa nan yon l&ograve;t sik/chift pou mete l sou sik akty&egrave;l la, epi rale l soti kote li bloke a.</div>
            <div style="padding-left: 10px; border-left: 2px solid #ba68c8;"><strong>Induct:</strong> Antre pak&egrave; a nan sist&egrave;m ent&egrave;n sit nou an (gwos&egrave;, pwa, kote) epi ba li yon kote pou stow.</div>
            <div style="background: #222226; padding: 9px 11px; border-radius: 6px; border: 1px solid #333338; font-style: italic; color: #a1a1aa;">
              Egzanp: Pak&egrave; yo pa t f&egrave; Receive sou yo l&egrave; yo te rive&mdash;oswa ki rete tw&ograve; lontan san livrezon&mdash;ap pase nan induct k&ograve;m <strong>AMZL</strong> oswa <strong>Cycle</strong> paske done yo te ekspire. F&egrave; Receive sou yo anvan, epi f&egrave; induct ank&ograve;.
            </div>
          </div>
        </div>
      </details>

      <!-- TUTORIAL 2: RECEIVE FROM A DRIVER -->
      <details class="rcv-acc blue" name="debrief-rcv-acc">
        <summary>2. Resevwa nan men yon chof&egrave;</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">RECEIVE FROM A DRIVER</div>

          <p style="margin: 0 0 8px;">Nou pa eskane badj chak chof&egrave; ank&ograve; k&ograve;m pratik n&ograve;mal, men ou toujou bezwen f&egrave; debrief many&egrave;l l&egrave; telef&ograve;n yon chof&egrave; mouri, aplikasyon l lan bloke, oswa yon pak&egrave; fant&ograve;m anpeche l fini wout li.</p>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">Kijan pou f&egrave; l sou b&ograve; pa nou:</p>
          <p style="margin: 0 0 8px;">1. Si telef&ograve;n li mache, eseye f&egrave; induct pak&egrave; a/yo anba <strong>URL1</strong> anvan epi mande l rafrechi aplikasyon l lan. Si sa pa mache, mande badj li epi ouvri <strong>Receive</strong>.</p>
          <p style="margin: 0 0 6px;">2. Peze <strong>&ldquo;Receive from driver&rdquo;</strong>.</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Opsyon Receive" /></div>

          <p style="margin: 0 0 6px;">3. Eskane badj li (oswa k&ograve;manse tape non/im&egrave;l li pou chwazi l nan lis la).</p>
          <p style="margin: 0 0 6px;">4. Swiv enstriksyon yo pou konfime chof&egrave; a epi k&ograve;manse eskane pak&egrave; yo (ou ka w&egrave; kantite egzak la ak TBA yo atann pandan ekran sa a ouvri).</p>
          <p style="margin: 0 0 10px;">5. Peze tout konfimasyon final yo ki montre ou fini anvan ou tcheke si sa efase sou telef&ograve;n li.</p>

          <div style="background: #2e2219; color: #ffccbc; padding: 9px 11px; border-radius: 6px; border: 1px solid #443022;">
            Si sa pa mache&mdash;oswa si gen yon pak&egrave; ki nan lis wout li ke li pa genyen fizikman&mdash;voye l bay dispatcher li ak/oswa Driver Support.
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  hi: `
<div class="rcv-wrap">
  <details class="rcv-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="rcv-main-title">📥 RECEIVE</span>
        <span class="rcv-main-sub">पैकेज रिसीव करें और ड्राइवर से रिसीव करें</span>
      </div>
    </summary>
    <div class="rcv-main-body">
      <!-- TUTORIAL 1: RECEIVE A PACKAGE -->
      <details class="rcv-acc" name="debrief-rcv-acc">
        <summary>1. पैकेज रिसीव करें (Receive a Package)</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">RTS पर Receive</div>

          <p style="margin: 0 0 6px;">&bull; <strong>Receive</strong> खोलें (इसके लिए आपके पास Problem Solve एक्सेस होना आवश्यक है)।</p>
          <p style="margin: 0 0 6px;">&bull; <strong>&ldquo;Receive packages&rdquo;</strong> दबाएं।</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive विकल्प" /></div>

          <p style="margin: 0 0 6px;">&bull; जिन सभी पैकेजों को रिसीव करना है उन्हें सीधे स्कैन करते जाएं&mdash;किसी क्लिक की आवश्यकता नहीं है।</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_package.jpg" alt="Receive स्कैन स्क्रीन" /></div>

          <p style="margin: 0 0 10px;">&bull; आपने अभी जो पैकेज स्कैन किया है उसके बारे में अधिक जानकारी देखने के लिए स्क्रीन पर नीचे स्क्रॉल करें।</p>

          <p style="margin: 0 0 6px;"><span style="color: #81c784; font-weight: 700;">हरा सफलता बैनर</span> &ndash; पैकेज सफलतापूर्वक वापस आ गया है और अगले साइकिल के लिए तैयार है।</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_success" alt="Receive सफलता" /></div>

          <p style="margin: 0 0 6px;"><span style="color: #ffd54f; font-weight: 700;">पीला बैनर</span> &ndash; पैकेज RTFC है या कोई अन्य Problem Solve स्थिति है।</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_return" alt="Receive रिटर्न" /></div>

          <div style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
            <div>&bull; <strong>पहला समाधान:</strong> अधिकांश पैकेज त्रुटियों और असामान्य SAL लेबलों के लिए Receive एक बेहतरीन पहला समाधान है&mdash;जब यह समस्या को ठीक नहीं भी करता, तब भी यह बताता है कि गड़बड़ी क्या है।</div>
            <div>&bull; <strong>AMZL लेबल:</strong> शायद ही कभी रद्द (canceled) निकलते हैं। इन्हें &ldquo;रिटर्न&rdquo; मानकर टालने के बजाय Receive करने से इन्हें खोने या क्षतिग्रस्त होने के बजाय जल्दी डिलीवर होने का मौका मिलता है।</div>
            <div>&bull; <strong>जिद्दी त्रुटियां:</strong> यदि रिसीव करते समय यह <em>Update Status</em> या <em>Replan</em> मांगता है और त्रुटि में फंस जाता है, तो इसे Problem Solve को सौंप दें। अन्यथा, स्टेटस के बीच फंसे अधिकांश पैकेज (<code>AMZL</code>, <code>C-PLAN</code>, <code>Cycle</code>) साथ-साथ ठीक किए जा सकते हैं।</div>
            <div>&bull; <strong>Receive बनाम Induct:</strong> दो अलग कार्य जो साथ-साथ चलते हैं (Induct स्क्रीन की भाषा के कारण लोग अक्सर इनमें भ्रमित हो जाते हैं):</div>
            <div style="padding-left: 10px; border-left: 2px solid #64b5f6;"><strong>Receive:</strong> पैकेज को हमारी साइट के बाहर से या किसी अन्य साइकिल/शिफ्ट से वर्तमान साइकिल पर स्वीकार करता है, और जहां वह फंसा है वहां से वापस लाता है।</div>
            <div style="padding-left: 10px; border-left: 2px solid #ba68c8;"><strong>Induct:</strong> पैकेज को हमारी साइट के आंतरिक सिस्टम (आकार, वज़न, स्थान) में दर्ज करता है और एक stow स्थान आवंटित करता है।</div>
            <div style="background: #222226; padding: 9px 11px; border-radius: 6px; border: 1px solid #333338; font-style: italic; color: #a1a1aa;">
              उदाहरण: जो पैकेज आने पर रिसीव नहीं किए गए थे&mdash;या बिना डिलीवरी के बहुत देर तक पड़े रहे&mdash;वे <strong>AMZL</strong> या <strong>Cycle</strong> के रूप में induct होंगे क्योंकि उनका डेटा समाप्त हो गया है। पहले उन्हें Receive करें, फिर दोबारा induct करें।
            </div>
          </div>
        </div>
      </details>

      <!-- TUTORIAL 2: RECEIVE FROM A DRIVER -->
      <details class="rcv-acc blue" name="debrief-rcv-acc">
        <summary>2. ड्राइवर से रिसीव करें (Receive From a Driver)</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">RECEIVE FROM A DRIVER</div>

          <p style="margin: 0 0 8px;">अब हम सामान्य प्रक्रिया के रूप में हर ड्राइवर का बैज स्कैन नहीं करते हैं, लेकिन जब किसी ड्राइवर का फ़ोन बंद हो जाए, उसका ऐप क्रैश हो जाए, या कोई घोस्ट पैकेज उसे अपना रूट समाप्त करने से रोक रहा हो, तब भी मैन्युअल डीब्रीफ की आवश्यकता होती है।</p>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">हमारी ओर से इसे कैसे करें:</p>
          <p style="margin: 0 0 8px;">1. यदि उनका फ़ोन काम कर रहा है, तो पहले <strong>URL1</strong> के अंतर्गत पैकेज को induct करने का प्रयास करें और उनसे अपना ऐप रिफ्रेश करने के लिए कहें। यदि वह काम नहीं करता है, तो उनका बैज मांगें और <strong>Receive</strong> खोलें।</p>
          <p style="margin: 0 0 6px;">2. <strong>&ldquo;Receive from driver&rdquo;</strong> दबाएं।</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive विकल्प" /></div>

          <p style="margin: 0 0 6px;">3. उनका बैज स्कैन करें (या सूची से चुनने के लिए उनका नाम/ईमेल टाइप करना शुरू करें)।</p>
          <p style="margin: 0 0 6px;">4. ड्राइवर की पुष्टि करने और पैकेज स्कैन करना शुरू करने के लिए प्रॉम्प्ट्स का पालन करें (यह स्क्रीन खुली रहने पर आप अपेक्षित सटीक गिनती और TBA भी देख सकते हैं)।</p>
          <p style="margin: 0 0 10px;">5. उनके फ़ोन पर यह साफ़ हुआ या नहीं यह जांचने से पहले, समाप्त होने की सभी अंतिम पुष्टियों पर टैप करें।</p>

          <div style="background: #2e2219; color: #ffccbc; padding: 9px 11px; border-radius: 6px; border: 1px solid #443022;">
            यदि यह काम नहीं करता है&mdash;या यदि उनके रूट पर कोई ऐसा पैकेज सूचीबद्ध है जो उनके पास भौतिक रूप से नहीं है&mdash;तो उन्हें उनके डिस्पैचर और/या Driver Support के पास भेजें।
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  ur: `
<div class="rcv-wrap" dir="rtl">
  <details class="rcv-main-acc" name="debrief-sec-acc" style="border-right: 4px solid #a855f7; border-left: 1px solid #3f3f46;">
    <summary>
      <div>
        <span class="rcv-main-title">📥 RECEIVE</span>
        <span class="rcv-main-sub">پیکج وصول کریں اور ڈرائیور سے وصول کریں</span>
      </div>
    </summary>
    <div class="rcv-main-body">
      <!-- TUTORIAL 1: RECEIVE A PACKAGE -->
      <details class="rcv-acc" name="debrief-rcv-acc" style="border-right: 4px solid #fbbf24; border-left: 1px solid #3f3f46;">
        <summary>1. پیکج وصول کریں (Receive a Package)</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">RTS پر Receive</div>

          <p style="margin: 0 0 6px;">&bull; <strong>Receive</strong> کھولیں (اس کے لیے آپ کے پاس Problem Solve رسائی ہونا ضروری ہے)۔</p>
          <p style="margin: 0 0 6px;">&bull; <strong>&ldquo;Receive packages&rdquo;</strong> دبائیں۔</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive آپشنز" /></div>

          <p style="margin: 0 0 6px;">&bull; جن تمام پیکجز کو وصول کرنا ہے انہیں سیدھا اسکین کرتے جائیں&mdash;کسی کلک کی ضرورت نہیں ہے۔</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_package.jpg" alt="Receive اسکین اسکرین" /></div>

          <p style="margin: 0 0 10px;">&bull; آپ نے ابھی جو پیکج اسکین کیا ہے اس کے بارے میں مزید معلومات دیکھنے کے لیے اسکرین پر نیچے اسکرول کریں۔</p>

          <p style="margin: 0 0 6px;"><span style="color: #81c784; font-weight: 700;">سبز کامیابی بینر</span> &ndash; پیکج کامیابی سے واپس آ گیا ہے اور اگلے سائیکل کے لیے تیار ہے۔</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_success" alt="Receive کامیابی" /></div>

          <p style="margin: 0 0 6px;"><span style="color: #ffd54f; font-weight: 700;">پیلا بینر</span> &ndash; پیکج RTFC ہے یا کوئی اور Problem Solve صورتحال ہے۔</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_return" alt="Receive ریٹرن" /></div>

          <div style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
            <div>&bull; <strong>پہلا حل:</strong> زیادہ تر پیکج ایررز اور غیر معمولی SAL لیبلز کے لیے Receive ایک بہترین پہلا حل ہے&mdash;جب یہ مسئلہ حل نہ بھی کرے، تب بھی یہ اشارہ دیتا ہے کہ خرابی کیا ہے۔</div>
            <div>&bull; <strong>AMZL لیبلز:</strong> شاذ و نادر ہی منسوخ (canceled) نکلتے ہیں۔ انہیں &ldquo;ریٹرنز&rdquo; سمجھ کر نظرانداز کرنے کے بجائے Receive کرنے سے انہیں کھونے یا خراب ہونے کے بجائے جلدی ڈیلیور ہونے کا موقع ملتا ہے۔</div>
            <div>&bull; <strong>ضدی ایررز:</strong> اگر وصول کرتے وقت یہ <em>Update Status</em> یا <em>Replan</em> مانگتا ہے اور ایرر میں پھنس جاتا ہے، تو اسے Problem Solve کے حوالے کر دیں۔ بصورت دیگر، اسٹیٹس کے درمیان پھنسے زیادہ تر پیکجز (<code>AMZL</code>، <code>C-PLAN</code>، <code>Cycle</code>) ساتھ ساتھ ٹھیک کیے جا سکتے ہیں۔</div>
            <div>&bull; <strong>Receive بمقابلہ Induct:</strong> دو الگ افعال جو ساتھ ساتھ چلتے ہیں (Induct اسکرین کی عبارت کی وجہ سے لوگ اکثر ان میں الجھ جاتے ہیں):</div>
            <div style="padding-right: 10px; border-right: 2px solid #64b5f6;"><strong>Receive:</strong> پیکج کو ہماری سائٹ کے باہر سے یا کسی دوسرے سائیکل/شفٹ سے موجودہ سائیکل پر قبول کرتا ہے، اور جہاں وہ پھنسا ہے وہاں سے واپس لاتا ہے۔</div>
            <div style="padding-right: 10px; border-right: 2px solid #ba68c8;"><strong>Induct:</strong> پیکج کو ہماری سائٹ کے اندرونی سسٹم (سائز، وزن، مقام) میں درج کرتا ہے اور ایک stow مقام تفویض کرتا ہے۔</div>
            <div style="background: #222226; padding: 9px 11px; border-radius: 6px; border: 1px solid #333338; font-style: italic; color: #a1a1aa;">
              مثال: جو پیکجز آنے پر وصول نہیں کیے گئے تھے&mdash;یا بغیر ڈیلیوری کے بہت دیر تک پڑے رہے&mdash;وہ <strong>AMZL</strong> یا <strong>Cycle</strong> کے طور پر induct ہوں گے کیونکہ ان کا ڈیٹا ختم ہو چکا ہے۔ پہلے انہیں Receive کریں، پھر دوبارہ induct کریں۔
            </div>
          </div>
        </div>
      </details>

      <!-- TUTORIAL 2: RECEIVE FROM A DRIVER -->
      <details class="rcv-acc blue" name="debrief-rcv-acc" style="border-right: 4px solid #38bdf8; border-left: 1px solid #3f3f46;">
        <summary>2. ڈرائیور سے وصول کریں (Receive From a Driver)</summary>
        <div class="rcv-body">
          <div style="font-size: 15px; font-weight: 700; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 10px;">RECEIVE FROM A DRIVER</div>

          <p style="margin: 0 0 8px;">اب ہم معمول کے طریقہ کار کے طور پر ہر ڈرائیور کا بیج اسکین نہیں کرتے، لیکن جب کسی ڈرائیور کا فون بند ہو جائے، اس کی ایپ کریش ہو جائے، یا کوئی گھوسٹ پیکج اسے اپنا روٹ ختم کرنے سے روک رہا ہو، تب بھی دستی ڈیبریف کی ضرورت ہوتی ہے۔</p>

          <p style="margin: 0 0 6px; font-weight: 700; color: #38bdf8;">ہماری طرف سے اسے کیسے کریں:</p>
          <p style="margin: 0 0 8px;">1. اگر ان کا فون کام کر رہا ہے، تو پہلے <strong>URL1</strong> کے تحت پیکجز کو induct کرنے کی کوشش کریں اور ان سے اپنی ایپ ریفریش کرنے کو کہیں۔ اگر یہ کام نہ کرے، تو ان کا بیج مانگیں اور <strong>Receive</strong> کھولیں۔</p>
          <p style="margin: 0 0 6px;">2. <strong>&ldquo;Receive from driver&rdquo;</strong> دبائیں۔</p>
          <div class="rcv-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive آپشنز" /></div>

          <p style="margin: 0 0 6px;">3. ان کا بیج اسکین کریں (یا فہرست میں سے منتخب کرنے کے لیے ان کا نام/ای میل ٹائپ کرنا شروع کریں)۔</p>
          <p style="margin: 0 0 6px;">4. ڈرائیور کی تصدیق کرنے اور پیکجز اسکین کرنا شروع کرنے کے لیے پرامپٹس پر عمل کریں (یہ اسکرین کھلی رہنے پر آپ متوقع درست گنتی اور TBAs بھی دیکھ سکتے ہیں)۔</p>
          <p style="margin: 0 0 10px;">5. ان کے فون پر یہ صاف ہوا یا نہیں یہ چیک کرنے سے پہلے، مکمل ہونے کی تمام حتمی تصدیقوں پر ٹیپ کریں۔</p>

          <div style="background: #2e2219; color: #ffccbc; padding: 9px 11px; border-radius: 6px; border: 1px solid #443022;">
            اگر یہ کام نہ کرے&mdash;یا اگر ان کے روٹ پر کوئی ایسا پیکج درج ہے جو ان کے پاس جسمانی طور پر موجود نہیں ہے&mdash;تو انہیں ان کے ڈسپیچر اور/یا Driver Support کے پاس بھیجیں۔
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,
};
