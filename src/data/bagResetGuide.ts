import type { LangCode } from '../types/app';

const BAG_RESET_STYLES = `<style>
  .rts-acc-wrap {
    font-family: system-ui, -apple-system, sans-serif;
    color: #f4f4f5;
    padding: 4px 2px 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .rts-acc-intro {
    font-size: 13px;
    color: #a1a1aa;
    margin: 0 0 2px;
    line-height: 1.45;
  }
  details.rts-acc {
    background: #18181b;
    border: 1px solid #3f3f46;
    border-left: 4px solid #f59e0b;
    border-radius: 8px;
    overflow: hidden;
  }
  details.rts-acc[open] {
    border-color: #f59e0b;
  }
  details.rts-acc summary {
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
  details.rts-acc summary::-webkit-details-marker {
    display: none;
  }
  details.rts-acc summary::after {
    content: '+';
    font-size: 18px;
    font-weight: 700;
    color: #f59e0b;
  }
  details.rts-acc[open] summary::after {
    content: '-';
  }
  .rts-acc-body {
    padding: 4px 14px 16px;
    font-size: 13.5px;
    line-height: 1.65;
    color: #e4e4e7;
    border-top: 1px solid #27272a;
  }
  .rts-acc-body p {
    margin: 12px 0 0;
  }
  .rts-acc-body ul, .rts-acc-body ol {
    margin: 10px 0 0;
    padding-left: 20px;
  }
  .rts-acc-body li {
    margin-bottom: 6px;
  }
  .rts-acc-path {
    display: inline-block;
    background: #27272a;
    border: 1px solid #3f3f46;
    color: #fbbf24;
    font-weight: 600;
    font-size: 12.5px;
    padding: 4px 9px;
    border-radius: 5px;
    margin-top: 10px;
  }
  .rts-acc-body img {
    display: block;
    width: auto;
    max-width: 100%;
    max-height: 240px;
    height: auto;
    border-radius: 6px;
    border: 1px solid #3f3f46;
    margin: 12px auto;
  }
  .rts-callout {
    margin-top: 12px;
    padding: 10px 12px;
    background: rgba(239, 68, 68, 0.14);
    border-left: 3px solid #ef4444;
    border-radius: 5px;
    color: #fecaca;
    font-size: 13px;
    line-height: 1.55;
  }
</style>`;

