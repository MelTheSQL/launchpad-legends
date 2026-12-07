import type { LangCode } from '../types/app';

const CRETS_STYLES = `<style>
  .crets-acc-wrap {
    font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    color: #ffffff;
    padding: 4px 2px 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .crets-acc-intro {
    font-size: 13px;
    color: #aaaaaa;
    margin: 0 0 2px;
    line-height: 1.45;
  }
  details.crets-acc {
    background-color: #121212;
    border: 1px solid #333333;
    border-left: 5px solid #ccff00;
    border-radius: 8px;
    overflow: hidden;
  }
  details.crets-acc[open] {
    border-color: #ccff00;
  }
  details.crets-acc summary {
    list-style: none;
    cursor: pointer;
    padding: 13px 14px;
    font-weight: 700;
    font-size: 14.5px;
    color: #ccff00;
    letter-spacing: 0.4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    user-select: none;
    -webkit-user-select: none;
  }
  details.crets-acc summary::-webkit-details-marker {
    display: none;
  }
  details.crets-acc summary::after {
    content: '+';
    font-size: 18px;
    font-weight: 700;
    color: #ff6b00;
  }
  details.crets-acc[open] summary::after {
    content: '-';
  }
  .crets-acc-body {
    padding: 12px 14px 16px;
    border-top: 1px solid #2a2a2a;
    font-size: 0.9rem;
    line-height: 1.5;
    color: #e4e4e7;
  }
  .crets-img-box {
    background-color: #000000;
    border: 1px solid #333333;
    border-radius: 6px;
    padding: 4px;
    text-align: center;
    margin: 8px 0 12px;
  }
  .crets-img-box img {
    display: block;
    width: auto;
    max-width: 100%;
    max-height: 240px;
    height: auto;
    border-radius: 4px;
    margin: 0 auto;
  }
  .crets-step-row {
    display: flex;
    margin-bottom: 14px;
    font-size: 0.9rem;
    line-height: 1.45;
  }
  .crets-step-num {
    background-color: #ccff00;
    color: #000000;
    font-weight: bold;
    border-radius: 50%;
    min-width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 10px;
    font-size: 0.8rem;
    flex-shrink: 0;
  }
</style>`;

