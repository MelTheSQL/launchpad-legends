import type { LangCode } from '../types/app';

export const general: Record<LangCode, string> = {
  en: `
<div class="gen-wrap">
  <details class="gen-main-acc" name="debrief-sec-acc">
    <summary style="text-align: left;">
      <div style="flex: 1 1 auto; text-align: left; margin: 0; padding: 0;">
        <span class="gen-main-title" style="display: block; text-align: left; margin: 0;">📋 GENERAL</span>
        <span class="gen-main-sub" style="display: block; text-align: left; margin: 2px 0 0 0;">When reality doesn't match the itinerary (or someone screwed up).</span>
      </div>
    </summary>
    <div class="gen-main-body">
      <!-- SECTION 1: WHICH CART IS WHICH -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>1. Which Cart Is Which &amp; Why</summary>
        <div class="db-acc-body">
          <div style="font-size: 12px; color: #a1a1aa; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.4px; font-weight: 600;">
            🛒 Carts correspond to why the package came back &amp; what happens next:
          </div>

          <!-- RTFC -->
          <div class="db-cart-box" style="background: #251b2e; border-left: 4px solid #ba68c8; border-top: 1px solid #362544; border-right: 1px solid #362544; border-bottom: 1px solid #362544;">
            <h3 style="color: #e1bee7;">🟣 RTFC (Two Yellow Bags)</h3>
            <ul>
              <li><strong>Customer Pickup:</strong> They changed their mind. It happens.</li>
              <li><strong>Purple Label:</strong> Inducting CRETS? <span style="color: #ffb300; font-weight: 700;">Scan the purple label</span>, not the original shipping label. If it doesn't have one, don't panic—ask a driver or dispatcher, and remember: 1 hour from induct to stow!</li>
              <li><strong>RTFC:</strong> Canceled in transit, rejected at delivery, or undeliverable due to invalid address. Keep them separate from purple labels. (Drivers often claim packages are canceled just because they wouldn't scan—unless they explicitly tell you the customer didn't want it, it's probably AMZL and needs to be received to get unstuck.)</li>
            </ul>
          </div>

          <!-- DAMAGED -->
          <div class="db-cart-box" style="background: #2e2219; border-left: 4px solid #ff8a65; border-top: 1px solid #443022; border-right: 1px solid #443022; border-bottom: 1px solid #443022;">
            <h3 style="color: #ffccbc;">🟠 DAMAGED (Orange/Black Bags)</h3>
            <ul>
              <li><strong>The Triage Zone:</strong> Leaking, torn, empty, loose item, or missing a label.</li>
              <li><strong>Pro-Tip:</strong> If a bag is already soiled from the damaged package inside, don't waste a good bag worrying about color—and don't create a walkway safety hazard trying to isolate each spill in its own bag. Use your brain.</li>
            </ul>
          </div>

          <!-- RE-INDUCT -->
          <div class="db-cart-box" style="background: #1a261c; border-left: 4px solid #81c784; border-top: 1px solid #253828; border-right: 1px solid #253828; border-bottom: 1px solid #253828;">
            <h3 style="color: #c8e6c9;">🟢 RE-INDUCT (Green Bag)</h3>
            <ul>
              <li><strong>The "Crashable" Cart:</strong> Missorts found in the van, wrong routes, extra packages, out of time, couldn't scan it, or not on the itinerary. Fine to go back out—they just failed with that driver.</li>
              <li><strong>The Golden Rule:</strong> Induct all packages under <span style="color: #81c784; font-weight: 700;">URL1</span>. If it screams <em>"cannot be inducted"</em> or comes up AMZL, receive it first, then try inducting again.</li>
            </ul>
          </div>

          <!-- BUSINESS CLOSED -->
          <div class="db-cart-box" style="background: #19222d; border-left: 4px solid #64b5f6; border-top: 1px solid #223142; border-right: 1px solid #223142; border-bottom: 1px solid #223142;">
            <h3 style="color: #bbdefb;">🔵 BUSINESS CLOSED (Blue Bag)</h3>
            <ul>
              <li><strong>Nothing Wrong With It, But...:</strong> Passcode issues, access issues, unsafe to deliver, or the customer was a ghost.</li>
              <li><strong>Can't Deliver Today:</strong> Business closed, road blocked, requires a passcode, or a guard dog holding down the fort. Separated from crash items because we already know they'll come right back—they'll go out again tomorrow.</li>
              <li><strong>Green vs. Blue Judgment Call:</strong> Use discretion without wasting drivers' time—is the road actually flooded, or is the driver just ready to go home?</li>
              <li><strong>Consider What Time It Is:</strong> Once no more crashes are planned, Green vs. Blue no longer matters—both stay on the dock for UTR's sort.</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- SECTION 2: PRO TIPS -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>2. Debrief Pro Tips &amp; Edge Cases</summary>
        <div class="db-acc-body">
          <div class="db-tip-card">
            <div style="color: #ff5252; font-weight: 700; margin-bottom: 4px;">🛑 The "Wrong Address" Bureaucracy</div>
            If an address is flat-out wrong, the building doesn't exist, the customer moved, or it's an empty lot: <strong style="color: #ffffff;">Inform the manager on duty immediately</strong> so they can put in a ticket. We are <strong>no longer allowed</strong> to hand packages off directly to Customer Support. In Problem Solve, you can also force-return it as an invalid address—once the manager approves it, <em>poof</em>, it becomes RTFC.
          </div>

          <div class="db-tip-card">
            <div style="color: #ffb300; font-weight: 700; margin-bottom: 4px;">🤯 The 10+ Package Alert</div>
            If a driver brings back <strong>10+ packages</strong>:
            <ol style="margin: 4px 0 0; padding-left: 18px;">
              <li>Ask for their <strong>name</strong>.</li>
              <li>Ask which <strong>DSP</strong> they work for.</li>
              <li>Announce it over the radio with the approximate package count and the reason they gave you.</li>
            </ol>
          </div>

          <div class="db-tip-card">
            <div style="color: #64b5f6; font-weight: 700; margin-bottom: 4px;">💻 When the App Freezes</div>
            If a driver's system won't let them end their route because of ghost packages:
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>Induct what they actually gave you.</li>
              <li>Tell them to refresh their screen or restart the app.</li>
              <li>Still broken? Go to <strong>Receive &rarr; Receive from Driver</strong>, scan their badge (or type their info), and scan the packages there.</li>
              <li>If all else fails: <em>"Call your dispatcher, pull off the launchpad, and call Driver Support."</em></li>
            </ul>
          </div>

          <div class="db-tip-card">
            <div style="color: #ba68c8; font-weight: 700; margin-bottom: 4px;">🦖 What on Earth is SWA?</div>
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>Called <strong>Comingo</strong> (or Camingo Route) in the system—drivers will usually just say, <em>"I have a pickup, and it's a lot."</em></li>
              <li><strong>The Protocol:</strong> If it's small and the line is empty, unload right at Debrief. If it's a massive pile, have them pull into the middle lane close to the spare carts and door. Always announce on the radio when SWA (or Whole Foods/Staples) arrives.</li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  es: `
<div class="gen-wrap">
  <details class="gen-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="gen-main-title">📋 GENERAL</span>
        <span class="gen-main-sub">Cuando la realidad no coincide con el itinerario (o alguien la reg&oacute;).</span>
      </div>
    </summary>
    <div class="gen-main-body">
      <!-- SECTION 1: WHICH CART IS WHICH -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>1. Qu&eacute; carrito es cu&aacute;l y por qu&eacute;</summary>
        <div class="db-acc-body">
          <div style="font-size: 12px; color: #a1a1aa; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.4px; font-weight: 600;">
            🛒 Los carritos corresponden al motivo por el que regres&oacute; el paquete y lo que sigue:
          </div>

          <!-- RTFC -->
          <div class="db-cart-box" style="background: #251b2e; border-left: 4px solid #ba68c8; border-top: 1px solid #362544; border-right: 1px solid #362544; border-bottom: 1px solid #362544;">
            <h3 style="color: #e1bee7;">🟣 RTFC (Dos bolsas amarillas)</h3>
            <ul>
              <li><strong>Recolecci&oacute;n de cliente (Customer Pickup):</strong> Cambiaron de opini&oacute;n. Suele pasar.</li>
              <li><strong>Etiqueta morada:</strong> &iquest;Haciendo induct de CRETS? <span style="color: #ffb300; font-weight: 700;">Escanea la etiqueta morada</span>, no la etiqueta de env&iacute;o original. Si no tiene una, no entres en p&aacute;nico&mdash;pregunta a un conductor o despachador, y recuerda: &iexcl;1 hora desde induct hasta stow!</li>
              <li><strong>RTFC:</strong> Cancelado en tr&aacute;nsito, rechazado en la entrega o imposible de entregar por direcci&oacute;n inv&aacute;lida. Mantenlos separados de las etiquetas moradas. (Los conductores a menudo dicen que los paquetes est&aacute;n cancelados solo porque no escaneaban&mdash;a menos que te digan expl&iacute;citamente que el cliente no lo quiso, probablemente sea AMZL y necesite pasar por Receive para destrabarse.)</li>
            </ul>
          </div>

          <!-- DAMAGED -->
          <div class="db-cart-box" style="background: #2e2219; border-left: 4px solid #ff8a65; border-top: 1px solid #443022; border-right: 1px solid #443022; border-bottom: 1px solid #443022;">
            <h3 style="color: #ffccbc;">🟠 DA&Ntilde;ADOS / DAMAGED (Bolsas naranjas/negras)</h3>
            <ul>
              <li><strong>Zona de triaje:</strong> Con fugas, roto, vac&iacute;o, art&iacute;culo suelto o sin etiqueta.</li>
              <li><strong>Consejo Pro:</strong> Si una bolsa ya est&aacute; manchada por el paquete da&ntilde;ado adentro, no desperdicies una bolsa buena preocup&aacute;ndote por el color&mdash;ni crees un riesgo de seguridad en el pasillo intentando aislar cada derrame en su propia bolsa. Usa el sentido com&uacute;n.</li>
            </ul>
          </div>

          <!-- RE-INDUCT -->
          <div class="db-cart-box" style="background: #1a261c; border-left: 4px solid #81c784; border-top: 1px solid #253828; border-right: 1px solid #253828; border-bottom: 1px solid #253828;">
            <h3 style="color: #c8e6c9;">🟢 RE-INDUCT (Bolsa verde)</h3>
            <ul>
              <li><strong>El carrito &ldquo;Crashable&rdquo;:</strong> Missorts encontrados en la camioneta, rutas equivocadas, paquetes extra, fuera de tiempo, no se pudo escanear o no estaba en el itinerario. Est&aacute;n bien para volver a salir&mdash;simplemente fallaron con ese conductor.</li>
              <li><strong>La regla de oro:</strong> Haz induct de todos los paquetes bajo <span style="color: #81c784; font-weight: 700;">URL1</span>. Si marca <em>&ldquo;cannot be inducted&rdquo;</em> o sale AMZL, hazle Receive primero y luego intenta hacer induct de nuevo.</li>
            </ul>
          </div>

          <!-- BUSINESS CLOSED -->
          <div class="db-cart-box" style="background: #19222d; border-left: 4px solid #64b5f6; border-top: 1px solid #223142; border-right: 1px solid #223142; border-bottom: 1px solid #223142;">
            <h3 style="color: #bbdefb;">🔵 NEGOCIO CERRADO / BUSINESS CLOSED (Bolsa azul)</h3>
            <ul>
              <li><strong>No tiene nada malo, pero...:</strong> Problemas con c&oacute;digo de acceso (passcode), problemas de acceso, entrega insegura o el cliente no apareci&oacute;.</li>
              <li><strong>No se puede entregar hoy:</strong> Negocio cerrado, calle bloqueada, requiere c&oacute;digo o un perro guardi&aacute;n cuidando la entrada. Se separan de los paquetes de crash porque ya sabemos que regresar&aacute;n de inmediato&mdash;saldr&aacute;n de nuevo ma&ntilde;ana.</li>
              <li><strong>Criterio Verde vs. Azul:</strong> Usa tu criterio sin hacer perder tiempo a los conductores&mdash;&iquest;la calle realmente est&aacute; inundada o el conductor ya se quiere ir a casa?</li>
              <li><strong>Ten en cuenta la hora:</strong> Una vez que ya no hay m&aacute;s crashes planeados, Verde vs. Azul deja de importar&mdash;ambos se quedan en el muelle para el sort de UTR.</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- SECTION 2: PRO TIPS -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>2. Consejos Pro de Debrief y casos especiales</summary>
        <div class="db-acc-body">
          <div class="db-tip-card">
            <div style="color: #ff5252; font-weight: 700; margin-bottom: 4px;">🛑 La burocracia de &ldquo;Direcci&oacute;n incorrecta&rdquo;</div>
            Si una direcci&oacute;n est&aacute; completamente mal, el edificio no existe, el cliente se mud&oacute; o es un terreno bald&iacute;o: <strong style="color: #ffffff;">Informa de inmediato al gerente de turno</strong> para que abra un ticket. <strong>Ya no tenemos permitido</strong> entregar paquetes directamente a Customer Support. En Problem Solve tambi&eacute;n puedes forzar la devoluci&oacute;n como direcci&oacute;n inv&aacute;lida&mdash;una vez que el gerente la apruebe, <em>puf</em>, se convierte en RTFC.
          </div>

          <div class="db-tip-card">
            <div style="color: #ffb300; font-weight: 700; margin-bottom: 4px;">🤯 Alerta de 10+ paquetes</div>
            Si un conductor trae de vuelta <strong>10 o m&aacute;s paquetes</strong>:
            <ol style="margin: 4px 0 0; padding-left: 18px;">
              <li>Preg&uacute;ntale su <strong>nombre</strong>.</li>
              <li>Preg&uacute;ntale para qu&eacute; <strong>DSP</strong> trabaja.</li>
              <li>An&uacute;ncialo por radio con la cantidad aproximada de paquetes y el motivo que te dio.</li>
            </ol>
          </div>

          <div class="db-tip-card">
            <div style="color: #64b5f6; font-weight: 700; margin-bottom: 4px;">💻 Cuando la app se congela</div>
            Si el sistema de un conductor no le permite terminar su ruta por paquetes fantasma:
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>Haz induct de los paquetes que realmente te entreg&oacute;.</li>
              <li>Dile que actualice su pantalla o reinicie la app.</li>
              <li>&iquest;Sigue fallando? Ve a <strong>Receive &rarr; Receive from Driver</strong>, escanea su gafete (o escribe sus datos) y escanea ah&iacute; los paquetes.</li>
              <li>Si todo lo dem&aacute;s falla: <em>&ldquo;Llama a tu despachador, sal del launchpad y llama a Driver Support.&rdquo;</em></li>
            </ul>
          </div>

          <div class="db-tip-card">
            <div style="color: #ba68c8; font-weight: 700; margin-bottom: 4px;">🦖 &iquest;Qu&eacute; demonios es SWA?</div>
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>Se llama <strong>Comingo</strong> (o ruta Camingo) en el sistema&mdash;los conductores normalmente solo dir&aacute;n: <em>&ldquo;Tengo una recolecci&oacute;n (pickup), y es bastante.&rdquo;</em></li>
              <li><strong>El protocolo:</strong> Si es poco y la fila est&aacute; vac&iacute;a, descarga directo en Debrief. Si es una pila enorme, p&iacute;deles que se estacionen en el carril central cerca de los carritos vac&iacute;os y la puerta. Siempre anuncia por radio cuando llegue SWA (o Whole Foods/Staples).</li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  fr: `
<div class="gen-wrap">
  <details class="gen-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="gen-main-title">📋 G&Eacute;N&Eacute;RAL</span>
        <span class="gen-main-sub">Quand la r&eacute;alit&eacute; ne correspond pas &agrave; l&rsquo;itin&eacute;raire (ou que quelqu&rsquo;un a gaff&eacute;).</span>
      </div>
    </summary>
    <div class="gen-main-body">
      <!-- SECTION 1: WHICH CART IS WHICH -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>1. Quel chariot correspond &agrave; quoi et pourquoi</summary>
        <div class="db-acc-body">
          <div style="font-size: 12px; color: #a1a1aa; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.4px; font-weight: 600;">
            🛒 Les chariots correspondent &agrave; la raison du retour du colis et &agrave; la suite des op&eacute;rations :
          </div>

          <!-- RTFC -->
          <div class="db-cart-box" style="background: #251b2e; border-left: 4px solid #ba68c8; border-top: 1px solid #362544; border-right: 1px solid #362544; border-bottom: 1px solid #362544;">
            <h3 style="color: #e1bee7;">🟣 RTFC (Deux sacs jaunes)</h3>
            <ul>
              <li><strong>Ramassage client (Customer Pickup) :</strong> Le client a chang&eacute; d&rsquo;avis. &Ccedil;a arrive.</li>
              <li><strong>&Eacute;tiquette violette :</strong> Vous faites l&rsquo;induct d&rsquo;un CRETS ? <span style="color: #ffb300; font-weight: 700;">Scannez l&rsquo;&eacute;tiquette violette</span>, pas l&rsquo;&eacute;tiquette d&rsquo;exp&eacute;dition d&rsquo;origine. S&rsquo;il n&rsquo;y en a pas, pas de panique&mdash;demandez &agrave; un chauffeur ou un dispatcher, et n&rsquo;oubliez pas : 1 heure entre l&rsquo;induct et le stow !</li>
              <li><strong>RTFC :</strong> Annul&eacute; en transit, refus&eacute; &agrave; la livraison ou non livrable pour adresse invalide. Gardez-les s&eacute;par&eacute;s des &eacute;tiquettes violettes. (Les chauffeurs pr&eacute;tendent souvent que les colis sont annul&eacute;s simplement parce qu&rsquo;ils ne scannaient pas&mdash;&agrave; moins qu&rsquo;ils ne vous disent explicitement que le client n&rsquo;en voulait pas, il s&rsquo;agit probablement d&rsquo;un AMZL qu&rsquo;il faut passer en Receive pour le d&eacute;bloquer.)</li>
            </ul>
          </div>

          <!-- DAMAGED -->
          <div class="db-cart-box" style="background: #2e2219; border-left: 4px solid #ff8a65; border-top: 1px solid #443022; border-right: 1px solid #443022; border-bottom: 1px solid #443022;">
            <h3 style="color: #ffccbc;">🟠 ENDOMMAG&Eacute;S / DAMAGED (Sacs oranges/noirs)</h3>
            <ul>
              <li><strong>La zone de tri :</strong> Colis qui fuit, d&eacute;chir&eacute;, vide, article en vrac ou &eacute;tiquette manquante.</li>
              <li><strong>Astuce Pro :</strong> Si un sac est d&eacute;j&agrave; sali par le colis endommag&eacute; &agrave; l&rsquo;int&eacute;rieur, ne gaspillez pas un sac propre en vous souciant de la couleur&mdash;et ne cr&eacute;ez pas de danger dans l&rsquo;all&eacute;e en essayant d&rsquo;isoler chaque fuite dans son propre sac. Faites preuve de bon sens.</li>
            </ul>
          </div>

          <!-- RE-INDUCT -->
          <div class="db-cart-box" style="background: #1a261c; border-left: 4px solid #81c784; border-top: 1px solid #253828; border-right: 1px solid #253828; border-bottom: 1px solid #253828;">
            <h3 style="color: #c8e6c9;">🟢 RE-INDUCT (Sac vert)</h3>
            <ul>
              <li><strong>Le chariot &laquo; Crashable &raquo; :</strong> Erreurs de tri trouv&eacute;es dans le v&eacute;hicule, mauvaises tourn&eacute;es, colis en trop, manque de temps, impossible &agrave; scanner ou absent de l&rsquo;itin&eacute;raire. Ils peuvent repartir sans souci&mdash;ils ont juste &eacute;chou&eacute; avec ce chauffeur.</li>
              <li><strong>La r&egrave;gle d&rsquo;or :</strong> Faites l&rsquo;induct de tous les colis sous <span style="color: #81c784; font-weight: 700;">URL1</span>. S&rsquo;il affiche <em>&laquo; cannot be inducted &raquo;</em> ou sort en AMZL, passez-le d&rsquo;abord en Receive, puis r&eacute;essayez l&rsquo;induct.</li>
            </ul>
          </div>

          <!-- BUSINESS CLOSED -->
          <div class="db-cart-box" style="background: #19222d; border-left: 4px solid #64b5f6; border-top: 1px solid #223142; border-right: 1px solid #223142; border-bottom: 1px solid #223142;">
            <h3 style="color: #bbdefb;">🔵 ENTREPRISE FERM&Eacute;E / BUSINESS CLOSED (Sac bleu)</h3>
            <ul>
              <li><strong>Rien d&rsquo;anormal, mais... :</strong> Probl&egrave;me de digicode (passcode), probl&egrave;me d&rsquo;acc&egrave;s, livraison dangereuse ou client introuvable.</li>
              <li><strong>Impossible &agrave; livrer aujourd&rsquo;hui :</strong> Entreprise ferm&eacute;e, route bloqu&eacute;e, code requis ou chien de garde devant la porte. S&eacute;par&eacute;s des colis crash car nous savons d&eacute;j&agrave; qu&rsquo;ils reviendront tout de suite&mdash;ils repartiront demain.</li>
              <li><strong>Jugement Vert vs. Bleu :</strong> Faites preuve de discernement sans faire perdre de temps aux chauffeurs&mdash;la route est-elle vraiment inond&eacute;e, ou le chauffeur veut-il simplement rentrer chez lui ?</li>
              <li><strong>Tenez compte de l&rsquo;heure :</strong> Une fois qu&rsquo;aucun crash n&rsquo;est plus pr&eacute;vu, Vert vs. Bleu n&rsquo;a plus d&rsquo;importance&mdash;les deux restent sur le quai pour le tri de l&rsquo;UTR.</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- SECTION 2: PRO TIPS -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>2. Astuces Pro Debrief et cas particuliers</summary>
        <div class="db-acc-body">
          <div class="db-tip-card">
            <div style="color: #ff5252; font-weight: 700; margin-bottom: 4px;">🛑 La bureaucratie des &laquo; Mauvaises adresses &raquo;</div>
            Si une adresse est totalement fausse, que le b&acirc;timent n&rsquo;existe pas, que le client a d&eacute;m&eacute;nag&eacute; ou qu&rsquo;il s&rsquo;agit d&rsquo;un terrain vague : <strong style="color: #ffffff;">Informez imm&eacute;diatement le manager de service</strong> afin qu&rsquo;il ouvre un ticket. Nous n&rsquo;avons <strong>plus le droit</strong> de remettre directement des colis au Customer Support. Dans Problem Solve, vous pouvez &eacute;galement forcer le retour en adresse invalide&mdash;d&egrave;s que le manager l&rsquo;approuve, <em>pouf</em>, il devient RTFC.
          </div>

          <div class="db-tip-card">
            <div style="color: #ffb300; font-weight: 700; margin-bottom: 4px;">🤯 L&rsquo;alerte 10+ colis</div>
            Si un chauffeur ram&egrave;ne <strong>10 colis ou plus</strong> :
            <ol style="margin: 4px 0 0; padding-left: 18px;">
              <li>Demandez son <strong>nom</strong>.</li>
              <li>Demandez pour quel <strong>DSP</strong> il travaille.</li>
              <li>Annoncez-le &agrave; la radio avec le nombre approximatif de colis et la raison qu&rsquo;il vous a donn&eacute;e.</li>
            </ol>
          </div>

          <div class="db-tip-card">
            <div style="color: #64b5f6; font-weight: 700; margin-bottom: 4px;">💻 Quand l&rsquo;application se fige</div>
            Si le syst&egrave;me d&rsquo;un chauffeur l&rsquo;emp&ecirc;che de cl&ocirc;turer sa tourn&eacute;e &agrave; cause de colis fant&ocirc;mes :
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>Faites l&rsquo;induct de ce qu&rsquo;il vous a r&eacute;ellement remis.</li>
              <li>Dites-lui d&rsquo;actualiser son &eacute;cran ou de red&eacute;marrer l&rsquo;application.</li>
              <li>Toujours bloqu&eacute; ? Allez dans <strong>Receive &rarr; Receive from Driver</strong>, scannez son badge (ou saisissez ses infos) et scannez les colis l&agrave;-bas.</li>
              <li>En dernier recours : <em>&laquo; Appelez votre dispatcher, quittez le launchpad et appelez Driver Support. &raquo;</em></li>
            </ul>
          </div>

          <div class="db-tip-card">
            <div style="color: #ba68c8; font-weight: 700; margin-bottom: 4px;">🦖 Qu&rsquo;est-ce que SWA au juste ?</div>
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>Appelé <strong>Comingo</strong> (ou tourn&eacute;e Camingo) dans le syst&egrave;me&mdash;les chauffeurs diront g&eacute;n&eacute;ralement : <em>&laquo; J&rsquo;ai un ramassage (pickup), et il y en a beaucoup. &raquo;</em></li>
              <li><strong>Le protocole :</strong> Si le volume est petit et la file vide, d&eacute;chargez directement au Debrief. S&rsquo;il y a une montagne de colis, faites-les se garer sur la voie du milieu pr&egrave;s des chariots libres et de la porte. Annoncez toujours &agrave; la radio l&rsquo;arriv&eacute;e d&rsquo;un SWA (ou Whole Foods/Staples).</li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  ht: `
<div class="gen-wrap">
  <details class="gen-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="gen-main-title">📋 JENERAL</span>
        <span class="gen-main-sub">L&egrave; reyalite a pa matche ak itiner&egrave; a (oswa yon moun f&egrave; yon er&egrave;).</span>
      </div>
    </summary>
    <div class="gen-main-body">
      <!-- SECTION 1: WHICH CART IS WHICH -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>1. Ki charyo ki pou kisa ak poukisa</summary>
        <div class="db-acc-body">
          <div style="font-size: 12px; color: #a1a1aa; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.4px; font-weight: 600;">
            🛒 Charyo yo koresponn ak rezon ki f&egrave; pak&egrave; a tounen ak sa ki pral f&egrave;t apre:
          </div>

          <!-- RTFC -->
          <div class="db-cart-box" style="background: #251b2e; border-left: 4px solid #ba68c8; border-top: 1px solid #362544; border-right: 1px solid #362544; border-bottom: 1px solid #362544;">
            <h3 style="color: #e1bee7;">🟣 RTFC (De sak j&ograve;n)</h3>
            <ul>
              <li><strong>Ramase Kliyan (Customer Pickup):</strong> Yo chanje lide. Sa konn rive.</li>
              <li><strong>Etik&egrave;t vyol&egrave;t:</strong> W ap f&egrave; induct pou CRETS? <span style="color: #ffb300; font-weight: 700;">Eskane etik&egrave;t vyol&egrave;t la</span>, pa etik&egrave;t livrezon orijinal la. Si li pa gen youn, pa panike&mdash;mande yon chof&egrave; oswa dispatcher, epi sonje: 1 &egrave;dtan soti nan induct rive nan stow!</li>
              <li><strong>RTFC:</strong> Anile pandan l nan wout, refize l&egrave; livrezon an, oswa enposib livre akoz adrès ki pa bon. Kenbe yo separe ak etik&egrave;t vyol&egrave;t yo. (Chof&egrave; yo souvan di pak&egrave; yo anile jis paske yo pa t vle eskane&mdash;amwens yo di w kl&egrave;man kliyan an pa t vle l, pwobableman se AMZL li ye epi li bezwen pase nan Receive pou l debloke.)</li>
            </ul>
          </div>

          <!-- DAMAGED -->
          <div class="db-cart-box" style="background: #2e2219; border-left: 4px solid #ff8a65; border-top: 1px solid #443022; border-right: 1px solid #443022; border-bottom: 1px solid #443022;">
            <h3 style="color: #ffccbc;">🟠 ANDOMAJE / DAMAGED (Sak zoranj/nwa)</h3>
            <ul>
              <li><strong>Z&ograve;n triyaj la:</strong> K ap koule, chire, vid, atik ki lach, oswa ki manke yon etik&egrave;t.</li>
              <li><strong>Kons&egrave;y Pro:</strong> Si yon sak deja sal akoz pak&egrave; andomaje ki anndan l lan, pa gaspiye yon bon sak ap enkyete w pou koul&egrave;&mdash;epi pa kreye yon danje nan pasaj la ap eseye izole chak bagay k ap koule nan pw&ograve;p sak pa l. S&egrave;vi ak t&egrave;t ou.</li>
            </ul>
          </div>

          <!-- RE-INDUCT -->
          <div class="db-cart-box" style="background: #1a261c; border-left: 4px solid #81c784; border-top: 1px solid #253828; border-right: 1px solid #253828; border-bottom: 1px solid #253828;">
            <h3 style="color: #c8e6c9;">🟢 RE-INDUCT (Sak v&egrave;)</h3>
            <ul>
              <li><strong>Charyo &ldquo;Crashable&rdquo; la:</strong> Missorts yo jwenn nan kamyon an, move wout, pak&egrave; siplemant&egrave;, manke tan, pa t ka eskane l, oswa ki pa t sou itiner&egrave; a. Yo bon pou yo tounen soti&mdash;yo te jis echwe ak chof&egrave; sa a.</li>
              <li><strong>R&egrave;g d&ograve; a:</strong> F&egrave; induct tout pak&egrave; yo anba <span style="color: #81c784; font-weight: 700;">URL1</span>. Si li di <em>&ldquo;cannot be inducted&rdquo;</em> oswa li soti AMZL, f&egrave; Receive sou li anvan, epi eseye f&egrave; induct ank&ograve;.</li>
            </ul>
          </div>

          <!-- BUSINESS CLOSED -->
          <div class="db-cart-box" style="background: #19222d; border-left: 4px solid #64b5f6; border-top: 1px solid #223142; border-right: 1px solid #223142; border-bottom: 1px solid #223142;">
            <h3 style="color: #bbdefb;">🔵 BIZNIS F&Egrave;MEN / BUSINESS CLOSED (Sak ble)</h3>
            <ul>
              <li><strong>Pa gen anyen ki mal av&egrave; l, men...:</strong> Pwobl&egrave;m k&ograve;d aks&egrave; (passcode), pwobl&egrave;m aks&egrave;, pa an sekirite pou livre, oswa kliyan an pa t la menm.</li>
              <li><strong>Pa ka livre jodi a:</strong> Biznis f&egrave;men, wout bloke, mande yon k&ograve;d aks&egrave;, oswa yon chen gad k ap veye lakou a. Yo separe ak pak&egrave; crash yo paske nou deja konnen y ap tounen touswit&mdash;y ap soti ank&ograve; demen.</li>
              <li><strong>Jijman V&egrave; vs. Ble:</strong> S&egrave;vi ak bon jijman san gaspiye tan chof&egrave; yo&mdash;&egrave;ske wout la vr&egrave;man inonde, oswa chof&egrave; a jis pare pou l al lakay li?</li>
              <li><strong>Gade ki l&egrave; li ye:</strong> Depi pa gen plis crash ki planifye ank&ograve;, V&egrave; vs. Ble pa gen enp&ograve;tans ank&ograve;&mdash;toude rete sou waf la pou triyaj UTR la.</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- SECTION 2: PRO TIPS -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>2. Kons&egrave;y Pro Debrief ak ka espesyal</summary>
        <div class="db-acc-body">
          <div class="db-tip-card">
            <div style="color: #ff5252; font-weight: 700; margin-bottom: 4px;">🛑 Biwokrasi &ldquo;Move Adr&egrave;s&rdquo; la</div>
            Si yon adr&egrave;s pa bon ditou, bilding nan pa egziste, kliyan an demenaje, oswa se yon teren vid: <strong style="color: #ffffff;">Enf&ograve;me manadj&egrave; ki an s&egrave;vis la touswit</strong> pou l ka mete yon tik&egrave;. Nou <strong>pa gen dwa ank&ograve;</strong> rem&egrave;t pak&egrave; yo dir&egrave;kteman bay Customer Support. Nan Problem Solve, ou ka f&ograve;se retou a tou k&ograve;m adr&egrave;s envalid&mdash;depi manadj&egrave; a apwouve l, <em>pouf</em>, li vin tounen RTFC.
          </div>

          <div class="db-tip-card">
            <div style="color: #ffb300; font-weight: 700; margin-bottom: 4px;">🤯 Al&egrave;t 10+ Pak&egrave;</div>
            Si yon chof&egrave; pote <strong>10 pak&egrave; oswa plis</strong> tounen:
            <ol style="margin: 4px 0 0; padding-left: 18px;">
              <li>Mande l <strong>non</strong> li.</li>
              <li>Mande l pou ki <strong>DSP</strong> li ap travay.</li>
              <li>Anonse l sou radyo a ak kantite pak&egrave; apepr&egrave; a epi rezon li ba ou a.</li>
            </ol>
          </div>

          <div class="db-tip-card">
            <div style="color: #64b5f6; font-weight: 700; margin-bottom: 4px;">💻 L&egrave; aplikasyon an bloke</div>
            Si sist&egrave;m yon chof&egrave; pa kite l fini wout li akoz pak&egrave; fant&ograve;m:
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>F&egrave; induct sa li vr&egrave;man ba ou yo.</li>
              <li>Di l pou l rafrechi ekran l lan oswa rek&ograve;manse aplikasyon an.</li>
              <li>Toujou bloke? Ale nan <strong>Receive &rarr; Receive from Driver</strong>, eskane badj li (oswa tape enf&ograve;masyon l) epi eskane pak&egrave; yo la.</li>
              <li>Si tout l&ograve;t bagay echwe: <em>&ldquo;Rele dispatcher ou, soti sou launchpad la, epi rele Driver Support.&rdquo;</em></li>
            </ul>
          </div>

          <div class="db-tip-card">
            <div style="color: #ba68c8; font-weight: 700; margin-bottom: 4px;">🦖 Kisa SWA ye menm?</div>
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>Yo rele l <strong>Comingo</strong> (oswa wout Camingo) nan sist&egrave;m nan&mdash;chof&egrave; yo ap jis di: <em>&ldquo;Mwen gen yon ramase (pickup), epi li anpil.&rdquo;</em></li>
              <li><strong>Pwotok&ograve;l la:</strong> Si li piti epi liy lan vid, dechaje dir&egrave;kteman nan Debrief. Si se yon gwo pil, f&egrave; yo antre nan liy mitan an toupre charyo vid yo ak p&ograve;t la. Toujou anonse sou radyo a l&egrave; SWA (oswa Whole Foods/Staples) rive.</li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  hi: `
<div class="gen-wrap">
  <details class="gen-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="gen-main-title">📋 सामान्य (GENERAL)</span>
        <span class="gen-main-sub">जब वास्तविकता आइटिनरेरी से मेल नहीं खाती (या किसी ने गड़बड़ कर दी हो)।</span>
      </div>
    </summary>
    <div class="gen-main-body">
      <!-- SECTION 1: WHICH CART IS WHICH -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>1. कौन सा कार्ट किसलिए है और क्यों</summary>
        <div class="db-acc-body">
          <div style="font-size: 12px; color: #a1a1aa; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.4px; font-weight: 600;">
            🛒 कार्ट इस बात के अनुरूप होते हैं कि पैकेज वापस क्यों आया और आगे क्या होगा:
          </div>

          <!-- RTFC -->
          <div class="db-cart-box" style="background: #251b2e; border-left: 4px solid #ba68c8; border-top: 1px solid #362544; border-right: 1px solid #362544; border-bottom: 1px solid #362544;">
            <h3 style="color: #e1bee7;">🟣 RTFC (दो पीले बैग)</h3>
            <ul>
              <li><strong>ग्राहक पिकअप (Customer Pickup):</strong> उन्होंने अपना मन बदल लिया। ऐसा होता है।</li>
              <li><strong>बैंगनी लेबल:</strong> CRETS का induct कर रहे हैं? <span style="color: #ffb300; font-weight: 700;">बैंगनी लेबल स्कैन करें</span>, मूल शिपिंग लेबल नहीं। यदि उस पर बैंगनी लेबल नहीं है, तो घबराएं नहीं&mdash;ड्राइवर या डिस्पैचर से पूछें, और याद रखें: induct से stow तक 1 घंटा!</li>
              <li><strong>RTFC:</strong> रास्ते में रद्द (canceled), डिलीवरी पर अस्वीकृत, या अमान्य पते के कारण डिलीवर न हो पाने वाला पैकेज। इन्हें बैंगनी लेबलों से अलग रखें। (ड्राइवर अक्सर केवल इसलिए पैकेज को रद्द बताते हैं क्योंकि वे स्कैन नहीं हो पा रहे थे&mdash;जब तक वे स्पष्ट रूप से न बताएं कि ग्राहक को यह नहीं चाहिए था, यह संभवतः AMZL है और इसे अनब्लॉक करने के लिए Receive करना ज़रूरी है।)</li>
            </ul>
          </div>

          <!-- DAMAGED -->
          <div class="db-cart-box" style="background: #2e2219; border-left: 4px solid #ff8a65; border-top: 1px solid #443022; border-right: 1px solid #443022; border-bottom: 1px solid #443022;">
            <h3 style="color: #ffccbc;">🟠 क्षतिग्रस्त / DAMAGED (नारंगी/काले बैग)</h3>
            <ul>
              <li><strong>ट्रायज ज़ोन:</strong> रिसाव (leaking), फटा हुआ, खाली, खुला सामान, या लेबल गायब होना।</li>
              <li><strong>प्रो-टिप:</strong> यदि अंदर रखे क्षतिग्रस्त पैकेज से कोई बैग पहले ही गंदा हो चुका है, तो रंग की चिंता में नया अच्छा बैग बर्बाद न करें&mdash;और हर रिसाव को अलग बैग में रखने के चक्कर में रास्ते में सुरक्षा जोखिम पैदा न करें। समझदारी से काम लें।</li>
            </ul>
          </div>

          <!-- RE-INDUCT -->
          <div class="db-cart-box" style="background: #1a261c; border-left: 4px solid #81c784; border-top: 1px solid #253828; border-right: 1px solid #253828; border-bottom: 1px solid #253828;">
            <h3 style="color: #c8e6c9;">🟢 RE-INDUCT (हरा बैग)</h3>
            <ul>
              <li><strong>&ldquo;Crashable&rdquo; कार्ट:</strong> वैन में मिले मिसॉर्ट्स, गलत रूट, अतिरिक्त पैकेज, समय समाप्त होना, स्कैन न हो पाना, या आइटिनरेरी पर न होना। ये दोबारा बाहर जाने के लिए ठीक हैं&mdash;बस उस ड्राइवर के साथ डिलीवर नहीं हो पाए।</li>
              <li><strong>सुनहरा नियम:</strong> सभी पैकेजों को <span style="color: #81c784; font-weight: 700;">URL1</span> के अंतर्गत induct करें। यदि यह <em>&ldquo;cannot be inducted&rdquo;</em> दिखाए या AMZL आए, तो पहले इसे Receive करें, फिर दोबारा induct करने का प्रयास करें।</li>
            </ul>
          </div>

          <!-- BUSINESS CLOSED -->
          <div class="db-cart-box" style="background: #19222d; border-left: 4px solid #64b5f6; border-top: 1px solid #223142; border-right: 1px solid #223142; border-bottom: 1px solid #223142;">
            <h3 style="color: #bbdefb;">🔵 बिज़नेस बंद / BUSINESS CLOSED (नीला बैग)</h3>
            <ul>
              <li><strong>पैकेज में कोई खराबी नहीं है, लेकिन...:</strong> पासकोड की समस्या, प्रवेश (access) की समस्या, डिलीवरी के लिए असुरक्षित, या ग्राहक नहीं मिला।</li>
              <li><strong>आज डिलीवर नहीं हो सकता:</strong> दुकान/ऑफ़िस बंद, रास्ता अवरुद्ध, पासकोड आवश्यक, या रखवाली करता हुआ कुत्ता। इन्हें crash पैकेजों से अलग रखा जाता है क्योंकि हम पहले से जानते हैं कि ये तुरंत वापस आ जाएंगे&mdash;ये कल फिर से जाएंगे।</li>
              <li><strong>हरा बनाम नीला निर्णय:</strong> ड्राइवरों का समय बर्बाद किए बिना विवेक का उपयोग करें&mdash;क्या सड़क वास्तव में जलमग्न है, या ड्राइवर बस घर जाने के लिए तैयार है?</li>
              <li><strong>समय का ध्यान रखें:</strong> एक बार जब कोई और crash निर्धारित न हो, तो हरा बनाम नीला मायने नहीं रखता&mdash;दोनों UTR के सॉर्ट के लिए डॉक पर ही रहते हैं।</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- SECTION 2: PRO TIPS -->
      <details class="db-acc" name="debrief-gen-acc">
        <summary>2. डीब्रीफ प्रो टिप्स और विशेष मामले</summary>
        <div class="db-acc-body">
          <div class="db-tip-card">
            <div style="color: #ff5252; font-weight: 700; margin-bottom: 4px;">🛑 &ldquo;गलत पते&rdquo; की प्रक्रिया</div>
            यदि कोई पता बिल्कुल गलत है, इमारत मौजूद नहीं है, ग्राहक वहां से जा चुका है, या वह खाली प्लॉट है: <strong style="color: #ffffff;">तुरंत ड्यूटी पर मौजूद मैनेजर को सूचित करें</strong> ताकि वे टिकट दर्ज कर सकें। हमें अब पैकेज सीधे Customer Support को सौंपने की <strong>अनुमति नहीं है</strong>। Problem Solve में आप इसे अमान्य पते के रूप में फ़ोर्स-रिटर्न भी कर सकते हैं&mdash;जैसे ही मैनेजर इसे स्वीकृत करता है, <em>फुर्र</em>, यह RTFC बन जाता है।
          </div>

          <div class="db-tip-card">
            <div style="color: #ffb300; font-weight: 700; margin-bottom: 4px;">🤯 10+ पैकेज अलर्ट</div>
            यदि कोई ड्राइवर <strong>10 या अधिक पैकेज</strong> वापस लाता है:
            <ol style="margin: 4px 0 0; padding-left: 18px;">
              <li>उनका <strong>नाम</strong> पूछें।</li>
              <li>पूछें कि वे किस <strong>DSP</strong> के लिए काम करते हैं।</li>
              <li>अनुमानित पैकेज संख्या और उनके द्वारा बताए गए कारण के साथ रेडियो पर इसकी घोषणा करें।</li>
            </ol>
          </div>

          <div class="db-tip-card">
            <div style="color: #64b5f6; font-weight: 700; margin-bottom: 4px;">💻 जब ऐप फ़्रीज़ हो जाए</div>
            यदि घोस्ट पैकेजों के कारण किसी ड्राइवर का सिस्टम उसे अपना रूट समाप्त नहीं करने दे रहा है:
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>जो पैकेज उन्होंने वास्तव में आपको दिए हैं उनका induct करें।</li>
              <li>उनसे अपनी स्क्रीन रिफ्रेश करने या ऐप रीस्टार्ट करने के लिए कहें।</li>
              <li>अभी भी ठीक नहीं हुआ? <strong>Receive &rarr; Receive from Driver</strong> में जाएं, उनका बैज स्कैन करें (या उनकी जानकारी टाइप करें), और वहां पैकेज स्कैन करें।</li>
              <li>यदि सब कुछ विफल हो जाए: <em>&ldquo;अपने डिस्पैचर को कॉल करें, लॉन्चपैड से बाहर निकलें, और Driver Support को कॉल करें।&rdquo;</em></li>
            </ul>
          </div>

          <div class="db-tip-card">
            <div style="color: #ba68c8; font-weight: 700; margin-bottom: 4px;">🦖 आखिर SWA क्या है?</div>
            <ul style="margin: 4px 0 0; padding-left: 18px;">
              <li>सिस्टम में इसे <strong>Comingo</strong> (या Camingo रूट) कहा जाता है&mdash;ड्राइवर आमतौर पर बस इतना कहेंगे, <em>&ldquo;मेरे पास एक पिकअप है, और यह बहुत ज़्यादा है।&rdquo;</em></li>
              <li><strong>प्रोटोकॉल:</strong> यदि सामान कम है और लाइन खाली है, तो सीधे Debrief पर ही उतार लें। यदि बहुत बड़ा ढेर है, तो उन्हें खाली कार्ट और दरवाज़े के पास बीच वाली लेन में गाड़ी लगाने के लिए कहें। जब भी SWA (या Whole Foods/Staples) आए, हमेशा रेडियो पर घोषणा करें।</li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

  ur: `
<div class="gen-wrap" dir="rtl">
  <details class="gen-main-acc" name="debrief-sec-acc" style="border-right: 4px solid #38bdf8; border-left: 1px solid #3f3f46;">
    <summary>
      <div>
        <span class="gen-main-title">📋 عمومی (GENERAL)</span>
        <span class="gen-main-sub">جب حقیقت آئٹنریری سے میل نہ کھائے (یا کسی نے گڑبڑ کر دی ہو)۔</span>
      </div>
    </summary>
    <div class="gen-main-body">
      <!-- SECTION 1: WHICH CART IS WHICH -->
      <details class="db-acc" name="debrief-gen-acc" style="border-right: 4px solid #38bdf8; border-left: 1px solid #3f3f46;">
        <summary>1. کون سا کارٹ کس لیے ہے اور کیوں</summary>
        <div class="db-acc-body">
          <div style="font-size: 12px; color: #a1a1aa; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.4px; font-weight: 600;">
            🛒 کارٹس اس بات کے مطابق ہوتے ہیں کہ پیکج واپس کیوں آیا اور آگے کیا ہوگا:
          </div>

          <!-- RTFC -->
          <div class="db-cart-box" style="background: #251b2e; border-right: 4px solid #ba68c8; border-top: 1px solid #362544; border-left: 1px solid #362544; border-bottom: 1px solid #362544; border-radius: 6px 0 0 6px;">
            <h3 style="color: #e1bee7;">🟣 RTFC (دو پیلے بیگز)</h3>
            <ul style="padding-right: 18px; padding-left: 0;">
              <li><strong>کسٹمر پک اپ (Customer Pickup):</strong> انہوں نے اپنا ارادہ بدل لیا۔ ایسا ہوتا ہے۔</li>
              <li><strong>جامنی لیبل:</strong> CRETS کا induct کر رہے ہیں؟ <span style="color: #ffb300; font-weight: 700;">جامنی لیبل اسکین کریں</span>، اصل شپنگ لیبل نہیں۔ اگر اس پر جامنی لیبل نہیں ہے، تو گھبرائیں نہیں&mdash;ڈرائیور یا ڈسپیچر سے پوچھیں، اور یاد رکھیں: induct سے stow تک 1 گھنٹہ!</li>
              <li><strong>RTFC:</strong> راستے میں منسوخ (canceled)، ڈیلیوری پر مسترد، یا غلط پتے کی وجہ سے ناقابلِ ڈیلیوری۔ انہیں جامنی لیبلز سے الگ رکھیں۔ (ڈرائیور اکثر صرف اس لیے پیکجز کو منسوخ بتاتے ہیں کیونکہ وہ اسکین نہیں ہو پا رہے تھے&mdash;جب تک وہ واضح طور پر نہ بتائیں کہ کسٹمر کو یہ نہیں چاہیے تھا، یہ غالباً AMZL ہے اور اسے ان بلاک کرنے کے لیے Receive کرنا ضروری ہے۔)</li>
            </ul>
          </div>

          <!-- DAMAGED -->
          <div class="db-cart-box" style="background: #2e2219; border-right: 4px solid #ff8a65; border-top: 1px solid #443022; border-left: 1px solid #443022; border-bottom: 1px solid #443022; border-radius: 6px 0 0 6px;">
            <h3 style="color: #ffccbc;">🟠 خراب شدہ / DAMAGED (نارنجی/کالے بیگز)</h3>
            <ul style="padding-right: 18px; padding-left: 0;">
              <li><strong>ٹرائیج زون:</strong> رساؤ (leaking)، پھٹا ہوا، خالی، کھلا سامان، یا لیبل غائب ہونا۔</li>
              <li><strong>پرو ٹپ:</strong> اگر اندر رکھے خراب پیکج سے کوئی بیگ پہلے ہی گندا ہو چکا ہے، تو رنگ کی فکر میں نیا اچھا بیگ ضائع نہ کریں&mdash;اور ہر رساؤ کو الگ بیگ میں رکھنے کے چکر میں راستے میں حفاظتی خطرہ پیدا نہ کریں۔ سمجھداری سے کام لیں۔</li>
            </ul>
          </div>

          <!-- RE-INDUCT -->
          <div class="db-cart-box" style="background: #1a261c; border-right: 4px solid #81c784; border-top: 1px solid #253828; border-left: 1px solid #253828; border-bottom: 1px solid #253828; border-radius: 6px 0 0 6px;">
            <h3 style="color: #c8e6c9;">🟢 RE-INDUCT (ہرا بیگ)</h3>
            <ul style="padding-right: 18px; padding-left: 0;">
              <li><strong>&ldquo;Crashable&rdquo; کارٹ:</strong> وین میں ملے مسورٹس، غلط روٹس، اضافی پیکجز، وقت ختم ہونا، اسکین نہ ہو پانا، یا آئٹنریری پر نہ ہونا۔ یہ دوبارہ باہر جانے کے لیے ٹھیک ہیں&mdash;بس اس ڈرائیور کے ساتھ ڈیلیور نہیں ہو پائے۔</li>
              <li><strong>سنہری اصول:</strong> تمام پیکجز کو <span style="color: #81c784; font-weight: 700;">URL1</span> کے تحت induct کریں۔ اگر یہ <em>&ldquo;cannot be inducted&rdquo;</em> دکھائے یا AMZL آئے، تو پہلے اسے Receive کریں، پھر دوبارہ induct کرنے کی کوشش کریں۔</li>
            </ul>
          </div>

          <!-- BUSINESS CLOSED -->
          <div class="db-cart-box" style="background: #19222d; border-right: 4px solid #64b5f6; border-top: 1px solid #223142; border-left: 1px solid #223142; border-bottom: 1px solid #223142; border-radius: 6px 0 0 6px;">
            <h3 style="color: #bbdefb;">🔵 کاروبار بند / BUSINESS CLOSED (نیلا بیگ)</h3>
            <ul style="padding-right: 18px; padding-left: 0;">
              <li><strong>پیکج میں کوئی خرابی نہیں ہے، لیکن...:</strong> پاس کوڈ کا مسئلہ، رسائی (access) کا مسئلہ، ڈیلیوری کے لیے غیر محفوظ، یا کسٹمر نہیں ملا۔</li>
              <li><strong>آج ڈیلیور نہیں ہو سکتا:</strong> دکان/دفتر بند، راستہ بند، پاس کوڈ درکار، یا پہرہ دیتا ہوا کتا۔ انہیں crash پیکجز سے الگ رکھا جاتا ہے کیونکہ ہم پہلے سے جانتے ہیں کہ یہ فوراً واپس آ جائیں گے&mdash;یہ کل پھر سے جائیں گے۔</li>
              <li><strong>ہرا بمقابلہ نیلا فیصلہ:</strong> ڈرائیوروں کا وقت ضائع کیے بغیر سمجھداری سے کام لیں&mdash;کیا سڑک واقعی زیرِ آب ہے، یا ڈرائیور بس گھر جانے کے لیے تیار ہے؟</li>
              <li><strong>وقت کا خیال رکھیں:</strong> ایک بار جب کوئی اور crash طے نہ ہو، تو ہرا بمقابلہ نیلا معنی نہیں رکھتا&mdash;دونوں UTR کے سورٹ کے لیے ڈاک پر ہی رہتے ہیں۔</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- SECTION 2: PRO TIPS -->
      <details class="db-acc" name="debrief-gen-acc" style="border-right: 4px solid #38bdf8; border-left: 1px solid #3f3f46;">
        <summary>2. ڈیبریف پرو ٹپس اور خاص معاملات</summary>
        <div class="db-acc-body">
          <div class="db-tip-card">
            <div style="color: #ff5252; font-weight: 700; margin-bottom: 4px;">🛑 &ldquo;غلط پتے&rdquo; کی کارروائی</div>
            اگر کوئی پتہ بالکل غلط ہے، عمارت موجود نہیں ہے، کسٹمر وہاں سے جا چکا ہے، یا وہ خالی پلاٹ ہے: <strong style="color: #ffffff;">فوراً ڈیوٹی پر موجود منیجر کو مطلع کریں</strong> تاکہ وہ ٹکٹ درج کر سکیں۔ ہمیں اب پیکجز براہِ راست Customer Support کے حوالے کرنے کی <strong>اجازت نہیں ہے</strong>۔ Problem Solve میں آپ اسے غلط پتے کے طور پر فورس ریٹرن بھی کر سکتے ہیں&mdash;جیسے ہی منیجر اسے منظور کرتا ہے، <em>پھُر</em>، یہ RTFC بن جاتا ہے۔
          </div>

          <div class="db-tip-card">
            <div style="color: #ffb300; font-weight: 700; margin-bottom: 4px;">🤯 10+ پیکجز الرٹ</div>
            اگر کوئی ڈرائیور <strong>10 یا اس سے زیادہ پیکجز</strong> واپس لاتا ہے:
            <ol style="margin: 4px 0 0; padding-right: 18px; padding-left: 0;">
              <li>ان کا <strong>نام</strong> پوچھیں۔</li>
              <li>پوچھیں کہ وہ کس <strong>DSP</strong> کے لیے کام کرتے ہیں۔</li>
              <li>اندازاً پیکجز کی تعداد اور ان کے بتائے گئے سبب کے ساتھ ریڈیو پر اس کا اعلان کریں۔</li>
            </ol>
          </div>

          <div class="db-tip-card">
            <div style="color: #64b5f6; font-weight: 700; margin-bottom: 4px;">💻 جب ایپ فریز ہو جائے</div>
            اگر گھوسٹ پیکجز کی وجہ سے کسی ڈرائیور کا سسٹم اسے اپنا روٹ ختم نہیں کرنے دے رہا ہے:
            <ul style="margin: 4px 0 0; padding-right: 18px; padding-left: 0;">
              <li>جو پیکجز انہوں نے واقعی آپ کو دیے ہیں ان کا induct کریں۔</li>
              <li>ان سے اپنی اسکرین ریفریش کرنے یا ایپ ری اسٹارٹ کرنے کو کہیں۔</li>
              <li>اب بھی ٹھیک نہیں ہوا؟ <strong>Receive &rarr; Receive from Driver</strong> میں جائیں، ان کا بیج اسکین کریں (یا ان کی معلومات ٹائپ کریں)، اور وہاں پیکجز اسکین کریں۔</li>
              <li>اگر سب کچھ ناکام ہو جائے: <em>&ldquo;اپنے ڈسپیچر کو کال کریں، لانچ پیڈ سے باہر نکلیں، اور Driver Support کو کال کریں۔&rdquo;</em></li>
            </ul>
          </div>

          <div class="db-tip-card">
            <div style="color: #ba68c8; font-weight: 700; margin-bottom: 4px;">🦖 آخر SWA کیا ہے؟</div>
            <ul style="margin: 4px 0 0; padding-right: 18px; padding-left: 0;">
              <li>سسٹم میں اسے <strong>Comingo</strong> (یا Camingo روٹ) کہا جاتا ہے&mdash;ڈرائیور عام طور پر بس اتنا کہیں گے، <em>&ldquo;میرے پاس ایک پک اپ ہے، اور یہ بہت زیادہ ہے۔&rdquo;</em></li>
              <li><strong>پروٹوکول:</strong> اگر سامان کم ہے اور لائن خالی ہے، تو سیدھا Debrief پر ہی اتار لیں۔ اگر بہت بڑا ڈھیر ہے، تو انہیں خالی کارٹس اور دروازے کے قریب بیچ والی لین میں گاڑی لگانے کو کہیں۔ جب بھی SWA (یا Whole Foods/Staples) آئے، ہمیشہ ریڈیو پر اعلان کریں۔</li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,
};