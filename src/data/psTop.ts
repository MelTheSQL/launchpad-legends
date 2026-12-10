import type { LangCode } from '../types/app';

export const psTop: Record<LangCode, string> = { 
  en: `
  <style>
  .ps-wrap { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #ffffff; width: 100%; box-sizing: border-box; }
  .ps-acc { background: #121212; border: 1px solid #2c2c2c; border-left: 5px solid #ccff00; border-radius: 8px; margin-bottom: 12px; overflow: hidden; }
  .ps-acc[open] { border-color: #444444; border-left-color: #ccff00; }
  .ps-acc.orange { border-left-color: #ff6b00; }
  .ps-sum { list-style: none; cursor: pointer; padding: 14px 16px; font-weight: 700; font-size: 1.05rem; color: #ccff00; display: flex; justify-content: space-between; align-items: center; user-select: none; background: #161616; }
  .ps-sum::-webkit-details-marker { display: none; }
  .ps-sum::after { content: "▼"; font-size: 0.8rem; color: #aaaaaa; transition: transform 0.2s ease; }
  .ps-acc[open] > .ps-sum::after { transform: rotate(180deg); color: #ccff00; }
  .ps-acc.orange > .ps-sum { color: #ff6b00; }
  .ps-body { padding: 14px 16px; border-top: 1px solid #262626; }
  .ps-sub { background: #181818; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; margin-bottom: 10px; }
  .ps-sub > .ps-sum { font-size: 0.95rem; padding: 11px 14px; color: #ffffff; background: #1b1b1b; }
  .ps-sub[open] > .ps-sum { color: #ccff00; }
  .ps-img-box { background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center; margin: 10px 0; }
  .ps-img-box img { max-width: 100%; height: auto; border-radius: 4px; display: block; margin: 0 auto; }
  .ps-qr-card { background: #1a1a1a; border: 2px solid #ccff00; border-radius: 8px; padding: 14px; text-align: center; margin: 12px 0; }
  .ps-qr-card img { background: #ffffff; padding: 8px; border-radius: 6px; width: 140px; height: 140px; image-rendering: pixelated; display: block; margin: 0 auto 8px auto; }
  .ps-mini-tip { background: #121212; border: 1px solid #2a2a2a; border-radius: 6px; margin-top: 10px; }
  .ps-mini-tip > summary { list-style: none; cursor: pointer; padding: 8px 12px; font-size: 0.84rem; font-weight: 600; color: #aaaaaa; display: flex; justify-content: space-between; align-items: center; user-select: none; }
  .ps-mini-tip > summary::-webkit-details-marker { display: none; }
  .ps-mini-tip > summary::after { content: "▼"; font-size: 0.7rem; color: #777777; transition: transform 0.2s ease; }
  .ps-mini-tip[open] > summary { color: #ff6b00; border-bottom: 1px solid #242424; }
  .ps-mini-tip[open] > summary::after { transform: rotate(180deg); color: #ff6b00; }
</style>

<div class="ps-wrap">
  <details class="ps-acc" open>
    <summary class="ps-sum">🖨️ PRINTER SETUP &amp; LOADING LABELS</summary>
    <div class="ps-body">

      <!-- 1. Connecting a Printer -->
      <details class="ps-sub" open>
        <summary class="ps-sum">1. Connecting a Printer</summary>
        <div class="ps-body">
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px; font-size: 0.9rem; line-height: 1.4;">
            The device will prompt for a printer when a Problem Solve function requires it.
            <span style="color: #ff6b00; font-weight: bold;">Connecting one via settings does not currently work.</span>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">1</div>
              <div>When the prompt appears, scan the QR code on the printer you want to use.</div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_printer_prompt.jpg" alt="Scan Printer QR Code" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">2</div>
              <div>
                The printer will display a confirmation request:
                <div style="margin-top: 6px; padding-left: 12px; border-left: 2px solid #ff6b00; color: #aaaaaa; font-size: 0.9rem;">
                  &bull; On the big printers: hit the <span style="color: #ccff00; font-weight: bold;">Check mark</span> on the screen<br/>
                  &bull; On the portable printers: hit the button directly under <span style="color: #ccff00; font-weight: bold;">Accept</span>
                </div>
              </div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/portable_printer_accept.jpg" alt="Printer Screen Confirmation" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">3</div>
              <div>At the same time, your device will also ask for confirmation. <span style="color: #ff6b00; font-weight: bold;">You must confirm on both or the connection will fail.</span></div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_printer_pair.jpg" alt="Device Screen Confirmation" />
            </div>
          </div>

          <!-- Troubleshooting & Multi-Device Tips -->
          <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.4); border-radius: 6px; padding: 12px; margin-bottom: 12px; font-size: 0.85rem; line-height: 1.45; color: #aaaaaa;">
            <div style="margin-bottom: 8px;">&#9888;&#65039; Sometimes the portable printers connect without asking for confirmation. This is not always the case, so don&rsquo;t just assume it connected without checking if it&rsquo;s asking for confirmation.</div>
            <div style="margin-bottom: 8px;">&#9888;&#65039; The printers are fickle. You may have to attempt the connection more than once before it works.</div>
            <div style="margin-bottom: 10px;">&#9888;&#65039; If a printer refuses to connect, first go into your device settings and make sure your <span style="color: #ccff00; font-weight: bold;">Bluetooth is enabled</span> (it turns off by itself sometimes). If that is not the issue, try a different printer, as some printers are just picky about the devices they will connect to.</div>

            <!-- New Multi-Device & Switching Tip -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 10px; color: #cccccc;">
              <div style="margin-bottom: 6px;">The big printers (and sometimes the portable printers) allow multiple devices to connect at the same time. A portable printer may refuse to connect without explanation if another device is already connected to it.</div>
              <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                <li>Disconnecting a device so someone else can use the printer, or switching your device to another printer, is not always as straightforward as it should be.</li>
                <li>Try rebooting the printer, rebooting the device, temporarily turning off the device's Bluetooth, connecting to the printer you want with the other turned off, and so on. It is not impossible, just annoying sometimes.</li>
              </ul>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; font-size: 0.9rem; text-align: center; line-height: 1.4;">
            Once connected, the label you were attempting to print may not automatically go through. You will often need to hit <span style="color: #ccff00; font-weight: bold;">Print Label</span> again on your device.
          </div>
        </div>
      </details>

      <!-- 2. Loading the Labels -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Loading the Labels (Big &amp; Portable Printers)</summary>
        <div class="ps-body">
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.92rem; line-height: 1.5; color: #dddddd;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              &bull; Portable printers use only a specific roll of labels (the ones in the thin white box) &ndash; nothing else fits properly.
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">
              &bull; The big printers can be frustrating, between the complexity of loading the labels, the diagram inside that doesn't quite match the model, and the easily confused sensors. <strong style="color: #ccff00;">When properly loaded, it looks like this:</strong>
            </div>
          </div>

          <div class="ps-img-box" style="margin-top: 12px; padding: 8px;">
            <img src="https://res.cloudinary.com/melthesql/image/upload/big_printer_1.jpg" alt="Big Printer Loaded Properly" style="width: 100%; max-width: 100%;" />
          </div>

          <!-- Reference Links & Video Walkthrough -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-radius: 6px; padding: 10px 12px; margin-top: 10px; font-size: 0.86rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 8px;">
            <div>
              &#128216; <a href="https://docs.zebra.com/us/en/printers/industrial/zt411-zt421-ug/c-zt4x1-setup/c-zt4x1-load-the-media/t-zt4x1-using-peel-off-mode-with-or-without-liner-take-up.html" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Zebra Diagram &amp; Step-by-Step Loading Guide</a>
            </div>
            <div>
              &#127909; <a href="https://www.youtube.com/watch?v=qHJLx83E678" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Video Walkthrough: Loading the Printer</a>
              <div style="color: #999999; font-size: 0.82rem; margin-top: 3px; padding-left: 18px;">
                <em>Note: Our printer is a ZT411, but the one in the video loads the same way &mdash; skip the part with the ribbon for our printer.</em>
              </div>
            </div>
          </div>

          <!-- Subtle Collapsible Tip: Clearing the "Media Out" Error -->
          <details class="ps-mini-tip">
            <summary>&#128295; Quick Fix: Clearing the &ldquo;Media Out&rdquo; Error</summary>
            <div style="padding: 10px 12px; font-size: 0.83rem; line-height: 1.45; color: #bbbbbb;">
              <ol style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                <li><strong style="color: #e0e0e0;">Check the sensor slot:</strong> Make sure the label strip is threaded <strong>inside</strong> the fork-shaped media sensor (between the upper and lower sensor pieces), not riding above or below it.</li>
                <li><strong style="color: #e0e0e0;">Align the green sensor light:</strong> Lift the printhead and verify the glowing green light inside the sensor slot shines directly through the <strong>gap</strong> between labels (or onto the label web), not off the outer edge. Slide the sensor horizontally if needed.</li>
                <li><strong style="color: #e0e0e0;">Seat the roll against the back wall:</strong> Push the label roll all the way in against the inner frame and slide the outer guide snug so the labels cannot drift away from the sensor.</li>
                <li><strong style="color: #e0e0e0;">Run a quick calibration:</strong> Close the printhead, press <strong>Pause</strong> to clear the alert, or hold <strong>Pause + Cancel</strong> for 2 seconds (or tap <strong>Menu &gt; Print &gt; Sensors &gt; Manual Calibration</strong> on the touchscreen) so the printer re-learns the label gap.</li>
              </ol>
            </div>
          </details>
        </div>
      </details>

      <!-- 3. Fixing "Bucktoothed" Labels (Portable Printers) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Fixing &ldquo;Bucktoothed&rdquo; Labels (Portable Printers)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #dddddd;">
          <p style="margin-top: 0; margin-bottom: 8px; color: #ffffff; font-weight: 600;">
            If a portable printer is printing "bucktoothed" labels (only two QR codes instead of four, information scrunched into the middle or missing)
          </p>
          <ul style="margin: 0 0 12px 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
            <li>Hit the button under the <strong style="color: #ccff00;">Home</strong> icon, then hit it again for Settings (highlighted gear icon).</li>
            <li>Use the left/right buttons to find Label Width. It will ask for a password when you select it or try to adjust it (the default is <strong style="color: #ccff00;">1234</strong>).</li>
            <li>Adjust the width to <strong style="color: #ccff00;">800</strong> with the up/down buttons and back out to the <strong style="color: #ccff00;">Home</strong> screen. Labels should look normal now.</li>
          </ul>
          <div style="background: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px 12px; border-radius: 4px; font-size: 0.86rem; color: #cccccc;">
            &bull; Keep in mind: The label width will stay that way while you're using the printer, but the setting won't save permanently. If the printer is turned off, it goes back to that wrong setting from IT's end and needs to be adjusted again.
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

  es: `
  <style>
  .ps-wrap { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #ffffff; width: 100%; box-sizing: border-box; }
  .ps-acc { background: #121212; border: 1px solid #2c2c2c; border-left: 5px solid #ccff00; border-radius: 8px; margin-bottom: 12px; overflow: hidden; }
  .ps-acc[open] { border-color: #444444; border-left-color: #ccff00; }
  .ps-acc.orange { border-left-color: #ff6b00; }
  .ps-sum { list-style: none; cursor: pointer; padding: 14px 16px; font-weight: 700; font-size: 1.05rem; color: #ccff00; display: flex; justify-content: space-between; align-items: center; user-select: none; background: #161616; }
  .ps-sum::-webkit-details-marker { display: none; }
  .ps-sum::after { content: "▼"; font-size: 0.8rem; color: #aaaaaa; transition: transform 0.2s ease; }
  .ps-acc[open] > .ps-sum::after { transform: rotate(180deg); color: #ccff00; }
  .ps-acc.orange > .ps-sum { color: #ff6b00; }
  .ps-body { padding: 14px 16px; border-top: 1px solid #262626; }
  .ps-sub { background: #181818; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; margin-bottom: 10px; }
  .ps-sub > .ps-sum { font-size: 0.95rem; padding: 11px 14px; color: #ffffff; background: #1b1b1b; }
  .ps-sub[open] > .ps-sum { color: #ccff00; }
  .ps-img-box { background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center; margin: 10px 0; }
  .ps-img-box img { max-width: 100%; height: auto; border-radius: 4px; display: block; margin: 0 auto; }
  .ps-qr-card { background: #1a1a1a; border: 2px solid #ccff00; border-radius: 8px; padding: 14px; text-align: center; margin: 12px 0; }
  .ps-qr-card img { background: #ffffff; padding: 8px; border-radius: 6px; width: 140px; height: 140px; image-rendering: pixelated; display: block; margin: 0 auto 8px auto; }
  .ps-mini-tip { background: #121212; border: 1px solid #2a2a2a; border-radius: 6px; margin-top: 10px; }
  .ps-mini-tip > summary { list-style: none; cursor: pointer; padding: 8px 12px; font-size: 0.84rem; font-weight: 600; color: #aaaaaa; display: flex; justify-content: space-between; align-items: center; user-select: none; }
  .ps-mini-tip > summary::-webkit-details-marker { display: none; }
  .ps-mini-tip > summary::after { content: "▼"; font-size: 0.7rem; color: #777777; transition: transform 0.2s ease; }
  .ps-mini-tip[open] > summary { color: #ff6b00; border-bottom: 1px solid #242424; }
  .ps-mini-tip[open] > summary::after { transform: rotate(180deg); color: #ff6b00; }
</style>

<div class="ps-wrap">
  <details class="ps-acc" open>
    <summary class="ps-sum">🖨️ CONFIGURACIÓN DE IMPRESORA Y CARGA DE ETIQUETAS</summary>
    <div class="ps-body">

      <!-- 1. Connecting a Printer -->
      <details class="ps-sub" open>
        <summary class="ps-sum">1. Conectar una impresora</summary>
        <div class="ps-body">
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px; font-size: 0.9rem; line-height: 1.4;">
            El dispositivo solicitará una impresora cuando una función de Problem Solve lo requiera.
            <span style="color: #ff6b00; font-weight: bold;">Conectar una a través de los ajustes no funciona actualmente.</span>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">1</div>
              <div>Cuando aparezca la solicitud, escanea el código QR de la impresora que deseas usar.</div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_printer_prompt.jpg" alt="Scan Printer QR Code" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">2</div>
              <div>
                La impresora mostrará una solicitud de confirmación:
                <div style="margin-top: 6px; padding-left: 12px; border-left: 2px solid #ff6b00; color: #aaaaaa; font-size: 0.9rem;">
                  &bull; En las impresoras grandes: presiona la <span style="color: #ccff00; font-weight: bold;">marca de verificación</span> en la pantalla<br/>
                  &bull; En las impresoras portátiles: presiona el botón directamente debajo de <span style="color: #ccff00; font-weight: bold;">Accept</span>
                </div>
              </div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/portable_printer_accept.jpg" alt="Printer Screen Confirmation" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">3</div>
              <div>Al mismo tiempo, tu dispositivo también pedirá confirmación. <span style="color: #ff6b00; font-weight: bold;">Debes confirmar en ambos o la conexión fallará.</span></div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_printer_pair.jpg" alt="Device Screen Confirmation" />
            </div>
          </div>

          <!-- Troubleshooting & Multi-Device Tips -->
          <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.4); border-radius: 6px; padding: 12px; margin-bottom: 12px; font-size: 0.85rem; line-height: 1.45; color: #aaaaaa;">
            <div style="margin-bottom: 8px;">&#9888;&#65039; A veces las impresoras portátiles se conectan sin pedir confirmación. Este no siempre es el caso, así que no asumas que se conectó sin revisar si está pidiendo confirmación.</div>
            <div style="margin-bottom: 8px;">&#9888;&#65039; Las impresoras son temperamentales. Es posible que tengas que intentar la conexión más de una vez antes de que funcione.</div>
            <div style="margin-bottom: 10px;">&#9888;&#65039; Si una impresora se niega a conectarse, primero ve a los ajustes de tu dispositivo y asegúrate de que el <span style="color: #ccff00; font-weight: bold;">Bluetooth esté activado</span> (a veces se apaga solo). Si ese no es el problema, prueba con otra impresora, ya que algunas impresoras simplemente son exigentes con los dispositivos a los que se conectan.</div>

            <!-- New Multi-Device & Switching Tip -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 10px; color: #cccccc;">
              <div style="margin-bottom: 6px;">Las impresoras grandes (y a veces las portátiles) permiten que se conecten varios dispositivos al mismo tiempo. Una impresora portátil puede negarse a conectarse sin explicación si otro dispositivo ya está conectado a ella.</div>
              <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                <li>Desconectar un dispositivo para que otra persona pueda usar la impresora, o cambiar tu dispositivo a otra impresora, no siempre es tan sencillo como debería ser.</li>
                <li>Intenta reiniciar la impresora, reiniciar el dispositivo, apagar temporalmente el Bluetooth del dispositivo, conectarte a la impresora que quieres con la otra apagada, etc. No es imposible, solo molesto a veces.</li>
              </ul>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; font-size: 0.9rem; text-align: center; line-height: 1.4;">
            Una vez conectada, es posible que la etiqueta que intentabas imprimir no salga automáticamente. A menudo tendrás que presionar <span style="color: #ccff00; font-weight: bold;">Print Label</span> nuevamente en tu dispositivo.
          </div>
        </div>
      </details>

      <!-- 2. Loading the Labels -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Cargar las etiquetas (impresoras grandes y portátiles)</summary>
        <div class="ps-body">
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.92rem; line-height: 1.5; color: #dddddd;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              &bull; Las impresoras portátiles usan únicamente un rollo específico de etiquetas (las que vienen en la caja blanca delgada) &ndash; nada más cabe correctamente.
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">
              &bull; Las impresoras grandes pueden ser frustrantes, entre la complejidad de cargar las etiquetas, el diagrama interior que no coincide del todo con el modelo y los sensores que se confunden fácilmente. <strong style="color: #ccff00;">Cuando está cargada correctamente, se ve así:</strong>
            </div>
          </div>

          <div class="ps-img-box" style="margin-top: 12px; padding: 8px;">
            <img src="https://res.cloudinary.com/melthesql/image/upload/big_printer_1.jpg" alt="Big Printer Loaded Properly" style="width: 100%; max-width: 100%;" />
          </div>

          <!-- Reference Links & Video Walkthrough -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-radius: 6px; padding: 10px 12px; margin-top: 10px; font-size: 0.86rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 8px;">
            <div>
              &#128216; <a href="https://docs.zebra.com/us/en/printers/industrial/zt411-zt421-ug/c-zt4x1-setup/c-zt4x1-load-the-media/t-zt4x1-using-peel-off-mode-with-or-without-liner-take-up.html" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Diagrama de Zebra y guía paso a paso para cargar</a>
            </div>
            <div>
              &#127909; <a href="https://www.youtube.com/watch?v=qHJLx83E678" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Video tutorial: Cómo cargar la impresora</a>
              <div style="color: #999999; font-size: 0.82rem; margin-top: 3px; padding-left: 18px;">
                <em>Nota: Nuestra impresora es una ZT411, pero la del video se carga de la misma manera &mdash; omite la parte de la cinta (ribbon) para nuestra impresora.</em>
              </div>
            </div>
          </div>

          <!-- Subtle Collapsible Tip: Clearing the "Media Out" Error -->
          <details class="ps-mini-tip">
            <summary>&#128295; Solución rápida: Borrar el error &ldquo;Media Out&rdquo;</summary>
            <div style="padding: 10px 12px; font-size: 0.83rem; line-height: 1.45; color: #bbbbbb;">
              <ol style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                <li><strong style="color: #e0e0e0;">Revisa la ranura del sensor:</strong> Asegúrate de que la tira de etiquetas pase <strong>por dentro</strong> del sensor de medios en forma de horquilla (entre las piezas superior e inferior del sensor), no por encima ni por debajo.</li>
                <li><strong style="color: #e0e0e0;">Alinea la luz verde del sensor:</strong> Levanta el cabezal de impresión y verifica que la luz verde brillante dentro de la ranura del sensor alumbre directamente a través del <strong>espacio</strong> entre etiquetas (o sobre la banda de etiquetas), no fuera del borde exterior. Desliza el sensor horizontalmente si es necesario.</li>
                <li><strong style="color: #e0e0e0;">Asienta el rollo contra la pared trasera:</strong> Empuja el rollo de etiquetas completamente hacia adentro contra el marco interior y desliza la guía exterior para que quede ajustada y las etiquetas no se desvíen del sensor.</li>
                <li><strong style="color: #e0e0e0;">Ejecuta una calibración rápida:</strong> Cierra el cabezal de impresión, presiona <strong>Pause</strong> para borrar la alerta, o mantén presionado <strong>Pause + Cancel</strong> durante 2 segundos (o toca <strong>Menu &gt; Print &gt; Sensors &gt; Manual Calibration</strong> en la pantalla táctil) para que la impresora vuelva a detectar el espacio entre etiquetas.</li>
              </ol>
            </div>
          </details>
        </div>
      </details>

      <!-- 3. Fixing "Bucktoothed" Labels (Portable Printers) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Arreglar etiquetas &ldquo;dientudas&rdquo; (impresoras portátiles)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #dddddd;">
          <p style="margin-top: 0; margin-bottom: 8px; color: #ffffff; font-weight: 600;">
            Si una impresora portátil está imprimiendo etiquetas "dientudas" (solo dos códigos QR en lugar de cuatro, información apretada en el medio o faltante)
          </p>
          <ul style="margin: 0 0 12px 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
            <li>Presiona el botón debajo del ícono <strong style="color: #ccff00;">Home</strong>, luego presiónalo de nuevo para Settings (ícono de engranaje resaltado).</li>
            <li>Usa los botones izquierda/derecha para buscar Label Width. Pedirá una contraseña cuando lo selecciones o intentes ajustarlo (la predeterminada es <strong style="color: #ccff00;">1234</strong>).</li>
            <li>Ajusta el ancho a <strong style="color: #ccff00;">800</strong> con los botones arriba/abajo y regresa a la pantalla <strong style="color: #ccff00;">Home</strong>. Las etiquetas deberían verse normales ahora.</li>
          </ul>
          <div style="background: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px 12px; border-radius: 4px; font-size: 0.86rem; color: #cccccc;">
            &bull; Ten en cuenta: El ancho de la etiqueta se mantendrá así mientras uses la impresora, pero el ajuste no se guarda permanentemente. Si la impresora se apaga, vuelve a ese ajuste incorrecto configurado por IT y deberá ajustarse nuevamente.
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,
 
  fr: `
  <style>
  .ps-wrap { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #ffffff; width: 100%; box-sizing: border-box; }
  .ps-acc { background: #121212; border: 1px solid #2c2c2c; border-left: 5px solid #ccff00; border-radius: 8px; margin-bottom: 12px; overflow: hidden; }
  .ps-acc[open] { border-color: #444444; border-left-color: #ccff00; }
  .ps-acc.orange { border-left-color: #ff6b00; }
  .ps-sum { list-style: none; cursor: pointer; padding: 14px 16px; font-weight: 700; font-size: 1.05rem; color: #ccff00; display: flex; justify-content: space-between; align-items: center; user-select: none; background: #161616; }
  .ps-sum::-webkit-details-marker { display: none; }
  .ps-sum::after { content: "▼"; font-size: 0.8rem; color: #aaaaaa; transition: transform 0.2s ease; }
  .ps-acc[open] > .ps-sum::after { transform: rotate(180deg); color: #ccff00; }
  .ps-acc.orange > .ps-sum { color: #ff6b00; }
  .ps-body { padding: 14px 16px; border-top: 1px solid #262626; }
  .ps-sub { background: #181818; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; margin-bottom: 10px; }
  .ps-sub > .ps-sum { font-size: 0.95rem; padding: 11px 14px; color: #ffffff; background: #1b1b1b; }
  .ps-sub[open] > .ps-sum { color: #ccff00; }
  .ps-img-box { background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center; margin: 10px 0; }
  .ps-img-box img { max-width: 100%; height: auto; border-radius: 4px; display: block; margin: 0 auto; }
  .ps-qr-card { background: #1a1a1a; border: 2px solid #ccff00; border-radius: 8px; padding: 14px; text-align: center; margin: 12px 0; }
  .ps-qr-card img { background: #ffffff; padding: 8px; border-radius: 6px; width: 140px; height: 140px; image-rendering: pixelated; display: block; margin: 0 auto 8px auto; }
  .ps-mini-tip { background: #121212; border: 1px solid #2a2a2a; border-radius: 6px; margin-top: 10px; }
  .ps-mini-tip > summary { list-style: none; cursor: pointer; padding: 8px 12px; font-size: 0.84rem; font-weight: 600; color: #aaaaaa; display: flex; justify-content: space-between; align-items: center; user-select: none; }
  .ps-mini-tip > summary::-webkit-details-marker { display: none; }
  .ps-mini-tip > summary::after { content: "▼"; font-size: 0.7rem; color: #777777; transition: transform 0.2s ease; }
  .ps-mini-tip[open] > summary { color: #ff6b00; border-bottom: 1px solid #242424; }
  .ps-mini-tip[open] > summary::after { transform: rotate(180deg); color: #ff6b00; }
</style>

<div class="ps-wrap">
  <details class="ps-acc" open>
    <summary class="ps-sum">🖨️ CONFIGURATION D&rsquo;IMPRIMANTE ET CHARGEMENT DES &Eacute;TIQUETTES</summary>
    <div class="ps-body">

      <!-- 1. Connecting a Printer -->
      <details class="ps-sub" open>
        <summary class="ps-sum">1. Connecter une imprimante</summary>
        <div class="ps-body">
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px; font-size: 0.9rem; line-height: 1.4;">
            L&rsquo;appareil demandera une imprimante lorsqu&rsquo;une fonction de Problem Solve le n&eacute;cessite.
            <span style="color: #ff6b00; font-weight: bold;">En connecter une via les param&egrave;tres ne fonctionne pas actuellement.</span>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">1</div>
              <div>Lorsque l&rsquo;invite appara&icirc;t, scannez le code QR sur l&rsquo;imprimante que vous souhaitez utiliser.</div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_printer_prompt.jpg" alt="Scan Printer QR Code" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">2</div>
              <div>
                L&rsquo;imprimante affichera une demande de confirmation :
                <div style="margin-top: 6px; padding-left: 12px; border-left: 2px solid #ff6b00; color: #aaaaaa; font-size: 0.9rem;">
                  &bull; Sur les grandes imprimantes : appuyez sur la <span style="color: #ccff00; font-weight: bold;">coche</span> sur l&rsquo;&eacute;cran<br/>
                  &bull; Sur les imprimantes portables : appuyez sur le bouton directement sous <span style="color: #ccff00; font-weight: bold;">Accept</span>
                </div>
              </div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/portable_printer_accept.jpg" alt="Printer Screen Confirmation" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">3</div>
              <div>En m&ecirc;me temps, votre appareil demandera &eacute;galement une confirmation. <span style="color: #ff6b00; font-weight: bold;">Vous devez confirmer sur les deux ou la connexion &eacute;chouera.</span></div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_printer_pair.jpg" alt="Device Screen Confirmation" />
            </div>
          </div>

          <!-- Troubleshooting & Multi-Device Tips -->
          <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.4); border-radius: 6px; padding: 12px; margin-bottom: 12px; font-size: 0.85rem; line-height: 1.45; color: #aaaaaa;">
            <div style="margin-bottom: 8px;">&#9888;&#65039; Parfois, les imprimantes portables se connectent sans demander de confirmation. Ce n&rsquo;est pas toujours le cas, alors ne supposez pas qu&rsquo;elle est connect&eacute;e sans v&eacute;rifier si elle demande une confirmation.</div>
            <div style="margin-bottom: 8px;">&#9888;&#65039; Les imprimantes sont capricieuses. Vous devrez peut-&ecirc;tre tenter la connexion plusieurs fois avant que cela fonctionne.</div>
            <div style="margin-bottom: 10px;">&#9888;&#65039; Si une imprimante refuse de se connecter, allez d&rsquo;abord dans les param&egrave;tres de votre appareil et assurez-vous que le <span style="color: #ccff00; font-weight: bold;">Bluetooth est activ&eacute;</span> (il se d&eacute;sactive parfois tout seul). Si ce n&rsquo;est pas le probl&egrave;me, essayez une autre imprimante, car certaines imprimantes sont simplement exigeantes quant aux appareils auxquels elles se connectent.</div>

            <!-- New Multi-Device & Switching Tip -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 10px; color: #cccccc;">
              <div style="margin-bottom: 6px;">Les grandes imprimantes (et parfois les imprimantes portables) permettent &agrave; plusieurs appareils de se connecter en m&ecirc;me temps. Une imprimante portable peut refuser de se connecter sans explication si un autre appareil y est d&eacute;j&agrave; connect&eacute;.</div>
              <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                <li>D&eacute;connecter un appareil pour qu&rsquo;une autre personne puisse utiliser l&rsquo;imprimante, ou faire passer votre appareil sur une autre imprimante, n&rsquo;est pas toujours aussi simple que cela devrait l&rsquo;&ecirc;tre.</li>
                <li>Essayez de red&eacute;marrer l&rsquo;imprimante, de red&eacute;marrer l&rsquo;appareil, de d&eacute;sactiver temporairement le Bluetooth de l&rsquo;appareil, de vous connecter &agrave; l&rsquo;imprimante souhait&eacute;e avec l&rsquo;autre &eacute;teint, etc. Ce n&rsquo;est pas impossible, juste aga&ccedil;ant parfois.</li>
              </ul>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; font-size: 0.9rem; text-align: center; line-height: 1.4;">
            Une fois connect&eacute;e, l&rsquo;&eacute;tiquette que vous tentiez d&rsquo;imprimer ne s&rsquo;imprimera pas n&eacute;cessairement automatiquement. Vous devrez souvent appuyer &agrave; nouveau sur <span style="color: #ccff00; font-weight: bold;">Print Label</span> sur votre appareil.
          </div>
        </div>
      </details>

      <!-- 2. Loading the Labels -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Charger les &eacute;tiquettes (grandes imprimantes et imprimantes portables)</summary>
        <div class="ps-body">
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.92rem; line-height: 1.5; color: #dddddd;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              &bull; Les imprimantes portables utilisent uniquement un rouleau d&rsquo;&eacute;tiquettes sp&eacute;cifique (ceux dans la fine bo&icirc;te blanche) &ndash; rien d&rsquo;autre ne s&rsquo;adapte correctement.
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">
              &bull; Les grandes imprimantes peuvent &ecirc;tre frustrantes, entre la complexit&eacute; du chargement des &eacute;tiquettes, le sch&eacute;ma &agrave; l&rsquo;int&eacute;rieur qui ne correspond pas tout &agrave; fait au mod&egrave;le et les capteurs qui se trompent facilement. <strong style="color: #ccff00;">Lorsqu&rsquo;elle est correctement charg&eacute;e, cela ressemble &agrave; ceci :</strong>
            </div>
          </div>

          <div class="ps-img-box" style="margin-top: 12px; padding: 8px;">
            <img src="https://res.cloudinary.com/melthesql/image/upload/big_printer_1.jpg" alt="Big Printer Loaded Properly" style="width: 100%; max-width: 100%;" />
          </div>

          <!-- Reference Links & Video Walkthrough -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-radius: 6px; padding: 10px 12px; margin-top: 10px; font-size: 0.86rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 8px;">
            <div>
              &#128216; <a href="https://docs.zebra.com/us/en/printers/industrial/zt411-zt421-ug/c-zt4x1-setup/c-zt4x1-load-the-media/t-zt4x1-using-peel-off-mode-with-or-without-liner-take-up.html" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Sch&eacute;ma Zebra et guide de chargement &eacute;tape par &eacute;tape</a>
            </div>
            <div>
              &#127909; <a href="https://www.youtube.com/watch?v=qHJLx83E678" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Vid&eacute;o explicative : Charger l&rsquo;imprimante</a>
              <div style="color: #999999; font-size: 0.82rem; margin-top: 3px; padding-left: 18px;">
                <em>Remarque : Notre imprimante est une ZT411, mais celle de la vid&eacute;o se charge de la m&ecirc;me fa&ccedil;on &mdash; sautez la partie avec le ruban pour notre imprimante.</em>
              </div>
            </div>
          </div>

          <!-- Subtle Collapsible Tip: Clearing the "Media Out" Error -->
          <details class="ps-mini-tip">
            <summary>&#128295; Astuce rapide : Effacer l&rsquo;erreur &laquo; Media Out &raquo;</summary>
            <div style="padding: 10px 12px; font-size: 0.83rem; line-height: 1.45; color: #bbbbbb;">
              <ol style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                <li><strong style="color: #e0e0e0;">V&eacute;rifiez la fente du capteur :</strong> Assurez-vous que la bande d&rsquo;&eacute;tiquettes est pass&eacute;e <strong>&agrave; l&rsquo;int&eacute;rieur</strong> du capteur de support en forme de fourche (entre les pi&egrave;ces sup&eacute;rieure et inf&eacute;rieure du capteur), et non au-dessus ou en dessous.</li>
                <li><strong style="color: #e0e0e0;">Alignez le voyant vert du capteur :</strong> Soulevez la t&ecirc;te d&rsquo;impression et v&eacute;rifiez que le voyant vert brillant &agrave; l&rsquo;int&eacute;rieur de la fente du capteur brille directement &agrave; travers l&rsquo;<strong>espace</strong> entre les &eacute;tiquettes (ou sur la bande d&rsquo;&eacute;tiquettes), et non sur le bord ext&eacute;rieur. Faites glisser le capteur horizontalement si n&eacute;cessaire.</li>
                <li><strong style="color: #e0e0e0;">Calez le rouleau contre la paroi arri&egrave;re :</strong> Poussez le rouleau d&rsquo;&eacute;tiquettes &agrave; fond contre le ch&acirc;ssis int&eacute;rieur et faites glisser le guide ext&eacute;rieur bien ajust&eacute; afin que les &eacute;tiquettes ne puissent pas s&rsquo;&eacute;carter du capteur.</li>
                <li><strong style="color: #e0e0e0;">Lancez un calibrage rapide :</strong> Fermez la t&ecirc;te d&rsquo;impression, appuyez sur <strong>Pause</strong> pour effacer l&rsquo;alerte, ou maintenez <strong>Pause + Cancel</strong> pendant 2 secondes (ou touchez <strong>Menu &gt; Print &gt; Sensors &gt; Manual Calibration</strong> sur l&rsquo;&eacute;cran tactile) afin que l&rsquo;imprimante r&eacute;apprenne l&rsquo;espace entre les &eacute;tiquettes.</li>
              </ol>
            </div>
          </details>
        </div>
      </details>

      <!-- 3. Fixing "Bucktoothed" Labels (Portable Printers) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Corriger les &eacute;tiquettes &laquo; &agrave; dents de lapin &raquo; (imprimantes portables)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #dddddd;">
          <p style="margin-top: 0; margin-bottom: 8px; color: #ffffff; font-weight: 600;">
            Si une imprimante portable imprime des &eacute;tiquettes &laquo; &agrave; dents de lapin &raquo; (seulement deux codes QR au lieu de quatre, informations tass&eacute;es au milieu ou manquantes)
          </p>
          <ul style="margin: 0 0 12px 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
            <li>Appuyez sur le bouton sous l&rsquo;ic&ocirc;ne <strong style="color: #ccff00;">Home</strong>, puis appuyez de nouveau dessus pour Settings (ic&ocirc;ne d&rsquo;engrenage en surbrillance).</li>
            <li>Utilisez les boutons gauche/droite pour trouver Label Width. Un mot de passe sera demand&eacute; lorsque vous le s&eacute;lectionnez ou tentez de l&rsquo;ajuster (la valeur par d&eacute;faut est <strong style="color: #ccff00;">1234</strong>).</li>
            <li>R&eacute;glez la largeur sur <strong style="color: #ccff00;">800</strong> avec les boutons haut/bas et revenez &agrave; l&rsquo;&eacute;cran <strong style="color: #ccff00;">Home</strong>. Les &eacute;tiquettes devraient maintenant s&rsquo;afficher normalement.</li>
          </ul>
          <div style="background: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px 12px; border-radius: 4px; font-size: 0.86rem; color: #cccccc;">
            &bull; Gardez &agrave; l&rsquo;esprit : La largeur de l&rsquo;&eacute;tiquette restera ainsi pendant que vous utilisez l&rsquo;imprimante, mais le r&eacute;glage ne s&rsquo;enregistre pas de fa&ccedil;on permanente. Si l&rsquo;imprimante est &eacute;teinte, elle revient &agrave; ce mauvais r&eacute;glage c&ocirc;t&eacute; informatique et doit &ecirc;tre r&eacute;gl&eacute;e &agrave; nouveau.
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

  ht: `
  <style>
  .ps-wrap { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #ffffff; width: 100%; box-sizing: border-box; }
  .ps-acc { background: #121212; border: 1px solid #2c2c2c; border-left: 5px solid #ccff00; border-radius: 8px; margin-bottom: 12px; overflow: hidden; }
  .ps-acc[open] { border-color: #444444; border-left-color: #ccff00; }
  .ps-acc.orange { border-left-color: #ff6b00; }
  .ps-sum { list-style: none; cursor: pointer; padding: 14px 16px; font-weight: 700; font-size: 1.05rem; color: #ccff00; display: flex; justify-content: space-between; align-items: center; user-select: none; background: #161616; }
  .ps-sum::-webkit-details-marker { display: none; }
  .ps-sum::after { content: "▼"; font-size: 0.8rem; color: #aaaaaa; transition: transform 0.2s ease; }
  .ps-acc[open] > .ps-sum::after { transform: rotate(180deg); color: #ccff00; }
  .ps-acc.orange > .ps-sum { color: #ff6b00; }
  .ps-body { padding: 14px 16px; border-top: 1px solid #262626; }
  .ps-sub { background: #181818; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; margin-bottom: 10px; }
  .ps-sub > .ps-sum { font-size: 0.95rem; padding: 11px 14px; color: #ffffff; background: #1b1b1b; }
  .ps-sub[open] > .ps-sum { color: #ccff00; }
  .ps-img-box { background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center; margin: 10px 0; }
  .ps-img-box img { max-width: 100%; height: auto; border-radius: 4px; display: block; margin: 0 auto; }
  .ps-qr-card { background: #1a1a1a; border: 2px solid #ccff00; border-radius: 8px; padding: 14px; text-align: center; margin: 12px 0; }
  .ps-qr-card img { background: #ffffff; padding: 8px; border-radius: 6px; width: 140px; height: 140px; image-rendering: pixelated; display: block; margin: 0 auto 8px auto; }
  .ps-mini-tip { background: #121212; border: 1px solid #2a2a2a; border-radius: 6px; margin-top: 10px; }
  .ps-mini-tip > summary { list-style: none; cursor: pointer; padding: 8px 12px; font-size: 0.84rem; font-weight: 600; color: #aaaaaa; display: flex; justify-content: space-between; align-items: center; user-select: none; }
  .ps-mini-tip > summary::-webkit-details-marker { display: none; }
  .ps-mini-tip > summary::after { content: "▼"; font-size: 0.7rem; color: #777777; transition: transform 0.2s ease; }
  .ps-mini-tip[open] > summary { color: #ff6b00; border-bottom: 1px solid #242424; }
  .ps-mini-tip[open] > summary::after { transform: rotate(180deg); color: #ff6b00; }
</style>

<div class="ps-wrap">
  <details class="ps-acc" open>
    <summary class="ps-sum">🖨️ KONFIGIRASYON ENPRIMANT AK CHAJMAN ETIK&Egrave;T</summary>
    <div class="ps-body">

      <!-- 1. Connecting a Printer -->
      <details class="ps-sub" open>
        <summary class="ps-sum">1. Konekte yon enprimant</summary>
        <div class="ps-body">
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px; font-size: 0.9rem; line-height: 1.4;">
            Apar&egrave;y la ap mande yon enprimant l&egrave; yon fonksyon Problem Solve mande sa.
            <span style="color: #ff6b00; font-weight: bold;">Konekte youn atrav&egrave; param&egrave;t yo pa mache kounye a.</span>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">1</div>
              <div>L&egrave; envit la par&egrave;t, eskane k&ograve;d QR ki sou enprimant ou vle itilize a.</div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_printer_prompt.jpg" alt="Scan Printer QR Code" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">2</div>
              <div>
                Enprimant lan ap montre yon demann konfimasyon :
                <div style="margin-top: 6px; padding-left: 12px; border-left: 2px solid #ff6b00; color: #aaaaaa; font-size: 0.9rem;">
                  &bull; Sou gwo enprimant yo : peze <span style="color: #ccff00; font-weight: bold;">mak tcheke a</span> sou ekran an<br/>
                  &bull; Sou enprimant p&ograve;tab yo : peze bouton ki dir&egrave;kteman anba <span style="color: #ccff00; font-weight: bold;">Accept</span>
                </div>
              </div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/portable_printer_accept.jpg" alt="Printer Screen Confirmation" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">3</div>
              <div>An menm tan, apar&egrave;y ou an ap mande konfimasyon tou. <span style="color: #ff6b00; font-weight: bold;">Ou dwe konfime sou tou de oswa koneksyon an ap echwe.</span></div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_printer_pair.jpg" alt="Device Screen Confirmation" />
            </div>
          </div>

          <!-- Troubleshooting & Multi-Device Tips -->
          <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.4); border-radius: 6px; padding: 12px; margin-bottom: 12px; font-size: 0.85rem; line-height: 1.45; color: #aaaaaa;">
            <div style="margin-bottom: 8px;">&#9888;&#65039; Pafwa enprimant p&ograve;tab yo konekte san mande konfimasyon. Sa pa toujou rive konsa, kidonk pa jis sipoze li konekte san tcheke si l ap mande konfimasyon.</div>
            <div style="margin-bottom: 8px;">&#9888;&#65039; Enprimant yo kaprisye. Ou ka oblije eseye koneksyon an plis pase yon fwa anvan li mache.</div>
            <div style="margin-bottom: 10px;">&#9888;&#65039; Si yon enprimant refize konekte, dab&ograve; ale nan param&egrave;t apar&egrave;y ou an epi asire w <span style="color: #ccff00; font-weight: bold;">Bluetooth aktive</span> (li etenn poukont li pafwa). Si se pa sa ki pwobl&egrave;m nan, eseye yon l&ograve;t enprimant, paske k&egrave;k enprimant senpleman difisil sou apar&egrave;y y ap konekte ak yo.</div>

            <!-- New Multi-Device & Switching Tip -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 10px; color: #cccccc;">
              <div style="margin-bottom: 6px;">Gwo enprimant yo (ak pafwa enprimant p&ograve;tab yo) p&egrave;m&egrave;t plizy&egrave; apar&egrave;y konekte an menm tan. Yon enprimant p&ograve;tab ka refize konekte san eksplikasyon si yon l&ograve;t apar&egrave;y deja konekte ak li.</div>
              <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                <li>Dekonekte yon apar&egrave;y pou yon l&ograve;t moun ka itilize enprimant lan, oswa chanje apar&egrave;y ou an sou yon l&ograve;t enprimant, pa toujou senp jan li ta dwe ye.</li>
                <li>Eseye rek&ograve;manse enprimant lan, rek&ograve;manse apar&egrave;y la, etenn Bluetooth apar&egrave;y la tanpor&egrave;man, konekte ak enprimant ou vle a pandan l&ograve;t la etenn, elatriye. Li pa enposib, li jis anm&egrave;dan pafwa.</li>
              </ul>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; font-size: 0.9rem; text-align: center; line-height: 1.4;">
            Yon fwa konekte, etik&egrave;t ou t ap eseye enprime a ka pa soti otomatikman. Ou ap souvan bezwen peze <span style="color: #ccff00; font-weight: bold;">Print Label</span> ank&ograve; sou apar&egrave;y ou an.
          </div>
        </div>
      </details>

      <!-- 2. Loading the Labels -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Chaje etik&egrave;t yo (gwo enprimant ak enprimant p&ograve;tab)</summary>
        <div class="ps-body">
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.92rem; line-height: 1.5; color: #dddddd;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              &bull; Enprimant p&ograve;tab yo itilize s&egrave;lman yon woulo etik&egrave;t espesifik (sa yo ki nan ti bwat blan mens lan) &ndash; anyen l&ograve;t pa anf&ograve;m k&ograve;r&egrave;kteman.
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">
              &bull; Gwo enprimant yo ka fwistre moun, ant konpleksite chaje etik&egrave;t yo, dyagram anndan an ki pa toutaf&egrave; koresponn ak mod&egrave;l la, ak det&egrave;kt&egrave; ki konfonn fasil. <strong style="color: #ccff00;">L&egrave; li chaje k&ograve;r&egrave;kteman, li sanble ak sa :</strong>
            </div>
          </div>

          <div class="ps-img-box" style="margin-top: 12px; padding: 8px;">
            <img src="https://res.cloudinary.com/melthesql/image/upload/big_printer_1.jpg" alt="Big Printer Loaded Properly" style="width: 100%; max-width: 100%;" />
          </div>

          <!-- Reference Links & Video Walkthrough -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-radius: 6px; padding: 10px 12px; margin-top: 10px; font-size: 0.86rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 8px;">
            <div>
              &#128216; <a href="https://docs.zebra.com/us/en/printers/industrial/zt411-zt421-ug/c-zt4x1-setup/c-zt4x1-load-the-media/t-zt4x1-using-peel-off-mode-with-or-without-liner-take-up.html" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Dyagram Zebra ak gid chajman etap pa etap</a>
            </div>
            <div>
              &#127909; <a href="https://www.youtube.com/watch?v=qHJLx83E678" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Videyo demonstrasyon : Kijan pou chaje enprimant lan</a>
              <div style="color: #999999; font-size: 0.82rem; margin-top: 3px; padding-left: 18px;">
                <em>N&ograve;t : Enprimant pa nou an se yon ZT411, men sa ki nan videyo a chaje menm jan &mdash; sote pati ki gen riban an pou enprimant pa nou an.</em>
              </div>
            </div>
          </div>

          <!-- Subtle Collapsible Tip: Clearing the "Media Out" Error -->
          <details class="ps-mini-tip">
            <summary>&#128295; Solisyon rapid : Efase er&egrave; &ldquo;Media Out&rdquo;</summary>
            <div style="padding: 10px 12px; font-size: 0.83rem; line-height: 1.45; color: #bbbbbb;">
              <ol style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                <li><strong style="color: #e0e0e0;">Tcheke fant det&egrave;kt&egrave; a :</strong> Asire w ke bann etik&egrave;t la pase <strong>anndan</strong> det&egrave;kt&egrave; medya ki gen f&ograve;m fouch&egrave;t la (ant moso anwo ak moso anba det&egrave;kt&egrave; a), pa anl&egrave; oswa anba li.</li>
                <li><strong style="color: #e0e0e0;">Aliyen limy&egrave; v&egrave;t det&egrave;kt&egrave; a :</strong> Leve t&egrave;t enpresyon an epi verifye ke limy&egrave; v&egrave;t ki klere anndan fant det&egrave;kt&egrave; a klere dir&egrave;kteman nan <strong>espas</strong> ki genyen ant etik&egrave;t yo (oswa sou bann etik&egrave;t la), pa dey&ograve; bor ekst&egrave;n lan. Glisse det&egrave;kt&egrave; a orizontalman si sa neses&egrave;.</li>
                <li><strong style="color: #e0e0e0;">Plase woulo a kont miray d&egrave;y&egrave; a :</strong> Pouse woulo etik&egrave;t la n&egrave;t anndan kont ankadreman entery&egrave; a epi glise gid ekst&egrave;n lan byen sere pou etik&egrave;t yo pa ka deplase lwen det&egrave;kt&egrave; a.</li>
                <li><strong style="color: #e0e0e0;">F&egrave; yon kalibrasyon rapid :</strong> F&egrave;men t&egrave;t enpresyon an, peze <strong>Pause</strong> pou efase al&egrave;t la, oswa kenbe <strong>Pause + Cancel</strong> pandan 2 segonn (oswa peze <strong>Menu &gt; Print &gt; Sensors &gt; Manual Calibration</strong> sou ekran taktil la) pou enprimant lan re-aprann espas ant etik&egrave;t yo.</li>
              </ol>
            </div>
          </details>
        </div>
      </details>

      <!-- 3. Fixing "Bucktoothed" Labels (Portable Printers) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Ranje etik&egrave;t &ldquo;dan lapen&rdquo; yo (enprimant p&ograve;tab)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #dddddd;">
          <p style="margin-top: 0; margin-bottom: 8px; color: #ffffff; font-weight: 600;">
            Si yon enprimant p&ograve;tab ap enprime etik&egrave;t "dan lapen" (s&egrave;lman de k&ograve;d QR olye de kat, enf&ograve;masyon kwense nan mitan oswa manke)
          </p>
          <ul style="margin: 0 0 12px 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
            <li>Peze bouton ki anba ik&ograve;n <strong style="color: #ccff00;">Home</strong> lan, epi peze l ank&ograve; pou Settings (ik&ograve;n angrenaj ki souliye a).</li>
            <li>Itilize bouton goch/dwat yo pou jwenn Label Width. Li pral mande yon modpas l&egrave; ou chwazi l oswa eseye ajiste l (pa defo se <strong style="color: #ccff00;">1234</strong>).</li>
            <li>Ajiste laj&egrave; a sou <strong style="color: #ccff00;">800</strong> ak bouton anwo/anba yo epi retounen nan ekran <strong style="color: #ccff00;">Home</strong> lan. Etik&egrave;t yo ta dwe sanble n&ograve;mal kounye a.</li>
          </ul>
          <div style="background: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px 12px; border-radius: 4px; font-size: 0.86rem; color: #cccccc;">
            &bull; Sonje byen : Laj&egrave; etik&egrave;t la ap rete konsa pandan w ap itilize enprimant lan, men param&egrave;t la p ap sove p&egrave;manan. Si enprimant lan etenn, li retounen nan move param&egrave;t sa a ki soti b&ograve; kote IT epi li bezwen ajiste ank&ograve;.
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

hi: `
  <style>
  .ps-wrap { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #ffffff; width: 100%; box-sizing: border-box; }
  .ps-acc { background: #121212; border: 1px solid #2c2c2c; border-left: 5px solid #ccff00; border-radius: 8px; margin-bottom: 12px; overflow: hidden; }
  .ps-acc[open] { border-color: #444444; border-left-color: #ccff00; }
  .ps-acc.orange { border-left-color: #ff6b00; }
  .ps-sum { list-style: none; cursor: pointer; padding: 14px 16px; font-weight: 700; font-size: 1.05rem; color: #ccff00; display: flex; justify-content: space-between; align-items: center; user-select: none; background: #161616; }
  .ps-sum::-webkit-details-marker { display: none; }
  .ps-sum::after { content: "▼"; font-size: 0.8rem; color: #aaaaaa; transition: transform 0.2s ease; }
  .ps-acc[open] > .ps-sum::after { transform: rotate(180deg); color: #ccff00; }
  .ps-acc.orange > .ps-sum { color: #ff6b00; }
  .ps-body { padding: 14px 16px; border-top: 1px solid #262626; }
  .ps-sub { background: #181818; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; margin-bottom: 10px; }
  .ps-sub > .ps-sum { font-size: 0.95rem; padding: 11px 14px; color: #ffffff; background: #1b1b1b; }
  .ps-sub[open] > .ps-sum { color: #ccff00; }
  .ps-img-box { background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center; margin: 10px 0; }
  .ps-img-box img { max-width: 100%; height: auto; border-radius: 4px; display: block; margin: 0 auto; }
  .ps-qr-card { background: #1a1a1a; border: 2px solid #ccff00; border-radius: 8px; padding: 14px; text-align: center; margin: 12px 0; }
  .ps-qr-card img { background: #ffffff; padding: 8px; border-radius: 6px; width: 140px; height: 140px; image-rendering: pixelated; display: block; margin: 0 auto 8px auto; }
  .ps-mini-tip { background: #121212; border: 1px solid #2a2a2a; border-radius: 6px; margin-top: 10px; }
  .ps-mini-tip > summary { list-style: none; cursor: pointer; padding: 8px 12px; font-size: 0.84rem; font-weight: 600; color: #aaaaaa; display: flex; justify-content: space-between; align-items: center; user-select: none; }
  .ps-mini-tip > summary::-webkit-details-marker { display: none; }
  .ps-mini-tip > summary::after { content: "▼"; font-size: 0.7rem; color: #777777; transition: transform 0.2s ease; }
  .ps-mini-tip[open] > summary { color: #ff6b00; border-bottom: 1px solid #242424; }
  .ps-mini-tip[open] > summary::after { transform: rotate(180deg); color: #ff6b00; }
</style>

<div class="ps-wrap">
  <details class="ps-acc" open>
    <summary class="ps-sum">🖨️ प्रिंटर सेटअप और लेबल लोड करना</summary>
    <div class="ps-body">

      <!-- 1. Connecting a Printer -->
      <details class="ps-sub" open>
        <summary class="ps-sum">1. प्रिंटर कनेक्ट करना</summary>
        <div class="ps-body">
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px; font-size: 0.9rem; line-height: 1.4;">
            जब Problem Solve के किसी फ़ंक्शन को इसकी आवश्यकता होगी, तो डिवाइस प्रिंटर के लिए प्रॉम्प्ट करेगा।
            <span style="color: #ff6b00; font-weight: bold;">सेटिंग्स के माध्यम से प्रिंटर कनेक्ट करना वर्तमान में काम नहीं करता है।</span>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">1</div>
              <div>प्रॉम्प्ट दिखाई देने पर, जिस प्रिंटर का आप उपयोग करना चाहते हैं उस पर मौजूद QR कोड को स्कैन करें।</div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_printer_prompt.jpg" alt="Scan Printer QR Code" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">2</div>
              <div>
                प्रिंटर पर एक पुष्टिकरण अनुरोध दिखाई देगा:
                <div style="margin-top: 6px; padding-left: 12px; border-left: 2px solid #ff6b00; color: #aaaaaa; font-size: 0.9rem;">
                  &bull; बड़े प्रिंटर पर: स्क्रीन पर <span style="color: #ccff00; font-weight: bold;">चेकमार्क</span> दबाएँ<br/>
                  &bull; पोर्टेबल प्रिंटर पर: <span style="color: #ccff00; font-weight: bold;">Accept</span> के ठीक नीचे वाला बटन दबाएँ
                </div>
              </div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/portable_printer_accept.jpg" alt="Printer Screen Confirmation" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-right: 10px; font-size: 0.8rem; flex-shrink: 0;">3</div>
              <div>उसी समय, आपका डिवाइस भी पुष्टि के लिए पूछेगा। <span style="color: #ff6b00; font-weight: bold;">आपको दोनों पर पुष्टि करनी होगी वरना कनेक्शन विफल हो जाएगा।</span></div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_printer_pair.jpg" alt="Device Screen Confirmation" />
            </div>
          </div>

          <!-- Troubleshooting & Multi-Device Tips -->
          <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.4); border-radius: 6px; padding: 12px; margin-bottom: 12px; font-size: 0.85rem; line-height: 1.45; color: #aaaaaa;">
            <div style="margin-bottom: 8px;">&#9888;&#65039; कभी-कभी पोर्टेबल प्रिंटर बिना पुष्टि माँगे कनेक्ट हो जाते हैं। हमेशा ऐसा नहीं होता, इसलिए यह जाँचे बिना कि वह पुष्टि माँग रहा है या नहीं, केवल यह मान न लें कि वह कनेक्ट हो गया है।</div>
            <div style="margin-bottom: 8px;">&#9888;&#65039; प्रिंटर नखरे करते हैं। काम करने से पहले आपको एक से अधिक बार कनेक्शन का प्रयास करना पड़ सकता है।</div>
            <div style="margin-bottom: 10px;">&#9888;&#65039; यदि कोई प्रिंटर कनेक्ट होने से इनकार करता है, तो पहले अपने डिवाइस की सेटिंग्स में जाएँ और सुनिश्चित करें कि आपका <span style="color: #ccff00; font-weight: bold;">Bluetooth चालू है</span> (यह कभी-कभी अपने आप बंद हो जाता है)। यदि वह समस्या नहीं है, तो कोई दूसरा प्रिंटर आज़माएँ, क्योंकि कुछ प्रिंटर उन डिवाइसों को लेकर बस नखरे करते हैं जिनसे वे कनेक्ट होते हैं।</div>

            <!-- New Multi-Device & Switching Tip -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 10px; color: #cccccc;">
              <div style="margin-bottom: 6px;">बड़े प्रिंटर (और कभी-कभी पोर्टेबल प्रिंटर) एक ही समय में कई डिवाइसों को कनेक्ट होने देते हैं। यदि कोई अन्य डिवाइस पहले से ही उससे कनेक्ट है, तो पोर्टेबल प्रिंटर बिना किसी स्पष्टीकरण के कनेक्ट होने से इनकार कर सकता है।</div>
              <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                <li>किसी डिवाइस को डिस्कनेक्ट करना ताकि कोई और प्रिंटर का उपयोग कर सके, या अपने डिवाइस को दूसरे प्रिंटर पर स्विच करना, हमेशा उतना सीधा नहीं होता जितना होना चाहिए।</li>
                <li>प्रिंटर को रीबूट करने, डिवाइस को रीबूट करने, डिवाइस का Bluetooth अस्थायी रूप से बंद करने, दूसरे प्रिंटर को बंद रखकर मनचाहे प्रिंटर से कनेक्ट करने आदि का प्रयास करें। यह असंभव नहीं है, बस कभी-कभी झंझट भरा होता है।</li>
              </ul>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; font-size: 0.9rem; text-align: center; line-height: 1.4;">
            एक बार कनेक्ट होने के बाद, जो लेबल आप प्रिंट करने का प्रयास कर रहे थे वह अपने आप प्रिंट नहीं हो सकता है। आपको अक्सर अपने डिवाइस पर फिर से <span style="color: #ccff00; font-weight: bold;">Print Label</span> दबाना होगा।
          </div>
        </div>
      </details>

      <!-- 2. Loading the Labels -->
      <details class="ps-sub">
        <summary class="ps-sum">2. लेबल लोड करना (बड़े और पोर्टेबल प्रिंटर)</summary>
        <div class="ps-body">
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.92rem; line-height: 1.5; color: #dddddd;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              &bull; पोर्टेबल प्रिंटर केवल लेबल के एक विशिष्ट रोल (पतले सफ़ेद बॉक्स वाले) का उपयोग करते हैं &ndash; और कुछ भी ठीक से फ़िट नहीं होता है।
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">
              &bull; बड़े प्रिंटर निराशाजनक हो सकते हैं, लेबल लोड करने की जटिलता, अंदर के आरेख जो मॉडल से पूरी तरह मेल नहीं खाते, और आसानी से भ्रमित होने वाले सेंसर के कारण। <strong style="color: #ccff00;">ठीक से लोड होने पर, यह ऐसा दिखता है:</strong>
            </div>
          </div>

          <div class="ps-img-box" style="margin-top: 12px; padding: 8px;">
            <img src="https://res.cloudinary.com/melthesql/image/upload/big_printer_1.jpg" alt="Big Printer Loaded Properly" style="width: 100%; max-width: 100%;" />
          </div>

          <!-- Reference Links & Video Walkthrough -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-radius: 6px; padding: 10px 12px; margin-top: 10px; font-size: 0.86rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 8px;">
            <div>
              &#128216; <a href="https://docs.zebra.com/us/en/printers/industrial/zt411-zt421-ug/c-zt4x1-setup/c-zt4x1-load-the-media/t-zt4x1-using-peel-off-mode-with-or-without-liner-take-up.html" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Zebra आरेख और चरण-दर-चरण लोडिंग गाइड</a>
            </div>
            <div>
              &#127909; <a href="https://www.youtube.com/watch?v=qHJLx83E678" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">वीडियो वॉकथ्रू: प्रिंटर लोड करना</a>
              <div style="color: #999999; font-size: 0.82rem; margin-top: 3px; padding-left: 18px;">
                <em>नोट: हमारा प्रिंटर ZT411 है, लेकिन वीडियो वाला प्रिंटर भी उसी तरह लोड होता है &mdash; हमारे प्रिंटर के लिए रिबन वाला हिस्सा छोड़ दें।</em>
              </div>
            </div>
          </div>

          <!-- Subtle Collapsible Tip: Clearing the "Media Out" Error -->
          <details class="ps-mini-tip">
            <summary>&#128295; त्वरित समाधान: &ldquo;Media Out&rdquo; त्रुटि को हटाना</summary>
            <div style="padding: 10px 12px; font-size: 0.83rem; line-height: 1.45; color: #bbbbbb;">
              <ol style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                <li><strong style="color: #e0e0e0;">सेंसर स्लॉट की जाँच करें:</strong> सुनिश्चित करें कि लेबल पट्टी कांटे के आकार के मीडिया सेंसर के <strong>अंदर</strong> (ऊपरी और निचले सेंसर टुकड़ों के बीच) से गुज़री हो, न कि उसके ऊपर या नीचे से।</li>
                <li><strong style="color: #e0e0e0;">हरी सेंसर लाइट को संरेखित करें:</strong> प्रिंटहेड उठाएँ और सत्यापित करें कि सेंसर स्लॉट के अंदर चमकने वाली हरी रोशनी सीधे लेबल के बीच के <strong>अंतराल</strong> (या लेबल वेब पर) से होकर चमक रही है, न कि बाहरी किनारे से बाहर। यदि आवश्यक हो तो सेंसर को क्षैतिज रूप से खिसकाएँ।</li>
                <li><strong style="color: #e0e0e0;">रोल को पिछली दीवार से सटाकर रखें:</strong> लेबल रोल को आंतरिक फ़्रेम के विरुद्ध पूरा अंदर धकेलें और बाहरी गाइड को कसकर खिसकाएँ ताकि लेबल सेंसर से दूर न खिसक सकें।</li>
                <li><strong style="color: #e0e0e0;">त्वरित कैलिब्रेशन चलाएँ:</strong> प्रिंटहेड बंद करें, अलर्ट हटाने के लिए <strong>Pause</strong> दबाएँ, या 2 सेकंड के लिए <strong>Pause + Cancel</strong> दबाए रखें (या टचस्क्रीन पर <strong>Menu &gt; Print &gt; Sensors &gt; Manual Calibration</strong> टैप करें) ताकि प्रिंटर लेबल के अंतराल को फिर से पहचान सके।</li>
              </ol>
            </div>
          </details>
        </div>
      </details>

      <!-- 3. Fixing "Bucktoothed" Labels (Portable Printers) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. &ldquo;बक-टूथ&rdquo; (अजीब कटे हुए) लेबल ठीक करना (पोर्टेबल प्रिंटर)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #dddddd;">
          <p style="margin-top: 0; margin-bottom: 8px; color: #ffffff; font-weight: 600;">
            यदि कोई पोर्टेबल प्रिंटर "बक-टूथ" लेबल प्रिंट कर रहा है (चार के बजाय केवल दो QR कोड, जानकारी बीच में सिकुड़ी हुई या गायब)
          </p>
          <ul style="margin: 0 0 12px 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
            <li><strong style="color: #ccff00;">Home</strong> आइकन के नीचे वाला बटन दबाएँ, फिर Settings (हाइलाइट किया गया गियर आइकन) के लिए इसे फिर से दबाएँ।</li>
            <li>Label Width खोजने के लिए बाएँ/दाएँ बटन का उपयोग करें। जब आप इसे चुनेंगे या समायोजित करने का प्रयास करेंगे तो यह पासवर्ड माँगेगा (डिफ़ॉल्ट <strong style="color: #ccff00;">1234</strong> है)।</li>
            <li>ऊपर/नीचे बटन से चौड़ाई को <strong style="color: #ccff00;">800</strong> पर समायोजित करें और वापस <strong style="color: #ccff00;">Home</strong> स्क्रीन पर आएँ। अब लेबल सामान्य दिखने चाहिए।</li>
          </ul>
          <div style="background: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px 12px; border-radius: 4px; font-size: 0.86rem; color: #cccccc;">
            &bull; ध्यान रखें: जब तक आप प्रिंटर का उपयोग कर रहे हैं तब तक लेबल की चौड़ाई वैसी ही रहेगी, लेकिन यह सेटिंग स्थायी रूप से सेव नहीं होगी। यदि प्रिंटर बंद हो जाता है, तो यह IT की ओर से सेट की गई उस गलत सेटिंग पर वापस चला जाता है और इसे फिर से समायोजित करना पड़ता है।
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

ur: `
  <style>
  .ps-wrap { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #ffffff; width: 100%; box-sizing: border-box; }
  .ps-acc { background: #121212; border: 1px solid #2c2c2c; border-left: 5px solid #ccff00; border-radius: 8px; margin-bottom: 12px; overflow: hidden; }
  .ps-acc[open] { border-color: #444444; border-left-color: #ccff00; }
  .ps-acc.orange { border-left-color: #ff6b00; }
  .ps-sum { list-style: none; cursor: pointer; padding: 14px 16px; font-weight: 700; font-size: 1.05rem; color: #ccff00; display: flex; justify-content: space-between; align-items: center; user-select: none; background: #161616; }
  .ps-sum::-webkit-details-marker { display: none; }
  .ps-sum::after { content: "▼"; font-size: 0.8rem; color: #aaaaaa; transition: transform 0.2s ease; }
  .ps-acc[open] > .ps-sum::after { transform: rotate(180deg); color: #ccff00; }
  .ps-acc.orange > .ps-sum { color: #ff6b00; }
  .ps-body { padding: 14px 16px; border-top: 1px solid #262626; }
  .ps-sub { background: #181818; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; margin-bottom: 10px; }
  .ps-sub > .ps-sum { font-size: 0.95rem; padding: 11px 14px; color: #ffffff; background: #1b1b1b; }
  .ps-sub[open] > .ps-sum { color: #ccff00; }
  .ps-img-box { background: #000000; border: 1px solid #333333; border-radius: 6px; padding: 6px; text-align: center; margin: 10px 0; }
  .ps-img-box img { max-width: 100%; height: auto; border-radius: 4px; display: block; margin: 0 auto; }
  .ps-qr-card { background: #1a1a1a; border: 2px solid #ccff00; border-radius: 8px; padding: 14px; text-align: center; margin: 12px 0; }
  .ps-qr-card img { background: #ffffff; padding: 8px; border-radius: 6px; width: 140px; height: 140px; image-rendering: pixelated; display: block; margin: 0 auto 8px auto; }
  .ps-mini-tip { background: #121212; border: 1px solid #2a2a2a; border-radius: 6px; margin-top: 10px; }
  .ps-mini-tip > summary { list-style: none; cursor: pointer; padding: 8px 12px; font-size: 0.84rem; font-weight: 600; color: #aaaaaa; display: flex; justify-content: space-between; align-items: center; user-select: none; }
  .ps-mini-tip > summary::-webkit-details-marker { display: none; }
  .ps-mini-tip > summary::after { content: "▼"; font-size: 0.7rem; color: #777777; transition: transform 0.2s ease; }
  .ps-mini-tip[open] > summary { color: #ff6b00; border-bottom: 1px solid #242424; }
  .ps-mini-tip[open] > summary::after { transform: rotate(180deg); color: #ff6b00; }
</style>

<div class="ps-wrap" dir="rtl">
  <details class="ps-acc" open>
    <summary class="ps-sum">🖨️ پرنٹر سیٹ اپ اور لیبلز لوڈ کرنا</summary>
    <div class="ps-body">

      <!-- 1. Connecting a Printer -->
      <details class="ps-sub" open>
        <summary class="ps-sum">1. پرنٹر کنیکٹ کرنا</summary>
        <div class="ps-body">
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px; font-size: 0.9rem; line-height: 1.4;">
            جب Problem Solve کے کسی فنکشن کو اس کی ضرورت ہو گی، تو ڈیوائس پرنٹر کے لیے پرامپٹ کرے گا۔
            <span style="color: #ff6b00; font-weight: bold;">سیٹنگز کے ذریعے پرنٹر کنیکٹ کرنا فی الحال کام نہیں کرتا۔</span>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-left: 10px; font-size: 0.8rem; flex-shrink: 0;">1</div>
              <div>پرامپٹ ظاہر ہونے پر، جس پرنٹر کو آپ استعمال کرنا چاہتے ہیں اس پر موجود QR کوڈ اسکین کریں۔</div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_printer_prompt.jpg" alt="Scan Printer QR Code" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-left: 10px; font-size: 0.8rem; flex-shrink: 0;">2</div>
              <div>
                پرنٹر پر تصدیق کی درخواست ظاہر ہو گی:
                <div style="margin-top: 6px; padding-right: 12px; border-right: 2px solid #ff6b00; color: #aaaaaa; font-size: 0.9rem;">
                  &bull; بڑے پرنٹرز پر: اسکرین پر <span style="color: #ccff00; font-weight: bold;">چیک مارک</span> دبائیں<br/>
                  &bull; پورٹیبل پرنٹرز پر: <span style="color: #ccff00; font-weight: bold;">Accept</span> کے بالکل نیچے والا بٹن دبائیں
                </div>
              </div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/portable_printer_accept.jpg" alt="Printer Screen Confirmation" />
            </div>
          </div>

          <div style="margin-bottom: 16px;">
            <div style="display: flex; margin-bottom: 8px; font-size: 0.95rem; line-height: 1.4;">
              <div style="background-color: #ccff00; color: #000000; font-weight: bold; border-radius: 50%; min-width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; margin-left: 10px; font-size: 0.8rem; flex-shrink: 0;">3</div>
              <div>اسی وقت، آپ کا ڈیوائس بھی تصدیق کے لیے پوچھے گا۔ <span style="color: #ff6b00; font-weight: bold;">آپ کو دونوں پر تصدیق کرنی ہو گی ورنہ کنکشن ناکام ہو جائے گا۔</span></div>
            </div>
            <div class="ps-img-box">
              <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_printer_pair.jpg" alt="Device Screen Confirmation" />
            </div>
          </div>

          <!-- Troubleshooting & Multi-Device Tips -->
          <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.4); border-radius: 6px; padding: 12px; margin-bottom: 12px; font-size: 0.85rem; line-height: 1.45; color: #aaaaaa;">
            <div style="margin-bottom: 8px;">&#9888;&#65039; بعض اوقات پورٹیبل پرنٹرز تصدیق مانگے بغیر کنیکٹ ہو جاتے ہیں۔ ہر بار ایسا نہیں ہوتا، اس لیے یہ چیک کیے بغیر کہ وہ تصدیق مانگ رہا ہے یا نہیں، محض یہ فرض نہ کریں کہ وہ کنیکٹ ہو گیا ہے۔</div>
            <div style="margin-bottom: 8px;">&#9888;&#65039; پرنٹرز نخرے کرتے ہیں۔ کام کرنے سے پہلے آپ کو ایک سے زیادہ بار کنکشن کی کوشش کرنی پڑ سکتی ہے۔</div>
            <div style="margin-bottom: 10px;">&#9888;&#65039; اگر کوئی پرنٹر کنیکٹ ہونے سے انکار کرے، تو پہلے اپنے ڈیوائس کی سیٹنگز میں جا کر یقینی بنائیں کہ آپ کا <span style="color: #ccff00; font-weight: bold;">Bluetooth فعال ہے</span> (یہ کبھی کبھار خود بخود بند ہو جاتا ہے)۔ اگر یہ مسئلہ نہیں ہے، تو کوئی دوسرا پرنٹر آزمائیں، کیونکہ کچھ پرنٹرز ان ڈیوائسز کے معاملے میں بس نخرے کرتے ہیں جن سے وہ کنیکٹ ہوتے ہیں۔</div>

            <!-- New Multi-Device & Switching Tip -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 10px; color: #cccccc;">
              <div style="margin-bottom: 6px;">بڑے پرنٹرز (اور بعض اوقات پورٹیبل پرنٹرز) ایک ہی وقت میں متعدد ڈیوائسز کو کنیکٹ ہونے کی اجازت دیتے ہیں۔ اگر کوئی دوسرا ڈیوائس پہلے ہی اس سے کنیکٹ ہے، تو پورٹیبل پرنٹر بغیر کسی وضاحت کے کنیکٹ ہونے سے انکار کر سکتا ہے۔</div>
              <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                <li>کسی ڈیوائس کو ڈس کنیکٹ کرنا تاکہ کوئی اور پرنٹر استعمال کر سکے، یا اپنے ڈیوائس کو کسی دوسرے پرنٹر پر سوئچ کرنا، ہمیشہ اتنا سیدھا نہیں ہوتا جتنا ہونا چاہیے۔</li>
                <li>پرنٹر کو ری بوٹ کرنے، ڈیوائس کو ری بوٹ کرنے، ڈیوائس کا Bluetooth عارضی طور پر بند کرنے، دوسرے کو بند رکھ کر مطلوبہ پرنٹر سے کنیکٹ کرنے وغیرہ کی کوشش کریں۔ یہ ناممکن نہیں ہے، بس بعض اوقات تنگ کن ہوتا ہے۔</li>
              </ul>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; font-size: 0.9rem; text-align: center; line-height: 1.4;">
            کنیکٹ ہونے کے بعد، جس لیبل کو آپ پرنٹ کرنے کی کوشش کر رہے تھے وہ خود بخود پرنٹ نہیں ہو سکتا۔ آپ کو اکثر اپنے ڈیوائس پر دوبارہ <span style="color: #ccff00; font-weight: bold;">Print Label</span> دبانا پڑے گا۔
          </div>
        </div>
      </details>

      <!-- 2. Loading the Labels -->
      <details class="ps-sub">
        <summary class="ps-sum">2. لیبلز لوڈ کرنا (بڑے اور پورٹیبل پرنٹرز)</summary>
        <div class="ps-body">
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.92rem; line-height: 1.5; color: #dddddd;">
            <div style="padding-right: 10px; border-right: 2px solid #ccff00;">
              &bull; پورٹیبل پرنٹرز صرف لیبلز کے ایک مخصوص رول (پتلے سفید باکس والے) کا استعمال کرتے ہیں &ndash; کوئی اور چیز ٹھیک سے فٹ نہیں آتی۔
            </div>
            <div style="padding-right: 10px; border-right: 2px solid #ff6b00;">
              &bull; بڑے پرنٹرز لیبلز لوڈ کرنے کی پیچیدگی، اندر موجود ڈایاگرام جو ماڈل سے پوری طرح میل نہیں کھاتا، اور آسانی سے الجھ جانے والے سنسرز کی وجہ سے مایوس کن ہو سکتے ہیں۔ <strong style="color: #ccff00;">صحیح طریقے سے لوڈ ہونے پر، یہ ایسا دکھائی دیتا ہے:</strong>
            </div>
          </div>

          <div class="ps-img-box" style="margin-top: 12px; padding: 8px;">
            <img src="https://res.cloudinary.com/melthesql/image/upload/big_printer_1.jpg" alt="Big Printer Loaded Properly" style="width: 100%; max-width: 100%;" />
          </div>

          <!-- Reference Links & Video Walkthrough -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-radius: 6px; padding: 10px 12px; margin-top: 10px; font-size: 0.86rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 8px;">
            <div>
              &#128216; <a href="https://docs.zebra.com/us/en/printers/industrial/zt411-zt421-ug/c-zt4x1-setup/c-zt4x1-load-the-media/t-zt4x1-using-peel-off-mode-with-or-without-liner-take-up.html" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">Zebra ڈایاگرام اور مرحلہ وار لوڈنگ گائیڈ</a>
            </div>
            <div>
              &#127909; <a href="https://www.youtube.com/watch?v=qHJLx83E678" target="_blank" rel="noopener noreferrer" style="color: #ccff00; font-weight: bold; text-decoration: underline;">ویڈیو واک تھرو: پرنٹر لوڈ کرنا</a>
              <div style="color: #999999; font-size: 0.82rem; margin-top: 3px; padding-right: 18px;">
                <em>نوٹ: ہمارا پرنٹر ZT411 ہے، لیکن ویڈیو والا پرنٹر بھی اسی طرح لوڈ ہوتا ہے &mdash; ہمارے پرنٹر کے لیے ربن والا حصہ چھوڑ دیں۔</em>
              </div>
            </div>
          </div>

          <!-- Subtle Collapsible Tip: Clearing the "Media Out" Error -->
          <details class="ps-mini-tip">
            <summary>&#128295; فوری حل: &ldquo;Media Out&rdquo; ایرر ختم کرنا</summary>
            <div style="padding: 10px 12px; font-size: 0.83rem; line-height: 1.45; color: #bbbbbb;">
              <ol style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 6px;">
                <li><strong style="color: #e0e0e0;">سنسر سلاٹ چیک کریں:</strong> یقینی بنائیں کہ لیبل پٹی کانٹے کی شکل والے میڈیا سنسر کے <strong>اندر</strong> (اوپری اور نچلے سنسر حصوں کے درمیان) سے گزری ہو، نہ کہ اس کے اوپر یا نیچے سے۔</li>
                <li><strong style="color: #e0e0e0;">سبز سنسر لائٹ سیدھی کریں:</strong> پرنٹ ہیڈ اٹھائیں اور تصدیق کریں کہ سنسر سلاٹ کے اندر چمکنے والی سبز روشنی براہِ راست لیبلز کے درمیان <strong>خلا</strong> (یا لیبل ویب پر) سے گزر رہی ہو، نہ کہ بیرونی کنارے سے باہر۔ ضرورت پڑنے پر سنسر کو افقی طور پر سرکائیں۔</li>
                <li><strong style="color: #e0e0e0;">رول کو پچھلی دیوار کے ساتھ بٹھائیں:</strong> لیبل رول کو اندرونی فریم کے خلاف پورا اندر دھکیلیں اور بیرونی گائیڈ کو مضبوطی سے سلائیڈ کریں تاکہ لیبلز سنسر سے دور نہ سرکیں۔</li>
                <li><strong style="color: #e0e0e0;">فوری کیلیبریشن چلائیں:</strong> پرنٹ ہیڈ بند کریں، الرٹ ختم کرنے کے لیے <strong>Pause</strong> دبائیں، یا 2 سیکنڈ کے لیے <strong>Pause + Cancel</strong> دبائے رکھیں (یا ٹچ اسکرین پر <strong>Menu &gt; Print &gt; Sensors &gt; Manual Calibration</strong> ٹیپ کریں) تاکہ پرنٹر لیبلز کے درمیان خلا دوبارہ پہچان سکے۔</li>
              </ol>
            </div>
          </details>
        </div>
      </details>

      <!-- 3. Fixing "Bucktoothed" Labels (Portable Printers) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. &ldquo;بک ٹوتھڈ&rdquo; لیبلز ٹھیک کرنا (پورٹیبل پرنٹرز)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #dddddd;">
          <p style="margin-top: 0; margin-bottom: 8px; color: #ffffff; font-weight: 600;">
            اگر کوئی پورٹیبل پرنٹر "بک ٹوتھڈ" لیبلز پرنٹ کر رہا ہے (چار کے بجائے صرف دو QR کوڈز، معلومات درمیان میں بھنچی ہوئی یا غائب)
          </p>
          <ul style="margin: 0 0 12px 0; padding-right: 18px; display: flex; flex-direction: column; gap: 6px;">
            <li><strong style="color: #ccff00;">Home</strong> آئیکن کے نیچے والا بٹن دبائیں، پھر Settings (نمایاں گیئر آئیکن) کے لیے اسے دوبارہ دبائیں۔</li>
            <li>Label Width تلاش کرنے کے لیے بائیں/دائیں بٹن استعمال کریں۔ جب آپ اسے منتخب کریں گے یا ایڈجسٹ کرنے کی کوشش کریں گے تو یہ پاس ورڈ مانگے گا (ڈیفالٹ <strong style="color: #ccff00;">1234</strong> ہے)۔</li>
            <li>اوپر/نیچے بٹنز سے چوڑائی کو <strong style="color: #ccff00;">800</strong> پر ایڈجسٹ کریں اور واپس <strong style="color: #ccff00;">Home</strong> اسکرین پر جائیں۔ اب لیبلز نارمل نظر آنے چاہئیں۔</li>
          </ul>
          <div style="background: rgba(255, 107, 0, 0.1); border-right: 3px solid #ff6b00; padding: 10px 12px; border-radius: 4px; font-size: 0.86rem; color: #cccccc;">
            &bull; یاد رکھیں: جب تک آپ پرنٹر استعمال کر رہے ہیں لیبل کی چوڑائی ویسی ہی رہے گی، لیکن یہ سیٹنگ مستقل طور پر محفوظ نہیں ہوتی۔ اگر پرنٹر بند ہو جائے، تو یہ IT کی جانب سے طے شدہ اس غلط سیٹنگ پر واپس چلا جاتا ہے اور اسے دوبارہ ایڈجسٹ کرنا پڑتا ہے۔
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`
};