const CRETS_CONTENT_BY_LANG: Record<LangCode, string> = {
  en: `
<div class="crets-acc-wrap">
  <p class="crets-acc-intro">Tap a section below to expand it.</p>

  <!-- SECTION 1: CRETS EXPLAINED -->
  <details class="crets-acc" name="crets-acc">
    <summary>1. CRETS Explained</summary>
    <div class="crets-acc-body">

      <!-- What They Are -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">What They Are</div>
        <div style="padding-left: 8px; border-left: 2px solid #ff6b00;">
          <div style="margin-bottom: 6px;">&bull; Items returned by customers that our site serves as sort of a HUB for processing</div>
          <div>&bull; They commonly come from <span style="color: #ccff00;">Whole Foods</span> (labeled Hardlines, Softlines, and DTD), <span style="color: #ccff00;">Staples</span> (labeled A and B), or customer pickups by our own drivers <span style="color: #ff6b00;">(purple labels)</span></div>
        </div>
      </div>

      <!-- Categories -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Categories</div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Hardlines <span style="color: #aaaaaa; font-weight: normal;">- hard goods, durables, and non-apparel items</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">Includes things like electronics, small appliances, kitchenware, sports equipment, toys, and home décor</div>
        </div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Softlines <span style="color: #aaaaaa; font-weight: normal;">- soft goods, apparel, and textiles</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">Includes things like clothing, shoes, bedding, towels, and coats</div>
        </div>

        <div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00;">&bull; DTD <span style="color: #aaaaaa; font-weight: normal;">- Destroy to Dispose, or Damage to Destroy</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;"><span style="color: #ff6b00; font-weight: bold;">Items that cannot be legally or safely resold, salvaged, or liquidated.</span> Includes things like HAZMAT, broken glass, leaking liquids, heavily contaminated items, and specific items with strict vendor agreements that require immediate disposal</div>
        </div>
      </div>

      <!-- What's the Point? -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px;">
        <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">What’s the Point?</div>
        <div style="font-size: 0.85rem; color: #aaaaaa;">
          After we send them off, Hardlines and Softlines will be unpacked, inspected, sorted, and assigned LPNs, then resold, liquidated, or disposed of. DTD will be trashed, recycled, or destroyed, and supposedly never goes back into buyable inventory. 😩
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 2: STOWING AND STAGING -->
  <details class="crets-acc" name="crets-acc">
    <summary>2. Stowing &amp; Staging</summary>
    <div class="crets-acc-body">

      <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 16px; font-size: 0.9rem;">
        <span style="color: #ff6b00; font-weight: bold;">Pro Tip:</span> First, make sure all packages are inducted under <span style="color: #ccff00; font-weight: bold;">URL1</span> (they won’t stow if they’re not).
      </div>

      <!-- Step 1 -->
      <div class="crets-step-row">
        <div class="crets-step-num">1</div>
        <div>
          <strong>Open a New Container:</strong> Open <em>Stow</em> on the device <span style="color: #ccff00;">&rarr;</span> Hit “Manage stow area” <span style="color: #ccff00;">&rarr;</span> Hit “Prepare new containers” <span style="color: #ccff00;">&rarr;</span> Hit “Pallets”.
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Pallet Options" /></div>
        </div>
      </div>

      <!-- Step 2 -->
      <div class="crets-step-row">
        <div class="crets-step-num">2</div>
        <div>
          <strong>Scan Location:</strong> Scan the QR code for the location you intend to work (<span style="color: #ccff00; font-weight: bold;">RTFC_SORTABLE</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_NONSORT</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_SOFTLINE</span>, or <span style="color: #ccff00; font-weight: bold;">RTFC_DTD</span>).
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; A green success banner will appear to confirm that the location is open.</div>
        </div>
      </div>

      <!-- Step 3 -->
      <div class="crets-step-row">
        <div class="crets-step-num">3</div>
        <div>
          <strong>Stow Packages:</strong> Go to “Stow packages” and scan each label, then the location until you have them all.
          <div style="color: #ff6b00; font-size: 0.85rem; margin-top: 3px;">&bull; <em>If any refuse to stow, they usually just need to be inducted again - otherwise, check it in Problem Solve.</em></div>
        </div>
      </div>

      <!-- Step 4 -->
      <div class="crets-step-row">
        <div class="crets-step-num">4</div>
        <div>
          <strong>Close Container:</strong> Go back to “Manage stow area” <span style="color: #ccff00;">&rarr;</span> Hit “Close containers” <span style="color: #ccff00;">&rarr;</span> Scan the pallet location (QR code for the stow location).
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; A success banner will confirm that the location is closed.</div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Close Container Options" /></div>
        </div>
      </div>

      <!-- Step 5 -->
      <div class="crets-step-row">
        <div class="crets-step-num">5</div>
        <div>
          <strong>Continue to Stage:</strong> Click on “Continue to Stage” and scan the location again.
          <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed rgba(255, 107, 0, 0.4); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">
            ⚡ <strong>This part is moody and may give you an error:</strong><br>
            &bull; Usually you just need to scan it again.<br>
            &bull; If it’s really not working, back out of everything and verify in Settings that your Bluetooth is enabled.<br>
            &bull; If you backed out and need to get back in, or it just won’t work, don’t panic. You can also go back to the main device screen and hit Stage at this point in the process. Go to “Stage any container”.
          </div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" /></div>
        </div>
      </div>

      <!-- Step 6 -->
      <div class="crets-step-row" style="margin-bottom: 0;">
        <div class="crets-step-num">6</div>
        <div>
          <strong>Print Labels:</strong> Follow what the screen is asking you – scan the pallet/stow location when it tells you to.
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 4px; padding-left: 8px; border-left: 2px solid #ccff00;">
            &bull; It will ask you to connect a printer if you are not already connected to one.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_printer.jpg" alt="Connect Printer" /></div>

            &bull; Two identical labels will print.<br>
            &bull; Scan one of the labels when prompted.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_label.jpg" alt="Scan Label" /></div>

            &bull; Scan the staging location QR code when prompted.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage.jpg" alt="Scan Staging Location" /></div>

            &bull; <span style="color: #ff6b00;">If the staging location is a dock door (like DD 210), it will ask for confirmation that you are moving the pallet to a trailer &rarr; Hit “Yes”.</span>
            <div class="crets-img-box" style="margin-bottom: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_trailer.jpg" alt="Move to Trailer" /></div>
          </div>
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 3: PRO TIPS -->
  <details class="crets-acc" name="crets-acc">
    <summary>3. Pro Tips</summary>
    <div class="crets-acc-body">

      <!-- Tip 1: Carts vs Pallets -->
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">Avoid opening a location if you're not sure you're going to use it:</strong> An empty container will not close, and leaving it open after shift end causes issues. If you do open a location by mistake, or that you end up not stowing anything to, you will have to scrub it in order to close it. The Scrub option should be in the same list as Prepare new containers and Close containers. If it's not there for you, have a PA or manager do it on their device.
      </div>
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">If It Won't Let You Open The Location:</strong> Try to stow something and see what it does (if the location is already open, it gives that vague error when you try to open it). If the location is definitely not open, check that you finished staging the previous pallet/cart. Most of the time, it's one or the other.
      </div>

      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        ⚠️ <strong style="color: #ffffff;">Using Carts:</strong> Company policy states that the blue Go Carts are not allowed to be used for CRETS, but consistent pallet shortages and leadership’s own “encouragement” to use the carts make cooperation difficult. The carts are easier anyway, so for now the best advice is to cooperate with the rule when they enforce it, and otherwise use what you prefer or what is most available when you're working CRETS.
      </div>

      <!-- Tip 2: Pallet Capacity Rule -->
      <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.3); padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        📦 <strong style="color: #ccff00;">Pallet Capacity:</strong> For pallets, the rule is no more than 16 total pieces per pallet, regardless of the size or type of packages. So plan accordingly if you also have some small boxes or jiffies in the mix.
      </div>

      <!-- Tip 3: Cart Capacity Rule -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🛒 <strong style="color: #ccff00;">Cart Capacity:</strong> For the blue Go Carts, you will rarely fit 16 pieces, unless you’re stowing a lot of purple labels. The issue is more about box size and organization. As a rule, nothing should be sticking up over the top of the cart, and it should be stacked neatly inside so the doors close securely and it is not a falling safety hazard for the next person to open.
      </div>

      <!-- Tip 4: Fixing Mistakes -->
      <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">
        🔄 <strong style="color: #ff6b00;">Re-Staging:</strong> If a pallet or cart is staged to the wrong location by mistake or needs to be moved, open Stage on the device, scan one of the labels, and scan the new staging location. It’s usually as simple as that, as long as the trailer was not closed in the meantime (locks the pallet’s location).
      </div>

    </div>
  </details>
</div>`,
  es: `
<div class="crets-acc-wrap">
  <p class="crets-acc-intro">Toca una sección a continuación para expandirla.</p>

  <!-- SECTION 1: CRETS EXPLAINED -->
  <details class="crets-acc" name="crets-acc">
    <summary>1. CRETS Explicado</summary>
    <div class="crets-acc-body">

      <!-- What They Are -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">Qué Son</div>
        <div style="padding-left: 8px; border-left: 2px solid #ff6b00;">
          <div style="margin-bottom: 6px;">&bull; Artículos devueltos por clientes para los cuales nuestra estación funciona como una especie de CENTRO (HUB) de procesamiento</div>
          <div>&bull; Comúnmente provienen de <span style="color: #ccff00;">Whole Foods</span> (etiquetados como Hardlines, Softlines y DTD), <span style="color: #ccff00;">Staples</span> (etiquetados como A y B), o recolecciones de clientes hechas por nuestros propios conductores <span style="color: #ff6b00;">(etiquetas moradas)</span></div>
        </div>
      </div>

      <!-- Categories -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Categorías</div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Hardlines <span style="color: #aaaaaa; font-weight: normal;">- artículos rígidos, duraderos y productos que no son ropa</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">Incluye cosas como electrónicos, pequeños electrodomésticos, artículos de cocina, equipo deportivo, juguetes y decoración del hogar</div>
        </div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Softlines <span style="color: #aaaaaa; font-weight: normal;">- artículos blandos, ropa y textiles</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">Incluye cosas como ropa, zapatos, ropa de cama, toallas y abrigos</div>
        </div>

        <div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00;">&bull; DTD <span style="color: #aaaaaa; font-weight: normal;">- Destroy to Dispose (Destruir para Desechar) o Damage to Destroy (Dañado para Destruir)</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;"><span style="color: #ff6b00; font-weight: bold;">Artículos que no pueden revenderse, rescatarse ni liquidarse de forma legal o segura.</span> Incluye cosas como materiales peligrosos (HAZMAT), vidrio roto, líquidos con fugas, artículos muy contaminados y artículos específicos con acuerdos estrictos de proveedores que requieren eliminación inmediata</div>
        </div>
      </div>

      <!-- What's the Point? -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px;">
        <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">¿Cuál es el Objetivo?</div>
        <div style="font-size: 0.85rem; color: #aaaaaa;">
          Después de que los enviamos, Hardlines y Softlines se desempacan, inspeccionan, clasifican y se les asignan etiquetas LPN, para luego revenderse, liquidarse o desecharse. DTD se tira a la basura, se recicla o se destruye, y supuestamente nunca vuelve al inventario disponible para la venta. 😩
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 2: STOWING AND STAGING -->
  <details class="crets-acc" name="crets-acc">
    <summary>2. Estibar y Preparar (Stowing &amp; Staging)</summary>
    <div class="crets-acc-body">

      <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 16px; font-size: 0.9rem;">
        <span style="color: #ff6b00; font-weight: bold;">Consejo Pro:</span> Primero, asegúrate de que todos los paquetes estén inducidos bajo <span style="color: #ccff00; font-weight: bold;">URL1</span> (no se estibarán si no lo están).
      </div>

      <!-- Step 1 -->
      <div class="crets-step-row">
        <div class="crets-step-num">1</div>
        <div>
          <strong>Abrir un Contenedor Nuevo:</strong> Abre <em>Stow</em> en el dispositivo <span style="color: #ccff00;">&rarr;</span> Toca “Manage stow area” <span style="color: #ccff00;">&rarr;</span> Toca “Prepare new containers” <span style="color: #ccff00;">&rarr;</span> Toca “Pallets”.
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Pallet Options" /></div>
        </div>
      </div>

      <!-- Step 2 -->
      <div class="crets-step-row">
        <div class="crets-step-num">2</div>
        <div>
          <strong>Escanear Ubicación:</strong> Escanea el código QR de la ubicación en la que vas a trabajar (<span style="color: #ccff00; font-weight: bold;">RTFC_SORTABLE</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_NONSORT</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_SOFTLINE</span> o <span style="color: #ccff00; font-weight: bold;">RTFC_DTD</span>).
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; Aparecerá un banner verde de éxito para confirmar que la ubicación está abierta.</div>
        </div>
      </div>

      <!-- Step 3 -->
      <div class="crets-step-row">
        <div class="crets-step-num">3</div>
        <div>
          <strong>Estibar Paquetes:</strong> Ve a “Stow packages” y escanea cada etiqueta, y luego la ubicación hasta terminar con todos.
          <div style="color: #ff6b00; font-size: 0.85rem; margin-top: 3px;">&bull; <em>Si alguno se niega a estibarse, normalmente solo necesita volver a inducirse; de lo contrario, revísalo en Problem Solve.</em></div>
        </div>
      </div>

      <!-- Step 4 -->
      <div class="crets-step-row">
        <div class="crets-step-num">4</div>
        <div>
          <strong>Cerrar Contenedor:</strong> Regresa a “Manage stow area” <span style="color: #ccff00;">&rarr;</span> Toca “Close containers” <span style="color: #ccff00;">&rarr;</span> Escanea la ubicación de la tarima (código QR de la ubicación de estiba).
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; Un banner de éxito confirmará que la ubicación está cerrada.</div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Close Container Options" /></div>
        </div>
      </div>

      <!-- Step 5 -->
      <div class="crets-step-row">
        <div class="crets-step-num">5</div>
        <div>
          <strong>Continuar a Stage:</strong> Haz clic en “Continue to Stage” y vuelve a escanear la ubicación.
          <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed rgba(255, 107, 0, 0.4); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">
            ⚡ <strong>Esta parte es caprichosa y puede darte un error:</strong><br>
            &bull; Por lo general, solo necesitas volver a escanearla.<br>
            &bull; Si realmente no funciona, sal de todo y verifica en Configuración (Settings) que tu Bluetooth esté activado.<br>
            &bull; Si saliste y necesitas volver a entrar, o simplemente no funciona, no entres en pánico. También puedes volver a la pantalla principal del dispositivo y tocar Stage en este punto del proceso. Ve a “Stage any container”.
          </div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" /></div>
        </div>
      </div>

      <!-- Step 6 -->
      <div class="crets-step-row" style="margin-bottom: 0;">
        <div class="crets-step-num">6</div>
        <div>
          <strong>Imprimir Etiquetas:</strong> Sigue lo que te pide la pantalla: escanea la ubicación de la tarima/estiba cuando te lo indique.
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 4px; padding-left: 8px; border-left: 2px solid #ccff00;">
            &bull; Te pedirá conectar una impresora si aún no estás conectado a una.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_printer.jpg" alt="Connect Printer" /></div>

            &bull; Se imprimirán dos etiquetas idénticas.<br>
            &bull; Escanea una de las etiquetas cuando se te solicite.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_label.jpg" alt="Scan Label" /></div>

            &bull; Escanea el código QR de la ubicación de staging cuando se te solicite.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage.jpg" alt="Scan Staging Location" /></div>

            &bull; <span style="color: #ff6b00;">Si la ubicación de staging es una puerta de muelle (como DD 210), te pedirá confirmación de que estás moviendo la tarima a un tráiler &rarr; Toca “Yes”.</span>
            <div class="crets-img-box" style="margin-bottom: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_trailer.jpg" alt="Move to Trailer" /></div>
          </div>
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 3: PRO TIPS -->
  <details class="crets-acc" name="crets-acc">
    <summary>3. Consejos Pro</summary>
    <div class="crets-acc-body">

      <!-- Tip 1: Carts vs Pallets -->
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">Evita abrir una ubicación si no estás seguro de que la vas a usar:</strong> Un contenedor vacío no se cerrará, y dejarlo abierto después del final del turno causa problemas. Si abres una ubicación por error, o terminas sin estibar nada en ella, tendrás que depurarla (scrub) para cerrarla. La opción Scrub debería estar en la misma lista que Prepare new containers y Close containers. Si no te aparece, pídele a un PA o gerente que lo haga en su dispositivo.
      </div>
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">Si No Te Deja Abrir La Ubicación:</strong> Intenta estibar algo y mira qué hace (si la ubicación ya está abierta, da ese error vago cuando intentas abrirla). Si definitivamente no está abierta, verifica que hayas terminado de hacer staging a la tarima o carro anterior. La mayoría de las veces, es una cosa o la otra.
      </div>

      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        ⚠️ <strong style="color: #ffffff;">Uso de Carros:</strong> La política de la empresa establece que no está permitido usar los carros azules Go Carts para CRETS, pero la escasez constante de tarimas y el propio “estímulo” del liderazgo para usar los carros dificultan cumplirla. De todos modos los carros son más fáciles, así que por ahora el mejor consejo es cooperar con la regla cuando la hagan cumplir, y de lo contrario usar lo que prefieras o lo que esté más disponible cuando trabajes en CRETS.
      </div>

      <!-- Tip 2: Pallet Capacity Rule -->
      <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.3); padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        📦 <strong style="color: #ccff00;">Capacidad de Tarima:</strong> Para las tarimas (pallets), la regla es no más de 16 piezas en total por tarima, sin importar el tamaño o tipo de paquetes. Así que planifica bien si también tienes cajas pequeñas o sobres acolchados (jiffies) en la mezcla.
      </div>

      <!-- Tip 3: Cart Capacity Rule -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🛒 <strong style="color: #ccff00;">Capacidad de Carro:</strong> En los carros azules Go Carts rara vez cabrán 16 piezas, a menos que estés estibando muchas etiquetas moradas. El problema tiene más que ver con el tamaño de las cajas y la organización. Como regla general, nada debe sobresalir por encima del carro, y debe apilarse ordenadamente adentro para que las puertas cierren bien y no sea un peligro de caída para la siguiente persona que lo abra.
      </div>

      <!-- Tip 4: Fixing Mistakes -->
      <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">
        🔄 <strong style="color: #ff6b00;">Re-Staging:</strong> Si una tarima o carro se asignó por error a la ubicación de staging equivocada o necesita moverse, abre Stage en el dispositivo, escanea una de las etiquetas y escanea la nueva ubicación de staging. Suele ser así de simple, siempre que el tráiler no se haya cerrado mientras tanto (lo que bloquea la ubicación de la tarima).
      </div>

    </div>
  </details>
</div>`,
  fr: `
<div class="crets-acc-wrap">
  <p class="crets-acc-intro">Appuyez sur une section ci-dessous pour la développer.</p>

  <!-- SECTION 1: CRETS EXPLAINED -->
  <details class="crets-acc" name="crets-acc">
    <summary>1. CRETS Expliqué</summary>
    <div class="crets-acc-body">

      <!-- What They Are -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">Ce Que C'est</div>
        <div style="padding-left: 8px; border-left: 2px solid #ff6b00;">
          <div style="margin-bottom: 6px;">&bull; Articles retournés par les clients pour lesquels notre site sert en quelque sorte de HUB de traitement</div>
          <div>&bull; Ils proviennent généralement de <span style="color: #ccff00;">Whole Foods</span> (étiquetés Hardlines, Softlines et DTD), <span style="color: #ccff00;">Staples</span> (étiquetés A et B), ou des collectes clients effectuées par nos propres chauffeurs <span style="color: #ff6b00;">(étiquettes violettes)</span></div>
        </div>
      </div>

      <!-- Categories -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Catégories</div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Hardlines <span style="color: #aaaaaa; font-weight: normal;">- articles rigides, biens durables et produits hors habillement</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">Comprend l'électronique, le petit électroménager, les ustensiles de cuisine, les équipements sportifs, les jouets et la décoration</div>
        </div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Softlines <span style="color: #aaaaaa; font-weight: normal;">- articles souples, vêtements et textiles</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">Comprend les vêtements, chaussures, literie, serviettes et manteaux</div>
        </div>

        <div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00;">&bull; DTD <span style="color: #aaaaaa; font-weight: normal;">- Destroy to Dispose, ou Damage to Destroy</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;"><span style="color: #ff6b00; font-weight: bold;">Articles qui ne peuvent pas être revendus, récupérés ou liquidés légalement ou en toute sécurité.</span> Comprend les matières dangereuses (HAZMAT), le verre brisé, les fuites de liquides, les articles fortement contaminés et certains articles soumis à des accords fournisseurs stricts exigeant une destruction immédiate</div>
        </div>
      </div>

      <!-- What's the Point? -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px;">
        <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">À Quoi Ça Sert ?</div>
        <div style="font-size: 0.85rem; color: #aaaaaa;">
          Une fois expédiés, les articles Hardlines et Softlines sont déballés, inspectés, triés et reçoivent des étiquettes LPN, puis sont revendus, liquidés ou éliminés. Les articles DTD sont jetés, recyclés ou détruits, et ne retournent censément jamais dans l'inventaire vendable. 😩
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 2: STOWING AND STAGING -->
  <details class="crets-acc" name="crets-acc">
    <summary>2. Rangement et Staging (Stowing &amp; Staging)</summary>
    <div class="crets-acc-body">

      <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 16px; font-size: 0.9rem;">
        <span style="color: #ff6b00; font-weight: bold;">Conseil Pro :</span> Assurez-vous d'abord que tous les colis sont induits sous <span style="color: #ccff00; font-weight: bold;">URL1</span> (ils ne se rangeront pas sinon).
      </div>

      <!-- Step 1 -->
      <div class="crets-step-row">
        <div class="crets-step-num">1</div>
        <div>
          <strong>Ouvrir un Nouveau Conteneur :</strong> Ouvrez <em>Stow</em> sur l'appareil <span style="color: #ccff00;">&rarr;</span> Appuyez sur « Manage stow area » <span style="color: #ccff00;">&rarr;</span> Appuyez sur « Prepare new containers » <span style="color: #ccff00;">&rarr;</span> Appuyez sur « Pallets ».
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Pallet Options" /></div>
        </div>
      </div>

      <!-- Step 2 -->
      <div class="crets-step-row">
        <div class="crets-step-num">2</div>
        <div>
          <strong>Scanner l'Emplacement :</strong> Scannez le code QR de l'emplacement sur lequel vous allez travailler (<span style="color: #ccff00; font-weight: bold;">RTFC_SORTABLE</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_NONSORT</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_SOFTLINE</span> ou <span style="color: #ccff00; font-weight: bold;">RTFC_DTD</span>).
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; Une bannière verte de réussite confirmera que l'emplacement est ouvert.</div>
        </div>
      </div>

      <!-- Step 3 -->
      <div class="crets-step-row">
        <div class="crets-step-num">3</div>
        <div>
          <strong>Ranger les Colis :</strong> Allez dans « Stow packages » et scannez chaque étiquette, puis l'emplacement jusqu'à tous les traiter.
          <div style="color: #ff6b00; font-size: 0.85rem; margin-top: 3px;">&bull; <em>Si certains refusent d'être rangés, il suffit généralement de les induire à nouveau ; sinon, vérifiez-les dans Problem Solve.</em></div>
        </div>
      </div>

      <!-- Step 4 -->
      <div class="crets-step-row">
        <div class="crets-step-num">4</div>
        <div>
          <strong>Fermer le Conteneur :</strong> Retournez dans « Manage stow area » <span style="color: #ccff00;">&rarr;</span> Appuyez sur « Close containers » <span style="color: #ccff00;">&rarr;</span> Scannez l'emplacement de la palette (code QR de l'emplacement de rangement).
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; Une bannière de réussite confirmera que l'emplacement est fermé.</div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Close Container Options" /></div>
        </div>
      </div>

      <!-- Step 5 -->
      <div class="crets-step-row">
        <div class="crets-step-num">5</div>
        <div>
          <strong>Continuer vers Stage :</strong> Cliquez sur « Continue to Stage » et scannez à nouveau l'emplacement.
          <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed rgba(255, 107, 0, 0.4); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">
            ⚡ <strong>Cette étape est capricieuse et peut afficher une erreur :</strong><br>
            &bull; En général, il suffit de rescanner.<br>
            &bull; Si cela ne fonctionne vraiment pas, quittez tout et vérifiez dans les Paramètres (Settings) que le Bluetooth est activé.<br>
            &bull; Si vous êtes sorti et devez revenir, ou si ça bloque, pas de panique. Vous pouvez aussi revenir à l'écran principal et appuyer sur Stage à ce stade. Allez dans « Stage any container ».
          </div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" /></div>
        </div>
      </div>

      <!-- Step 6 -->
      <div class="crets-step-row" style="margin-bottom: 0;">
        <div class="crets-step-num">6</div>
        <div>
          <strong>Imprimer les Étiquettes :</strong> Suivez ce que demande l'écran – scannez l'emplacement palette/stow lorsqu'il vous le demande.
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 4px; padding-left: 8px; border-left: 2px solid #ccff00;">
            &bull; Il vous demandera de connecter une imprimante si vous n'êtes pas déjà connecté à une.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_printer.jpg" alt="Connect Printer" /></div>

            &bull; Deux étiquettes identiques s'imprimeront.<br>
            &bull; Scannez l'une des étiquettes lorsque demandé.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_label.jpg" alt="Scan Label" /></div>

            &bull; Scannez le code QR de l'emplacement de staging lorsque demandé.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage.jpg" alt="Scan Staging Location" /></div>

            &bull; <span style="color: #ff6b00;">Si l'emplacement de staging est une porte de quai (comme DD 210), il demandera confirmation que vous déplacez la palette vers une remorque &rarr; Appuyez sur « Yes ».</span>
            <div class="crets-img-box" style="margin-bottom: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_trailer.jpg" alt="Move to Trailer" /></div>
          </div>
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 3: PRO TIPS -->
  <details class="crets-acc" name="crets-acc">
    <summary>3. Conseils Pro</summary>
    <div class="crets-acc-body">

      <!-- Tip 1: Carts vs Pallets -->
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">Évitez d'ouvrir un emplacement si vous n'êtes pas sûr de l'utiliser :</strong> Un conteneur vide ne se ferme pas, et le laisser ouvert après la fin du shift pose problème. Si vous ouvrez un emplacement par erreur ou n'y rangez rien, vous devrez le nettoyer (scrub) pour le fermer. L'option Scrub devrait figurer dans la même liste que Prepare new containers et Close containers. Si elle n'y est pas, demandez à un PA ou manager de le faire sur son appareil.
      </div>
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">Si Vous Ne Pouvez Pas Ouvrir l'Emplacement :</strong> Essayez de ranger un article et voyez ce qui se passe (si l'emplacement est déjà ouvert, il affiche cette erreur vague quand vous tentez de l'ouvrir). S'il n'est vraiment pas ouvert, vérifiez que vous avez terminé le staging de la palette ou du chariot précédent. La plupart du temps, c'est l'un ou l'autre.
      </div>

      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        ⚠️ <strong style="color: #ffffff;">Utilisation des Chariots :</strong> La politique de l'entreprise interdit l'utilisation des chariots bleus Go Carts pour CRETS, mais les pénuries constantes de palettes et les « encouragements » de la direction à utiliser les chariots rendent la règle difficile à suivre. Les chariots sont plus pratiques de toute façon ; le meilleur conseil est donc de respecter la règle lorsqu'elle est appliquée, et sinon d'utiliser ce que vous préférez ou ce qui est disponible quand vous travaillez sur CRETS.
      </div>

      <!-- Tip 2: Pallet Capacity Rule -->
      <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.3); padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        📦 <strong style="color: #ccff00;">Capacité des Palettes :</strong> Pour les palettes, la règle est de 16 pièces maximum au total par palette, quelle que soit la taille ou le type de colis. Planifiez donc en conséquence si vous avez aussi de petites boîtes ou des enveloppes matelassées (jiffies).
      </div>

      <!-- Tip 3: Cart Capacity Rule -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🛒 <strong style="color: #ccff00;">Capacité des Chariots :</strong> Dans les chariots bleus Go Carts, vous ferez rarement tenir 16 pièces, sauf si vous rangez beaucoup d'étiquettes violettes. Tout dépend de la taille des boîtes et de l'organisation. En règle générale, rien ne doit dépasser du haut du chariot, et tout doit être empilé proprement à l'intérieur pour que les portes ferment bien sans risque de chute pour la personne suivante.
      </div>

      <!-- Tip 4: Fixing Mistakes -->
      <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">
        🔄 <strong style="color: #ff6b00;">Re-Staging :</strong> Si une palette ou un chariot est envoyé au mauvais emplacement de staging par erreur ou doit être déplacé, ouvrez Stage sur l'appareil, scannez l'une des étiquettes et scannez le nouvel emplacement de staging. C'est généralement aussi simple que cela, tant que la remorque n'a pas été fermée entre-temps (ce qui bloque l'emplacement de la palette).
      </div>

    </div>
  </details>
</div>`,
  ht: `
<div class="crets-acc-wrap">
  <p class="crets-acc-intro">Peze yon seksyon anba a pou louvri li.</p>

  <!-- SECTION 1: CRETS EXPLAINED -->
  <details class="crets-acc" name="crets-acc">
    <summary>1. Eksplikasyon sou CRETS</summary>
    <div class="crets-acc-body">

      <!-- What They Are -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">Kisa Yo Ye</div>
        <div style="padding-left: 8px; border-left: 2px solid #ff6b00;">
          <div style="margin-bottom: 6px;">&bull; Atik kliyan yo retounen ke sit nou an sèvi kòm yon kalite SANT (HUB) pou trete yo</div>
          <div>&bull; Yo soti souvan nan <span style="color: #ccff00;">Whole Foods</span> (make Hardlines, Softlines, ak DTD), <span style="color: #ccff00;">Staples</span> (make A ak B), oswa ranmasaj lakay kliyan pa pwòp chofè pa nou <span style="color: #ff6b00;">(etikèt vyolèt)</span></div>
        </div>
      </div>

      <!-- Categories -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Kategori yo</div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Hardlines <span style="color: #aaaaaa; font-weight: normal;">- machandiz di, atik dirab, ak atik ki pa rad</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">Gen ladan bagay tankou aparèy elektwonik, ti aparèy kay, istansil kwizin, ekipman espò, jwèt, ak dekorasyon kay</div>
        </div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Softlines <span style="color: #aaaaaa; font-weight: normal;">- machandiz mou, rad, ak twal</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">Gen ladan bagay tankou rad, soulye, dra kabann, sèvyèt, ak manto</div>
        </div>

        <div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00;">&bull; DTD <span style="color: #aaaaaa; font-weight: normal;">- Destroy to Dispose, oswa Damage to Destroy</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;"><span style="color: #ff6b00; font-weight: bold;">Atik ki pa ka revann, sove, oswa likide legalman oswa san danje.</span> Gen ladan bagay tankou HAZMAT, vè kase, likid k ap koule, atik ki trè kontamine, ak atik espesifik ki gen akò strik ak founisè ki mande pou jete yo imedyatman</div>
        </div>
      </div>

      <!-- What's the Point? -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px;">
        <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">Kisa Sa Sèvi?</div>
        <div style="font-size: 0.85rem; color: #aaaaaa;">
          Apre nou voye yo ale, y ap debale Hardlines ak Softlines, enspekte yo, triye yo, epi ba yo etikèt LPN, epi answit revann yo, likide yo, oswa jete yo. Y ap jete DTD nan fatra, resikle li, oswa detwi li, epi swadizan li p ap janm retounen nan envantè pou vann. 😩
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 2: STOWING AND STAGING -->
  <details class="crets-acc" name="crets-acc">
    <summary>2. Stowing &amp; Staging</summary>
    <div class="crets-acc-body">

      <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 16px; font-size: 0.9rem;">
        <span style="color: #ff6b00; font-weight: bold;">Konsèy Pro:</span> Premyèman, asire w tout pakè yo endwi anba <span style="color: #ccff00; font-weight: bold;">URL1</span> (yo p ap stow si yo pa endwi).
      </div>

      <!-- Step 1 -->
      <div class="crets-step-row">
        <div class="crets-step-num">1</div>
        <div>
          <strong>Louvri yon Nouvo Veso:</strong> Louvri <em>Stow</em> sou aparèy la <span style="color: #ccff00;">&rarr;</span> Peze “Manage stow area” <span style="color: #ccff00;">&rarr;</span> Peze “Prepare new containers” <span style="color: #ccff00;">&rarr;</span> Peze “Pallets”.
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Pallet Options" /></div>
        </div>
      </div>

      <!-- Step 2 -->
      <div class="crets-step-row">
        <div class="crets-step-num">2</div>
        <div>
          <strong>Eskane Kote a:</strong> Eskane kòd QR pou kote ou gen entansyon travay la (<span style="color: #ccff00; font-weight: bold;">RTFC_SORTABLE</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_NONSORT</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_SOFTLINE</span>, oswa <span style="color: #ccff00; font-weight: bold;">RTFC_DTD</span>).
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; Yon banyè vèt siksè ap parèt pou konfime kote a louvri.</div>
        </div>
      </div>

      <!-- Step 3 -->
      <div class="crets-step-row">
        <div class="crets-step-num">3</div>
        <div>
          <strong>Stow Pakè yo:</strong> Ale nan “Stow packages” epi eskane chak etikèt, answit kote a jiskaske ou fini yo tout.
          <div style="color: #ff6b00; font-size: 0.85rem; margin-top: 3px;">&bull; <em>Si kèk refize stow, anjeneral yo jis bezwen endwi ankò - sinon, tcheke l nan Problem Solve.</em></div>
        </div>
      </div>

      <!-- Step 4 -->
      <div class="crets-step-row">
        <div class="crets-step-num">4</div>
        <div>
          <strong>Fèmen Veso a:</strong> Retounen nan “Manage stow area” <span style="color: #ccff00;">&rarr;</span> Peze “Close containers” <span style="color: #ccff00;">&rarr;</span> Eskane kote palèt la ye a (kòd QR pou kote stow la).
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; Yon banyè siksè ap konfime kote a fèmen.</div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Close Container Options" /></div>
        </div>
      </div>

      <!-- Step 5 -->
      <div class="crets-step-row">
        <div class="crets-step-num">5</div>
        <div>
          <strong>Kontinye nan Stage:</strong> Klike sou “Continue to Stage” epi eskane kote a ankò.
          <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed rgba(255, 107, 0, 0.4); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">
            ⚡ <strong>Pati sa a gen kapris epi li ka ba ou yon erè:</strong><br>
            &bull; Anjeneral ou jis bezwen eskane l ankò.<br>
            &bull; Si li vrèman pa mache, soti nan tout bagay epi verifye nan Paramèt (Settings) ke Bluetooth ou aktive.<br>
            &bull; Si ou te soti epi ou bezwen retounen ladan l, oswa li jis pa vle mache, pa panike. Ou ka retounen tou sou ekran prensipal aparèy la epi peze Stage nan moman sa a. Ale nan “Stage any container”.
          </div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" /></div>
        </div>
      </div>

      <!-- Step 6 -->
      <div class="crets-step-row" style="margin-bottom: 0;">
        <div class="crets-step-num">6</div>
        <div>
          <strong>Enprime Etikèt yo:</strong> Swiv sa ekran an ap mande w – eskane kote palèt/stow la lè li di w fè sa.
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 4px; padding-left: 8px; border-left: 2px solid #ccff00;">
            &bull; L ap mande w konekte yon enprimant si ou poko konekte ak youn.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_printer.jpg" alt="Connect Printer" /></div>

            &bull; De etikèt idantik ap enprime.<br>
            &bull; Eskane youn nan etikèt yo lè li mande w sa.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_label.jpg" alt="Scan Label" /></div>

            &bull; Eskane kòd QR kote staging lan lè li mande w sa.
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage.jpg" alt="Scan Staging Location" /></div>

            &bull; <span style="color: #ff6b00;">Si kote staging lan se yon pòt waf (tankou DD 210), l ap mande konfimasyon ke w ap deplase palèt la nan yon trelè &rarr; Peze “Yes”.</span>
            <div class="crets-img-box" style="margin-bottom: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_trailer.jpg" alt="Move to Trailer" /></div>
          </div>
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 3: PRO TIPS -->
  <details class="crets-acc" name="crets-acc">
    <summary>3. Konsèy Pro</summary>
    <div class="crets-acc-body">

      <!-- Tip 1: Carts vs Pallets -->
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">Evite louvri yon kote si ou pa sèten ou pral sèvi avè l:</strong> Yon veso vid p ap fèmen, epi kite l louvri apre shift la fini lakòz pwoblèm. Si ou louvri yon kote pa erè, oswa ou fini pa pa stow anyen ladan l, w ap oblije netwaye l (scrub) pou fèmen l. Opsyon Scrub la ta dwe nan menm lis ak Prepare new containers ak Close containers. Si li pa la pou ou, mande yon PA oswa manadjè fè l sou aparèy pa yo.
      </div>
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">Si Li Pa Kite W Louvri Kote a:</strong> Eseye stow yon bagay epi gade sa l fè (si kote a deja louvri, li bay erè vag sa a lè w eseye louvri l). Si kote a definitivman pa louvri, tcheke si ou te fini stage palèt/charyo anvan an. Pifò tan, se youn oswa lòt.
      </div>

      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        ⚠️ <strong style="color: #ffffff;">Itilizasyon Charyo:</strong> Règleman konpayi an di ke charyo ble Go Carts yo pa otorize pou CRETS, men mank palèt tout tan ak pwòp “ankourajman” lidèchip la pou sèvi ak charyo yo fè l difisil pou respekte. Charyo yo pi fasil kanmenm, kidonk pou kounye a pi bon konsèy la se respekte règ la lè yo aplike l, epi sinon sèvi ak sa ou pito oswa sa ki pi disponib lè w ap travay CRETS.
      </div>

      <!-- Tip 2: Pallet Capacity Rule -->
      <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.3); padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        📦 <strong style="color: #ccff00;">Kapasite Palèt:</strong> Pou palèt yo, règ la se pa plis pase 16 moso an total pou chak palèt, kèlkeswa gwosè oswa kalite pakè yo. Kidonk planifye byen si ou gen kèk ti bwat oswa anvlòp jiffies nan melanj lan tou.
      </div>

      <!-- Tip 3: Cart Capacity Rule -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🛒 <strong style="color: #ccff00;">Kapasite Charyo:</strong> Pou charyo ble Go Carts yo, ou p ap janm prèske mete 16 moso, sof si w ap stow anpil etikèt vyolèt. Pwoblèm nan plis gen rapò ak gwosè bwat ak òganizasyon. Kòm règ, anyen pa dwe depase anlè charyo a, epi li dwe anpile pwòp anndan pou pòt yo fèmen byen epi pou li pa yon danje tonbe pou pwochen moun ki louvri l.
      </div>

      <!-- Tip 4: Fixing Mistakes -->
      <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">
        🔄 <strong style="color: #ff6b00;">Re-Staging:</strong> Si yon palèt oswa charyo te stage nan move kote pa erè oswa bezwen deplase, louvri Stage sou aparèy la, eskane youn nan etikèt yo, epi eskane nouvo kote staging lan. Anjeneral li senp konsa, toutotan trelè a pa t fèmen antretan (sa bloke kote palèt la ye a).
      </div>

    </div>
  </details>
</div>`,
  hi: `
<div class="crets-acc-wrap">
  <p class="crets-acc-intro">इसे खोलने के लिए नीचे किसी अनुभाग पर टैप करें।</p>

  <!-- SECTION 1: CRETS EXPLAINED -->
  <details class="crets-acc" name="crets-acc">
    <summary>1. CRETS की व्याख्या</summary>
    <div class="crets-acc-body">

      <!-- What They Are -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">ये क्या हैं</div>
        <div style="padding-left: 8px; border-left: 2px solid #ff6b00;">
          <div style="margin-bottom: 6px;">&bull; ग्राहकों द्वारा लौटाई गई वस्तुएँ जिनके प्रसंस्करण के लिए हमारी साइट एक प्रकार के HUB के रूप में कार्य करती है</div>
          <div>&bull; ये आमतौर पर <span style="color: #ccff00;">Whole Foods</span> (Hardlines, Softlines, और DTD लेबल वाले), <span style="color: #ccff00;">Staples</span> (A और B लेबल वाले), या हमारे अपने ड्राइवरों द्वारा ग्राहक पिकअप <span style="color: #ff6b00;">(बैंगनी लेबल)</span> से आते हैं</div>
        </div>
      </div>

      <!-- Categories -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">श्रेणियाँ (Categories)</div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Hardlines <span style="color: #aaaaaa; font-weight: normal;">- कठोर सामान, टिकाऊ वस्तुएँ, और गैर-परिधान आइटम</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">इसमें इलेक्ट्रॉनिक्स, छोटे उपकरण, बरतन, खेल उपकरण, खिलौने और होम डेकोर जैसी चीज़ें शामिल हैं</div>
        </div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Softlines <span style="color: #aaaaaa; font-weight: normal;">- नरम सामान, परिधान, और वस्त्र</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;">इसमें कपड़े, जूते, बिस्तर, तौलिये और कोट जैसी चीज़ें शामिल हैं</div>
        </div>

        <div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00;">&bull; DTD <span style="color: #aaaaaa; font-weight: normal;">- Destroy to Dispose, या Damage to Destroy</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-left: 16px; margin-top: 2px;"><span style="color: #ff6b00; font-weight: bold;">वे वस्तुएँ जिन्हें कानूनी या सुरक्षित रूप से पुनः बेचा, बचाया या लिक्विडेट नहीं किया जा सकता।</span> इसमें HAZMAT, टूटा हुआ कांच, रिसने वाले तरल पदार्थ, भारी दूषित वस्तुएँ, और सख्त विक्रेता समझौतों वाली विशिष्ट वस्तुएँ शामिल हैं जिन्हें तत्काल निपटान की आवश्यकता होती है</div>
        </div>
      </div>

      <!-- What's the Point? -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px;">
        <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">इसका उद्देश्य क्या है?</div>
        <div style="font-size: 0.85rem; color: #aaaaaa;">
          हमारे द्वारा भेजे जाने के बाद, Hardlines और Softlines को खोला जाएगा, जाँचा जाएगा, छांटा जाएगा और LPN असाइन किए जाएँगे, फिर पुनः बेचा, लिक्विडेट या निपटाया जाएगा। DTD को कचरे में फेंक दिया जाएगा, रीसायकल किया जाएगा या नष्ट कर दिया जाएगा, और माना जाता है कि यह कभी भी खरीदने योग्य इन्वेंट्री में वापस नहीं जाता। 😩
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 2: STOWING AND STAGING -->
  <details class="crets-acc" name="crets-acc">
    <summary>2. स्टोइंग और स्टेजिंग (Stowing &amp; Staging)</summary>
    <div class="crets-acc-body">

      <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 16px; font-size: 0.9rem;">
        <span style="color: #ff6b00; font-weight: bold;">प्रो टिप:</span> सबसे पहले, सुनिश्चित करें कि सभी पैकेज <span style="color: #ccff00; font-weight: bold;">URL1</span> के तहत इंडक्ट किए गए हैं (यदि वे नहीं हैं तो वे स्टो नहीं होंगे)।
      </div>

      <!-- Step 1 -->
      <div class="crets-step-row">
        <div class="crets-step-num">1</div>
        <div>
          <strong>नया कंटेनर खोलें:</strong> डिवाइस पर <em>Stow</em> खोलें <span style="color: #ccff00;">&rarr;</span> “Manage stow area” दबाएँ <span style="color: #ccff00;">&rarr;</span> “Prepare new containers” दबाएँ <span style="color: #ccff00;">&rarr;</span> “Pallets” दबाएँ।
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Pallet Options" /></div>
        </div>
      </div>

      <!-- Step 2 -->
      <div class="crets-step-row">
        <div class="crets-step-num">2</div>
        <div>
          <strong>लोकेशन स्कैन करें:</strong> जिस लोकेशन पर आप काम करना चाहते हैं उसके लिए QR कोड स्कैन करें (<span style="color: #ccff00; font-weight: bold;">RTFC_SORTABLE</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_NONSORT</span>, <span style="color: #ccff00; font-weight: bold;">RTFC_SOFTLINE</span>, या <span style="color: #ccff00; font-weight: bold;">RTFC_DTD</span>)।
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; लोकेशन खुलने की पुष्टि करने के लिए एक हरा सफलता बैनर दिखाई देगा।</div>
        </div>
      </div>

      <!-- Step 3 -->
      <div class="crets-step-row">
        <div class="crets-step-num">3</div>
        <div>
          <strong>पैकेज स्टो करें:</strong> “Stow packages” पर जाएँ और प्रत्येक लेबल स्कैन करें, फिर लोकेशन स्कैन करें जब तक कि आपके पास सभी न हो जाएँ।
          <div style="color: #ff6b00; font-size: 0.85rem; margin-top: 3px;">&bull; <em>यदि कोई स्टो होने से मना करता है, तो उन्हें आमतौर पर बस फिर से इंडक्ट करने की आवश्यकता होती है - अन्यथा, इसे Problem Solve में जाँचें।</em></div>
        </div>
      </div>

      <!-- Step 4 -->
      <div class="crets-step-row">
        <div class="crets-step-num">4</div>
        <div>
          <strong>कंटेनर बंद करें:</strong> वापस “Manage stow area” पर जाएँ <span style="color: #ccff00;">&rarr;</span> “Close containers” दबाएँ <span style="color: #ccff00;">&rarr;</span> पैलेट लोकेशन (स्टो लोकेशन के लिए QR कोड) स्कैन करें।
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; एक सफलता बैनर पुष्टि करेगा कि लोकेशन बंद हो गई है।</div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Close Container Options" /></div>
        </div>
      </div>

      <!-- Step 5 -->
      <div class="crets-step-row">
        <div class="crets-step-num">5</div>
        <div>
          <strong>स्टेज पर आगे बढ़ें:</strong> “Continue to Stage” पर क्लिक करें और लोकेशन को फिर से स्कैन करें।
          <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed rgba(255, 107, 0, 0.4); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">
            ⚡ <strong>यह हिस्सा मूडी है और आपको त्रुटि (error) दे सकता है:</strong><br>
            &bull; आमतौर पर आपको बस इसे फिर से स्कैन करने की आवश्यकता होती है।<br>
            &bull; यदि यह वास्तव में काम नहीं कर रहा है, तो हर चीज़ से बाहर निकलें और Settings में सत्यापित करें कि आपका ब्लूटूथ सक्षम है।<br>
            &bull; यदि आप बाहर निकल गए हैं और वापस अंदर जाने की आवश्यकता है, या यह काम नहीं कर रहा है, तो घबराएँ नहीं। आप इस बिंदु पर मुख्य डिवाइस स्क्रीन पर वापस जाकर Stage भी दबा सकते हैं। “Stage any container” पर जाएँ।
          </div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" /></div>
        </div>
      </div>

      <!-- Step 6 -->
      <div class="crets-step-row" style="margin-bottom: 0;">
        <div class="crets-step-num">6</div>
        <div>
          <strong>लेबल प्रिंट करें:</strong> स्क्रीन आपसे जो कह रही है उसका पालन करें – जब यह कहे तो पैलेट/स्टो लोकेशन स्कैन करें।
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 4px; padding-left: 8px; border-left: 2px solid #ccff00;">
            &bull; यदि आप पहले से किसी प्रिंटर से कनेक्ट नहीं हैं तो यह आपसे प्रिंटर कनेक्ट करने के लिए कहेगा।
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_printer.jpg" alt="Connect Printer" /></div>

            &bull; दो समान लेबल प्रिंट होंगे।<br>
            &bull; संकेत मिलने पर लेबलों में से एक को स्कैन करें।
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_label.jpg" alt="Scan Label" /></div>

            &bull; संकेत मिलने पर स्टेजिंग लोकेशन QR कोड स्कैन करें।
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage.jpg" alt="Scan Staging Location" /></div>

            &bull; <span style="color: #ff6b00;">यदि स्टेजिंग लोकेशन एक डॉक डोर है (जैसे DD 210), तो यह पुष्टि मांगेगा कि आप पैलेट को ट्रेलर में ले जा रहे हैं &rarr; “Yes” दबाएँ।</span>
            <div class="crets-img-box" style="margin-bottom: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_trailer.jpg" alt="Move to Trailer" /></div>
          </div>
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 3: PRO TIPS -->
  <details class="crets-acc" name="crets-acc">
    <summary>3. प्रो टिप्स (Pro Tips)</summary>
    <div class="crets-acc-body">

      <!-- Tip 1: Carts vs Pallets -->
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">यदि आप सुनिश्चित नहीं हैं कि आप किसी लोकेशन का उपयोग करने जा रहे हैं तो उसे खोलने से बचें:</strong> एक खाली कंटेनर बंद नहीं होगा, और शिफ्ट समाप्त होने के बाद इसे खुला छोड़ने से समस्याएँ होती हैं। यदि आप गलती से कोई लोकेशन खोल देते हैं, या उसमें कुछ भी स्टो नहीं करते हैं, तो उसे बंद करने के लिए आपको उसे स्क्रब (scrub) करना होगा। Scrub विकल्प उसी सूची में होना चाहिए जिसमें Prepare new containers और Close containers हैं। यदि यह आपके लिए वहाँ नहीं है, तो किसी PA या मैनेजर से उनके डिवाइस पर इसे करवाएँ।
      </div>
      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">यदि यह आपको लोकेशन खोलने नहीं देता है:</strong> कुछ स्टो करने का प्रयास करें और देखें कि यह क्या करता है (यदि लोकेशन पहले से खुली है, तो जब आप इसे खोलने का प्रयास करते हैं तो यह वह अस्पष्ट त्रुटि देता है)। यदि लोकेशन निश्चित रूप से खुली नहीं है, तो जाँचें कि आपने पिछली पैलेट/कार्ट की स्टेजिंग पूरी कर ली है। अधिकांश समय, यह इन दोनों में से एक ही होता है।
      </div>

      <div style="background-color: #1a1a1a; border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        ⚠️ <strong style="color: #ffffff;">कार्ट का उपयोग करना:</strong> कंपनी की नीति कहती है कि CRETS के लिए नीले Go Carts का उपयोग करने की अनुमति नहीं है, लेकिन पैलेट की लगातार कमी और कार्ट का उपयोग करने के लिए लीडरशिप के अपने “प्रोत्साहन” सहयोग को कठिन बनाते हैं। वैसे भी कार्ट आसान हैं, इसलिए अभी के लिए सबसे अच्छी सलाह यह है कि जब वे नियम लागू करें तो सहयोग करें, और अन्यथा जब आप CRETS पर काम कर रहे हों तो जो आप पसंद करते हैं या जो सबसे अधिक उपलब्ध है उसका उपयोग करें।
      </div>

      <!-- Tip 2: Pallet Capacity Rule -->
      <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.3); padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        📦 <strong style="color: #ccff00;">पैलेट क्षमता:</strong> पैलेट के लिए, नियम प्रति पैलेट कुल 16 पीस से अधिक नहीं है, चाहे पैकेजों का आकार या प्रकार कुछ भी हो। इसलिए यदि आपके पास मिश्रण में कुछ छोटे बक्से या जिफ़ी (jiffies) भी हैं तो तदनुसार योजना बनाएँ।
      </div>

      <!-- Tip 3: Cart Capacity Rule -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🛒 <strong style="color: #ccff00;">कार्ट क्षमता:</strong> नीले Go Carts के लिए, आप शायद ही कभी 16 पीस फिट कर पाएँगे, जब तक कि आप बहुत सारे बैंगनी लेबल स्टो न कर रहे हों। समस्या बॉक्स के आकार और व्यवस्था के बारे में अधिक है। एक नियम के रूप में, कार्ट के ऊपर से कुछ भी बाहर नहीं निकलना चाहिए, और इसे अंदर बड़े करीने से रखा जाना चाहिए ताकि दरवाज़े सुरक्षित रूप से बंद हो جائیں और इसे खोलने वाले अगले व्यक्ति के लिए गिरने का सुरक्षा खतरा न हो।
      </div>

      <!-- Tip 4: Fixing Mistakes -->
      <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">
        🔄 <strong style="color: #ff6b00;">री-स्टेजिंग (Re-Staging):</strong> यदि कोई पैलेट या कार्ट गलती से गलत स्टेजिंग लोकेशन पर स्टेज हो गया है या उसे ले जाने की आवश्यकता है, तो डिवाइस पर Stage खोलें, लेबलों में से एक को स्कैन करें, और नई स्टेजिंग लोकेशन स्कैन करें। यह आमतौर पर इतना ही सरल है, जब तक कि इस बीच ट्रेलर बंद न हो गया हो (जो पैलेट की लोकेशन को लॉक कर देता है)।
      </div>

    </div>
  </details>
</div>`,
  ur: `
<div class="crets-acc-wrap" dir="rtl">
  <p class="crets-acc-intro">اسے کھولنے کے لیے نیچے کسی حصے پر ٹیپ کریں۔</p>

  <!-- SECTION 1: CRETS EXPLAINED -->
  <details class="crets-acc" name="crets-acc">
    <summary>1. CRETS کی وضاحت</summary>
    <div class="crets-acc-body">

      <!-- What They Are -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">یہ کیا ہیں</div>
        <div style="padding-right: 8px; border-right: 2px solid #ff6b00;">
          <div style="margin-bottom: 6px;">&bull; صارفین کی طرف سے واپس کی گئی اشیاء جن کی پروسیسنگ کے لیے ہماری سائٹ ایک قسم کے HUB کے طور پر کام کرتی ہے</div>
          <div>&bull; یہ عام طور پر <span style="color: #ccff00;">Whole Foods</span> (Hardlines، Softlines، اور DTD لیبل والی)، <span style="color: #ccff00;">Staples</span> (A اور B لیبل والی)، یا ہمارے اپنے ڈرائیورز کی طرف سے کسٹمر پک اپس <span style="color: #ff6b00;">(جامنی لیبلز)</span> سے آتی ہیں</div>
        </div>
      </div>

      <!-- Categories -->
      <div style="margin-bottom: 18px;">
        <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">اقسام (Categories)</div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Hardlines <span style="color: #aaaaaa; font-weight: normal;">- سخت سامان، پائیدار اشیاء، اور غیر ملبوسات آئٹمز</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-right: 16px; margin-top: 2px;">اس میں الیکٹرانکس، چھوٹے آلات، کچن کا سامان، کھیلوں کا سامان، کھلونے، اور ہوم ڈیکور جیسی چیزیں شامل ہیں</div>
        </div>

        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.95rem; font-weight: bold; color: #ffffff;">&bull; Softlines <span style="color: #aaaaaa; font-weight: normal;">- نرم سامان، ملبوسات، اور ٹیکسٹائل</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-right: 16px; margin-top: 2px;">اس میں کپڑے، جوتے، بستر، تولیے، اور کوٹ جیسی چیزیں شامل ہیں</div>
        </div>

        <div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00;">&bull; DTD <span style="color: #aaaaaa; font-weight: normal;">- Destroy to Dispose، یا Damage to Destroy</span></div>
          <div style="font-size: 0.85rem; color: #aaaaaa; padding-right: 16px; margin-top: 2px;"><span style="color: #ff6b00; font-weight: bold;">وہ اشیاء جنہیں قانونی یا محفوظ طریقے سے دوبارہ فروخت، بچایا یا لیکویڈیٹ نہیں کیا جا سکتا۔</span> اس میں HAZMAT، ٹوٹا ہوا شیشہ، رسنے والے مائعات، شدید آلودہ اشیاء، اور سخت وینڈر معاہدوں والی مخصوص اشیاء شامل ہیں جنہیں فوری تلف کرنے کی ضرورت ہوتی ہے</div>
        </div>
      </div>

      <!-- What's the Point? -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px;">
        <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">اس کا مقصد کیا ہے؟</div>
        <div style="font-size: 0.85rem; color: #aaaaaa;">
          ہمارے بھیجنے کے بعد، Hardlines اور Softlines کو کھولا جائے گا، معائنہ کیا جائے گا، چھانٹا جائے گا اور LPN تفویض کیے جائیں گے، پھر دوبارہ فروخت، لیکویڈیٹ یا تلف کیا جائے گا۔ DTD کو کچرے میں پھینک دیا جائے گا، ری سائیکل کیا جائے گا یا تباہ کر دیا جائے گا، اور مبینہ طور پر کبھی بھی خریدنے کے قابل انوینٹری میں واپس نہیں جاتا۔ 😩
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 2: STOWING AND STAGING -->
  <details class="crets-acc" name="crets-acc">
    <summary>2. اسٹوئنگ اور اسٹیجنگ (Stowing &amp; Staging)</summary>
    <div class="crets-acc-body">

      <div style="background-color: rgba(255, 107, 0, 0.1); border-right: 3px solid #ff6b00; padding: 10px; margin-bottom: 16px; font-size: 0.9rem;">
        <span style="color: #ff6b00; font-weight: bold;">پرو ٹپ:</span> سب سے پہلے، یقینی بنائیں کہ تمام پیکجز <span style="color: #ccff00; font-weight: bold;">URL1</span> کے تحت انڈکٹ کیے گئے ہیں (اگر وہ نہیں ہیں تو وہ اسٹو نہیں ہوں گے)۔
      </div>

      <!-- Step 1 -->
      <div class="crets-step-row">
        <div class="crets-step-num" style="margin-right: 0; margin-left: 10px;">1</div>
        <div>
          <strong>نیا کنٹینر کھولیں:</strong> ڈیوائس پر <em>Stow</em> کھولیں <span style="color: #ccff00;">&rarr;</span> “Manage stow area” دبائیں <span style="color: #ccff00;">&rarr;</span> “Prepare new containers” دبائیں <span style="color: #ccff00;">&rarr;</span> “Pallets” دبائیں۔
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Open Pallet Options" /></div>
        </div>
      </div>

      <!-- Step 2 -->
      <div class="crets-step-row">
        <div class="crets-step-num" style="margin-right: 0; margin-left: 10px;">2</div>
        <div>
          <strong>لوکیشن اسکین کریں:</strong> جس لوکیشن پر آپ کام کرنا چاہتے ہیں اس کے لیے QR کوڈ اسکین کریں (<span style="color: #ccff00; font-weight: bold;">RTFC_SORTABLE</span>، <span style="color: #ccff00; font-weight: bold;">RTFC_NONSORT</span>، <span style="color: #ccff00; font-weight: bold;">RTFC_SOFTLINE</span>، یا <span style="color: #ccff00; font-weight: bold;">RTFC_DTD</span>)۔
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; لوکیشن کھلنے کی تصدیق کے لیے ایک سبز کامیابی بینر ظاہر ہوگا۔</div>
        </div>
      </div>

      <!-- Step 3 -->
      <div class="crets-step-row">
        <div class="crets-step-num" style="margin-right: 0; margin-left: 10px;">3</div>
        <div>
          <strong>پیکجز اسٹو کریں:</strong> “Stow packages” پر جائیں اور ہر لیبل اسکین کریں، پھر لوکیشن اسکین کریں یہاں تک کہ آپ کے پاس سب ہو جائیں۔
          <div style="color: #ff6b00; font-size: 0.85rem; margin-top: 3px;">&bull; <em>اگر کوئی اسٹو ہونے سے انکار کرتا ہے، تو انہیں عام طور پر بس دوبارہ انڈکٹ کرنے کی ضرورت ہوتی ہے - بصورت دیگر، اسے Problem Solve میں چیک کریں۔</em></div>
        </div>
      </div>

      <!-- Step 4 -->
      <div class="crets-step-row">
        <div class="crets-step-num" style="margin-right: 0; margin-left: 10px;">4</div>
        <div>
          <strong>کنٹینر بند کریں:</strong> واپس “Manage stow area” پر جائیں <span style="color: #ccff00;">&rarr;</span> “Close containers” دبائیں <span style="color: #ccff00;">&rarr;</span> پیلیٹ لوکیشن (اسٹو لوکیشن کے لیے QR کوڈ) اسکین کریں۔
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 3px;">&bull; ایک کامیابی بینر تصدیق کرے گا کہ لوکیشن بند ہو گئی ہے۔</div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_manage_stow.jpg" alt="Manage Stow Area" /></div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_open_options.jpg" alt="Close Container Options" /></div>
        </div>
      </div>

      <!-- Step 5 -->
      <div class="crets-step-row">
        <div class="crets-step-num" style="margin-right: 0; margin-left: 10px;">5</div>
        <div>
          <strong>اسٹیج پر آگے بڑھیں:</strong> “Continue to Stage” پر کلک کریں اور لوکیشن کو دوبارہ اسکین کریں۔
          <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed rgba(255, 107, 0, 0.4); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">
            ⚡ <strong>یہ حصہ موڈی ہے اور آپ کو ایرر دے سکتا ہے:</strong><br>
            &bull; عام طور پر آپ کو بس اسے دوبارہ اسکین کرنے کی ضرورت ہوتی ہے۔<br>
            &bull; اگر یہ واقعی کام نہیں کر رہا ہے، تو ہر چیز سے باہر نکلیں اور Settings میں تصدیق کریں کہ آپ کا بلوٹوتھ فعال ہے۔<br>
            &bull; اگر آپ باہر نکل گئے ہیں اور واپس اندر جانے کی ضرورت ہے، یا یہ کام نہیں کر رہا ہے، تو گھبرائیں نہیں۔ آپ اس مرحلے پر مین ڈیوائس اسکرین پر واپس جا کر Stage بھی دبا سکتے ہیں۔ “Stage any container” پر جائیں۔
          </div>
          <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" /></div>
        </div>
      </div>

      <!-- Step 6 -->
      <div class="crets-step-row" style="margin-bottom: 0;">
        <div class="crets-step-num" style="margin-right: 0; margin-left: 10px;">6</div>
        <div>
          <strong>لیبل پرنٹ کریں:</strong> اسکرین آپ سے جو کہہ رہی ہے اس پر عمل کریں – جب یہ کہے تو پیلیٹ/اسٹو لوکیشن اسکین کریں۔
          <div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 4px; padding-right: 8px; border-right: 2px solid #ccff00;">
            &bull; اگر آپ پہلے سے کسی پرنٹر سے منسلک نہیں ہیں تو یہ آپ سے پرنٹر جوڑنے کے لیے کہے گا۔
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_printer.jpg" alt="Connect Printer" /></div>

            &bull; دو ایک جیسے لیبل پرنٹ ہوں گے۔<br>
            &bull; اشارہ ملنے پر لیبلز میں سے ایک کو اسکین کریں۔
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_label.jpg" alt="Scan Label" /></div>

            &bull; اشارہ ملنے پر اسٹیجنگ لوکیشن QR کوڈ اسکین کریں۔
            <div class="crets-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage.jpg" alt="Scan Staging Location" /></div>

            &bull; <span style="color: #ff6b00;">اگر اسٹیجنگ لوکیشن ایک ڈاک ڈور ہے (جیسے DD 210)، تو یہ تصدیق مانگے گا کہ آپ پیلیٹ کو ٹریلر میں لے جا رہے ہیں &rarr; “Yes” دبائیں۔</span>
            <div class="crets-img-box" style="margin-bottom: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_trailer.jpg" alt="Move to Trailer" /></div>
          </div>
        </div>
      </div>

    </div>
  </details>

  <!-- SECTION 3: PRO TIPS -->
  <details class="crets-acc" name="crets-acc">
    <summary>3. پرو ٹپس (Pro Tips)</summary>
    <div class="crets-acc-body">

      <!-- Tip 1: Carts vs Pallets -->
      <div style="background-color: #1a1a1a; border-right: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">اگر آپ کو یقین نہیں ہے کہ آپ کسی لوکیشن کو استعمال کرنے جا رہے ہیں تو اسے کھولنے سے گریز کریں:</strong> ایک خالی کنٹینر بند نہیں ہوگا، اور شفٹ ختم ہونے کے بعد اسے کھلا چھوڑنے سے مسائل پیدا ہوتے ہیں۔ اگر آپ غلطی سے کوئی لوکیشن کھول دیتے ہیں، یا اس میں کچھ بھی اسٹو نہیں کرتے ہیں، تو اسے بند کرنے کے لیے آپ کو اسے اسکرب (scrub) کرنا ہوگا۔ Scrub آپشن اسی فہرست میں ہونا چاہیے جس میں Prepare new containers اور Close containers ہیں۔ اگر یہ آپ کے لیے وہاں نہیں ہے، تو کسی PA یا مینیجر سے ان کے ڈیوائس پر اسے کروائیں۔
      </div>
      <div style="background-color: #1a1a1a; border-right: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🚼 <strong style="color: #ffffff;">اگر یہ آپ کو لوکیشن کھولنے نہیں دیتا ہے:</strong> کچھ اسٹو کرنے کی کوشش کریں اور دیکھیں کہ یہ کیا کرتا ہے (اگر لوکیشن پہلے سے کھلی ہے، تو جب آپ اسے کھولنے کی کوشش کرتے ہیں تو یہ وہ مبہم ایرر دیتا ہے)۔ اگر لوکیشن یقینی طور پر کھلی نہیں ہے، تو چیک کریں کہ آپ نے پچھلی پیلیٹ/کارٹ کی اسٹیجنگ مکمل کر لی ہے۔ زیادہ تر وقت، ان دونوں میں سے ایک ہی ہوتا ہے۔
      </div>

      <div style="background-color: #1a1a1a; border-right: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        ⚠️ <strong style="color: #ffffff;">کارٹس کا استعمال:</strong> کمپنی کی پالیسی کہتی ہے کہ CRETS کے لیے نیلے Go Carts استعمال کرنے کی اجازت نہیں ہے، لیکن پیلیٹس کی مسلسل کمی اور کارٹس استعمال کرنے کے لیے لیڈرشپ کی اپنی “حوصلہ افزائی” تعاون کو مشکل بناتی ہے۔ ویسے بھی کارٹس آسان ہیں، اس لیے فی الحال بہترین مشورہ یہ ہے کہ جب وہ اصول نافذ کریں تو تعاون کریں، اور بصورت دیگر جب آپ CRETS پر کام کر رہے ہوں تو جو آپ پسند کرتے ہیں یا جو سب سے زیادہ دستیاب ہے اسے استعمال کریں۔
      </div>

      <!-- Tip 2: Pallet Capacity Rule -->
      <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.3); padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        📦 <strong style="color: #ccff00;">پیلیٹ کی گنجائش:</strong> پیلیٹس کے لیے، اصول فی پیلیٹ کل 16 پیس سے زیادہ نہیں ہے، چاہے پیکجز کا سائز یا قسم کچھ بھی ہو۔ لہذا اگر آپ کے پاس مکس میں کچھ چھوٹے ڈبے یا جفیز (jiffies) بھی ہیں تو اس کے مطابق منصوبہ بنائیں۔
      </div>

      <!-- Tip 3: Cart Capacity Rule -->
      <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.85rem; color: #aaaaaa;">
        🛒 <strong style="color: #ccff00;">کارٹ کی گنجائش:</strong> نیلے Go Carts کے لیے، آپ شاذ و نادر ہی 16 پیس فٹ کر پائیں گے، جب تک کہ آپ بہت سارے جامنی لیبل اسٹو نہ کر رہے ہوں۔ مسئلہ باکس کے سائز اور ترتیب کے بارے میں زیادہ ہے۔ ایک اصول کے طور پر، کارٹ کے اوپر سے کچھ بھی باہر نہیں نکلنا چاہیے، اور اسے اندر صاف ستھرے طریقے سے رکھا جانا چاہیے تاکہ دروازے محفوظ طریقے سے بند ہو جائیں اور اسے کھولنے والے اگلے شخص کے لیے گرنے کا حفاظتی خطرہ نہ ہو۔
      </div>

      <!-- Tip 4: Fixing Mistakes -->
      <div style="background-color: rgba(255, 107, 0, 0.06); border: 1px dashed #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">
        🔄 <strong style="color: #ff6b00;">ری اسٹیجنگ (Re-Staging):</strong> اگر کوئی پیلیٹ یا کارٹ غلطی سے غلط اسٹیجنگ لوکیشن پر اسٹیج ہو گیا ہے یا اسے منتقل کرنے کی ضرورت ہے، تو ڈیوائس پر Stage کھولیں، لیبلز میں سے ایک کو اسکین کریں، اور نئی اسٹیجنگ لوکیشن اسکین کریں۔ یہ عام طور پر اتنا ہی آسان ہے، جب تک کہ اس دوران ٹریلر بند نہ ہو گیا ہو (جو پیلیٹ کی لوکیشن کو لاک کر دیتا ہے)۔
      </div>

    </div>
  </details>
</div>`,
};

export function getCretsGuideHtml(lang: LangCode): string {
  return `${CRETS_STYLES}${CRETS_CONTENT_BY_LANG[lang] || CRETS_CONTENT_BY_LANG.en}`;
}