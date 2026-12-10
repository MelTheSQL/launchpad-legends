import type { LangCode } from '../types/app';

export const scrub: Record<LangCode, string> = {
  en: `<style>
.scr-wrap, .scr-wrap * {
  box-sizing: border-box;
}
.scr-wrap {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #e4e4e7;
  width: 100%;
  max-width: 100%;
  padding: 2px;
}
details.scr-main-acc {
  background: #18181b;
  border: 1px solid #3f3f46;
  border-left: 4px solid #00e676;
  border-radius: 10px;
  overflow: hidden;
}
details.scr-main-acc[open] {
  border-color: #00e676;
}
details.scr-main-acc > summary {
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
details.scr-main-acc > summary::-webkit-details-marker {
  display: none;
}
details.scr-main-acc > summary::after {
  content: '▼';
  font-size: 12px;
  color: #00e676;
  transition: transform 0.2s ease;
  flex-shrink: 0;
}
details.scr-main-acc[open] > summary::after {
  transform: rotate(180deg);
}
.scr-main-title {
  display: block;
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: #00e676;
}
.scr-main-sub {
  display: block;
  font-size: 11.5px;
  font-weight: 500;
  color: #a1a1aa;
  margin-top: 2px;
  text-transform: none;
  letter-spacing: 0;
}
.scr-main-body {
  padding: 14px;
  border-top: 1px solid #27272a;
  background: #18181b;
  line-height: 1.5;
}
.scr-easter-egg {
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px dashed #27272a;
  font-size: 11px;
  color: #71717a;
  font-style: italic;
}
</style>

<div class="scr-wrap">
  <details class="scr-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="scr-main-title">🧹 THE ON-ROAD SCRUB</span>
        <span class="scr-main-sub">Scrubba lubba dub-dub!</span>
      </div>
    </summary>
    <div class="scr-main-body">
      <div style="border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 12px;">
        <div style="font-size: 15px; color: #ffffff; font-weight: 700;">THE ON-ROAD SCRUB</div>
        <div style="font-size: 12.5px; color: #a1a1aa; margin-top: 2px;">When it's not a virtual scrub, we have to scan through each package from Debrief by hand:</div>
      </div>

      <!-- Step 1 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">1. Open Scrub Task:</strong> In <em>Problem Solve</em> &rarr; Scroll down to <em>&ldquo;End of Day Station Scrub&rdquo;</em> and hit <strong>Scrub Task</strong>.
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_task.jpg" alt="Problem Solve Options - Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 2 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">2. Select All:</strong> Tap <strong>&ldquo;All&rdquo;</strong>.
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_options.jpg" alt="Scrub Options" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 3 -->
      <div style="font-size: 13px; margin-bottom: 10px;">
        <strong style="color: #00e676;">3. Scan Everything:</strong> Scan through the packages&ndash;you&rsquo;ll rarely have to hit anything on the screen despite all the error beeps.
      </div>

      <!-- Pro Tip -->
      <div style="background: #19222d; border-left: 3px solid #64b5f6; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #dbeafe; margin-bottom: 10px;">
        <strong>💡 Pro Tip:</strong> If a cart or bag is packed full, pull up an empty cart or bag next to it so you can scan and swap&ndash;guaranteeing you don't miss anything or leave UTR a disorganized mess.
      </div>

      <!-- Notes -->
      <div style="font-size: 12.5px; color: #d4d4d8; padding-left: 9px; border-left: 2px solid #ba68c8; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;">&bull; Packages that require a scrub at shift end and those that don't are sometimes obvious (already known about and separated) and sometimes not, and realistically you are not going to examine every label as you rush to scan them all while they're mixed up on full carts and in overflowing bags. Don't worry about the sounds. If it wasn't on the scrub list, you didn't hurt anything by scanning it anyway. It's normal for the scrub to be noisy like that.</div>
        <div>&bull; If a package is destined for Problem Solve (not yet reflected in its induct status), a prompt will pop up. If it blocks scanning, tap <em>Solve Later / Continue</em> and keep going&ndash;it will update when inducted on the next cycle.</div>
      </div>

      <!-- Step 4 & 5: Counts & Photo -->
      <div style="background: #2e2219; border: 1px solid #443022; padding: 10px; border-radius: 6px; font-size: 12.5px; color: #ffccbc; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;"><strong>4. Count &amp; End Scrub Task:</strong> Count <strong>RTFC</strong> (purple label CRETS + general returns together as one total) and <strong>Damages</strong> (separate count). Continue through the prompts to <strong>End Scrub Task</strong>.</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-bottom: 8px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_finish_scrub.jpg" alt="Finish Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
        <div style="margin-bottom: 6px;"><strong>5. Photo &amp; Report:</strong> Take a picture of the final screen with your phone and send it with the counts to the manager on duty (e.g., <em>RTFC: 34, Damaged: 27</em>).</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/scrub_screen.jpg" alt="Final Scrub Screen" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Reassurance Callout -->
      <div style="background: #27272a; border: 1px solid #eab308; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #fef08a; margin-bottom: 8px;">
        <strong>Don't panic if you close that screen early:</strong> Re-open the scrub and tap straight to the end without scanning anything else&ndash;you'll get the exact same summary screen back.
      </div>

      <div style="font-size: 12px; color: #a1a1aa; padding-left: 9px; border-left: 2px solid #ba68c8;">
        &bull; If damages are hard to count or you get interrupted, don't freak out. They just need your best estimate of how many, not a precise report. <br/>
        &bull; If you don't have the manager's phone number or access to Slack, you can ask a coworker to send the picture and numbers, or just announce the counts over the radio. Once the scrub is done, anyone with Problem Solve access can pull up that screen to get the picture.
      </div>

      <div class="scr-easter-egg">
        In Rick and Morty, Rick Sanchez's catchphrase "wubba lubba dub-dub" translates to "I am in great pain, please help me" in Birdperson's native language.
      </div>
    </div>
  </details>
</div>`,

  es: `
<div class="scr-wrap">
  <details class="scr-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="scr-main-title">🧹 EL SCRUB DE EN RUTA (ON-ROAD)</span>
        <span class="scr-main-sub">Scrubba lubba dub-dub!</span>
      </div>
    </summary>
    <div class="scr-main-body">
      <div style="border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 12px;">
        <div style="font-size: 15px; color: #ffffff; font-weight: 700;">EL SCRUB DE EN RUTA (ON-ROAD SCRUB)</div>
        <div style="font-size: 12.5px; color: #a1a1aa; margin-top: 2px;">Cuando no es un scrub virtual, tenemos que escanear a mano cada paquete proveniente de Debrief:</div>
      </div>

      <!-- Step 1 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">1. Abrir Scrub Task:</strong> En <em>Problem Solve</em> &rarr; Baja hasta <em>&ldquo;End of Day Station Scrub&rdquo;</em> y presiona <strong>Scrub Task</strong>.
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_task.jpg" alt="Opciones de Problem Solve - Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 2 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">2. Seleccionar todo:</strong> Toca <strong>&ldquo;All&rdquo;</strong>.
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_options.jpg" alt="Opciones de Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 3 -->
      <div style="font-size: 13px; margin-bottom: 10px;">
        <strong style="color: #00e676;">3. Escanear todo:</strong> Escanea todos los paquetes&ndash;rara vez tendr&aacute;s que tocar algo en la pantalla a pesar de todos los pitidos de error.
      </div>

      <!-- Pro Tip -->
      <div style="background: #19222d; border-left: 3px solid #64b5f6; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #dbeafe; margin-bottom: 10px;">
        <strong>💡 Consejo Pro:</strong> Si un carrito o bolsa est&aacute; muy lleno, acerca un carrito o bolsa vac&iacute;o al lado para ir escaneando y pasando los paquetes&ndash;as&iacute; garantizas no saltarte ninguno ni dejarle un desorden a UTR.
      </div>

      <!-- Notes -->
      <div style="font-size: 12.5px; color: #d4d4d8; padding-left: 9px; border-left: 2px solid #ba68c8; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;">&bull; Los paquetes que requieren scrub al final del turno y los que no a veces son obvios (ya identificados y separados) y a veces no, y siendo realistas no vas a revisar cada etiqueta mientras te apuras a escanearlos todos mezclados en carritos llenos y bolsas desbordadas. No te preocupes por los sonidos. Si no estaba en la lista de scrub, no da&ntilde;aste nada al escanearlo de todos modos. Es normal que el scrub haga tanto ruido.</div>
        <div>&bull; Si un paquete va destinado a Problem Solve (a&uacute;n no reflejado en su estado de induct), aparecer&aacute; un aviso. Si bloquea el escaneo, toca <em>Solve Later / Continue</em> y sigue adelante&ndash;se actualizar&aacute; cuando pase por induct en el pr&oacute;ximo ciclo.</div>
      </div>

      <!-- Step 4 & 5: Counts & Photo -->
      <div style="background: #2e2219; border: 1px solid #443022; padding: 10px; border-radius: 6px; font-size: 12.5px; color: #ffccbc; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;"><strong>4. Contar y finalizar Scrub Task:</strong> Cuenta <strong>RTFC</strong> (CRETS de etiqueta morada + devoluciones generales juntos como un solo total) y <strong>Da&ntilde;ados / Damages</strong> (conteo aparte). Avanza por los avisos hasta <strong>End Scrub Task</strong>.</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-bottom: 8px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_finish_scrub.jpg" alt="Finalizar Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
        <div style="margin-bottom: 6px;"><strong>5. Foto y reporte:</strong> Toma una foto de la pantalla final con tu tel&eacute;fono y env&iacute;ala junto con los conteos al gerente de turno (p. ej., <em>RTFC: 34, Damaged: 27</em>).</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/scrub_screen.jpg" alt="Pantalla final de Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Reassurance Callout -->
      <div style="background: #27272a; border: 1px solid #eab308; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #fef08a; margin-bottom: 8px;">
        <strong>No entres en p&aacute;nico si cierras esa pantalla antes de tiempo:</strong> Vuelve a abrir el scrub y avanza directo hasta el final sin escanear nada m&aacute;s&ndash;te saldr&aacute; exactamente la misma pantalla de resumen.
      </div>

      <div style="font-size: 12px; color: #a1a1aa; padding-left: 9px; border-left: 2px solid #ba68c8;">
        &bull; Si los da&ntilde;ados son dif&iacute;ciles de contar o te interrumpen, no te asustes. Solo necesitan tu mejor estimado de cu&aacute;ntos hay, no un reporte exacto. <br/>
        &bull; Si no tienes el n&uacute;mero del gerente ni acceso a Slack, puedes pedirle a un compa&ntilde;ero que env&iacute;e la foto y los n&uacute;meros, o simplemente anunciar los conteos por radio. Una vez terminado el scrub, cualquiera con acceso a Problem Solve puede abrir esa pantalla para tomar la foto.
      </div>

      <div class="scr-easter-egg">
        En Rick y Morty, la frase t&iacute;pica de Rick Sanchez &ldquo;wubba lubba dub-dub&rdquo; se traduce como &ldquo;Estoy sufriendo un gran dolor, por favor ay&uacute;denme&rdquo; en el idioma natal de Birdperson.
      </div>
    </div>
  </details>
</div>`,

  fr: `
<div class="scr-wrap">
  <details class="scr-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="scr-main-title">🧹 LE SCRUB EN ROUTE (ON-ROAD)</span>
        <span class="scr-main-sub">Scrubba lubba dub-dub !</span>
      </div>
    </summary>
    <div class="scr-main-body">
      <div style="border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 12px;">
        <div style="font-size: 15px; color: #ffffff; font-weight: 700;">LE SCRUB EN ROUTE (ON-ROAD SCRUB)</div>
        <div style="font-size: 12.5px; color: #a1a1aa; margin-top: 2px;">Lorsqu&rsquo;il ne s&rsquo;agit pas d&rsquo;un scrub virtuel, nous devons scanner &agrave; la main chaque colis provenant du Debrief :</div>
      </div>

      <!-- Step 1 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">1. Ouvrir Scrub Task :</strong> Dans <em>Problem Solve</em> &rarr; Faites d&eacute;filer jusqu&rsquo;&agrave; <em>&laquo; End of Day Station Scrub &raquo;</em> et appuyez sur <strong>Scrub Task</strong>.
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_task.jpg" alt="Options Problem Solve - Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 2 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">2. Tout s&eacute;lectionner :</strong> Appuyez sur <strong>&laquo; All &raquo;</strong>.
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_options.jpg" alt="Options de Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 3 -->
      <div style="font-size: 13px; margin-bottom: 10px;">
        <strong style="color: #00e676;">3. Tout scanner :</strong> Scannez tous les colis&ndash;vous aurez rarement besoin de toucher quoi que ce soit &agrave; l&rsquo;&eacute;cran malgr&eacute; tous les bips d&rsquo;erreur.
      </div>

      <!-- Pro Tip -->
      <div style="background: #19222d; border-left: 3px solid #64b5f6; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #dbeafe; margin-bottom: 10px;">
        <strong>💡 Astuce Pro :</strong> Si un chariot ou un sac est plein &agrave; craquer, approchez un chariot ou un sac vide &agrave; c&ocirc;t&eacute; afin de scanner et transf&eacute;rer au fur et &agrave; mesure&ndash;vous &ecirc;tes ainsi s&ucirc;r de ne rien oublier et de ne pas laisser un bazar d&eacute;sorganis&eacute; &agrave; l&rsquo;UTR.
      </div>

      <!-- Notes -->
      <div style="font-size: 12.5px; color: #d4d4d8; padding-left: 9px; border-left: 2px solid #ba68c8; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;">&bull; Les colis qui n&eacute;cessitent un scrub en fin de shift et ceux qui n&rsquo;en ont pas besoin sont parfois &eacute;vidents (d&eacute;j&agrave; rep&eacute;r&eacute;s et s&eacute;par&eacute;s) et parfois non, et de mani&egrave;re r&eacute;aliste vous n&rsquo;allez pas examiner chaque &eacute;tiquette pendant que vous vous d&eacute;p&ecirc;chez de tout scanner dans des chariots pleins et des sacs qui d&eacute;bordent. Ne vous inqui&eacute;tez pas des sons. Si le colis n&rsquo;&eacute;tait pas sur la liste de scrub, le scanner ne g&acirc;che rien. C&rsquo;est normal que le scrub fasse autant de bruit.</div>
        <div>&bull; Si un colis est destin&eacute; &agrave; Problem Solve (pas encore refl&eacute;t&eacute; dans son statut d&rsquo;induct), un message appara&icirc;tra. S&rsquo;il bloque le scan, appuyez sur <em>Solve Later / Continue</em> et continuez&ndash;il se mettra &agrave; jour lors de l&rsquo;induct au prochain cycle.</div>
      </div>

      <!-- Step 4 & 5: Counts & Photo -->
      <div style="background: #2e2219; border: 1px solid #443022; padding: 10px; border-radius: 6px; font-size: 12.5px; color: #ffccbc; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;"><strong>4. Compter et terminer Scrub Task :</strong> Comptez les <strong>RTFC</strong> (CRETS &agrave; &eacute;tiquette violette + retours g&eacute;n&eacute;raux r&eacute;unis en un seul total) et les <strong>Endommag&eacute;s / Damages</strong> (comptage s&eacute;par&eacute;). Suivez les invites jusqu&rsquo;&agrave; <strong>End Scrub Task</strong>.</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-bottom: 8px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_finish_scrub.jpg" alt="Terminer le Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
        <div style="margin-bottom: 6px;"><strong>5. Photo et rapport :</strong> Prenez une photo de l&rsquo;&eacute;cran final avec votre t&eacute;l&eacute;phone et envoyez-la avec les totaux au manager de service (ex. : <em>RTFC : 34, Damaged : 27</em>).</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/scrub_screen.jpg" alt="&Eacute;cran final du Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Reassurance Callout -->
      <div style="background: #27272a; border: 1px solid #eab308; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #fef08a; margin-bottom: 8px;">
        <strong>Pas de panique si vous fermez cet &eacute;cran trop t&ocirc;t :</strong> Rouvrez le scrub et appuyez directement jusqu&rsquo;&agrave; la fin sans rien scanner d&rsquo;autre&ndash;vous retrouverez exactement le m&ecirc;me &eacute;cran r&eacute;capitulatif.
      </div>

      <div style="font-size: 12px; color: #a1a1aa; padding-left: 9px; border-left: 2px solid #ba68c8;">
        &bull; Si les colis endommag&eacute;s sont difficiles &agrave; compter ou si vous &ecirc;tes interrompu, ne stressez pas. Ils ont juste besoin de votre meilleure estimation, pas d&rsquo;un rapport au colis pr&egrave;s. <br/>
        &bull; Si vous n&rsquo;avez pas le num&eacute;ro du manager ni acc&egrave;s &agrave; Slack, demandez &agrave; un coll&egrave;gue d&rsquo;envoyer la photo et les chiffres, ou annoncez simplement les totaux &agrave; la radio. Une fois le scrub termin&eacute;, toute personne ayant acc&egrave;s &agrave; Problem Solve peut afficher cet &eacute;cran pour prendre la photo.
      </div>

      <div class="scr-easter-egg">
        Dans Rick et Morty, l&rsquo;expression f&eacute;tiche de Rick Sanchez &laquo; wubba lubba dub-dub &raquo; signifie &laquo; J&rsquo;ai tr&egrave;s mal, aidez-moi s&rsquo;il vous pla&icirc;t &raquo; dans la langue maternelle de Birdperson.
      </div>
    </div>
  </details>
</div>`,

  ht: `
<div class="scr-wrap">
  <details class="scr-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="scr-main-title">🧹 SCRUB SOU WOUT LA (ON-ROAD)</span>
        <span class="scr-main-sub">Scrubba lubba dub-dub!</span>
      </div>
    </summary>
    <div class="scr-main-body">
      <div style="border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 12px;">
        <div style="font-size: 15px; color: #ffffff; font-weight: 700;">SCRUB SOU WOUT LA (ON-ROAD SCRUB)</div>
        <div style="font-size: 12.5px; color: #a1a1aa; margin-top: 2px;">L&egrave; se pa yon scrub vity&egrave;l, nou dwe eskane alamen chak pak&egrave; ki soti nan Debrief:</div>
      </div>

      <!-- Step 1 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">1. Ouvri Scrub Task:</strong> Nan <em>Problem Solve</em> &rarr; Desann anba rive nan <em>&ldquo;End of Day Station Scrub&rdquo;</em> epi peze <strong>Scrub Task</strong>.
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_task.jpg" alt="Opsyon Problem Solve - Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 2 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">2. Chwazi Tout:</strong> Peze <strong>&ldquo;All&rdquo;</strong>.
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_options.jpg" alt="Opsyon Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 3 -->
      <div style="font-size: 13px; margin-bottom: 10px;">
        <strong style="color: #00e676;">3. Eskane Tout Bagay:</strong> Eskane pak&egrave; yo&ndash;w ap raman bezwen peze anyen sou ekran an malgre tout bip er&egrave; yo.
      </div>

      <!-- Pro Tip -->
      <div style="background: #19222d; border-left: 3px solid #64b5f6; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #dbeafe; margin-bottom: 10px;">
        <strong>💡 Kons&egrave;y Pro:</strong> Si yon charyo oswa yon sak chaje n&egrave;t, rale yon charyo oswa yon sak vid met b&ograve; kote l pou w ka eskane epi chanje yo plas&ndash;konsa ou asire w ou pa rate anyen epi ou pa kite yon dez&ograve;d pou UTR.
      </div>

      <!-- Notes -->
      <div style="font-size: 12.5px; color: #d4d4d8; padding-left: 9px; border-left: 2px solid #ba68c8; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;">&bull; Pak&egrave; ki bezwen scrub nan fen chift la ak sa ki pa bezwen yo konn evidan pafwa (yo deja konnen yo epi yo separe) e pafwa non, epi pou di vre ou p ap ka egzamine chak etik&egrave;t pandan w ap kouri eskane yo tout melanje sou charyo ki plen ak nan sak k ap deb&ograve;de. Pa enkyete w pou son yo. Si l pa t sou lis scrub la, ou pa gate anyen l&egrave; w eskane l kanmenm. Li n&ograve;mal pou scrub la f&egrave; tout bri sa yo.</div>
        <div>&bull; Si yon pak&egrave; dwe ale nan Problem Solve (ki poko par&egrave;t nan estati induct li), yon mesaj ap par&egrave;t. Si l bloke eskan&egrave; a, peze <em>Solve Later / Continue</em> epi kontinye&ndash;l ap mete ajou l&egrave; yo f&egrave; induct li nan pwochen sik la.</div>
      </div>

      <!-- Step 4 & 5: Counts & Photo -->
      <div style="background: #2e2219; border: 1px solid #443022; padding: 10px; border-radius: 6px; font-size: 12.5px; color: #ffccbc; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;"><strong>4. Konte epi fini Scrub Task:</strong> Konte <strong>RTFC</strong> (CRETS etik&egrave;t vyol&egrave;t + retou jeneral ansanm k&ograve;m yon s&egrave;l total) ak <strong>Andomaje / Damages</strong> (konte separe). Kontinye nan mesaj yo jiskaske ou rive nan <strong>End Scrub Task</strong>.</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-bottom: 8px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_finish_scrub.jpg" alt="Fini Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
        <div style="margin-bottom: 6px;"><strong>5. Foto ak Rap&ograve;:</strong> Pran yon foto ekran final la ak telef&ograve;n ou epi voye l ansanm ak chif yo bay manadj&egrave; ki an s&egrave;vis la (pa egzanp, <em>RTFC: 34, Damaged: 27</em>).</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/scrub_screen.jpg" alt="Ekran Final Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Reassurance Callout -->
      <div style="background: #27272a; border: 1px solid #eab308; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #fef08a; margin-bottom: 8px;">
        <strong>Pa panike si ou f&egrave;men ekran sa a tw&ograve; bon&egrave;:</strong> Re-ouvri scrub la epi peze ale dir&egrave;kteman jiskaske nan fen san w pa eskane anyen ank&ograve;&ndash;w ap jwenn egzakteman menm ekran rezime a ank&ograve;.
      </div>

      <div style="font-size: 12px; color: #a1a1aa; padding-left: 9px; border-left: 2px solid #ba68c8;">
        &bull; Si pak&egrave; ki andomaje yo difisil pou konte oswa yon moun ent&egrave;wonp ou, pa panike. Yo jis bezwen pi bon estimasyon ou sou konbyen ki genyen, pa yon rap&ograve; egzak nan d&egrave;nye chif. <br/>
        &bull; Si ou pa gen nimewo telef&ograve;n manadj&egrave; a oswa aks&egrave; sou Slack, ou ka mande yon k&ograve;l&egrave;g voye foto a ak chif yo, oswa jis anonse total yo sou radyo a. Yon fwa scrub la fini, nenp&ograve;t moun ki gen aks&egrave; nan Problem Solve ka ouvri ekran sa a pou pran foto a.
      </div>

      <div class="scr-easter-egg">
        Nan Rick and Morty, fraz pi popil&egrave; Rick Sanchez la &ldquo;wubba lubba dub-dub&rdquo; tradui k&ograve;m &ldquo;Mwen nan gwo doul&egrave;, tanpri ede m&rdquo; nan lang manman Birdperson.
      </div>
    </div>
  </details>
</div>`,

  hi: `
<div class="scr-wrap">
  <details class="scr-main-acc" name="debrief-sec-acc">
    <summary>
      <div>
        <span class="scr-main-title">🧹 ऑन-रोड स्क्रब (THE ON-ROAD SCRUB)</span>
        <span class="scr-main-sub">Scrubba lubba dub-dub!</span>
      </div>
    </summary>
    <div class="scr-main-body">
      <div style="border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 12px;">
        <div style="font-size: 15px; color: #ffffff; font-weight: 700;">ऑन-रोड स्क्रब (THE ON-ROAD SCRUB)</div>
        <div style="font-size: 12.5px; color: #a1a1aa; margin-top: 2px;">जब यह वर्चुअल स्क्रब नहीं होता है, तो हमें Debrief से आए प्रत्येक पैकेज को हाथ से स्कैन करना पड़ता है:</div>
      </div>

      <!-- Step 1 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">1. Scrub Task खोलें:</strong> <em>Problem Solve</em> में &rarr; नीचे <em>&ldquo;End of Day Station Scrub&rdquo;</em> तक स्क्रॉल करें और <strong>Scrub Task</strong> दबाएं।
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_task.jpg" alt="Problem Solve विकल्प - Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 2 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">2. सभी चुनें (Select All):</strong> <strong>&ldquo;All&rdquo;</strong> पर टैप करें।
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_options.jpg" alt="Scrub विकल्प" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 3 -->
      <div style="font-size: 13px; margin-bottom: 10px;">
        <strong style="color: #00e676;">3. सब कुछ स्कैन करें:</strong> पैकेजों को स्कैन करते जाएं&ndash;तमाम एरर बीप के बावजूद आपको स्क्रीन पर शायद ही कुछ दबाना पड़े।
      </div>

      <!-- Pro Tip -->
      <div style="background: #19222d; border-left: 3px solid #64b5f6; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #dbeafe; margin-bottom: 10px;">
        <strong>💡 प्रो टिप:</strong> यदि कोई कार्ट या बैग पूरा भरा हुआ है, तो उसके बगल में एक खाली कार्ट या बैग ले आएं ताकि आप स्कैन करके पैकेज उसमें डालते जाएं&ndash;इससे सुनिश्चित होता है कि कुछ भी छूटे नहीं और UTR के लिए अव्यवस्था न फैले।
      </div>

      <!-- Notes -->
      <div style="font-size: 12.5px; color: #d4d4d8; padding-left: 9px; border-left: 2px solid #ba68c8; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;">&bull; शिफ्ट के अंत में जिन पैकेजों को स्क्रब की आवश्यकता होती है और जिन्हें नहीं होती, वे कभी-कभी स्पष्ट होते हैं (पहले से ज्ञात और अलग रखे हुए) और कभी-कभी नहीं, और व्यावहारिक रूप से आप भरे हुए कार्ट और ओवरफ़्लो हो रहे बैग में मिले हुए हर लेबल की जांच नहीं कर सकते। आवाज़ों की चिंता न करें। यदि कोई पैकेज स्क्रब सूची में नहीं था, तो भी उसे स्कैन करने से कोई नुकसान नहीं हुआ। स्क्रब के दौरान इतना शोर होना सामान्य है।</div>
        <div>&bull; यदि कोई पैकेज Problem Solve के लिए है (जो अभी तक उसके induct स्टेटस में दिखाई नहीं दे रहा है), तो एक प्रॉम्प्ट पॉप अप होगा। यदि यह स्कैनिंग रोकता है, तो <em>Solve Later / Continue</em> पर टैप करें और आगे बढ़ें&ndash;अगले साइकिल पर induct होने पर यह अपडेट हो जाएगा।</div>
      </div>

      <!-- Step 4 & 5: Counts & Photo -->
      <div style="background: #2e2219; border: 1px solid #443022; padding: 10px; border-radius: 6px; font-size: 12.5px; color: #ffccbc; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;"><strong>4. गिनती करें और Scrub Task समाप्त करें:</strong> <strong>RTFC</strong> (बैंगनी लेबल CRETS + सामान्य रिटर्न एक साथ कुल मिलाकर) और <strong>क्षतिग्रस्त / Damages</strong> (अलग गिनती) की गिनती करें। प्रॉम्प्ट्स के माध्यम से आगे बढ़ते हुए <strong>End Scrub Task</strong> पर जाएं।</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-bottom: 8px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_finish_scrub.jpg" alt="Scrub समाप्त करें" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
        <div style="margin-bottom: 6px;"><strong>5. फ़ोटो और रिपोर्ट:</strong> अपने फ़ोन से अंतिम स्क्रीन की तस्वीर लें और गिनती के साथ ड्यूटी पर मौजूद मैनेजर को भेजें (जैसे, <em>RTFC: 34, Damaged: 27</em>)।</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/scrub_screen.jpg" alt="अंतिम Scrub स्क्रीन" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Reassurance Callout -->
      <div style="background: #27272a; border: 1px solid #eab308; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #fef08a; margin-bottom: 8px;">
        <strong>यदि आप वह स्क्रीन जल्दी बंद कर दें तो घबराएं नहीं:</strong> स्क्रब को फिर से खोलें और बिना कुछ और स्कैन किए सीधे अंत तक टैप करते जाएं&ndash;आपको बिल्कुल वही सारांश स्क्रीन वापस मिल जाएगी।
      </div>

      <div style="font-size: 12px; color: #a1a1aa; padding-left: 9px; border-left: 2px solid #ba68c8;">
        &bull; यदि क्षतिग्रस्त पैकेजों को गिनना कठिन हो या बीच में कोई व्यवधान आ जाए, तो घबराएं नहीं। उन्हें बस आपकी ओर से सबसे सटीक अनुमान चाहिए, एकदम सटीक रिपोर्ट नहीं। <br/>
        &bull; यदि आपके पास मैनेजर का फ़ोन नंबर या Slack का एक्सेस नहीं है, तो आप किसी सहकर्मी से तस्वीर और संख्याएं भेजने के लिए कह सकते हैं, या बस रेडियो पर गिनती की घोषणा कर सकते हैं। एक बार स्क्रब पूरा हो जाने पर, Problem Solve एक्सेस वाला कोई भी व्यक्ति तस्वीर लेने के लिए उस स्क्रीन को खोल सकता है।
      </div>

      <div class="scr-easter-egg">
        Rick and Morty में, Rick Sanchez के तकियाकलाम &ldquo;wubba lubba dub-dub&rdquo; का अनुवाद Birdperson की मातृभाषा में &ldquo;मैं बहुत दर्द में हूँ, कृपया मेरी मदद करें&rdquo; होता है।
      </div>
    </div>
  </details>
</div>`,

  ur: `
<div class="scr-wrap" dir="rtl">
  <details class="scr-main-acc" name="debrief-sec-acc" style="border-right: 4px solid #00e676; border-left: 1px solid #3f3f46;">
    <summary>
      <div>
        <span class="scr-main-title">🧹 آن روڈ اسکرب (THE ON-ROAD SCRUB)</span>
        <span class="scr-main-sub">Scrubba lubba dub-dub!</span>
      </div>
    </summary>
    <div class="scr-main-body">
      <div style="border-bottom: 1px solid #27272a; padding-bottom: 8px; margin-bottom: 12px;">
        <div style="font-size: 15px; color: #ffffff; font-weight: 700;">آن روڈ اسکرب (THE ON-ROAD SCRUB)</div>
        <div style="font-size: 12.5px; color: #a1a1aa; margin-top: 2px;">جب یہ ورچوئل اسکرب نہ ہو، تو ہمیں Debrief سے آنے والے ہر پیکج کو ہاتھ سے اسکین کرنا پڑتا ہے:</div>
      </div>

      <!-- Step 1 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">1. Scrub Task کھولیں:</strong> <em>Problem Solve</em> میں &rarr; نیچے <em>&ldquo;End of Day Station Scrub&rdquo;</em> تک اسکرول کریں اور <strong>Scrub Task</strong> دبائیں۔
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_task.jpg" alt="Problem Solve آپشنز - Scrub" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 2 -->
      <div style="font-size: 13px; margin-bottom: 8px;">
        <strong style="color: #00e676;">2. سب منتخب کریں (Select All):</strong> <strong>&ldquo;All&rdquo;</strong> پر ٹیپ کریں۔
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-top: 6px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_scrub_options.jpg" alt="Scrub آپشنز" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Step 3 -->
      <div style="font-size: 13px; margin-bottom: 10px;">
        <strong style="color: #00e676;">3. سب کچھ اسکین کریں:</strong> پیکجز کو اسکین کرتے جائیں&ndash;تمام ایرر بیپس کے باوجود آپ کو اسکرین پر شاذ و نادر ہی کچھ دبانا پڑے گا۔
      </div>

      <!-- Pro Tip -->
      <div style="background: #19222d; border-right: 3px solid #64b5f6; border-left: none; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #dbeafe; margin-bottom: 10px;">
        <strong>💡 پرو ٹپ:</strong> اگر کوئی کارٹ یا بیگ پورا بھرا ہوا ہے، تو اس کے برابر میں ایک خالی کارٹ یا بیگ لے آئیں تاکہ آپ اسکین کر کے پیکجز اس میں منتقل کرتے جائیں&ndash;اس سے یقینی ہو جاتا ہے کہ کچھ بھی نہ چھوٹے اور UTR کے لیے بے ترتیبی نہ پھیلے۔
      </div>

      <!-- Notes -->
      <div style="font-size: 12.5px; color: #d4d4d8; padding-right: 9px; border-right: 2px solid #ba68c8; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;">&bull; شفٹ کے اختتام پر جن پیکجز کو اسکرب کی ضرورت ہوتی ہے اور جنہیں نہیں ہوتی، وہ کبھی کبھار واضح ہوتے ہیں (پہلے سے معلوم اور الگ رکھے ہوئے) اور کبھی کبھار نہیں، اور حقیقت پسندانہ طور پر آپ بھرے ہوئے کارٹس اور ابلتے ہوئے بیگز میں ملے ہوئے ہر لیبل کا جائزہ نہیں لے سکتے۔ آوازوں کی فکر نہ کریں۔ اگر کوئی پیکج اسکرب لسٹ میں نہیں تھا، تب بھی اسے اسکین کرنے سے کوئی نقصان نہیں ہوا۔ اسکرب کے دوران اتنا شور ہونا معمول کی بات ہے۔</div>
        <div>&bull; اگر کوئی پیکج Problem Solve کے لیے ہے (جو ابھی تک اس کے induct اسٹیٹس میں ظاہر نہیں ہو رہا)، تو ایک پرامپٹ پاپ اپ ہوگا۔ اگر یہ اسکیننگ روکتا ہے، تو <em>Solve Later / Continue</em> پر ٹیپ کریں اور جاری رکھیں&ndash;اگلے سائیکل پر induct ہونے پر یہ اپ ڈیٹ ہو جائے گا۔</div>
      </div>

      <!-- Step 4 & 5: Counts & Photo -->
      <div style="background: #2e2219; border: 1px solid #443022; padding: 10px; border-radius: 6px; font-size: 12.5px; color: #ffccbc; margin-bottom: 10px;">
        <div style="margin-bottom: 6px;"><strong>4. گنتی کریں اور Scrub Task ختم کریں:</strong> <strong>RTFC</strong> (جامنی لیبل CRETS + عمومی ریٹرنز ایک ساتھ مجموعی طور پر) اور <strong>خراب شدہ / Damages</strong> (الگ گنتی) کی گنتی کریں۔ پرامپٹس کے ذریعے آگے بڑھتے ہوئے <strong>End Scrub Task</strong> پر جائیں۔</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center; margin-bottom: 8px;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_finish_scrub.jpg" alt="Scrub ختم کریں" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
        <div style="margin-bottom: 6px;"><strong>5. تصویر اور رپورٹ:</strong> اپنے فون سے آخری اسکرین کی تصویر لیں اور گنتی کے ساتھ ڈیوٹی پر موجود منیجر کو بھیجیں (مثلاً، <em>RTFC: 34, Damaged: 27</em>)۔</div>
        <div style="background: #09090b; border: 1px solid #3f3f46; border-radius: 6px; padding: 4px; text-align: center;">
          <img src="https://res.cloudinary.com/melthesql/image/upload/scrub_screen.jpg" alt="آخری Scrub اسکرین" style="max-width: 100%; max-height: 210px; width: auto; height: auto; border-radius: 4px; display: block; margin: 0 auto;" />
        </div>
      </div>

      <!-- Reassurance Callout -->
      <div style="background: #27272a; border: 1px solid #eab308; padding: 9px 11px; border-radius: 4px; font-size: 12.5px; color: #fef08a; margin-bottom: 8px;">
        <strong>اگر آپ وہ اسکرین جلدی بند کر دیں تو گھبرائیں نہیں:</strong> اسکرب کو دوبارہ کھولیں اور بغیر کچھ اور اسکین کیے سیدھا آخر تک ٹیپ کرتے جائیں&ndash;آپ کو بالکل وہی خلاصہ اسکرین واپس مل جائے گی۔
      </div>

      <div style="font-size: 12px; color: #a1a1aa; padding-right: 9px; border-right: 2px solid #ba68c8;">
        &bull; اگر خراب پیکجز کو گننا مشکل ہو یا درمیان میں کوئی خلل آ جائے، تو گھبرائیں نہیں۔ انہیں بس آپ کی طرف سے بہترین اندازہ چاہیے، بالکل درست رپورٹ نہیں۔ <br/>
        &bull; اگر آپ کے پاس منیجر کا فون نمبر یا Slack تک رسائی نہیں ہے، تو آپ کسی ساتھی سے تصویر اور تعداد بھیجنے کے لیے کہہ سکتے ہیں، یا بس ریڈیو پر گنتی کا اعلان کر سکتے ہیں۔ ایک بار اسکرب مکمل ہونے کے بعد، Problem Solve تک رسائی رکھنے والا کوئی بھی شخص تصویر لینے کے لیے وہ اسکرین کھول سکتا ہے۔
      </div>

      <div class="scr-easter-egg">
        Rick and Morty میں، Rick Sanchez کے تکیہ کلام &ldquo;wubba lubba dub-dub&rdquo; کا ترجمہ Birdperson کی مادری زبان میں &ldquo;میں شدید تکلیف میں ہوں، براہِ کرم میری مدد کریں&rdquo; ہوتا ہے۔
      </div>
    </div>
  </details>
</div>`,
};