const CONTENT_BY_LANG: Record<LangCode, string> = {
  en: `
<div class="rts-acc-wrap">
  <p class="rts-acc-intro">Tap a section below to expand it.</p>

  <!-- SECTION 1: VIRTUAL OPEN -->
  <details class="rts-acc" name="bags-acc">
    <summary>1. Virtual Open</summary>
    <div class="rts-acc-body">
      <div class="rts-acc-path">Stow &rarr; Prepare New Containers &rarr; Bags</div>
      <ul>
        <li>Scan the bag</li>
        <li>Scan the shelf location</li>
      </ul>

      <p>Virtually opening a bag means assigning it a location in the system and essentially activating it as a stowable container. It is a tedious but straightforward process. There is no way to do it remotely or in bulk, unfortunately, because each bag is a separate container and each shelf is a separate location.</p>

      <p>To virtually open a bag, open <strong>Stow</strong>, hit <strong>"Prepare new containers"</strong>, and hit <strong>"Bags"</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Stow Options" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Options" />

      <p>Scan any QR code on the bag (they're all the same), then scan the QR code on the hanging location tag or on the side of the shelf. Keep an eye on the screen as you scan; it will switch between <em>"scan bag"</em> and <em>"scan location"</em> as you go, and it will give the angry error sound if you scan the wrong thing in the wrong order.</p>

      <p>The green success banner that confirms the bag is virtually open also gives you some information, in case you lost track of which bag (or aisle) you did last. It shows the color and exact location of the last bag you opened.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_virtual_open.jpg" alt="Virtual Open" />

      <p>Sometimes you'll get an unexpected message when you scan a bag. If one was never closed out from the last sort, or some error or issue happened causing the system to think the packages are still in it, you'll get the <strong>scrub screen</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag.jpg" alt="Scrub Bag" />

      <p>If the bag is physically empty and back in circulation, hit <strong>"Scrub empty bag"</strong> and confirm it on the next screen to update the system. It will proceed with virtual open and prompt you to scan the location.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag_confirm.jpg" alt="Scrub Bag - Confirm Bag is Empty" />

      <p>You will often find stray packages still in the bags. If you have Problem Solve access, delay them immediately so the driver's manifest isn't still expecting them (<strong>Driver Problem &rarr; Missort &rarr; Continue &rarr; Cluster Transfer</strong>). If it's already been marked as missing in the system, you can delay it directly from that prompt when you scan it in Problem Solve; hit <strong>"Delayed at station"</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_missing_package.jpg" alt="Screen - Delay Missing Package" />

      <p>Take the package to debrief.</p>

      <div class="rts-callout">
        <strong>Damaged Bag Lockout:</strong> A bad bag that was already processed as damaged and found its way back into circulation will not virtually open. You'll get an error screen when you scan the location. There is no override for this. You will have to replace that bag, even if you feel it's not damaged.
      </div>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_bad_bag.jpg" alt="Screen - Bag Cannot Be Used" />

      <p><strong>Why do we have to do it?</strong> RTS resets the building for the next sort, and a huge part of that is getting the aisles bagged and ready for stowing. Before packages can be stowed, the physical container that's going to hold them needs to be linked to a digital location in the Dolphin system. The system does not know what is where unless we tell it. Each bag has a unique number, and Virtual Open digitally maps it to its exact shelf, representing both the bag's current location and its packages' assigned delivery route. This also means the bag itself is now linked to the driver who will deliver its contents today, so if there is an issue with a driver and we have the bags they returned, we are easily able to look them up.</p>
    </div>
  </details>

  <!-- SECTION 2: BAD BAGS -->
  <details class="rts-acc" name="bags-acc">
    <summary>2. Bad Bags</summary>
    <div class="rts-acc-body">
      <p>RTS handles the bad bags, isolating them from use, processing them as damaged in the system, and loading them on pallets for disposal. The <strong>blue 5S square in the corner by door 106</strong> is the temporary holding area for bad bags. We only have two carts with official signage, and a lot of times the bad bags build up much more than that before we have time and staff to process them, so any carts of bags kept in that square should be assumed to also be bad bags and not used for bag reset.</p>

      <p>Although we all understand that we're rushing, getting sidetracked, and exhausted during bag reset, it is important to put things where they belong and keep those carts stacked neatly. Our shift resets the building for UTR's next sort; we don't leave our own mess in their way, and the RTS team takes pride in our performance and work ethic. Please don't be that person.</p>

      <p>As far as deciding what a "bad bag" is, there are certain common things to look out for, but we use our discretion from one case to the next. Sometimes we're short on bags and end up using some that we otherwise would have pulled. Sometimes we're rushing to finish the aisles and don't even notice broken zippers or small holes. Sometimes we debate whether a "squishy" one still has some life left in it, or if today is the day we pull it.</p>

      <p><strong>Common reasons to pull a bag:</strong></p>
      <ul>
        <li><strong>Obvious structural damage:</strong> A "squishy" bag or one with a damaged bottom panel that collapses on itself when open on the shelf (infuriating and inefficient for stowing, awkward to fit on a cart with other bags when full, and can be a genuine injury risk to move when full and heavy).</li>
        <li><strong>Contamination:</strong> Disgusting or contaminated from a leaking package (or worse) and cannot be used for good packages anymore.</li>
        <li><strong>Holes or torn flaps:</strong> Has a hole in the bottom, or a torn top flap that cannot be securely zipped closed, or the flap is completely missing.</li>
      </ul>
      <img src="https://res.cloudinary.com/melthesql/image/upload/cut_flap_bag.jpg" alt="Cut Flap Bag" />

      <p>Sometimes it's less obvious, like a broken zipper or a missing handle that you don't see until you're putting it on the shelf. And sometimes it's been marked as a bad bag by someone else already, but is still in circulation for whatever reason.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/red_tag_bag.jpg" alt="Red Tag Bag" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/v1795141093/bad_bag_written.jpg" alt="Bad Bag Writing Inside" />

      <p>You don't have to pull every bag that isn't perfect. But when you come across one that should not still be in use, or that was already marked as damaged by someone else, isolate it from the good bags so it doesn't continue to be a problem or potentially become a safety hazard.</p>
    </div>
  </details>

  <!-- SECTION 3: TEAM ETIQUETTE -->
  <details class="rts-acc" name="bags-acc">
    <summary>3. Team Etiquette</summary>
    <div class="rts-acc-body">
      <p>RTS functions as a team, or the job doesn't get done. This is not UTR. That culture of sneaking, backstabbing, and competing with each other has no place here. There is no "other team" that is going to come in and finish up if we don't have the aisles bagged and virtually open before UTR needs to start stowing.</p>

      <p><strong>WE DO NOT STEAL FROM EACH OTHER</strong> &ndash; if you need bags, go get some, or ask someone where you might find more. We communicate and share when it makes sense to do so, but otherwise we get our own stuff and leave other people's supplies alone. What someone else obviously set up for themselves already is not fair game for you to run off with the moment they turn their back so they can't do their own work now.</p>

      <p>It is no one's job to clean up after you &ndash; put your empty carts away and clean up your work area as you go. If you bagged half a cluster and your partner is delayed in their half, remember that you two are a team right now &ndash; that "well, I did MY half" attitude isn't the flex you think it is. If you're making excuses to avoid helping while deliberately leaving your partner to do all the bagging themselves on a regular basis, yes we see you&hellip;</p>

      <div class="rts-callout">
        <strong>Launchpad Safety:</strong> Don't be stupid on the launchpad &ndash; there are moving vehicles out there and it's dark.
      </div>

      <p><strong>We do everything as a team:</strong></p>
      <ul>
        <li>If you're walking through the dock and CRETS has empty carts piling up, take one with you and park it on your way.</li>
        <li>If you see the bad bag area a mess and you have time right now, clean it up.</li>
        <li>If you pass by someone inducting in the doorway and it looks like they have carts ready for the dock or Problem Solve, ask if they want you to run one over on your way to wherever you're going.</li>
        <li>If the debrief carts or bag carts are overflowing outside, swap a few out if you can before your next assignment.</li>
        <li>If you see tons of CRETS coming in, grab a cart and help them pull those over.</li>
      </ul>

      <p>We may not always get along, but we are a damn good team, and we see what each other is doing &ndash; we help each other &ndash; we get it done.</p>
    </div>
  </details>

  <!-- SECTION 4: WHY IT'S NOT CALLED "VIRTUALIZE" -->
  <details class="rts-acc" name="bags-acc">
    <summary>4. Stop Calling It "Virtualize" (Seriously.)</summary>
    <div class="rts-acc-body">
      <p><strong>For those who insist on saying "Virtualize" instead:</strong></p>

      <p>In tech and IT, "virtualization" means using specialized software to create a simulation of something that doesn't physically exist, such as a server, an operating system, or a cloud network. It is used for things like running a fake computer inside a real computer, or simulating an entire network on a server.</p>

      <p>For example, you could use software on a Mac that opens a window running a simulated Windows PC so you can use both operating systems on one computer, or play retro video games on your smartphone with an emulator app that tricks your phone into pretending its own hardware is a Game Boy so it runs the game's code, or you could play a high-end game on a cheap tablet because a massive server miles away is virtualizing the actual gaming console and streaming the video to your screen.</p>

      <p>Nobody on a warehouse floor is virtualizing anything with a Zebra scanner. It requires heavy-duty enterprise tools like VMware, Hyper-V, or AWS services that we definitely do not have access to. When you scan a bag to a location, you virtually assign it to that location in the Dolphin system for tracking, but the bag still very much exists in the real world. You have not created a simulated, software-based version of a thing that doesn't physically exist. You have simply opened that physical location for stowing by assigning it a container in the system. It is <strong>"virtually open"</strong>.</p>

      <div class="rts-callout">
        If you somehow had the enterprise software required to virtualize Amazon's warehouse infrastructure on a company device, it would mean you had bypassed corporate network security, installed unauthorized hypervisor software, and were actively spoofing or simulating live logistics data. Announcing over the radio that you just "virtualized" a cluster wouldn't make you sound like a helpful teammate, but rather like you're confessing to a federal computer fraud violation and proud of the Category 1 termination coming your way.
      </div>

      <p>The only things in our workplace that this term actually applies to are virtual AWS servers running the systems and thin clients (virtual desktops) on in-house computers like the HR kiosk, far beyond the scope of the RTS team's equipment and job duties. The only time a virtualized version of our station's bag and aisle layout is created on a server (by an IT team, not a warehouse employee with a Zebra device) is for testing code in the Dolphin app before rolling out new software and updates.</p>

      <p>We know it's common for leadership to make up words for things that make no sense just to sound edgy, but "virtual open" is not one of them. That is the correct term. <em>"Virtualize"</em> is definitely not it. With 1000% certainty, that is NOT what you're doing when you scan the bags to their locations during bag reset.</p>
    </div>
  </details>
</div>`,
  es: `
<div class="rts-acc-wrap">
  <p class="rts-acc-intro">Toca una sección a continuación para expandirla.</p>

  <!-- SECTION 1: VIRTUAL OPEN -->
  <details class="rts-acc" name="bags-acc">
    <summary>1. Apertura Virtual (Virtual Open)</summary>
    <div class="rts-acc-body">
      <div class="rts-acc-path">Stow &rarr; Prepare New Containers &rarr; Bags</div>
      <ul>
        <li>Escanea la bolsa</li>
        <li>Escanea la ubicación del estante</li>
      </ul>

      <p>Abrir virtualmente una bolsa significa asignarle una ubicación en el sistema y, esencialmente, activarla como un contenedor donde se puede estibar. Es un proceso tedioso pero sencillo. Lamentablemente, no hay forma de hacerlo de forma remota ni en bloque, porque cada bolsa es un contenedor separado y cada estante es una ubicación separada.</p>

      <p>Para abrir virtualmente una bolsa, abre <strong>Stow</strong>, toca <strong>"Prepare new containers"</strong> y toca <strong>"Bags"</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Stow Options" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Options" />

      <p>Escanea cualquier código QR de la bolsa (todos son iguales) y luego escanea el código QR de la etiqueta colgante de ubicación o del costado del estante. Mantén la vista en la pantalla mientras escaneas; cambiará entre <em>"scan bag"</em> y <em>"scan location"</em> a medida que avanzas, y emitirá el sonido de error si escaneas lo incorrecto en el orden equivocado.</p>

      <p>El banner verde de éxito que confirma que la bolsa está abierta virtualmente también te da información, por si perdiste la cuenta de qué bolsa (o pasillo) hiciste por última vez. Muestra el color y la ubicación exacta de la última bolsa que abriste.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_virtual_open.jpg" alt="Virtual Open" />

      <p>A veces recibirás un mensaje inesperado al escanear una bolsa. Si una nunca se cerró del último sorteo, o ocurrió algún error o problema que hizo que el sistema piense que los paquetes siguen dentro, verás la <strong>pantalla de depuración (scrub screen)</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag.jpg" alt="Scrub Bag" />

      <p>Si la bolsa está físicamente vacía y de vuelta en circulación, toca <strong>"Scrub empty bag"</strong> y confírmalo en la siguiente pantalla para actualizar el sistema. Continuará con la apertura virtual y te pedirá que escanees la ubicación.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag_confirm.jpg" alt="Scrub Bag - Confirm Bag is Empty" />

      <p>A menudo encontrarás paquetes sueltos todavía dentro de las bolsas. Si tienes acceso a Problem Solve, retrásalos de inmediato para que el manifiesto del conductor no los siga esperando (<strong>Driver Problem &rarr; Missort &rarr; Continue &rarr; Cluster Transfer</strong>). Si ya fue marcado como perdido en el sistema, puedes retrasarlo directamente desde ese aviso cuando lo escanees en Problem Solve; toca <strong>"Delayed at station"</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_missing_package.jpg" alt="Screen - Delay Missing Package" />

      <p>Lleva el paquete a debrief.</p>

      <div class="rts-callout">
        <strong>Bloqueo de Bolsa Dañada:</strong> Una bolsa en mal estado que ya fue procesada como dañada y volvió a circulación no se abrirá virtualmente. Verás una pantalla de error cuando escanees la ubicación. No hay forma de anular esto. Tendrás que reemplazar esa bolsa, incluso si sientes que no está dañada.
      </div>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_bad_bag.jpg" alt="Screen - Bag Cannot Be Used" />

      <p><strong>¿Por qué tenemos que hacerlo?</strong> RTS reinicia el edificio para el próximo sorteo, y una gran parte de eso es dejar los pasillos con bolsas y listos para estibar. Antes de que los paquetes puedan estibarse, el contenedor físico que los va a guardar debe vincularse a una ubicación digital en el sistema Dolphin. El sistema no sabe qué está dónde a menos que se lo digamos. Cada bolsa tiene un número único, y Virtual Open la asigna digitalmente a su estante exacto, representando tanto la ubicación actual de la bolsa como la ruta de entrega asignada a sus paquetes. Esto también significa que la bolsa misma queda vinculada al conductor que entregará su contenido hoy, así que si hay un problema con un conductor y tenemos las bolsas que devolvió, podemos buscarlas fácilmente.</p>
    </div>
  </details>

  <!-- SECTION 2: BAD BAGS -->
  <details class="rts-acc" name="bags-acc">
    <summary>2. Bolsas en Mal Estado (Bad Bags)</summary>
    <div class="rts-acc-body">
      <p>RTS se encarga de las bolsas en mal estado, aislándolas de su uso, procesándolas como dañadas en el sistema y cargándolas en tarimas (pallets) para su eliminación. El <strong>cuadro azul 5S en la esquina junto a la puerta 106</strong> es el área temporal de retención para bolsas malas. Solo tenemos dos carros con señalización oficial, y muchas veces las bolsas malas se acumulan mucho más que eso antes de que tengamos tiempo y personal para procesarlas, así que cualquier carro de bolsas guardado en ese cuadro debe asumirse que también son bolsas malas y no usarse para el reinicio de bolsas.</p>

      <p>Aunque todos entendemos que estamos apurados, distraídos y agotados durante el reinicio de bolsas, es importante poner las cosas donde corresponden y mantener esos carros apilados ordenadamente. Nuestro turno reinicia el edificio para el próximo sorteo de UTR; no dejamos nuestro propio desorden en su camino, y el equipo de RTS se enorgullece de nuestro desempeño y ética de trabajo. Por favor, no seas esa persona.</p>

      <p>En cuanto a decidir qué es una "bolsa mala", hay ciertas cosas comunes que buscar, pero usamos nuestro criterio de un caso a otro. A veces nos faltan bolsas y terminamos usando algunas que de otro modo habríamos retirado. A veces vamos rápido para terminar los pasillos y ni siquiera notamos cierres rotos o agujeros pequeños. A veces debatimos si una bolsa "aplastada" todavía tiene algo de vida útil, o si hoy es el día en que la retiramos.</p>

      <p><strong>Razones comunes para retirar una bolsa:</strong></p>
      <ul>
        <li><strong>Daño estructural obvio:</strong> Una bolsa "aplastada" o una con el panel inferior dañado que colapsa sobre sí misma cuando está abierta en el estante (frustrante e ineficiente para estibar, incómoda de acomodar en un carro con otras bolsas cuando está llena, y puede ser un riesgo real de lesión al moverla cuando está llena y pesada).</li>
        <li><strong>Contaminación:</strong> Asquerosa o contaminada por un paquete que goteaba (o algo peor) y ya no puede usarse para paquetes buenos.</li>
        <li><strong>Agujeros o solapas rasgadas:</strong> Tiene un agujero en el fondo, o una solapa superior rasgada que no puede cerrarse bien con el cierre, o le falta la solapa por completo.</li>
      </ul>
      <img src="https://res.cloudinary.com/melthesql/image/upload/cut_flap_bag.jpg" alt="Cut Flap Bag" />

      <p>A veces es menos obvio, como un cierre roto o una manija faltante que no ves hasta que la estás poniendo en el estante. Y a veces ya fue marcada como bolsa mala por otra persona, pero sigue en circulación por alguna razón.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/red_tag_bag.jpg" alt="Red Tag Bag" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/v1795141093/bad_bag_written.jpg" alt="Bad Bag Writing Inside" />

      <p>No tienes que retirar cada bolsa que no sea perfecta. Pero cuando te encuentres con una que no debería seguir en uso, o que ya fue marcada como dañada por otra persona, aíslala de las bolsas buenas para que no siga siendo un problema ni se convierta potencialmente en un riesgo de seguridad.</p>
    </div>
  </details>

  <!-- SECTION 3: TEAM ETIQUETTE -->
  <details class="rts-acc" name="bags-acc">
    <summary>3. Etiqueta de Equipo (Team Etiquette)</summary>
    <div class="rts-acc-body">
      <p>RTS funciona como equipo, o el trabajo no sale. Esto no es UTR. Esa cultura de andar a escondidas, apuñalar por la espalda y competir entre nosotros no tiene lugar aquí. No hay ningún "otro equipo" que vaya a entrar a terminar si no tenemos los pasillos con bolsas y abiertos virtualmente antes de que UTR necesite empezar a estibar.</p>

      <p><strong>NO NOS ROBAMOS ENTRE NOSOTROS</strong> &ndash; si necesitas bolsas, ve a buscarlas o pregúntale a alguien dónde puedes encontrar más. Nos comunicamos y compartimos cuando tiene sentido hacerlo, pero de lo contrario conseguimos nuestras propias cosas y dejamos en paz los suministros de los demás. Lo que otra persona obviamente ya preparó para sí misma no es presa fácil para que te lo lleves corriendo en cuanto dé la espalda y no pueda hacer su propio trabajo ahora.</p>

      <p>No es trabajo de nadie limpiar detrás de ti &ndash; guarda tus carros vacíos y limpia tu área de trabajo sobre la marcha. Si llenaste la mitad de un clúster y tu compañero está retrasado en su mitad, recuerda que ambos son un equipo en este momento &ndash; esa actitud de "bueno, yo hice MI mitad" no es el logro que crees que es. Si estás poniendo excusas para evitar ayudar mientras dejas deliberadamente que tu compañero haga todo el embolsado solo de forma habitual, sí, te vemos&hellip;</p>

      <div class="rts-callout">
        <strong>Seguridad en el Launchpad:</strong> No hagas tonterías en el launchpad &ndash; hay vehículos en movimiento ahí afuera y está oscuro.
      </div>

      <p><strong>Hacemos todo como equipo:</strong></p>
      <ul>
        <li>Si vas caminando por el muelle (dock) y CRETS tiene carros vacíos acumulándose, llévate uno y estaciónalo en tu camino.</li>
        <li>Si ves que el área de bolsas malas es un desastre y tienes tiempo en este momento, límpiala.</li>
        <li>Si pasas junto a alguien haciendo induct en la puerta y parece que tiene carros listos para el muelle o Problem Solve, pregúntale si quiere que lleves uno de camino a donde vas.</li>
        <li>Si los carros de debrief o de bolsas están desbordados afuera, cambia algunos si puedes antes de tu próxima asignación.</li>
        <li>Si ves que llegan montones de CRETS, toma un carro y ayúdales a jalárlos hacia acá.</li>
      </ul>

      <p>Tal vez no siempre nos llevemos bien, pero somos un muy buen equipo, y vemos lo que hace cada uno &ndash; nos ayudamos &ndash; lo sacamos adelante.</p>
    </div>
  </details>

  <!-- SECTION 4: WHY IT'S NOT CALLED "VIRTUALIZE" -->
  <details class="rts-acc" name="bags-acc">
    <summary>4. Deja de Llamarlo "Virtualizar" (En Serio.)</summary>
    <div class="rts-acc-body">
      <p><strong>Para quienes insisten en decir "Virtualizar" en su lugar:</strong></p>

      <p>En tecnología e informática (IT), "virtualización" significa usar software especializado para crear una simulación de algo que no existe físicamente, como un servidor, un sistema operativo o una red en la nube. Se usa para cosas como ejecutar una computadora falsa dentro de una computadora real, o simular toda una red en un servidor.</p>

      <p>Por ejemplo, podrías usar software en una Mac que abre una ventana ejecutando una PC con Windows simulada para usar ambos sistemas operativos en una sola computadora, o jugar videojuegos retro en tu teléfono inteligente con una aplicación emuladora que engaña a tu teléfono para que finja que su propio hardware es un Game Boy y así ejecute el código del juego, o podrías jugar un juego de alta gama en una tableta barata porque un servidor masivo a kilómetros de distancia está virtualizando la consola real y transmitiendo el video a tu pantalla.</p>

      <p>Nadie en el piso de un almacén está virtualizando nada con un escáner Zebra. Eso requiere herramientas empresariales pesadas como VMware, Hyper-V o servicios de AWS a los que definitivamente no tenemos acceso. Cuando escaneas una bolsa a una ubicación, la asignas virtualmente a esa ubicación en el sistema Dolphin para rastrearla, pero la bolsa sigue existiendo muy realmente en el mundo físico. No has creado una versión simulada basada en software de algo que no existe físicamente. Simplemente has abierto esa ubicación física para estibar asignándole un contenedor en el sistema. Está <strong>"virtualmente abierta" ("virtually open")</strong>.</p>

      <div class="rts-callout">
        Si de alguna manera tuvieras el software empresarial necesario para virtualizar la infraestructura de almacenes de Amazon en un dispositivo de la empresa, significaría que habrías burlado la seguridad de la red corporativa, instalado software hipervisor no autorizado y estarías falsificando o simulando activamente datos logísticos en vivo. Anunciar por radio que acabas de "virtualizar" un clúster no te haría sonar como un compañero útil, sino como si estuvieras confesando un delito federal de fraude informático y orgulloso del despido de Categoría 1 que viene en camino.
      </div>

      <p>Las únicas cosas en nuestro lugar de trabajo a las que realmente se aplica este término son los servidores virtuales de AWS que ejecutan los sistemas y los clientes ligeros (escritorios virtuales) en computadoras internas como el quiosco de Recursos Humanos, muy lejos del alcance del equipo y las funciones del equipo de RTS. La única vez que se crea una versión virtualizada de la distribución de bolsas y pasillos de nuestra estación en un servidor (por un equipo de IT, no por un empleado de almacén con un dispositivo Zebra) es para probar código en la aplicación Dolphin antes de lanzar nuevo software y actualizaciones.</p>

      <p>Sabemos que es común que el liderazgo invente palabras para cosas que no tienen sentido solo para sonar modernos, pero "virtual open" no es una de ellas. Ese es el término correcto. <em>"Virtualizar"</em> definitivamente no lo es. Con un 1000% de certeza, eso NO es lo que estás haciendo cuando escaneas las bolsas en sus ubicaciones durante el reinicio de bolsas.</p>
    </div>
  </details>
</div>`,
  fr: `
<div class="rts-acc-wrap">
  <p class="rts-acc-intro">Appuyez sur une section ci-dessous pour la développer.</p>

  <!-- SECTION 1: VIRTUAL OPEN -->
  <details class="rts-acc" name="bags-acc">
    <summary>1. Ouverture Virtuelle (Virtual Open)</summary>
    <div class="rts-acc-body">
      <div class="rts-acc-path">Stow &rarr; Prepare New Containers &rarr; Bags</div>
      <ul>
        <li>Scanner le sac</li>
        <li>Scanner l'emplacement de l'étagère</li>
      </ul>

      <p>Ouvrir virtuellement un sac signifie lui attribuer un emplacement dans le système et l'activer comme conteneur prêt pour le rangement (stow). C'est un processus fastidieux mais simple. Il n'y a malheureusement aucun moyen de le faire à distance ou en lot, car chaque sac est un conteneur distinct et chaque étagère est un emplacement distinct.</p>

      <p>Pour ouvrir virtuellement un sac, ouvrez <strong>Stow</strong>, appuyez sur <strong>« Prepare new containers »</strong>, puis sur <strong>« Bags »</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Stow Options" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Options" />

      <p>Scannez n'importe quel code QR sur le sac (ils sont tous identiques), puis scannez le code QR sur l'étiquette suspendue ou sur le côté de l'étagère. Gardez un œil sur l'écran pendant que vous scannez ; il alternera entre <em>« scan bag »</em> et <em>« scan location »</em> au fur et à mesure, et émettra un son d'erreur si vous scannez le mauvais élément dans le mauvais ordre.</p>

      <p>La bannière verte de réussite qui confirme que le sac est virtuellement ouvert vous donne également des informations au cas où vous auriez perdu le fil du dernier sac (ou de l'allée) traité. Elle affiche la couleur et l'emplacement exact du dernier sac ouvert.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_virtual_open.jpg" alt="Virtual Open" />

      <p>Parfois, un message inattendu apparaît lorsque vous scannez un sac. Si un sac n'a jamais été fermé lors du tri précédent, ou si une erreur fait croire au système que des colis s'y trouvent encore, vous verrez l'<strong>écran de nettoyage (scrub screen)</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag.jpg" alt="Scrub Bag" />

      <p>Si le sac est physiquement vide et de retour en circulation, appuyez sur <strong>« Scrub empty bag »</strong> et confirmez sur l'écran suivant pour mettre à jour le système. Il poursuivra l'ouverture virtuelle et vous invitera à scanner l'emplacement.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag_confirm.jpg" alt="Scrub Bag - Confirm Bag is Empty" />

      <p>Vous trouverez souvent des colis oubliés encore dans les sacs. Si vous avez accès à Problem Solve, retardez-les immédiatement afin que le manifeste du chauffeur ne les attende plus (<strong>Driver Problem &rarr; Missort &rarr; Continue &rarr; Cluster Transfer</strong>). S'il est déjà marqué comme manquant dans le système, vous pouvez le retarder directement depuis cette invite lorsque vous le scannez dans Problem Solve ; appuyez sur <strong>« Delayed at station »</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_missing_package.jpg" alt="Screen - Delay Missing Package" />

      <p>Apportez le colis au debrief.</p>

      <div class="rts-callout">
        <strong>Verrouillage des Sacs Endommagés :</strong> Un sac défectueux déjà traité comme endommagé et remis en circulation par erreur ne s'ouvrira pas virtuellement. Vous obtiendrez un écran d'erreur lors du scan de l'emplacement. Il n'existe aucun contournement. Vous devrez remplacer ce sac, même s'il ne vous semble pas abîmé.
      </div>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_bad_bag.jpg" alt="Screen - Bag Cannot Be Used" />

      <p><strong>Pourquoi devons-nous le faire ?</strong> RTS réinitialise le bâtiment pour le tri suivant, et une grande partie de ce travail consiste à préparer les allées avec des sacs prêts pour le rangement. Avant de pouvoir ranger des colis, le conteneur physique qui va les contenir doit être relié à un emplacement numérique dans le système Dolphin. Le système ne sait pas ce qui se trouve où tant que nous ne le lui indiquons pas. Chaque sac possède un numéro unique, et l'ouverture virtuelle l'associe numériquement à son étagère exacte, représentant à la fois l'emplacement actuel du sac et la tournée de livraison attribuée à ses colis. Cela signifie également que le sac lui-même est désormais lié au chauffeur qui livrera son contenu aujourd'hui ; ainsi, en cas de problème avec un chauffeur dont nous avons les sacs retournés, nous pouvons facilement les retrouver.</p>
    </div>
  </details>

  <!-- SECTION 2: BAD BAGS -->
  <details class="rts-acc" name="bags-acc">
    <summary>2. Sacs Défectueux (Bad Bags)</summary>
    <div class="rts-acc-body">
      <p>RTS gère les sacs défectueux en les retirant de la circulation, en les enregistrant comme endommagés dans le système et en les chargeant sur des palettes pour élimination. Le <strong>carré bleu 5S dans le coin près de la porte 106</strong> est la zone d'attente temporaire pour les sacs défectueux. Nous n'avons que deux chariots avec une signalisation officielle, et les sacs défectueux s'accumulent souvent bien au-delà avant que nous ayons le temps et le personnel pour les traiter ; tout chariot de sacs placé dans ce carré doit donc être considéré comme contenant des sacs défectueux et ne doit pas être utilisé pour la réinitialisation.</p>

      <p>Bien que nous comprenions tous que nous sommes pressés, distraits et épuisés pendant la réinitialisation des sacs, il est important de ranger les choses à leur place et de garder ces chariots empilés proprement. Notre équipe réinitialise le bâtiment pour le prochain tri UTR ; nous ne laissons pas notre désordre sur leur chemin, et l'équipe RTS est fière de ses performances et de son éthique de travail. Ne soyez pas cette personne.</p>

      <p>Pour décider ce qu'est un « sac défectueux », il existe des signes courants à surveiller, mais nous faisons preuve de discernement au cas par cas. Parfois nous manquons de sacs et utilisons certains que nous aurions autrement retirés. Parfois nous nous dépêchons de finir les allées sans remarquer une fermeture éclair cassée ou de petits trous. Parfois nous débattons pour savoir si un sac « mou » peut encore servir ou s'il faut le retirer aujourd'hui.</p>

      <p><strong>Raisons courantes de retirer un sac :</strong></p>
      <ul>
        <li><strong>Dommage structurel évident :</strong> Un sac « mou » ou dont le panneau inférieur est endommagé et qui s'affaisse sur lui-même lorsqu'il est ouvert sur l'étagère (frustrant et inefficace pour le rangement, difficile à placer sur un chariot avec d'autres sacs une fois plein, et présentant un réel risque de blessure lorsqu'il est plein et lourd).</li>
        <li><strong>Contamination :</strong> Sale ou contaminé par un colis qui a fui (ou pire) et ne pouvant plus servir pour des colis propres.</li>
        <li><strong>Trous ou rabats déchirés :</strong> Présente un trou au fond, un rabat supérieur déchiré qui ne peut pas être fermé correctement avec la fermeture éclair, ou un rabat complètement manquant.</li>
      </ul>
      <img src="https://res.cloudinary.com/melthesql/image/upload/cut_flap_bag.jpg" alt="Cut Flap Bag" />

      <p>Parfois c'est moins évident, comme une fermeture éclair cassée ou une poignée manquante que l'on ne voit qu'en installant le sac sur l'étagère. Et parfois il a déjà été marqué comme défectueux par quelqu'un d'autre, mais reste en circulation pour une raison quelconque.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/red_tag_bag.jpg" alt="Red Tag Bag" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/v1795141093/bad_bag_written.jpg" alt="Bad Bag Writing Inside" />

      <p>Vous n'avez pas besoin de retirer chaque sac qui n'est pas parfait. Mais lorsque vous tombez sur un sac qui ne devrait plus être utilisé, ou qui a déjà été marqué comme endommagé par quelqu'un d'autre, isolez-le des bons sacs afin qu'il ne continue pas à poser problème ou à représenter un danger.</p>
    </div>
  </details>

  <!-- SECTION 3: TEAM ETIQUETTE -->
  <details class="rts-acc" name="bags-acc">
    <summary>3. Éthique d'Équipe (Team Etiquette)</summary>
    <div class="rts-acc-body">
      <p>RTS fonctionne en équipe, sinon le travail n'est pas fait. Nous ne sommes pas sur UTR. Cette culture de magouilles, de coups bas et de compétition entre nous n'a pas sa place ici. Il n'y a aucune « autre équipe » qui viendra terminer à notre place si les allées ne sont pas équipées de sacs et ouvertes virtuellement avant qu'UTR ne doive commencer le rangement (stow).</p>

      <p><strong>NOUS NE NOUS VOLONS PAS ENTRE NOUS</strong> &ndash; si vous avez besoin de sacs, allez en chercher ou demandez à quelqu'un où en trouver d'autres. Nous communiquons et partageons quand cela a du sens, mais sinon nous récupérons notre propre matériel et laissons les fournitures des autres tranquilles. Ce qu'un collègue a manifestement déjà préparé pour lui n'est pas une cible facile à embarquer dès qu'il a le dos tourné pour l'empêcher de faire son propre travail maintenant.</p>

      <p>Ce n'est le rôle de personne de passer derrière vous &ndash; rangez vos chariots vides et nettoyez votre zone de travail au fur et à mesure. Si vous avez mis des sacs sur la moitié d'un îlot (cluster) et que votre binôme a du retard sur l'autre moitié, rappelez-vous que vous formez une équipe en ce moment &ndash; l'attitude « moi, j'ai fait MA moitié » n'est pas le haut fait que vous croyez. Si vous cherchez des excuses pour éviter d'aider tout en laissant délibérément votre binôme faire tout le travail de sacs seul régulièrement, oui, on vous voit&hellip;</p>

      <div class="rts-callout">
        <strong>Sécurité sur le Launchpad :</strong> Ne faites pas n'importe quoi sur le launchpad &ndash; des véhicules circulent là-bas et il fait sombre.
      </div>

      <p><strong>Nous faisons tout en équipe :</strong></p>
      <ul>
        <li>Si vous traversez le quai (dock) et que des chariots vides s'accumulent à CRETS, prenez-en un et rangez-le sur votre passage.</li>
        <li>Si la zone des sacs défectueux est en désordre et que vous avez du temps maintenant, rangez-la.</li>
        <li>Si vous passez devant quelqu'un qui fait de l'induct à l'entrée et qu'il a des chariots prêts pour le quai ou Problem Solve, demandez si vous pouvez en amener un en chemin vers votre destination.</li>
        <li>Si les chariots de debrief ou de sacs débordent à l'extérieur, échangez-en quelques-uns si vous le pouvez avant votre prochaine affectation.</li>
        <li>Si vous voyez arriver plein de CRETS, prenez un chariot et aidez-les à les ramener.</li>
      </ul>

      <p>Nous ne nous entendons pas toujours, mais nous formons une sacrément bonne équipe, et nous voyons ce que chacun fait &ndash; nous nous entraidons &ndash; nous faisons le travail.</p>
    </div>
  </details>

  <!-- SECTION 4: WHY IT'S NOT CALLED "VIRTUALIZE" -->
  <details class="rts-acc" name="bags-acc">
    <summary>4. Arrêtez de Dire « Virtualiser » (Sérieusement.)</summary>
    <div class="rts-acc-body">
      <p><strong>Pour ceux qui insistent pour dire « Virtualiser » à la place :</strong></p>

      <p>En informatique (IT), la « virtualisation » consiste à utiliser un logiciel spécialisé pour créer une simulation de quelque chose qui n'existe pas physiquement, comme un serveur, un système d'exploitation ou un réseau cloud. Cela sert par exemple à faire tourner un ordinateur fictif à l'intérieur d'un vrai ordinateur, ou à simuler un réseau entier sur un serveur.</p>

      <p>Par exemple, vous pouvez utiliser un logiciel sur un Mac qui ouvre une fenêtre exécutant un PC Windows simulé afin d'utiliser les deux systèmes sur un seul ordinateur, ou jouer à des jeux vidéo rétro sur votre smartphone avec une application émulateur qui fait croire à votre téléphone que son matériel est une Game Boy, ou encore jouer à un jeu haut de gamme sur une tablette bon marché parce qu'un serveur massif à des kilomètres virtualise la console et diffuse la vidéo sur votre écran.</p>

      <p>Personne dans un entrepôt ne virtualise quoi que ce soit avec un scanner Zebra. Cela nécessite des outils d'entreprise lourds comme VMware, Hyper-V ou des services AWS auxquels nous n'avons certainement pas accès. Lorsque vous scannez un sac vers un emplacement, vous l'assignez virtuellement à cet emplacement dans le système Dolphin pour le suivi, mais le sac existe bel et bien dans le monde réel. Vous n'avez pas créé une version logicielle simulée d'un objet qui n'existe pas physiquement. Vous avez simplement ouvert cet emplacement physique pour le rangement en lui attribuant un conteneur dans le système. Il est <strong>« virtuellement ouvert » (« virtually open »)</strong>.</p>

      <div class="rts-callout">
        Si vous disposiez d'une manière ou d'une autre du logiciel d'entreprise requis pour virtualiser l'infrastructure d'entrepôt d'Amazon sur un appareil de l'entreprise, cela signifierait que vous avez contourné la sécurité du réseau interne, installé un logiciel hyperviseur non autorisé et falsifié ou simulé activement des données logistiques en direct. Annoncer à la radio que vous venez de « virtualiser » un secteur ne vous ferait pas passer pour un collègue serviable, mais plutôt pour quelqu'un qui avoue une violation fédérale de fraude informatique et se réjouit du licenciement de catégorie 1 qui l'attend.
      </div>

      <p>Les seules choses sur notre lieu de travail auxquelles ce terme s'applique réellement sont les serveurs virtuels AWS qui exécutent les systèmes et les clients légers (bureaux virtuels) sur les ordinateurs internes comme le kiosque RH, bien au-delà de l'équipement et des tâches de l'équipe RTS. Le seul moment où une version virtualisée de la disposition des sacs et des allées de notre station est créée sur un serveur (par une équipe informatique, pas par un employé d'entrepôt avec un terminal Zebra) est pour tester du code dans l'application Dolphin avant le déploiement de nouveaux logiciels et mises à jour.</p>

      <p>Nous savons qu'il est courant que la direction invente des mots absurdes juste pour paraître moderne, mais « virtual open » n'en fait pas partie. C'est le terme exact. <em>« Virtualiser »</em> ne l'est certainement pas. Avec une certitude de 1000 %, ce n'est PAS ce que vous faites lorsque vous scannez les sacs à leurs emplacements pendant la réinitialisation des sacs.</p>
    </div>
  </details>
</div>`,
  ht: `
<div class="rts-acc-wrap">
  <p class="rts-acc-intro">Peze yon seksyon anba a pou louvri li.</p>

  <!-- SECTION 1: VIRTUAL OPEN -->
  <details class="rts-acc" name="bags-acc">
    <summary>1. Virtual Open</summary>
    <div class="rts-acc-body">
      <div class="rts-acc-path">Stow &rarr; Prepare New Containers &rarr; Bags</div>
      <ul>
        <li>Eskane sak la</li>
        <li>Eskane kote li ye sou etajè a</li>
      </ul>

      <p>Virtual open yon sak vle di ba li yon kote nan sistèm nan epi aktive li kòm yon veso ou ka mete pakè ladan l. Se yon pwosesis ki long men ki senp. Malerezman, pa gen okenn fason pou fè li adistans oswa an gwo, paske chak sak se yon veso separe epi chak etajè se yon kote separe.</p>

      <p>Pou fè virtual open pou yon sak, louvri <strong>Stow</strong>, peze <strong>"Prepare new containers"</strong>, epi peze <strong>"Bags"</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Stow Options" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Options" />

      <p>Eskane nenpòt kòd QR ki sou sak la (yo tout menm jan), epi eskane kòd QR ki sou etikèt kote a ki pandye a oswa sou kote etajè a. Kenbe je ou sou ekran an pandan w ap eskane; li pral chanje ant <em>"scan bag"</em> ak <em>"scan location"</em> pandan w ap avanse, epi li pral bay son erè fache a si ou eskane move bagay la nan move lòd.</p>

      <p>Banyè vèt siksè ki konfime sak la virtual open ba ou kèk enfòmasyon tou, nan ka ou ta pèdi kont ki sak (oswa ki ale) ou te fè dènye. Li montre koulè ak kote egzak dènye sak ou te louvri a.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_virtual_open.jpg" alt="Virtual Open" />

      <p>Pafwa w ap jwenn yon mesaj ou pa t atann lè ou eskane yon sak. Si youn pa t janm fèmen nan dènye sort la, oswa gen kèk erè oswa pwoblèm ki te rive ki fè sistèm nan panse pakè yo toujou ladan l, w ap jwenn <strong>ekran netwayaj la (scrub screen)</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag.jpg" alt="Scrub Bag" />

      <p>Si sak la vid fizikman epi li retounen nan sikilasyon, peze <strong>"Scrub empty bag"</strong> epi konfime li sou pwochen ekran an pou mete sistèm nan ajou. Li pral kontinye ak virtual open epi mande w eskane kote a.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag_confirm.jpg" alt="Scrub Bag - Confirm Bag is Empty" />

      <p>Ou pral souvan jwenn pakè ki rete poukont yo toujou nan sak yo. Si ou gen aksè Problem Solve, retade yo imedyatman pou manifès chofè a pa toujou ap tann yo (<strong>Driver Problem &rarr; Missort &rarr; Continue &rarr; Cluster Transfer</strong>). Si li deja make kòm manke nan sistèm nan, ou ka retade li dirèkteman nan mesaj sa a lè ou eskane li nan Problem Solve; peze <strong>"Delayed at station"</strong>.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_missing_package.jpg" alt="Screen - Delay Missing Package" />

      <p>Pote pakè a nan debrief.</p>

      <div class="rts-callout">
        <strong>Blokaj Sak ki Domaje:</strong> Yon move sak ki te deja trete kòm domaje epi ki retounen nan sikilasyon p ap fè virtual open. W ap jwenn yon ekran erè lè ou eskane kote a. Pa gen okenn fason pou pase sou sa. W ap oblije ranplase sak sa a, menm si ou santi li pa domaje.
      </div>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_bad_bag.jpg" alt="Screen - Bag Cannot Be Used" />

      <p><strong>Poukisa nou dwe fè li?</strong> RTS remete bilding nan an plas pou pwochen sort la, epi yon gwo pati nan sa se mete sak nan ale yo epi prepare yo pou stowing. Anvan pakè yo ka estoke, veso fizik ki pral kenbe yo a bezwen konekte ak yon kote dijital nan sistèm Dolphin nan. Sistèm nan pa konnen kisa ki ki kote sof si nou di li. Chak sak gen yon nimewo inik, epi Virtual Open konekte li dijitalman ak etajè egzak li, ki reprezante toude kote sak la ye kounye a ak wout livrezon pakè li yo. Sa vle di tou sak la li menm kounye a konekte ak chofè ki pral livre sa ki ladan l jodi a, kidonk si gen yon pwoblèm ak yon chofè epi nou gen sak li te retounen yo, nou ka chèche yo fasil.</p>
    </div>
  </details>

  <!-- SECTION 2: BAD BAGS -->
  <details class="rts-acc" name="bags-acc">
    <summary>2. Move Sak (Bad Bags)</summary>
    <div class="rts-acc-body">
      <p>RTS okipe move sak yo, izole yo pou yo pa sèvi, trete yo kòm domaje nan sistèm nan, epi chaje yo sou palèt pou jete yo. <strong>Kare ble 5S nan kwen bò pòt 106 la</strong> se zòn tanporè pou kenbe move sak yo. Nou gen sèlman de charyo ak afich ofisyèl, epi anpil fwa move sak yo akimile pi plis pase sa anvan nou gen tan ak anplwaye pou trete yo, kidonk nenpòt charyo sak ki kenbe nan kare sa a ta dwe sipoze kòm move sak tou epi yo pa dwe itilize pou bag reset.</p>

      <p>Malgre nou tout konprann ke n ap kouri, n ap distrè, epi nou fatige pandan bag reset, li enpòtan pou mete bagay yo kote yo dwe ye epi kenbe charyo sa yo anpile pwòp. Shift nou an remete bilding nan an plas pou pwochen sort UTR la; nou pa kite pwòp dezòd pa nou nan chemen yo, epi ekip RTS la fyè de pèfòmans ak etik travay nou. Tanpri pa vin moun sa a.</p>

      <p>Kanta pou deside kisa yon "move sak" ye, gen sèten bagay komen pou gade, men nou sèvi ak jijman nou selon chak ka. Pafwa nou manke sak epi nou fini pa sèvi ak kèk ke nou ta retire nòmalman. Pafwa n ap kouri fini ale yo epi nou pa menm remake zip ki kase oswa ti twou. Pafwa nou diskite si youn ki "mou" toujou gen kèk vi ki rete ladan l, oswa si jodi a se jou pou nou retire li.</p>

      <p><strong>Rezon komen pou retire yon sak:</strong></p>
      <ul>
        <li><strong>Domaj estriktirèl evidan:</strong> Yon sak "mou" oswa youn ki gen yon panèl anba domaje ki tonbe sou tèt li lè li louvri sou etajè a (ki fè w fache epi ki pa efikas pou stowing, ki difisil pou mete sou yon charyo ak lòt sak lè li plen, epi ki ka yon vrè risk blesi pou deplase lè li plen ak lou).</li>
        <li><strong>Kontaminasyon:</strong> Degoutan oswa kontamine ak yon pakè ki t ap koule (oswa pi mal) epi yo pa ka itilize li pou bon pakè ankò.</li>
        <li><strong>Twou oswa rabat chire:</strong> Gen yon twou nan fon an, oswa yon rabat anwo ki chire ki pa ka fèmen byen ak zip la, oswa rabat la manke nèt.</li>
      </ul>
      <img src="https://res.cloudinary.com/melthesql/image/upload/cut_flap_bag.jpg" alt="Cut Flap Bag" />

      <p>Pafwa li mwens evidan, tankou yon zip ki kase oswa yon manch ki manke ke ou pa wè jiskaske w ap mete li sou etajè a. Epi pafwa yon lòt moun te deja make li kòm move sak, men li toujou nan sikilasyon pou kèlkeswa rezon an.</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/red_tag_bag.jpg" alt="Red Tag Bag" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/v1795141093/bad_bag_written.jpg" alt="Bad Bag Writing Inside" />

      <p>Ou pa bezwen retire chak sak ki pa pafè. Men lè ou tonbe sou youn ki pa ta dwe toujou ap sèvi, oswa ke yon lòt moun te deja make kòm domaje, izole li nan bon sak yo pou li pa kontinye poze pwoblèm oswa vin tounen yon danje sekirite.</p>
    </div>
  </details>

  <!-- SECTION 3: TEAM ETIQUETTE -->
  <details class="rts-acc" name="bags-acc">
    <summary>3. Etikèt Ekip la (Team Etiquette)</summary>
    <div class="rts-acc-body">
      <p>RTS travay kòm yon ekip, oswa travay la pa fèt. Sa a pa UTR. Kilti kache, fè tripotay dèyè do, ak fè konpetisyon youn ak lòt sa a pa gen plas li isit la. Pa gen okenn "lòt ekip" ki pral antre vin fini si nou pa gen ale yo ak sak epi virtual open anvan UTR bezwen kòmanse stowing.</p>

      <p><strong>NOU PA VÒLÈ YON LÒT</strong> &ndash; si ou bezwen sak, al chèche kèk, oswa mande yon moun kote ou ka jwenn plis. Nou kominike epi pataje lè sa gen sans, men sinon nou pran pwòp bagay pa nou epi nou kite pwovizyon lòt moun trankil. Sa yon lòt moun deja klèman prepare pou tèt li pa yon bagay pou ou kouri pran kou li vire do l pou l pa ka fè pwòp travay li kounye a.</p>

      <p>Se pa travay pèsonn pou netwaye dèyè ou &ndash; mete charyo vid ou yo nan plas yo epi netwaye zòn travay ou pandan w ap avanse. Si ou mete sak sou mwatye yon klèstè epi patnè ou an an reta sou mwatye pa l la, sonje nou de se yon ekip kounye a &ndash; atitid "bon, mwen fè MWA l la" sa a pa yon gwo bagay jan ou panse a. Si w ap chèche eskiz pou evite ede pandan w ap kite patnè ou a fè tout travay mete sak la poukont li regilyèman, wi nou wè w&hellip;</p>

      <div class="rts-callout">
        <strong>Sekirite sou Launchpad la:</strong> Pa fè bagay estipid sou launchpad la &ndash; gen machin k ap deplase deyò a epi fè nwa.
      </div>

      <p><strong>Nou fè tout bagay kòm yon ekip:</strong></p>
      <ul>
        <li>Si w ap mache nan dock la epi CRETS gen charyo vid k ap anpile, pran youn avèk ou epi pake l sou wout ou.</li>
        <li>Si ou wè zòn move sak la ap degrennen epi ou gen tan kounye a, netwaye l.</li>
        <li>Si ou pase bò kote yon moun k ap fè induct nan papòt la epi li sanble li gen charyo pare pou dock la oswa Problem Solve, mande si li vle ou pouse youn ale sou wout kote w prale a.</li>
        <li>Si charyo debrief yo oswa charyo sak yo ap debòde deyò, chanje kèk si ou kapab anvan pwochen asiyasyon ou.</li>
        <li>Si ou wè anpil CRETS k ap antre, pran yon charyo epi ede yo rale yo vini.</li>
      </ul>

      <p>Nou ka pa toujou antann nou, men nou se yon trè bon ekip, epi nou wè sa chak moun ap fè &ndash; nou ede youn lòt &ndash; nou fè travay la.</p>
    </div>
  </details>

  <!-- SECTION 4: WHY IT'S NOT CALLED "VIRTUALIZE" -->
  <details class="rts-acc" name="bags-acc">
    <summary>4. Sispann Rele Li "Virtualize" (Seryezman.)</summary>
    <div class="rts-acc-body">
      <p><strong>Pou moun ki ensiste pou di "Virtualize" pito:</strong></p>

      <p>Nan teknoloji ak IT, "virtualization" (virtualizasyon) vle di sèvi ak lojisyèl espesyalize pou kreye yon similasyon de yon bagay ki pa egziste fizikman, tankou yon sèvè, yon sistèm operasyon, oswa yon rezo nwaj (cloud). Yo itilize li pou bagay tankou fè yon fo òdinatè mache andedan yon vrè òdinatè, oswa simile tout yon rezo sou yon sèvè.</p>

      <p>Pa egzanp, ou ta ka sèvi ak lojisyèl sou yon Mac ki louvri yon fenèt k ap kouri yon PC Windows simile pou ou ka itilize toude sistèm operasyon yo sou yon sèl òdinatè, oswa jwe jwèt videyo retro sou telefòn entelijan ou ak yon aplikasyon emilatè ki twonpe telefòn ou pou li pretann pwòp pyès ki nan konpitè li se yon Game Boy pou li kouri kòd jwèt la, oswa ou ta ka jwe yon jwèt gwo nivo sou yon tablèt bon mache paske yon gwo sèvè a plizyè kilomèt ap virtualize vrè konsòl jwèt la epi voye videyo a sou ekran ou.</p>

      <p>Pèsonn sou planche yon depo pa ap virtualize anyen ak yon eskanè Zebra. Sa mande zouti antrepriz lou tankou VMware, Hyper-V, oswa sèvis AWS ke nou definitivman pa gen aksè a yo. Lè ou eskane yon sak nan yon kote, ou plase li virtualman nan kote sa a nan sistèm Dolphin nan pou swiv li, men sak la toujou egziste tout bon nan mond reyèl la. Ou pa kreye yon vèsyon simile ki baze sou lojisyèl de yon bagay ki pa egziste fizikman. Ou tou senpleman louvri kote fizik sa a pou stowing lè ou ba li yon veso nan sistèm nan. Li <strong>"virtually open"</strong>.</p>

      <div class="rts-callout">
        Si yon jan kanmenm ou te gen lojisyèl antrepriz ki nesesè pou virtualize enfrastrikti depo Amazon sou yon aparèy konpayi an, sa ta vle di ou te kontoune sekirite rezo antrepriz la, enstale lojisyèl ipèvizè san otorizasyon, epi ou t ap aktivman falsifye oswa simile done lojistik an dirèk. Anonse sou radyo a ke ou fèk "virtualize" yon gwoup pa ta fè w parèt tankou yon koekipye ki ede, men pito tankou w ap konfese yon vyolasyon federal fwod enfòmatik epi ou fyè de revokasyon Kategori 1 k ap vini sou ou.
      </div>

      <p>Sèl bagay nan travay nou kote tèm sa a aktyèlman aplike se sèvè vityèl AWS k ap kouri sistèm yo ak kliyan lejè (biwo vityèl) sou òdinatè entèn tankou kyòs RH la, byen lwen ekipman ak devwa ekip RTS la. Sèl fwa yo kreye yon vèsyon virtualize de plan sak ak ale estasyon nou an sou yon sèvè (pa yon ekip IT, pa pa yon anplwaye depo ak yon aparèy Zebra) se pou teste kòd nan aplikasyon Dolphin nan anvan yo lage nouvo lojisyèl ak mizajou.</p>

      <p>Nou konnen li komen pou lidèchip envante mo pou bagay ki pa fè sans jis pou parèt alamòd, men "virtual open" pa youn ladan yo. Se sa ki tèm kòrèk la. <em>"Virtualize"</em> definitivman pa sa. Avèk 1000% sètitid, se PA sa w ap fè lè ou eskane sak yo nan kote yo pandan bag reset.</p>
    </div>
  </details>
</div>`,
  hi: `
<div class="rts-acc-wrap">
  <p class="rts-acc-intro">इसे खोलने के लिए नीचे किसी अनुभाग पर टैप करें।</p>

  <!-- SECTION 1: VIRTUAL OPEN -->
  <details class="rts-acc" name="bags-acc">
    <summary>1. वर्चुअल ओपन (Virtual Open)</summary>
    <div class="rts-acc-body">
      <div class="rts-acc-path">Stow &rarr; Prepare New Containers &rarr; Bags</div>
      <ul>
        <li>बैग को स्कैन करें</li>
        <li>शेल्फ़ लोकेशन को स्कैन करें</li>
      </ul>

      <p>किसी बैग को वर्चुअली ओपन करने का मतलब है सिस्टम में उसे एक लोकेशन असाइन करना और मूल रूप से उसे स्टो करने योग्य कंटेनर के रूप में सक्रिय करना। यह एक थकाऊ लेकिन सीधा-सादा काम है। दुर्भाग्य से इसे दूर से या एक साथ थोक में करने का कोई तरीका नहीं है, क्योंकि हर बैग एक अलग कंटेनर है और हर शेल्फ़ एक अलग लोकेशन है।</p>

      <p>बैग को वर्चुअली ओपन करने के लिए, <strong>Stow</strong> खोलें, <strong>"Prepare new containers"</strong> पर दबाएँ, और <strong>"Bags"</strong> पर दबाएँ।</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Stow Options" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Options" />

      <p>बैग पर लगे किसी भी QR कोड को स्कैन करें (वे सभी एक जैसे हैं), फिर लटकते हुए लोकेशन टैग या शेल्फ़ के किनारे लगे QR कोड को स्कैन करें। स्कैन करते समय स्क्रीन पर नज़र रखें; जैसे-जैसे आप आगे बढ़ेंगे यह <em>"scan bag"</em> और <em>"scan location"</em> के बीच बदलता रहेगा, और यदि आप गलत क्रम में गलत चीज़ स्कैन करते हैं तो यह तेज़ एरर साउंड देगा।</p>

      <p>हरा सफलता बैनर जो पुष्टि करता है कि बैग वर्चुअली ओपन हो गया है, आपको कुछ जानकारी भी देता है, यदि आप भूल गए हों कि आपने पिछला बैग (या आइल) कौन सा किया था। यह आपके द्वारा खोले गए अंतिम बैग का रंग और सटीक लोकेशन दिखाता है।</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_virtual_open.jpg" alt="Virtual Open" />

      <p>कभी-कभी बैग स्कैन करते समय आपको एक अनपेक्षित संदेश मिलेगा। यदि पिछली सॉर्ट से कोई बैग बंद नहीं किया गया था, या कोई त्रुटि या समस्या हुई जिससे सिस्टम को लगता है कि पैकेज अभी भी उसमें हैं, तो आपको <strong>स्क्रब स्क्रीन (scrub screen)</strong> दिखाई देगी।</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag.jpg" alt="Scrub Bag" />

      <p>यदि बैग भौतिक रूप से खाली है और वापस उपयोग में है, तो सिस्टम को अपडेट करने के लिए <strong>"Scrub empty bag"</strong> पर दबाएँ और अगली स्क्रीन पर इसकी पुष्टि करें। यह वर्चुअल ओपन के साथ आगे बढ़ेगा और आपको लोकेशन स्कैन करने के लिए कहेगा।</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag_confirm.jpg" alt="Scrub Bag - Confirm Bag is Empty" />

      <p>आपको अक्सर बैग में अभी भी भटके हुए पैकेज मिलेंगे। यदि आपके पास Problem Solve एक्सेस है, तो उन्हें तुरंत डिले करें ताकि ड्राइवर का मैनिफेस्ट अभी भी उनकी प्रतीक्षा न करे (<strong>Driver Problem &rarr; Missort &rarr; Continue &rarr; Cluster Transfer</strong>)। यदि सिस्टम में इसे पहले ही मिसिंग के रूप में चिह्नित किया जा चुका है, तो जब आप इसे Problem Solve में स्कैन करते हैं तो आप इसे सीधे उस प्रॉम्प्ट से डिले कर सकते हैं; <strong>"Delayed at station"</strong> पर दबाएँ।</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_missing_package.jpg" alt="Screen - Delay Missing Package" />

      <p>पैकेज को डीब्रीफ में ले जाएँ।</p>

      <div class="rts-callout">
        <strong>क्षतिग्रस्त बैग लॉकआउट:</strong> एक खराब बैग जिसे पहले ही क्षतिग्रस्त के रूप में प्रोसेस किया जा चुका है और वह वापस उपयोग में आ गया है, वर्चुअली ओपन नहीं होगा। जब आप लोकेशन स्कैन करेंगे तो आपको एक एरर स्क्रीन दिखाई देगी। इसके लिए कोई ओवरराइड नहीं है। आपको उस बैग को बदलना ही होगा, भले ही आपको लगे कि वह क्षतिग्रस्त नहीं है।
      </div>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_bad_bag.jpg" alt="Screen - Bag Cannot Be Used" />

      <p><strong>हमें यह क्यों करना पड़ता है?</strong> RTS अगली सॉर्ट के लिए बिल्डिंग को रीसेट करता है, और इसका एक बड़ा हिस्सा आइल में बैग लगाना और उन्हें स्टोइंग के लिए तैयार करना है। पैकेजों को स्टो करने से पहले, उन्हें रखने वाले भौतिक कंटेनर को Dolphin सिस्टम में एक डिजिटल लोकेशन से लिंक करना आवश्यक है। जब तक हम सिस्टम को नहीं बताते, तब तक उसे नहीं पता होता कि क्या कहाँ है। प्रत्येक बैग का एक विशिष्ट नंबर होता है, और वर्चुअल ओपन इसे डिजिटल रूप से इसकी सटीक शेल्फ़ से मैप करता है, जो बैग की वर्तमान लोकेशन और इसके पैकेजों के निर्धारित डिलीवरी रूट दोनों को दर्शाता है। इसका यह भी अर्थ है कि बैग स्वयं अब उस ड्राइवर से जुड़ गया है जो आज इसकी सामग्री डिलीवर करेगा, इसलिए यदि किसी ड्राइवर के साथ कोई समस्या होती है और हमारे पास उनके लौटाए गए बैग हैं, तो हम उन्हें आसानी से ढूँढ सकते हैं।</p>
    </div>
  </details>

  <!-- SECTION 2: BAD BAGS -->
  <details class="rts-acc" name="bags-acc">
    <summary>2. खराब बैग (Bad Bags)</summary>
    <div class="rts-acc-body">
      <p>RTS खराब बैगों को संभालता है, उन्हें उपयोग से अलग करता है, सिस्टम में क्षतिग्रस्त के रूप में प्रोसेस करता है, और निपटान के लिए पैलेट पर लोड करता है। <strong>दरवाज़ा 106 के पास कोने में नीला 5S वर्ग</strong> खराब बैगों के लिए अस्थायी होल्डिंग क्षेत्र है। हमारे पास आधिकारिक साइनएज वाले केवल दो कार्ट हैं, और कई बार हमारे पास उन्हें प्रोसेस करने के लिए समय और स्टाफ होने से पहले ही खराब बैग इससे कहीं अधिक जमा हो जाते हैं, इसलिए उस वर्ग में रखे गए बैगों के किसी भी कार्ट को भी खराब बैग ही माना जाना चाहिए और बैग रीसेट के लिए उपयोग नहीं किया जाना चाहिए।</p>

      <p>यद्यपि हम सभी समझते हैं कि बैग रीसेट के दौरान हम जल्दी में होते हैं, ध्यान भटकता है और थके होते हैं, फिर भी चीज़ों को उनकी सही जगह पर रखना और उन कार्टों को साफ-सुथरे ढंग से रखना महत्वपूर्ण है। हमारी शिफ्ट UTR की अगली सॉर्ट के लिए बिल्डिंग को रीसेट करती है; हम उनके रास्ते में अपनी गंदगी नहीं छोड़ते हैं, और RTS टीम को अपने प्रदर्शन और कार्य नैतिकता पर गर्व है। कृपया ऐसे व्यक्ति न बनें।</p>

      <p>जहाँ तक यह तय करने की बात है कि "खराब बैग" क्या है, ध्यान देने योग्य कुछ सामान्य बातें हैं, लेकिन हम हर मामले के अनुसार अपने विवेक का उपयोग करते हैं। कभी-कभी हमारे पास बैग कम पड़ जाते हैं और हम कुछ ऐसे बैग उपयोग कर लेते हैं जिन्हें हम अन्यथा हटा देते। कभी-कभी हम आइल खत्म करने की जल्दी में होते हैं और टूटी हुई ज़िप या छोटे छेद पर ध्यान भी नहीं देते। कभी-कभी हम बहस करते हैं कि क्या किसी "दबे हुए (squishy)" बैग में अभी भी कुछ जान बाकी है, या आज ही उसे हटाने का दिन है।</p>

      <p><strong>बैग हटाने के सामान्य कारण:</strong></p>
      <ul>
        <li><strong>स्पष्ट संरचनात्मक क्षति:</strong> एक "दबा हुआ (squishy)" बैग या क्षतिग्रस्त निचले पैनल वाला बैग जो शेल्फ़ पर खुला होने पर अपने आप ढह जाता है (स्टोइंग के लिए निराशाजनक और अक्षम, भरे होने पर अन्य बैगों के साथ कार्ट पर फिट करना अजीब, और भरे और भारी होने पर हिलाने में चोट लगने का वास्तविक जोखिम हो सकता है)।</li>
        <li><strong>संदूषण (Contamination):</strong> लीक होने वाले पैकेज (या इससे भी बदतर) से गंदा या दूषित हो गया है और अब अच्छे पैकेजों के लिए उपयोग नहीं किया जा सकता।</li>
        <li><strong>छेद या फटे फ्लैप:</strong> नीचे छेद है, या ऊपर का फ्लैप फटा हुआ है जिसे ज़िप से सुरक्षित रूप से बंद नहीं किया जा सकता, या फ्लैप पूरी तरह से गायब है।</li>
      </ul>
      <img src="https://res.cloudinary.com/melthesql/image/upload/cut_flap_bag.jpg" alt="Cut Flap Bag" />

      <p>कभी-कभी यह कम स्पष्ट होता है, जैसे टूटी हुई ज़िप या गायब हैंडल जिसे आप तब तक नहीं देखते जब तक आप इसे शेल्फ़ पर नहीं रख रहे होते। और कभी-कभी किसी अन्य व्यक्ति द्वारा इसे पहले ही खराब बैग के रूप में चिह्नित किया जा चुका होता है, लेकिन किसी कारण से यह अभी भी उपयोग में होता है।</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/red_tag_bag.jpg" alt="Red Tag Bag" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/v1795141093/bad_bag_written.jpg" alt="Bad Bag Writing Inside" />

      <p>आपको हर उस बैग को हटाने की ज़रूरत नहीं है जो एकदम सही नहीं है। लेकिन जब आपके सामने कोई ऐसा बैग आए जो अब उपयोग में नहीं रहना चाहिए, या जिसे किसी अन्य व्यक्ति द्वारा पहले ही क्षतिग्रस्त चिह्नित किया जा चुका है, तो उसे अच्छे बैगों से अलग कर दें ताकि वह समस्या न बना रहे या संभावित रूप से सुरक्षा खतरा न बन जाए।</p>
    </div>
  </details>

  <!-- SECTION 3: TEAM ETIQUETTE -->
  <details class="rts-acc" name="bags-acc">
    <summary>3. टीम शिष्टाचार (Team Etiquette)</summary>
    <div class="rts-acc-body">
      <p>RTS एक टीम के रूप में काम करता है, वरना काम पूरा नहीं होता। यह UTR नहीं है। चोरी-छिपे काम करने, पीठ पीछे वार करने और एक-दूसरे से प्रतिस्पर्धा करने की संस्कृति की यहाँ कोई जगह नहीं है। यदि UTR के स्टोइंग शुरू करने से पहले हम आइल में बैग लगाकर वर्चुअली ओपन नहीं करते हैं, तो कोई "दूसरी टीम" आकर काम पूरा नहीं करने वाली है।</p>

      <p><strong>हम एक-दूसरे से सामान नहीं चुराते</strong> &ndash; यदि आपको बैग चाहिए, तो जाकर लें, या किसी से पूछें कि और कहाँ मिल सकते हैं। जहाँ ज़रूरत हो वहाँ हम संवाद करते हैं और साझा करते हैं, लेकिन बाकी समय हम अपना सामान खुद लेते हैं और दूसरों की सप्लाई को हाथ नहीं لگاتے। जो सामान किसी और ने स्पष्ट रूप से अपने लिए तैयार रखा है, उसके पीठ फेरते ही उसे उठा ले जाना ठीक नहीं है ताकि वह अपना काम न कर سکے।</p>

      <p>आपके पीछे सफाई करना किसी का काम नहीं है &ndash; अपनी खाली कार्ट्स जगह पर रखें और काम के साथ-साथ अपना एरिया साफ करें। यदि आपने आधा क्लस्टर बैग किया है और आपके साथी को अपने हिस्से में देरी हो रही है, तो याद रखें कि आप दोनों अभी एक टीम हैं &ndash; "मैंने तो अपना आधा कर लिया" वाला रवैया उतना अच्छा नहीं है जितना आप समझते हैं। यदि आप मदद से बचने के बहाने बनाते हैं और जानबूझकर अपने साथी को नियमित रूप से अकेले सारा बैगिंग करने के लिए छोड़ देते हैं, तो हाँ, हम आपको देख रहे हैं&hellip;</p>

      <div class="rts-callout">
        <strong>लॉन्चपैड सुरक्षा:</strong> लॉन्चपैड पर लापरवाही न करें &ndash; वहाँ वाहन चलते रहते हैं और अंधेरा भी होता है।
      </div>

      <p><strong>हम सब कुछ एक टीम के रूप में करते हैं:</strong></p>
      <ul>
        <li>यदि आप डॉक (dock) से गुजर रहे हैं और CRETS में खाली कार्ट्स जमा हो रही हैं, तो जाते-जाते एक कार्ट लें और उसे पार्क कर दें।</li>
        <li>यदि आपको खराब बैग वाला एरिया गंदा दिखे और अभी आपके पास समय हो, तो उसे साफ करें।</li>
        <li>यदि आप दरवाज़े पर इंडक्ट (induct) कर रहे किसी व्यक्ति के पास से गुजरते हैं और लगता है कि उनके पास डॉक या Problem Solve के लिए तैयार कार्ट्स हैं, तो पूछें कि क्या वे चाहते हैं कि आप अपने راستے में एक कार्ट पहुँचा दें।</li>
        <li>यदि बाहर डीब्रीफ कार्ट्स या बैग कार्ट्स ओवरफ्लो हो रहे हैं, तो अपने अगले काम से पहले हो सके तो कुछ बदल दें।</li>
        <li>यदि आप देखें कि बहुत सारे CRETS आ रहे हैं, तो एक कार्ट लें और उन्हें खींचकर लाने में मदद करें।</li>
      </ul>

      <p>हो सकता है कि हमारी हमेशा न बने, लेकिन हम एक बेहतरीन टीम हैं, और हम देखते हैं कि एक-दूसरे क्या कर रहे हैं &ndash; हम एक-दूसरे की मदद करते हैं &ndash; हम काम पूरा करते हैं।</p>
    </div>
  </details>

  <!-- SECTION 4: WHY IT'S NOT CALLED "VIRTUALIZE" -->
  <details class="rts-acc" name="bags-acc">
    <summary>4. इसे "वर्चुअलाइज़ (Virtualize)" कहना बंद करें (सच में।)</summary>
    <div class="rts-acc-body">
      <p><strong>उन लोगों के लिए जो इसके बजाय "Virtualize" कहने पर ज़ोर देते हैं:</strong></p>

      <p>टेक और IT में, "वर्चुअलाइजेशन" का अर्थ है किसी ऐसी चीज़ का सिमुलेशन बनाने के लिए विशेष सॉफ़्टवेयर का उपयोग करना है जो भौतिक रूप से मौजूद नहीं है, जैसे कि सर्वर, ऑपरेटिंग सिस्टम या क्लाउड नेटवर्क। इसका उपयोग असली कंप्यूटर के अंदर नकली कंप्यूटर चलाने, या सर्वर पर पूरे नेटवर्क का सिमुलेशन करने जैसी चीज़ों के लिए किया जाता है।</p>

      <p>उदाहरण के लिए, आप Mac पर ऐसे सॉफ़्टवेयर का उपयोग कर सकते हैं जो एक विंडो खोलता है जिसमें सिम्युलेटेड Windows PC चलता है ताकि आप एक ही कंप्यूटर पर दोनों ऑपरेटिंग सिस्टम का उपयोग कर सकें, या अपने स्मार्टफोन पर एक एमुलेटर ऐप के साथ रेट्रो वीडियो गेम खेल सकें जो आपके फोन को यह दिखावा करने के लिए चकमा देता है कि उसका अपना हार्डवेयर Game Boy है ताकि वह गेम का कोड चला सके, या आप एक सस्ते टैबलेट पर हाई-एंड गेम खेल सकते हैं क्योंकि मीलों दूर एक विशाल सर्वर वास्तविक गेमिंग कंसोल को वर्चुअलाइज़ कर रहा है और वीडियो को आपकी स्क्रीन पर स्ट्रीम कर रहा है।</p>

      <p>वेयरहाउस फ्लोर पर कोई भी Zebra स्कैनर से किसी चीज़ को वर्चुअलाइज़ नहीं कर रहा है। इसके लिए VMware, Hyper-V, या AWS सेवाओं जैसे भारी-भरकम एंटरप्राइज़ टूल्स की आवश्यकता होती है जिनकी हमारे पास निश्चित रूप से पहुँच नहीं है। जब आप किसी बैग को किसी लोकेशन पर स्कैन करते हैं, तो आप ट्रैकिंग के लिए Dolphin सिस्टम में उसे उस लोकेशन पर वर्चुअली असाइन करते हैं, लेकिन बैग वास्तविक दुनिया में पूरी तरह मौजूद रहता है। आपने किसी ऐसी चीज़ का सिम्युलेटेड, सॉफ़्टवेयर-आधारित संस्करण नहीं बनाया है जो भौतिक रूप से मौजूद नहीं है। आपने सिस्टम में एक कंटेनर असाइन करके स्टोइंग के लिए बस उस भौतिक लोकेशन को खोला है। यह <strong>"वर्चुअली ओपन" ("virtually open")</strong> है।</p>

      <div class="rts-callout">
        यदि आपके पास किसी तरह कंपनी के डिवाइस पर Amazon के वेयरहाउस इंफ्रास्ट्रक्चर को वर्चुअलाइज़ करने के लिए आवश्यक एंटरप्राइज़ सॉफ़्टवेयर होता, तो इसका मतलब यह होता कि आपने कॉर्पोरेट नेटवर्क सुरक्षा को बायपास किया है, अनधिकृत हाइपरवाइज़र सॉफ़्टवेयर इंस्टॉल किया है, और सक्रिय रूप से लाइव लॉजिस्टिक्स डेटा की स्पूफिंग या सिमुलेशन कर रहे हैं। रेडियो पर यह घोषणा करना कि आपने अभी-अभी एक क्लस्टर को "वर्चुअलाइज़" किया है, आपको एक मददगार साथी जैसा नहीं दिखाएगा, बल्कि ऐसा लगेगा जैसे आप संघीय कंप्यूटर धोखाधड़ी के उल्लंघन को कबूल कर रहे हैं और अपनी ओर आ रही श्रेणी 1 की बर्खास्तगी (Category 1 termination) پر गर्व कर रहे हैं।
      </div>

      <p>हमारे कार्यस्थल में केवल वे ही चीज़ें जिन पर यह शब्द वास्तव में लागू होता है, वे हैं सिस्टम चलाने वाले वर्चुअल AWS सर्वर और HR कियोस्क जैसे इन-हाउस कंप्यूटरों पर थिन क्लाइंट (वर्चुअल डेस्कटॉप), जो RTS टीम के उपकरणों और कार्य कर्तव्यों के दायरे से बहुत बाहर हैं। केवल एक ही बार हमारे स्टेशन के बैग और आइल लेआउट का एक वर्चुअलाइज़्ड संस्करण सर्वर पर (एक IT टीम द्वारा, न कि Zebra डिवाइस वाले वेयरहाउस कर्मचारी द्वारा) बनाया जाता है, जब नए सॉफ़्टवेयर और अपडेट रोल आउट करने से पहले Dolphin ऐप में कोड का परीक्षण करना होता है।</p>

      <p>हम जानते हैं कि लीडरशिप के लिए उन चीज़ों के लिए शब्द गढ़ना आम बात है जिनका कोई मतलब नहीं होता बस आधुनिक लगने के लिए, लेकिन "virtual open" उनमें से एक नहीं है। यही सही शब्द है। <em>"Virtualize"</em> निश्चित रूप से नहीं है। 1000% निश्चितता के साथ, बैग रीसेट के दौरान जब आप बैगों को उनकी लोकेशन पर स्कैन करते हैं तो आप यह नहीं कर रहे होते हैं।</p>
    </div>
  </details>
</div>`,
  ur: `
<div class="rts-acc-wrap" dir="rtl">
  <p class="rts-acc-intro">اسے کھولنے کے لیے نیچے کسی حصے پر ٹیپ کریں۔</p>

  <!-- SECTION 1: VIRTUAL OPEN -->
  <details class="rts-acc" name="bags-acc">
    <summary>1. ورچوئل اوپن (Virtual Open)</summary>
    <div class="rts-acc-body">
      <div class="rts-acc-path" dir="ltr">Stow &rarr; Prepare New Containers &rarr; Bags</div>
      <ul>
        <li>بیگ کو اسکین کریں</li>
        <li>شیلف لوکیشن کو اسکین کریں</li>
      </ul>

      <p>کسی بیگ کو ورچوئلی اوپن کرنے کا مطلب سسٹم میں اسے ایک لوکیشن تفویض کرنا اور بنیادی طور پر اسے اسٹو کرنے کے قابل کنٹینر کے طور پر فعال کرنا ہے۔ یہ ایک تھکا دینے والا لیکن سیدھا سادہ عمل ہے۔ بدقسمتی سے اسے دور سے یا ایک ساتھ تھوک میں کرنے کا کوئی طریقہ نہیں ہے، کیونکہ ہر بیگ ایک الگ کنٹینر ہے اور ہر شیلف ایک الگ لوکیشن ہے۔</p>

      <p>بیگ کو ورچوئلی اوپن کرنے کے لیے، <strong>Stow</strong> کھولیں، <strong>"Prepare new containers"</strong> پر دبائیں، اور <strong>"Bags"</strong> پر دبائیں۔</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Stow Options" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Options" />

      <p>بیگ پر موجود کسی بھی QR کوڈ کو اسکین کریں (وہ سب ایک جیسے ہیں)، پھر لٹکتے ہوئے لوکیشن ٹیگ یا شیلف کے کنارے موجود QR کوڈ کو اسکین کریں۔ اسکین کرتے وقت اسکرین پر نظر رکھیں؛ جیسے جیسے آپ آگے بڑھیں گے یہ <em>"scan bag"</em> اور <em>"scan location"</em> کے درمیان بدلتا رہے گا، اور اگر آپ غلط ترتیب میں غلط چیز اسکین کرتے ہیں تو یہ تیز ایرر ساؤنڈ دے گا۔</p>

      <p>سبز کامیابی بینر جو تصدیق کرتا ہے کہ بیگ ورچوئلی اوپن ہو گیا ہے، آپ کو کچھ معلومات بھی دیتا ہے، اگر آپ بھول گئے ہوں کہ آپ نے آخری بیگ (یا آئل) کون سا کیا تھا۔ یہ آپ کے کھولے گئے آخری بیگ کا رنگ اور درست لوکیشن دکھاتا ہے۔</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_virtual_open.jpg" alt="Virtual Open" />

      <p>بعض اوقات بیگ اسکین کرتے وقت آپ کو ایک غیر متوقع پیغام ملے گا۔ اگر پچھلی سورٹ سے کوئی بیگ بند نہیں کیا گیا تھا، یا کوئی خرابی یا مسئلہ پیش آیا جس کی وجہ سے سسٹم سمجھتا ہے کہ پیکجز ابھی بھی اس میں ہیں، تو آپ کو <strong>اسکرب اسکرین (scrub screen)</strong> نظر آئے گی۔</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag.jpg" alt="Scrub Bag" />

      <p>اگر بیگ جسمانی طور پر خالی ہے اور دوبارہ استعمال میں ہے، تو سسٹم کو اپ ڈیٹ کرنے کے لیے <strong>"Scrub empty bag"</strong> پر دبائیں اور اگلی اسکرین پر اس کی تصدیق کریں۔ یہ ورچوئل اوپن کے ساتھ آگے بڑھے گا اور آپ کو لوکیشن اسکین کرنے کے لیے کہے گا۔</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_scrub_bag_confirm.jpg" alt="Scrub Bag - Confirm Bag is Empty" />

      <p>آپ کو اکثر بیگوں میں ابھی بھی بھٹکے ہوئے پیکجز ملیں گے۔ اگر آپ کے پاس Problem Solve رسائی ہے، تو انہیں فوری طور پر ڈیلے کریں تاکہ ڈرائیور کا مینی فیسٹ ابھی بھی ان کا انتظار نہ کرے (<strong>Driver Problem &rarr; Missort &rarr; Continue &rarr; Cluster Transfer</strong>)۔ اگر سسٹم میں اسے پہلے ہی مسنگ کے طور پر نشان زد کیا جا چکا ہے، تو جب آپ اسے Problem Solve میں اسکین کرتے ہیں تو آپ اسے براہ راست اس پرامپٹ سے ڈیلے کر سکتے ہیں؛ <strong>"Delayed at station"</strong> پر دبائیں۔</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_missing_package.jpg" alt="Screen - Delay Missing Package" />

      <p>پیکج کو ڈی بریف میں لے جائیں۔</p>

      <div class="rts-callout">
        <strong>خراب بیگ لاک آؤٹ:</strong> ایک خراب بیگ جسے پہلے ہی خراب کے طور پر پراسیس کیا جا چکا ہے اور وہ دوبارہ استعمال میں آ گیا ہے، ورچوئلی اوپن نہیں ہوگا۔ جب آپ لوکیشن اسکین کریں گے تو آپ کو ایک ایرر اسکرین نظر آئے گی۔ اس کے لیے کوئی اوور رائیڈ نہیں ہے۔ آپ کو اس بیگ کو تبدیل کرنا ہی ہوگا، چاہے آپ کو لگے کہ وہ خراب نہیں ہے۔
      </div>
      <img src="https://res.cloudinary.com/melthesql/image/upload/screen_bad_bag.jpg" alt="Screen - Bag Cannot Be Used" />

      <p><strong>ہمیں یہ کیوں کرنا پڑتا ہے؟</strong> RTS اگلی سورٹ کے لیے بلڈنگ کو ری سیٹ کرتا ہے، اور اس کا ایک بڑا حصہ آئل میں بیگ لگانا اور انہیں اسٹوئنگ کے لیے تیار کرنا ہے۔ پیکجوں کو اسٹو کرنے سے پہلے، انہیں رکھنے والے جسمانی کنٹینر کو Dolphin سسٹم میں ایک ڈیجیٹل لوکیشن سے جوڑنا ضروری ہے۔ جب تک ہم سسٹم کو نہیں بتاتے، اسے نہیں معلوم ہوتا کہ کیا کہاں ہے۔ ہر بیگ کا ایک منفرد نمبر ہوتا ہے، اور ورچوئل اوپن اسے ڈیجیٹل طور پر اس کی درست شیلف سے میپ کرتا ہے، جو بیگ کی موجودہ لوکیشن اور اس کے پیکجوں کے مقررہ ڈیلیوری روٹ دونوں کی نمائندگی کرتا ہے۔ اس کا یہ بھی مطلب ہے کہ بیگ خود اب اس ڈرائیور سے جڑ گیا ہے جو آج اس کا سامان ڈیلیور کرے گا، لہذا اگر کسی ڈرائیور کے ساتھ کوئی مسئلہ ہو اور ہمارے پاس ان کے واپس کیے گئے بیگ ہوں، تو ہم انہیں آسانی سے تلاش کر سکتے ہیں۔</p>
    </div>
  </details>

  <!-- SECTION 2: BAD BAGS -->
  <details class="rts-acc" name="bags-acc">
    <summary>2. خراب بیگ (Bad Bags)</summary>
    <div class="rts-acc-body">
      <p>RTS خراب بیگوں کو سنبھالتا ہے، انہیں استعمال سے الگ کرتا ہے، سسٹم میں خراب کے طور پر پراسیس کرتا ہے، اور ٹھکانے لگانے کے لیے پیلیٹس پر لوڈ کرتا ہے۔ <strong>دروازہ 106 کے پاس کونے میں نیلا 5S مربع</strong> خراب بیگوں کے لیے عارضی ہولڈنگ ایریا ہے۔ ہمارے پاس سرکاری سائن ایج والی صرف دو کارٹس ہیں، اور کئی بار ہمارے پاس انہیں پراسیس کرنے کے لیے وقت اور عملہ ہونے سے پہلے ہی خراب بیگ اس سے کہیں زیادہ جمع ہو جاتے ہیں، اس لیے اس مربع میں رکھے گئے بیگوں کی کسی بھی کارٹ کو بھی خراب بیگ ہی سمجھا جانا چاہیے اور بیگ ری سیٹ کے لیے استعمال نہیں کیا جانا چاہیے۔</p>

      <p>اگرچہ ہم سب سمجھتے ہیں کہ بیگ ری سیٹ کے دوران ہم جلدی میں ہوتے ہیں، دھیان بھٹکتا ہے اور تھکے ہوتے ہیں، پھر بھی چیزوں کو ان کی صحیح جگہ پر رکھنا اور ان کارٹس کو صاف ستھرے طریقے سے رکھنا اہم ہے۔ ہماری شفٹ UTR کی اگلی سورٹ کے لیے بلڈنگ کو ری سیٹ کرتی ہے؛ ہم ان کے راستے میں اپنی گندگی نہیں چھوڑتے، اور RTS ٹیم کو اپنی کارکردگی اور کام کی اخلاقیات پر فخر ہے۔ براہ کرم ایسے شخص نہ بنیں۔</p>

      <p>جہاں تک یہ طے کرنے کی بات ہے کہ "خراب بیگ" کیا ہے، دیکھنے کے لیے کچھ عام چیزیں ہیں، لیکن ہم ہر معاملے کے مطابق اپنی صوابدید استعمال کرتے ہیں۔ بعض اوقات ہمارے پاس بیگ کم پڑ جاتے ہیں اور ہم کچھ ایسے بیگ استعمال کر لیتے ہیں جنہیں ہم بصورت دیگر نکال دیتے۔ بعض اوقات ہم آئل ختم کرنے کی جلدی میں ہوتے ہیں اور ٹوٹی ہوئی زپ یا چھوٹے سوراخوں پر دھیان بھی نہیں دیتے۔ بعض اوقات ہم بحث کرتے ہیں کہ آیا کسی "دبے ہوئے (squishy)" بیگ میں ابھی بھی کچھ جان باقی ہے، یا آج ہی اسے نکالنے کا دن ہے۔</p>

      <p><strong>بیگ نکالنے کی عام وجوہات:</strong></p>
      <ul>
        <li><strong>واضح ساختی نقصان:</strong> ایک "دبا ہوا (squishy)" بیگ یا خراب نچلے پینل والا بیگ جو شیلف پر کھلا ہونے پر خود ہی ڈھے جاتا ہے (اسٹوئنگ کے لیے مایوس کن اور غیر مؤثر، بھرے ہونے پر دوسرے بیگوں کے ساتھ کارٹ پر فٹ کرنا عجیب، اور بھرے اور بھاری ہونے پر ہلانے میں چوٹ لگنے کا حقیقی خطرہ ہو سکتا ہے)۔</li>
        <li><strong>آلودگی (Contamination):</strong> لیک ہونے والے پیکج (یا اس سے بھی بدتر) سے گندا یا آلودہ ہو گیا ہے اور اب اچھے پیکجوں کے لیے استعمال نہیں کیا جا سکتا۔</li>
        <li><strong>سوراخ یا پھٹے ہوئے فلیپ:</strong> نیچے سوراخ ہے، یا اوپر کا فلیپ پھٹا ہوا ہے جسے زپ سے محفوظ طریقے سے بند نہیں کیا جا سکتا، یا فلیپ مکمل طور پر غائب ہے۔</li>
      </ul>
      <img src="https://res.cloudinary.com/melthesql/image/upload/cut_flap_bag.jpg" alt="Cut Flap Bag" />

      <p>بعض اوقات یہ کم واضح ہوتا ہے، جیسے ٹوٹی ہوئی زپ یا غائب ہینڈل جسے آپ اس وقت تک نہیں دیکھتے جب تک آپ اسے شیلف پر نہیں رکھ رہے ہوتے۔ اور بعض اوقات کسی اور شخص کی طرف سے اسے پہلے ہی خراب بیگ کے طور پر نشان زد کیا جا چکا ہوتا ہے، لیکن کسی وجہ سے یہ ابھی بھی استعمال میں ہوتا ہے۔</p>
      <img src="https://res.cloudinary.com/melthesql/image/upload/red_tag_bag.jpg" alt="Red Tag Bag" />
      <img src="https://res.cloudinary.com/melthesql/image/upload/v1795141093/bad_bag_written.jpg" alt="Bad Bag Writing Inside" />

      <p>آپ کو ہر اس بیگ کو نکالنے کی ضرورت نہیں ہے جو بالکل پرفیکٹ نہیں ہے۔ لیکن جب آپ کے سامنے کوئی ایسا بیگ آئے جو اب استعمال میں نہیں رہنا چاہیے، یا جسے کسی اور شخص کی طرف سے پہلے ہی خراب نشان زد کیا جا چکا ہے، تو اسے اچھے بیگوں سے الگ کر دیں تاکہ وہ مسئلہ نہ بنا رہے یا ممکنہ طور پر حفاظتی خطرہ نہ بن جائے۔</p>
    </div>
  </details>

  <!-- SECTION 3: TEAM ETIQUETTE -->
  <details class="rts-acc" name="bags-acc">
    <summary>3. ٹیم آداب (Team Etiquette)</summary>
    <div class="rts-acc-body">
      <p>RTS ایک ٹیم کے طور پر کام کرتا ہے، ورنہ کام مکمل نہیں ہوتا۔ یہ UTR نہیں ہے۔ چھپ کر کام کرنے، پیٹھ پیچھے وار کرنے اور ایک دوسرے سے مقابلہ کرنے کے کلچر کی یہاں کوئی جگہ نہیں ہے۔ اگر UTR کے اسٹوئنگ شروع کرنے سے پہلے ہم آئل میں بیگز لگا کر ورچوئلی اوپن نہیں کرتے، تو کوئی "دوسری ٹیم" آ کر کام مکمل نہیں کرنے والی۔</p>

      <p><strong>ہم ایک دوسرے سے سامان نہیں چراتے</strong> &ndash; اگر آپ کو بیگز چاہئیں، تو جا کر لیں، یا کسی سے پوچھیں کہ مزید کہاں مل سکتے ہیں۔ جہاں مناسب ہو ہم بات چیت کرتے اور شیئر کرتے ہیں، لیکن بصورت دیگر ہم اپنا سامان خود لیتے ہیں اور دوسروں کی سپلائی کو ہاتھ نہیں لگاتے۔ جو چیز کسی اور نے واضح طور پر اپنے لیے تیار رکھی ہے، اس کے مڑتے ہی اسے اٹھا کر بھاگ جانا درست نہیں تاکہ وہ اپنا کام نہ کر سکے۔</p>

      <p>آپ کے پیچھے صفائی کرنا کسی کی ذمہ داری نہیں &ndash; اپنی خالی کارٹس واپس رکھیں اور ساتھ ساتھ اپنا کام کا علاقہ صاف کریں۔ اگر آپ نے آدھا کلسٹر بیگ کیا اور آپ کا ساتھی اپنے حصے میں تاخیر کا شکار ہے، تو یاد رکھیں کہ آپ دونوں اس وقت ایک ٹیم ہیں &ndash; "میں نے تو اپنا آدھا کر لیا" والا رویہ اتنا بڑا کارنامہ نہیں جتنا آپ سمجھتے ہیں۔ اگر آپ مدد سے بچنے کے بہانے بناتے ہیں اور جان بوجھ کر اپنے ساتھی کو باقاعدگی سے اکیلے ساری بیگنگ کرنے کے لیے چھوڑ دیتے ہیں، تو ہاں، ہم آپ کو دیکھ رہے ہیں&hellip;</p>

      <div class="rts-callout">
        <strong>لانچ پیڈ سیفٹی:</strong> لانچ پیڈ پر لاپرواہی نہ کریں &ndash; وہاں گاڑیاں چلتی رہتی ہیں اور اندھیرا بھی ہوتا ہے۔
      </div>

      <p><strong>ہم ہر کام ایک ٹیم کے طور پر کرتے ہیں:</strong></p>
      <ul>
        <li>اگر آپ ڈاک (dock) سے گزر رہے ہیں اور CRETS میں خالی کارٹس جمع ہو رہی ہیں، تو جاتے ہوئے ایک کارٹ لیں اور اپنے راستے میں پارک کر دیں۔</li>
        <li>اگر آپ دیکھیں کہ خراب بیگز والا علاقہ گندا ہے اور ابھی آپ کے پاس وقت ہے، تو اسے صاف کریں۔</li>
        <li>اگر آپ دروازے پر انڈکٹ (induct) کر رہے کسی شخص کے پاس سے گزرتے ہیں اور لگتا ہے کہ ان کے پاس ڈاک یا Problem Solve کے لیے کارٹس تیار ہیں، تو پوچھیں کہ کیا وہ چاہتے ہیں کہ آپ اپنے راستے میں ایک کارٹ پہنچا دیں۔</li>
        <li>اگر باہر ڈی بریف کارٹس یا بیگ کارٹس بھر کر باہر نکل رہی ہیں، تو اپنے اگلے کام سے پہلے ہو سکے تو چند تبدیل کر دیں۔</li>
        <li>اگر آپ دیکھیں کہ بہت سارے CRETS آ رہے ہیں، تو ایک کارٹ लें اور انہیں کھینچ کر لانے میں مدد کریں۔</li>
      </ul>

      <p>ہو سکتا ہے ہم ہمیشہ متفق نہ ہوں، لیکن ہم ایک بہترین ٹیم ہیں، اور ہم دیکھتے ہیں کہ ہر کوئی کیا کر رہا ہے &ndash; ہم ایک دوسرے کی مدد کرتے ہیں &ndash; ہم کام کر دکھاتے ہیں۔</p>
    </div>
  </details>

  <!-- SECTION 4: WHY IT'S NOT CALLED "VIRTUALIZE" -->
  <details class="rts-acc" name="bags-acc">
    <summary>4. اسے "ورچوئلائز (Virtualize)" کہنا بند کریں (سنجیدگی سے۔)</summary>
    <div class="rts-acc-body">
      <p><strong>ان لوگوں کے لیے جو اس کے بجائے "Virtualize" کہنے پر اصرار کرتے ہیں:</strong></p>

      <p>ٹیک اور IT میں، "ورچوئلائزیشن" کا مطلب کسی ایسی چیز کا سیمولیشن بنانے کے لیے خصوصی سافٹ ویئر کا استعمال کرنا ہے جو جسمانی طور پر موجود نہیں ہے، جیسے کہ سرور، آپریٹنگ سسٹم، یا کلاؤڈ نیٹ ورک۔ اس کا استعمال اصلی کمپیوٹر کے اندر نقلی کمپیوٹر چلانے، یا سرور پر پورے نیٹ ورک کا سیمولیشن کرنے جیسی چیزوں کے لیے کیا جاتا ہے۔</p>

      <p>مثال کے طور پر، آپ Mac پر ایسا سافٹ ویئر استعمال کر سکتے ہیں جو ایک ونڈو کھولتا ہے جس میں سیمولیٹڈ Windows PC چلتا ہے تاکہ آپ ایک ہی کمپیوٹر پر دونوں آپریٹنگ سسٹمز استعمال کر سکیں، یا اپنے اسمارٹ فون پر ایک ایمولیٹر ایپ کے ساتھ ریٹرو ویڈیو گیمز کھیل سکیں جو آپ کے فون کو یہ دکھاوا کرنے پر مجبور کرتی ہے کہ اس کا اپنا ہارڈ ویئر Game Boy ہے تاکہ وہ گیم کا کوڈ چلا سکے، یا آپ ایک سستے ٹیبلیٹ پر ہائی اینڈ گیم کھیل سکتے ہیں کیونکہ میلوں دور ایک بڑا سرور اصل گیمنگ کنسول کو ورچوئلائز کر رہا ہے اور ویڈیو کو آپ کی اسکرین پر اسٹریم کر رہا ہے۔</p>

      <p>ویئر ہاؤس فلور پر کوئی بھی Zebra اسکینر سے کسی چیز کو ورچوئلائز نہیں کر رہا ہے۔ اس کے لیے VMware، Hyper-V، یا AWS سروسز جیسے بھاری انٹرپرائز ٹولز کی ضرورت ہوتی ہے جن تک ہمیں یقینی طور پر رسائی حاصل نہیں ہے۔ جب آپ کسی بیگ کو کسی لوکیشن پر اسکین کرتے ہیں، تو آپ ٹریکنگ کے لیے Dolphin سسٹم میں اسے اس لوکیشن پر ورچوئلی تفویض کرتے ہیں، لیکن بیگ حقیقی دنیا میں پوری طرح موجود رہتا ہے۔ آپ نے کسی ایسی چیز کا سیمولیٹڈ، سافٹ ویئر پر مبنی ورژن نہیں بنایا ہے جو جسمانی طور پر موجود نہیں ہے۔ آپ نے سسٹم میں ایک کنٹینر تفویض کر کے اسٹوئنگ کے لیے بس اس جسمانی لوکیشن کو کھولا ہے۔ یہ <strong>"ورچوئلی اوپن" ("virtually open")</strong> ہے۔</p>

      <div class="rts-callout">
        اگر آپ کے پاس کسی طرح کمپنی کے ڈیوائس پر Amazon کے ویئر ہاؤس انفراسٹرکچر کو ورچوئلائز کرنے کے لیے درکار انٹرپرائز سافٹ ویئر ہوتا، تو اس کا مطلب یہ ہوتا کہ آپ نے کارپوریٹ نیٹ ورک سیکیورٹی کو بائی پاس کیا ہے، غیر مجاز ہائپر وائزر سافٹ ویئر انسٹال کیا ہے، اور فعال طور پر لائیو لاجسٹکس ڈیٹا کی سپوفنگ یا سیمولیشن کر رہے ہیں۔ ریڈیو پر یہ اعلان کرنا کہ آپ نے ابھی ایک کلسٹر کو "ورچوئلائز" کیا ہے، آپ کو ایک مددگار ساتھی جیسا نہیں دکھائے گا، بلکہ ایسا لگے گا جیسے آپ وفاقی کمپیوٹر فراڈ کی خلاف ورزی کا اعتراف کر رہے ہیں اور اپنی طرف آنے والی کیٹیگری 1 برطرفی (Category 1 termination) پر فخر کر رہے ہیں۔
      </div>

      <p>ہمارے کام کی جگہ میں صرف وہی چیزیں جن پر یہ اصطلاح واقعی لاگو ہوتی ہے، وہ سسٹم چلانے والے ورچوئل AWS سرورز اور HR کیوسک جیسے ان ہاؤس کمپیوٹرز پر تھن کلائنٹس (ورچوئل ڈیسک ٹاپس) ہیں، جو RTS ٹیم کے آلات اور کام کے فرائض کے دائرے سے بہت باہر ہیں۔ صرف ایک ہی بار ہمارے اسٹیشن کے بیگ اور آئل لے آؤٹ کا ایک ورچوئلائزڈ ورژن سرور پر (ایک IT ٹیم کی طرف سے، نہ کہ Zebra ڈیوائس والے ویئر ہاؤس ملازم کی طرف سے) بنایا جاتا ہے، جب نئے سافٹ ویئر اور اپ ڈیٹس رول آؤٹ کرنے سے پہلے Dolphin ایپ میں کوڈ کی جانچ کرنی ہوتی ہے۔</p>

      <p>ہم جانتے ہیں کہ لیڈرشپ کے لیے ان چیزوں کے لیے الفاظ گھڑنا عام بات ہے جن کا کوئی مطلب نہیں ہوتا صرف جدید لگنے کے لیے، لیکن "virtual open" ان میں سے ایک نہیں ہے۔ یہی درست اصطلاح ہے۔ <em>"Virtualize"</em> یقینی طور پر نہیں ہے۔ 1000% یقین کے ساتھ، بیگ ری سیٹ کے دوران جب آپ بیگوں کو ان کی لوکیشن پر اسکین کرتے ہیں تو آپ یہ نہیں کر رہے ہوتے ہیں۔</p>
    </div>
  </details>
</div>`,
};

export function getBagResetGuideHtml(lang: LangCode): string {
  return `${BAG_RESET_STYLES}${CONTENT_BY_LANG[lang] || CONTENT_BY_LANG.en}`;
}