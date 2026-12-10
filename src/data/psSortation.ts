import type { LangCode } from '../types/app';

export const sortation: Record<LangCode, string> = {
  en: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🔄 SORTATION: SIDELINES, RTFC, CRETS &amp; SWA</summary>
    <div class="ps-body">

      <!-- 1. Sidelines (Exact Original Text, Scary Title Callout & RTFC_STAGING QR) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Sidelines</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Comically Scary Title Callout Block -->
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 2px dashed #ff6b00; padding: 14px; border-radius: 8px; text-align: center; margin-bottom: 16px; box-shadow: 0 0 15px rgba(255, 107, 0, 0.15);">
            <div style="font-size: 1.45rem; font-weight: 900; color: #ff6b00; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px; font-family: 'Impact', sans-serif; text-shadow: 2px 2px #000000;">
              &#128128; The most terrifying thing in the building &#128128;
            </div>
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; font-style: italic;">
              ...for some reason? &#128123;&#128376;&#65039;
            </div>
          </div>

          <!-- Intro Text -->
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            They&rsquo;re not actually scary at all, but they are important! And it&rsquo;s a real problem if they&rsquo;re being neglected, which is exactly what the people who are afraid of them tend to do.
          </div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            These packages have a specific scheduled delivery date, unlike most packages, which are expected ASAP. They&rsquo;ve arrived at our DS too early, and the system won&rsquo;t allow them to induct for delivery yet, so they need to be stowed in their own area until their day comes.
          </div>

          <!-- Bullet Reasons List -->
          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
              - Subscription or scheduled delivery orders that got packed/shipped from the FC early
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
              - Delivery date got changed en route, and now it&rsquo;s coming up Sideline to delay delivery until then
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
              - Business account has something in their settings to avoid deliveries on days they&rsquo;re not open, or times they&rsquo;re away
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
              - Customer has stopped deliveries while on vacation, etc. but continues to order or has a subscription order
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
              - The list goes on, but you get the idea!
            </div>
          </div>

          <!-- Weekend Callout -->
          <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4; color: #ffffff; margin-bottom: 20px;">
            We tend to get the most Sidelines on the weekends (Sideline Sunday!) due to so many office buildings and various establishments being closed.
          </div>

          <!-- SAL Label Info -->
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 20px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">The SAL label says S-1</div>
            <div style="font-size: 0.9rem; font-family: monospace; color: #ff6b00; margin-bottom: 6px;">(S-1.1A, S-1.1B, S-1.1C, or S-1.1D)</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Each location corresponds to a delivery date &ndash; most of the time, every package on a cart will have the same date. They need to be checked regularly and tracked so they don&rsquo;t miss their delivery window.
            </div>
          </div>

          <!-- Process Rules -->
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; To see the date, simply scan a package and scroll down on the screen.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; If the date hasn&rsquo;t happened yet, nothing you do will make the package induct as anything other than S-1, Sideline.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; On the date, the cart goes back to the dock to be inducted into the current sort, and off they go to be stowed and delivered.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00; padding-left: 12px; background-color: rgba(255, 107, 0, 0.04); padding-top: 6px; padding-bottom: 6px; padding-right: 6px; border-radius: 0 4px 4px 0;">
              &bull; If they sit past their date, system errors can vary. From purgatory to stubborn Cycle loops to turning up as RTFC to simply refusing to respond, it can be infuriating or downright impossible to fix a Sideline past its date. (Not to mention being unfair to the customer who went to the trouble of scheduling this delivery and then we failed to uphold our end).
            </div>
          </div>

          <!-- Workflow Section -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Handling Sidelines is very similar to CRETS, Missorts, and SWA. IT&rsquo;S ONLY STOWING.</div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">What&rsquo;s Different About Sidelines:</div>

          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; padding-left: 4px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
              - They don&rsquo;t go on a trailer and leave the building after they&rsquo;re sorted and stowed. They stay in their own area of Problem Solve until their date comes and go right back to the dock for induct.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
              - They get stowed directly to the cart they&rsquo;re going in, not to the location itself as a pallet (in case we need to track a certain one down quickly later, and to keep track in general, especially during busy times).
            </div>
          </div>

          <!-- Technical System Steps -->
          <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.9rem; line-height: 1.4; margin-bottom: 24px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow -&gt; Manage Stow Area -&gt; Open Container -&gt; Carts</div>

            <div style="padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px solid #ccff00;">
              <div>- Scan the barcode on the cart (there is one on each side near the top on the outside of the cart, and on the back, and a smaller one on the inner floor of the cart)</div>
              <div>- Scan the QR code on the floor for the location you want to attach to that cart (1A, 1B, 1C, or 1D)</div>
              <div>- You&rsquo;ll see a green confirmation banner that the location is open</div>
              <div>- Go back to Stow Packages</div>
              <div>- The QR code on the floor is your stow location (it will track the cart because it&rsquo;s connected to it now) &ndash; scan the code on the floor, not the cart!</div>
              <div>- When the cart is full, close the doors and go back to Manage Stow Area</div>
              <div>- Close Container -&gt; same process again</div>
              <div>- Continue to Stage</div>
              <div>- RTFC_STAGING</div>

              <!-- RTFC_STAGING QR Code placed right with the staging step -->
              <div class="ps-qr-card" style="margin: 6px 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC_STAGING QR Code" />
                <div style="font-weight: bold; color: #ccff00; font-size: 0.9rem;">RTFC_STAGING</div>
              </div>

              <div>- Push the cart back so it joins the line for that location, pull an empty cart in front of it and virtually open it, and continue stowing</div>
              <div>- Repeat as needed</div>
              <div>- When there are no more packages for that location, if the last cart is not full, leave it open (Sidelines is ongoing &ndash; no trailer is waiting to take the carts, and more Sidelines will come)</div>
            </div>
          </div>

          <!-- Tips Heading -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Tips:</div>

          <!-- Tips Container -->
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
              - If we&rsquo;re looking to do an RTS crash but there&rsquo;s nothing much at Debrief, checking if any of the Sidelines are ready to go but got missed by UTR solves two problems at once! The day is not over yet, so we still get them out on their date when it otherwise would have lapsed, and we find enough packages to do our crash.
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
              - If today is the day for a Sideline but it&rsquo;s being stubborn about inducting, it&rsquo;s usually as simple as receiving it and then inducting again.
            </div>
          </div>

        </div>
      </details>

      <!-- 2. RTFC & CRETS -->
      <details class="ps-sub">
        <summary class="ps-sum">2. RTFC &amp; CRETS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="background-color: rgba(255, 107, 0, 0.08); border-left: 3px solid #ff6b00; padding: 10px; border-radius: 0 4px 4px 0; color: #ffffff; margin-bottom: 14px;">
            Packages that have been cancelled or are too damaged to deliver. They get sent back to the Fulfillment Center on the nightly trailer, which is why they are sometimes referred to as <strong style="color: #ccff00;">&ldquo;Returns&rdquo;</strong>.
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">RTFC &ndash; Return To Fulfillment Center</div>
            <div style="color: #dddddd; margin-bottom: 8px;">The package belongs to Amazon, is going back to Amazon, and will be processed by Amazon.</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">The Pallets:</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_NONSORT</span>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 4px;">CRETS &ndash; Customer Returns</div>
            <div style="color: #dddddd; margin-bottom: 8px;">Customer-requested pickups and self drop-offs at third-party locations (like Staples and Whole Foods) for orders they're returning. These packages are going somewhere else, where a dedicated department will process the items for resale or proper disposal.</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">The Pallets:</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_NONSORT</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SOFTLINE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_DTD</span>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.35); border-radius: 6px; padding: 12px; color: #ffffff; margin-bottom: 12px;">
            <strong style="color: #ccff00;">Sortable vs. Nonsort:</strong> Determined by the size and weight of the package. Nonsort refers to oversized/heavy packages, and Sortable is everything else.
          </div>
          <strong style="color: #ccff00;">Hardlines vs. Softlines vs. DTD:</strong> Hardlines are things like appliances, home decor, and other hard or heavy things. Softlines are things like clothing, bedding, towels, and so on. DTD are damaged/HAZMAT items on their way to be destroyed or assessed for proper disposal, like bad batteries or chemically damaged items.
          </div>

          <div style="border-left: 2px solid #ccff00; padding-left: 10px; font-size: 0.88rem; color: #cccccc;">
            <div style="margin-bottom: 6px;">&bull; Each category has its own location in the Problem Solve area with QR codes on the floor.</div>
            <div>&bull; <strong style="color: #ccff00;">SORTABLE</strong> packages go into a gaylord (giant box on a pallet), and <strong style="color: #ff6b00;">NONSORT</strong> are stacked directly onto a pallet.</div>
          
        </div>
      </details>

      <!-- 3. RTFC: The Process (Exact Original Text & Images from txtRTFCstowStage) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. RTFC: The Process (Open, Stow, Close &amp; Stage)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Section 1: Stowing RTFC -->
          <div style="margin-bottom: 24px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow &rarr; Stow packages</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 10px;">
              The QR codes on the floor are the locations. The one for Problem Solve is there too.
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
              Be neat and use your brain when stacking! Do not leave Nonsort on the floor!
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
              If something won&rsquo;t stow, induct under URL1 again.
              <div style="margin-top: 6px; padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px dashed #ccff00;">
                <div>- If that doesn&rsquo;t work (or the label says AMZL), try Receive and Induct.</div>
                <div>- Still no? Then switch to Problem Solve and see what&rsquo;s up with it.</div>
                <div>- If it keeps saying &ldquo;Tasks&rdquo;, follow the steps for Purgatory packages.</div>
              </div>
            </div>
          </div>

          <!-- Section 2: Closing, Staging, & Opening Pallets -->
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128260; Closing, Staging, &amp; Opening Pallets</div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 14px;">
            When a pallet is full, wrap it, close it, and replace it ASAP.
          </div>

          <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 12px;">Stow &rarr; Manage stow area &rarr; Close a container &rarr; Pallet</div>

          <!-- Step Breakdown -->
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 16px;">

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
              Follow the prompts.
              <div style="margin-top: 4px; color: #ffffff;">- Scan the pallet (QR code on the floor).</div>
              <div style="margin-top: 4px; color: #ffffff;">- Continue to Stage.</div>
              <div style="margin-top: 4px; color: #ffffff;">- Scan the pallet again (it might not work the first time; just try again).</div>
            </div>

            <!-- Troubleshooting Nested Points -->
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; color: #aaaaaa; display: flex; flex-direction: column; gap: 6px;">
              <div>&bull; If it isn&rsquo;t working, go out to the device's main screen and open Stage instead. Hit "Stage any container", then follow the prompts to stage a pallet.</div>
              <div class="ps-img-box">
                <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" />
              </div>
              <div>&bull; If nothing is working here, go to your device settings and make sure your Bluetooth is on.</div>
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">
              - Print the labels and stick one on each side of the pallet.
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">
              - Scan a label, then RTFC_STAGING.
            </div>

            <!-- Embedded Base64 QR Image Box -->
            <div class="ps-qr-card">
              <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 8px; letter-spacing: 0.5px;">RTFC_STAGING</div>
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC Staging Barcode" />
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
              * To re-stage (such as moving the pallet to the trailer when it&rsquo;s time), open Stage and scan the label you created here, then the new staging location. *
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #aaaaaa; color: #aaaaaa;">
              - Move the pallet into the staging area and bring a new pallet over (and a new gaylord, if replacing OBFC Sortable).
            </div>

            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-top: 4px;">
              - Stow &rarr; Manage stow area &rarr; Open a container &rarr; Pallet
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
              - Scan the pallet&rsquo;s QR code on the floor and see the green confirmation on your screen that it&rsquo;s open.
            </div>

          </div>
          
        </div>
      </details>

      <!-- 4. SWA & Missorts -->
      <details class="ps-sub">
        <summary class="ps-sum">4. SWA &amp; Missorts</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="margin-bottom: 14px;">
            When dropped off by a driver, they need to be inducted under <strong style="color: #ccff00;">URL1</strong> like anything else. If already in Problem Solve from the previous sort, that is unnecessary.
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 16px;">
            <div style="color: #ffffff; margin-bottom: 6px;">When you scan the package, if it has not already been replanned, you will be prompted to <strong style="color: #ff6b00;">replan</strong>. Click that and print the label if it asks you to. <strong style="color: #ccff00;">Cover the old label with the new one.</strong></div>
            <div style="padding-left: 12px; border-left: 2px solid #555555; font-size: 0.85rem; color: #cccccc;">
              &bull; If it doesn&rsquo;t ask to print a label, then it&rsquo;s good as it is.
            </div>
              <div>When you have a whole cart of DS that are all destined for the same station, it is not always necessary to individually replan and relabel the packages; you can replan the whole container. (The list of stations for which processing them this way is acceptable is no longer hanging in Problem Solve, so double-check with leadership to be sure you're ok to do this). Open Receive -> Receive Carts -> Scan the cart's current label -> hit Yes.</div>
              <div>Now open Problem Solve. In the upper right, just above the search bar, hit Change. Select Container from the dropdown and scan 5 packages on the cart. Give it about 15 minutes to update in the system, then scroll down on the Problem Solve screen and open the Receive queue. Print the new label.
</div>

          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">DS = Different Station</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ccff00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; The package arrived at the wrong site by mistake (Missort) or is being routed through our site to one that can process it (SWA).</div>
              <div>&bull; Most of these get stowed to <strong style="color: #ffffff;">SWA (S-1A, etc)</strong>, but some will have <strong style="color: #ff6b00;">Missort locations (SC-REPLAN, etc)</strong>.</div>
              <div>&bull; Sometimes other stations&rsquo; volume is taken for a different reason and kept separate from these processes (Volume Transfer or other plans communicated by leadership).</div>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">3P ID = &ldquo;Third Party&rdquo;</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; Amazon is not the shipper (it&rsquo;s UPS, DHL, USPS, etc - even if it&rsquo;s not inducted, it&rsquo;s obvious by the shipping label) or it&rsquo;s an external business using Amazon shipping (SWA).</div>
              <div>&bull; These are stowed to <strong style="color: #ffffff;">SWA (S-1A, etc)</strong> or <strong style="color: #ff6b00;">Missorts (SC-REPLAN, etc)</strong>.</div>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.08); border-left: 3px solid #ccff00; padding: 8px 12px; border-radius: 0 4px 4px 0; font-size: 0.85rem; color: #ffffff;">
            &bull; Station and/or shipper may change when the package is replanned.
          
        </div>
      </details>

    </div>
  </details>
</div>`,

es: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🔄 CLASIFICACI&Oacute;N: SIDELINES, RTFC, CRETS Y SWA</summary>
    <div class="ps-body">

      <!-- 1. Sidelines (Exact Original Text, Scary Title Callout & RTFC_STAGING QR) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Sidelines</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Comically Scary Title Callout Block -->
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 2px dashed #ff6b00; padding: 14px; border-radius: 8px; text-align: center; margin-bottom: 16px; box-shadow: 0 0 15px rgba(255, 107, 0, 0.15);">
            <div style="font-size: 1.45rem; font-weight: 900; color: #ff6b00; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px; font-family: 'Impact', sans-serif; text-shadow: 2px 2px #000000;">
              &#128128; Lo m&aacute;s aterrador del edificio &#128128;
            </div>
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; font-style: italic;">
              ...por alguna raz&oacute;n? &#128123;&#128376;&#65039;
            </div>
          </div>

          <!-- Intro Text -->
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            En realidad no dan nada de miedo, &iexcl;pero s&iacute; son importantes! Y es un verdadero problema si se descuidan, que es exactamente lo que suelen hacer las personas que les tienen miedo.
          </div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Estos paquetes tienen una fecha de entrega programada espec&iacute;fica, a diferencia de la mayor&iacute;a de los paquetes, que se esperan lo antes posible. Han llegado a nuestra DS demasiado pronto y el sistema no permite inducirlos para entrega todav&iacute;a, por lo que deben estibarse en su propia &aacute;rea hasta que llegue su d&iacute;a.
          </div>

          <!-- Bullet Reasons List -->
          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Pedidos de suscripci&oacute;n o entrega programada que se empacaron o enviaron desde el FC antes de tiempo
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- La fecha de entrega cambi&oacute; en camino y ahora sale como Sideline para retrasar la entrega hasta esa fecha
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Una cuenta de empresa tiene algo en su configuraci&oacute;n para evitar entregas en d&iacute;as en que no est&aacute; abierta o en momentos en que no est&aacute; disponible
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- El cliente paus&oacute; las entregas mientras est&aacute; de vacaciones, etc., pero sigue pidiendo o tiene un pedido de suscripci&oacute;n
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- La lista sigue, &iexcl;pero ya captas la idea!
            </div>
          </div>

          <!-- Weekend Callout -->
          <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4; color: #ffffff; margin-bottom: 20px;">
            Solemos recibir la mayor cantidad de Sidelines los fines de semana (&iexcl;Sideline Sunday!) debido a que muchos edificios de oficinas y distintos establecimientos est&aacute;n cerrados.
          </div>

          <!-- SAL Label Info -->
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 20px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">La etiqueta SAL dice S-1</div>
            <div style="font-size: 0.9rem; font-family: monospace; color: #ff6b00; margin-bottom: 6px;">(S-1.1A, S-1.1B, S-1.1C o S-1.1D)</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Cada ubicaci&oacute;n corresponde a una fecha de entrega &ndash; la mayor&iacute;a de las veces, todos los paquetes en un carrito tendr&aacute;n la misma fecha. Deben revisarse con regularidad y rastrearse para que no pierdan su ventana de entrega.
            </div>
          </div>

          <!-- Process Rules -->
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Para ver la fecha, simplemente escanea un paquete y despl&aacute;zate hacia abajo en la pantalla.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Si la fecha a&uacute;n no ha llegado, nada de lo que hagas har&aacute; que el paquete se induzca como algo distinto a S-1, Sideline.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; En la fecha indicada, el carrito regresa al muelle para inducirse en la clasificaci&oacute;n actual, y salen a estibarse y entregarse.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; border-left: 2px solid #ccff00; padding-left: 12px; background-color: rgba(255, 107, 0, 0.04); padding-top: 6px; padding-bottom: 6px; padding-right: 6px; border-radius: 0 4px 4px 0;">
              &bull; Si se quedan m&aacute;s all&aacute; de su fecha, los errores del sistema pueden variar. Desde purgatory hasta bucles tercos de Cycle, aparecer como RTFC o simplemente negarse a responder, puede ser exasperante o francamente imposible arreglar un Sideline despu&eacute;s de su fecha. (Sin mencionar lo injusto que es para el cliente que se tom&oacute; la molestia de programar esta entrega y luego nosotros no cumplimos nuestra parte).
            </div>
          </div>

          <!-- Workflow Section -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Manejar Sidelines es muy similar a CRETS, Missorts y SWA. ES SOLO ESTIBAR.</div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">Qu&eacute; es diferente en los Sidelines:</div>

          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; padding-left: 4px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- No van en un tr&aacute;iler ni salen del edificio despu&eacute;s de clasificarse y estibarse. Se quedan en su propia &aacute;rea de Problem Solve hasta que llega su fecha y vuelven directo al muelle para inducirse.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Se estiban directamente al carrito en el que van, no a la ubicaci&oacute;n en s&iacute; como pal&eacute; (por si necesitamos localizar uno en particular r&aacute;pidamente m&aacute;s tarde, y para llevar el control en general, especialmente en horas pico).
            </div>
          </div>

          <!-- Technical System Steps -->
          <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.9rem; line-height: 1.4; margin-bottom: 24px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow -&gt; Manage Stow Area -&gt; Open Container -&gt; Carts</div>

            <div style="padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px solid #ccff00;">
              <div>- Escanea el c&oacute;digo de barras en el carrito (hay uno a cada lado cerca de la parte superior en el exterior del carrito, uno atr&aacute;s y uno m&aacute;s peque&ntilde;o en el piso interior del carrito)</div>
              <div>- Escanea el c&oacute;digo QR en el piso para la ubicaci&oacute;n que quieres asignar a ese carrito (1A, 1B, 1C o 1D)</div>
              <div>- Ver&aacute;s un banner verde de confirmaci&oacute;n de que la ubicaci&oacute;n est&aacute; abierta</div>
              <div>- Regresa a Stow Packages</div>
              <div>- El c&oacute;digo QR en el piso es tu ubicaci&oacute;n de estiba (rastrear&aacute; el carrito porque ya est&aacute; conectado a &eacute;l) &ndash; &iexcl;escanea el c&oacute;digo en el piso, no el del carrito!</div>
              <div>- Cuando el carrito est&eacute; lleno, cierra las puertas y vuelve a Manage Stow Area</div>
              <div>- Close Container -&gt; el mismo proceso de nuevo</div>
              <div>- Continue to Stage</div>
              <div>- RTFC_STAGING</div>

              <!-- RTFC_STAGING QR Code placed right with the staging step -->
              <div class="ps-qr-card" style="margin: 6px 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC_STAGING QR Code" />
                <div style="font-weight: bold; color: #ccff00; font-size: 0.9rem;">RTFC_STAGING</div>
              </div>

              <div>- Empuja el carrito hacia atr&aacute;s para que se una a la fila de esa ubicaci&oacute;n, coloca un carrito vac&iacute;o delante, &aacute;brelo virtualmente y sigue estibando</div>
              <div>- Repite seg&uacute;n sea necesario</div>
              <div>- Cuando no haya m&aacute;s paquetes para esa ubicaci&oacute;n, si el &uacute;ltimo carrito no est&aacute; lleno, d&eacute;jalo abierto (Sidelines es continuo &ndash; no hay un tr&aacute;iler esperando para llevarse los carritos, y llegar&aacute;n m&aacute;s Sidelines)</div>
            </div>
          </div>

          <!-- Tips Heading -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Consejos:</div>

          <!-- Tips Container -->
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
- Si estamos buscando hacer un crash de RTS pero no hay mucho en Debrief, revisar si alg&uacute;n Sideline est&aacute; listo para salir pero se pas&oacute; por alto en UTR resuelve dos problemas de una vez. El d&iacute;a a&uacute;n no termina, as&iacute; que logramos sacarlos en su fecha cuando de otro modo habr&iacute;a vencido, y encontramos suficientes paquetes para hacer nuestro crash.
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
- Si hoy es el d&iacute;a de un Sideline pero se resiste a inducirse, por lo general basta con recibirlo y luego inducirlo de nuevo.
            </div>
          </div>

        </div>
      </details>

      <!-- 2. RTFC & CRETS -->
      <details class="ps-sub">
        <summary class="ps-sum">2. RTFC Y CRETS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="background-color: rgba(255, 107, 0, 0.08); border-left: 3px solid #ff6b00; padding: 10px; border-radius: 0 4px 4px 0; color: #ffffff; margin-bottom: 14px;">
            Paquetes que han sido cancelados o que est&aacute;n demasiado da&ntilde;ados para entregarse. Se env&iacute;an de regreso al Fulfillment Center en el tr&aacute;iler nocturno, por lo que a veces se les llama <strong style="color: #ccff00;">&ldquo;Returns&rdquo;</strong>.
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">RTFC &ndash; Return To Fulfillment Center</div>
            <div style="color: #dddddd; margin-bottom: 8px;">El paquete pertenece a Amazon, regresa a Amazon y ser&aacute; procesado por Amazon.</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">Los Pal&eacute;s:</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_NONSORT</span>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 4px;">CRETS &ndash; Customer Returns</div>
            <div style="color: #dddddd; margin-bottom: 8px;">Recolecciones solicitadas por el cliente y entregas directas en ubicaciones de terceros (como Staples y Whole Foods) para pedidos que est&aacute;n devolviendo. Estos paquetes van a otro lugar, donde un departamento dedicado procesar&aacute; los art&iacute;culos para reventa o disposici&oacute;n adecuada.</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">Los Pal&eacute;s:</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_NONSORT</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SOFTLINE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_DTD</span>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.35); border-radius: 6px; padding: 12px; color: #ffffff; margin-bottom: 12px;">
            <strong style="color: #ccff00;">Sortable vs. Nonsort:</strong> Se determina por el tama&ntilde;o y el peso del paquete. Nonsort se refiere a paquetes de gran tama&ntilde;o o pesados, y Sortable es todo lo dem&aacute;s.
          </div>
          <div style="margin-bottom: 12px;">
            <strong style="color: #ccff00;">Hardlines vs. Softlines vs. DTD:</strong> Hardlines son cosas como electrodom&eacute;sticos, decoraci&oacute;n del hogar y otros art&iacute;culos duros o pesados. Softlines son cosas como ropa, ropa de cama, toallas, etc. DTD son art&iacute;culos da&ntilde;ados o HAZMAT en camino a destruirse o evaluarse para su disposici&oacute;n adecuada, como bater&iacute;as en mal estado o art&iacute;culos da&ntilde;ados qu&iacute;micamente.
          </div>

          <div style="border-left: 2px solid #ccff00; padding-left: 10px; font-size: 0.88rem; color: #cccccc;">
            <div style="margin-bottom: 6px;">&bull; Cada categor&iacute;a tiene su propia ubicaci&oacute;n en el &aacute;rea de Problem Solve con c&oacute;digos QR en el piso.</div>
            <div>&bull; Los paquetes <strong style="color: #ccff00;">SORTABLE</strong> van a un gaylord (caja gigante sobre un pal&eacute;), y los <strong style="color: #ff6b00;">NONSORT</strong> se apilan directamente sobre un pal&eacute;.</div>
          </div>
        </div>
      </details>

      <!-- 3. RTFC: The Process (Exact Original Text & Images from txtRTFCstowStage) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. RTFC: El Proceso (Abrir, Estibar, Cerrar y Hacer Stage)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Section 1: Stowing RTFC -->
          <div style="margin-bottom: 24px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow &rarr; Stow packages</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 10px;">
              Los c&oacute;digos QR en el piso son las ubicaciones. El de Problem Solve tambi&eacute;n est&aacute; ah&iacute;.
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
              &iexcl;S&eacute; ordenado y usa la cabeza al apilar! &iexcl;No dejes Nonsort en el piso!
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
              Si algo no se estiba, ind&uacute;celo bajo URL1 nuevamente.
              <div style="margin-top: 6px; padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px dashed #ccff00;">
                <div>- Si eso no funciona (o la etiqueta dice AMZL), intenta Receive e Induct.</div>
                <div>- &iquest;Tampoco as&iacute;? Entonces cambia a Problem Solve y mira qu&eacute; pasa con el paquete.</div>
                <div>- Si sigue diciendo &ldquo;Tasks&rdquo;, sigue los pasos para paquetes en Purgatory.</div>
              </div>
            </div>
          </div>

          <!-- Section 2: Closing, Staging, & Opening Pallets -->
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128260; Cerrar, Hacer Stage y Abrir Pal&eacute;s</div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 14px;">
            Cuando un pal&eacute; est&eacute; lleno, envu&eacute;lvelo, ci&eacute;rralo y reempl&aacute;zalo lo antes posible.
          </div>

          <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 12px;">Stow &rarr; Manage stow area &rarr; Close a container &rarr; Pallet</div>

          <!-- Step Breakdown -->
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 16px;">

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
              Sigue las indicaciones.
              <div style="margin-top: 4px; color: #ffffff;">- Escanea el pal&eacute; (c&oacute;digo QR en el piso).</div>
              <div style="margin-top: 4px; color: #ffffff;">- Continue to Stage.</div>
              <div style="margin-top: 4px; color: #ffffff;">- Escanea el pal&eacute; de nuevo (puede que no funcione a la primera; solo int&eacute;ntalo de nuevo).</div>
            </div>

            <!-- Troubleshooting Nested Points -->
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; color: #aaaaaa; display: flex; flex-direction: column; gap: 6px;">
              <div>&bull; Si no funciona, sal a la pantalla principal del dispositivo y abre Stage en su lugar. Toca &ldquo;Stage any container&rdquo; y luego sigue las indicaciones para hacer stage a un pal&eacute;.</div>
              <div class="ps-img-box">
                <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" />
              </div>
              <div>&bull; Si nada funciona aqu&iacute;, ve a la configuraci&oacute;n de tu dispositivo y aseg&uacute;rate de que el Bluetooth est&eacute; encendido.</div>
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">
- Imprime las etiquetas y pega una a cada lado del pal&eacute;.
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">
- Escanea una etiqueta y luego RTFC_STAGING.
            </div>

            <!-- Embedded Base64 QR Image Box -->
            <div class="ps-qr-card">
              <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 8px; letter-spacing: 0.5px;">RTFC_STAGING</div>
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC Staging Barcode" />
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
- Para volver a hacer stage (como mover el pal&eacute; al tr&aacute;iler cuando llegue el momento), abre Stage y escanea la etiqueta que creaste aqu&iacute;, y luego la nueva ubicaci&oacute;n de staging. *
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #aaaaaa; color: #aaaaaa;">
- Mueve el pal&eacute; al &aacute;rea de staging y trae un pal&eacute; nuevo (y un gaylord nuevo, si reemplazas OBFC Sortable).
            </div>

            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-top: 4px;">
- Stow &rarr; Manage stow area &rarr; Open a container &rarr; Pallet
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
- Escanea el c&oacute;digo QR del pal&eacute; en el piso y observa la confirmaci&oacute;n verde en tu pantalla de que est&aacute; abierto.
            </div>

          </div>

        </div>
      </details>

      <!-- 4. SWA & Missorts -->
      <details class="ps-sub">
        <summary class="ps-sum">4. SWA Y MISSORTS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="margin-bottom: 14px;">
            Cuando los deja un conductor, deben inducirse bajo <strong style="color: #ccff00;">URL1</strong> como cualquier otra cosa. Si ya est&aacute;n en Problem Solve de la clasificaci&oacute;n anterior, eso es innecesario.
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 16px;">
            <div style="color: #ffffff; margin-bottom: 6px;">Cuando escaneas el paquete, si a&uacute;n no ha sido replanificado, se te pedir&aacute; que lo <strong style="color: #ff6b00;">replanifiques</strong>. Haz clic ah&iacute; e imprime la etiqueta si te lo pide. <strong style="color: #ccff00;">Cubre la etiqueta anterior con la nueva.</strong></div>
            <div style="padding-left: 12px; border-left: 2px solid #555555; font-size: 0.85rem; color: #cccccc; margin-bottom: 8px;">
              &bull; Si no pide imprimir una etiqueta, entonces est&aacute; bien tal como est&aacute;.
            </div>
            <div style="margin-bottom: 8px;">Cuando tienes un carrito completo de DS que van todos destinados a la misma estaci&oacute;n, no siempre es necesario replanificar y reetiquetar los paquetes uno por uno; puedes replanificar todo el contenedor. (La lista de estaciones para las que es aceptable procesarlos de esta manera ya no est&aacute; colgada en Problem Solve, as&iacute; que verifica con el liderazgo para asegurarte de que puedes hacerlo). Abre Receive -&gt; Receive Carts -&gt; Escanea la etiqueta actual del carrito -&gt; toca Yes.</div>
            <div>Ahora abre Problem Solve. En la esquina superior derecha, justo encima de la barra de b&uacute;squeda, toca Change. Selecciona Container en el men&uacute; desplegable y escanea 5 paquetes del carrito. Dale unos 15 minutos para que se actualice en el sistema, luego despl&aacute;zate hacia abajo en la pantalla de Problem Solve y abre la cola de Receive. Imprime la nueva etiqueta.</div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">DS = Different Station</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ccff00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; El paquete lleg&oacute; al sitio equivocado por error (Missort) o se est&aacute; enrutando a trav&eacute;s de nuestro sitio hacia uno que pueda procesarlo (SWA).</div>
              <div>&bull; La mayor&iacute;a de estos se estiban en <strong style="color: #ffffff;">SWA (S-1A, etc.)</strong>, pero algunos tendr&aacute;n <strong style="color: #ff6b00;">ubicaciones de Missort (SC-REPLAN, etc.)</strong>.</div>
              <div>&bull; A veces se toma el volumen de otras estaciones por una raz&oacute;n diferente y se mantiene separado de estos procesos (Volume Transfer u otros planes comunicados por el liderazgo).</div>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">3P ID = &ldquo;Third Party&rdquo;</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; Amazon no es el transportista (es UPS, DHL, USPS, etc. &ndash; incluso si no est&aacute; inducido, es obvio por la etiqueta de env&iacute;o) o es una empresa externa que utiliza env&iacute;os de Amazon (SWA).</div>
              <div>&bull; Estos se estiban en <strong style="color: #ffffff;">SWA (S-1A, etc.)</strong> o <strong style="color: #ff6b00;">Missorts (SC-REPLAN, etc.)</strong>.</div>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.08); border-left: 3px solid #ccff00; padding: 8px 12px; border-radius: 0 4px 4px 0; font-size: 0.85rem; color: #ffffff;">
            &bull; La estaci&oacute;n y/o el transportista pueden cambiar cuando se replanifica el paquete.
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

fr: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🔄 TRI : SIDELINES, RTFC, CRETS ET SWA</summary>
    <div class="ps-body">

      <!-- 1. Sidelines (Exact Original Text, Scary Title Callout & RTFC_STAGING QR) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Sidelines</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Comically Scary Title Callout Block -->
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 2px dashed #ff6b00; padding: 14px; border-radius: 8px; text-align: center; margin-bottom: 16px; box-shadow: 0 0 15px rgba(255, 107, 0, 0.15);">
            <div style="font-size: 1.45rem; font-weight: 900; color: #ff6b00; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px; font-family: 'Impact', sans-serif; text-shadow: 2px 2px #000000;">
              &#128128; La chose la plus terrifiante du b&acirc;timent &#128128;
            </div>
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; font-style: italic;">
              ...pourquoi au juste ? &#128123;&#128376;&#65039;
            </div>
          </div>

          <!-- Intro Text -->
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            Ils ne sont pas vraiment effrayants du tout, mais ils sont importants ! Et c&rsquo;est un vrai probl&egrave;me s&rsquo;ils sont n&eacute;glig&eacute;s, ce que font pr&eacute;cis&eacute;ment les personnes qui en ont peur.
          </div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Ces colis ont une date de livraison programm&eacute;e pr&eacute;cise, contrairement &agrave; la plupart des colis qui sont attendus d&egrave;s que possible. Ils sont arriv&eacute;s &agrave; notre DS trop t&ocirc;t, et le syst&egrave;me ne permet pas encore de les ind&ucirc;cter pour la livraison ; ils doivent donc &ecirc;tre rang&eacute;s dans leur propre zone jusqu&rsquo;&agrave; ce que leur jour arrive.
          </div>

          <!-- Bullet Reasons List -->
          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Commandes par abonnement ou livraison programm&eacute;e pr&eacute;par&eacute;es/exp&eacute;di&eacute;es du FC en avance
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- La date de livraison a chang&eacute; en route et le colis arrive maintenant en Sideline pour retarder la livraison jusque-l&agrave;
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Un compte professionnel a un param&egrave;tre pour &eacute;viter les livraisons les jours de fermeture ou pendant les absences
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Le client a suspendu les livraisons pendant ses vacances, etc., mais continue de commander ou a une commande par abonnement
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- La liste est longue, mais vous voyez l&rsquo;id&eacute;e !
            </div>
          </div>

          <!-- Weekend Callout -->
          <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4; color: #ffffff; margin-bottom: 20px;">
            Nous recevons g&eacute;n&eacute;ralement le plus de Sidelines le week-end (&iexcl;Sideline Sunday !) en raison de la fermeture de nombreux immeubles de bureaux et &eacute;tablissements divers.
          </div>

          <!-- SAL Label Info -->
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 20px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">L&rsquo;&eacute;tiquette SAL indique S-1</div>
            <div style="font-size: 0.9rem; font-family: monospace; color: #ff6b00; margin-bottom: 6px;">(S-1.1A, S-1.1B, S-1.1C ou S-1.1D)</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Chaque emplacement correspond &agrave; une date de livraison &ndash; la plupart du temps, tous les colis d&rsquo;un chariot auront la m&ecirc;me date. Ils doivent &ecirc;tre v&eacute;rifi&eacute;s r&eacute;guli&egrave;rement et suivis afin de ne pas manquer leur cr&eacute;neau de livraison.
            </div>
          </div>

          <!-- Process Rules -->
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Pour voir la date, scannez simplement un colis et faites d&eacute;filer l&rsquo;&eacute;cran vers le bas.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Si la date n&rsquo;est pas encore pass&eacute;e, rien de ce que vous ferez ne fera ind&ucirc;cter le colis autrement qu&rsquo;en S-1, Sideline.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Le jour de la date, le chariot retourne sur le quai pour &ecirc;tre induct&eacute; dans le tri en cours, et ils partent se faire ranger et livrer.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; border-left: 2px solid #ccff00; padding-left: 12px; background-color: rgba(255, 107, 0, 0.04); padding-top: 6px; padding-bottom: 6px; padding-right: 6px; border-radius: 0 4px 4px 0;">
              &bull; S&rsquo;ils restent au-del&agrave; de leur date, les erreurs syst&egrave;me peuvent varier. Du purgatory aux boucles Cycle tenaces, en passant par l&rsquo;apparition en RTFC ou le simple fait de ne plus r&eacute;pondre, il peut &ecirc;tre exasp&eacute;rant ou carrément impossible de r&eacute;parer un Sideline apr&egrave;s sa date. (Sans parler de l&rsquo;injustice envers le client qui a pris la peine de programmer cette livraison et o&ugrave; nous n&rsquo;avons pas tenu notre engagement).
            </div>
          </div>

          <!-- Workflow Section -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Le traitement des Sidelines est tr&egrave;s similaire &agrave; CRETS, Missorts et SWA. C&rsquo;EST UNIQUEMENT DU RANGEMENT.</div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">Ce qui diff&egrave;re pour les Sidelines :</div>

          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; padding-left: 4px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Ils ne montent pas dans une remorque et ne quittent pas le b&acirc;timent une fois tri&eacute;s et rang&eacute;s. Ils restent dans leur propre zone de Problem Solve jusqu&rsquo;&agrave; ce que leur date arrive et retournent directement sur le quai pour l&rsquo;induct.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Ils sont rang&eacute;s directement dans le chariot o&ugrave; ils vont, et non sur l&rsquo;emplacement lui-m&ecirc;me en tant que palette (au cas o&ugrave; nous devions en retrouver un pr&eacute;cis rapidement plus tard, et pour garder le suivi en g&eacute;n&eacute;ral, surtout pendant les périodes charg&eacute;es).
            </div>
          </div>

          <!-- Technical System Steps -->
          <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.9rem; line-height: 1.4; margin-bottom: 24px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow -&gt; Manage Stow Area -&gt; Open Container -&gt; Carts</div>

            <div style="padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px solid #ccff00;">
              <div>- Scannez le code-barres sur le chariot (il y en a un de chaque c&ocirc;t&eacute; pr&egrave;s du haut &agrave; l&rsquo;ext&eacute;rieur du chariot, un &agrave; l&rsquo;arri&egrave;re, et un plus petit sur le plancher int&eacute;rieur du chariot)</div>
              <div>- Scannez le code QR au sol correspondant &agrave; l&rsquo;emplacement que vous souhaitez associer &agrave; ce chariot (1A, 1B, 1C ou 1D)</div>
              <div>- Vous verrez une bannière verte de confirmation indiquant que l&rsquo;emplacement est ouvert</div>
              <div>- Revenez &agrave; Stow Packages</div>
              <div>- Le code QR au sol est votre emplacement de rangement (il suivra le chariot puisqu&rsquo;il y est maintenant reli&eacute;) &ndash; scannez le code au sol, pas celui du chariot !</div>
              <div>- Lorsque le chariot est plein, fermez les portes et revenez &agrave; Manage Stow Area</div>
              <div>- Close Container -&gt; m&ecirc;me processus &agrave; nouveau</div>
              <div>- Continue to Stage</div>
              <div>- RTFC_STAGING</div>

              <!-- RTFC_STAGING QR Code placed right with the staging step -->
              <div class="ps-qr-card" style="margin: 6px 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC_STAGING QR Code" />
                <div style="font-weight: bold; color: #ccff00; font-size: 0.9rem;">RTFC_STAGING</div>
              </div>

              <div>- Poussez le chariot vers l&rsquo;arri&egrave;re afin qu&rsquo;il rejoigne la file pour cet emplacement, tirez un chariot vide devant lui, ouvrez-le virtuellement et continuez le rangement</div>
              <div>- R&eacute;p&eacute;tez selon les besoins</div>
              <div>- Lorsqu&rsquo;il n&rsquo;y a plus de colis pour cet emplacement, si le dernier chariot n&rsquo;est pas plein, laissez-le ouvert (Sidelines est continu &ndash; aucune remorque n&rsquo;attend pour emporter les chariots, et d&rsquo;autres Sidelines arriveront)</div>
            </div>
          </div>

          <!-- Tips Heading -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Conseils :</div>

          <!-- Tips Container -->
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
- Si nous cherchons &agrave; faire un crash RTS mais qu&rsquo;il n&rsquo;y a pas grand-chose au Debrief, v&eacute;rifier si des Sidelines sont pr&ecirc;ts &agrave; partir mais ont &eacute;t&eacute; manqu&eacute;s par UTR r&egrave;gle deux probl&egrave;mes d&rsquo;un coup ! La journ&eacute;e n&rsquo;est pas encore termin&eacute;e, donc nous les faisons partir &agrave; leur date alors qu&rsquo;elle aurait autrement expir&eacute;, et nous trouvons suffisamment de colis pour faire notre crash.
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
- Si c&rsquo;est aujourd&rsquo;hui le jour d&rsquo;un Sideline mais qu&rsquo;il refuse de s&rsquo;inducter, il suffit g&eacute;n&eacute;ralement de le r&eacute;ceptionner puis de le r&eacute;inducter.
            </div>
          </div>

        </div>
      </details>

      <!-- 2. RTFC & CRETS -->
      <details class="ps-sub">
        <summary class="ps-sum">2. RTFC ET CRETS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="background-color: rgba(255, 107, 0, 0.08); border-left: 3px solid #ff6b00; padding: 10px; border-radius: 0 4px 4px 0; color: #ffffff; margin-bottom: 14px;">
            Colis qui ont &eacute;t&eacute; annul&eacute;s ou qui sont trop endommag&eacute;s pour &ecirc;tre livr&eacute;s. Ils sont renvoy&eacute;s au Fulfillment Center dans la remorque de nuit, c&rsquo;est pourquoi on les appelle parfois <strong style="color: #ccff00;">&laquo; Returns &raquo;</strong>.
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">RTFC &ndash; Return To Fulfillment Center</div>
            <div style="color: #dddddd; margin-bottom: 8px;">Le colis appartient &agrave; Amazon, retourne chez Amazon et sera trait&eacute; par Amazon.</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">Les palettes :</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_NONSORT</span>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 4px;">CRETS &ndash; Customer Returns</div>
            <div style="color: #dddddd; margin-bottom: 8px;">Collectes demand&eacute;es par le client et d&eacute;p&ocirc;ts libres dans des points tiers (comme Staples et Whole Foods) pour les commandes qu&rsquo;ils retournent. Ces colis vont ailleurs, o&ugrave; un service d&eacute;di&eacute; traitera les articles pour la revente ou l&rsquo;&eacute;limination appropri&eacute;e.</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">Les palettes :</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_NONSORT</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SOFTLINE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_DTD</span>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.35); border-radius: 6px; padding: 12px; color: #ffffff; margin-bottom: 12px;">
            <strong style="color: #ccff00;">Sortable vs. Nonsort :</strong> D&eacute;termin&eacute; par la taille et le poids du colis. Nonsort d&eacute;signe les colis hors format ou lourds, et Sortable tout le reste.
          </div>
          <div style="margin-bottom: 12px;">
            <strong style="color: #ccff00;">Hardlines vs. Softlines vs. DTD :</strong> Les Hardlines sont des articles comme l&rsquo;&eacute;lectrom&eacute;nager, la d&eacute;coration int&eacute;rieure et d&rsquo;autres objets durs ou lourds. Les Softlines sont des articles comme les v&ecirc;tements, le linge de maison, les serviettes, etc. Les DTD sont des articles endommag&eacute;s ou HAZMAT en route pour &ecirc;tre d&eacute;truits ou &eacute;valu&eacute;s en vue d&rsquo;une &eacute;limination appropri&eacute;e, comme des batteries d&eacute;fectueuses ou des articles endommag&eacute;s chimiquement.
          </div>

          <div style="border-left: 2px solid #ccff00; padding-left: 10px; font-size: 0.88rem; color: #cccccc;">
            <div style="margin-bottom: 6px;">&bull; Chaque cat&eacute;gorie a son propre emplacement dans la zone Problem Solve avec des codes QR au sol.</div>
            <div>&bull; Les colis <strong style="color: #ccff00;">SORTABLE</strong> vont dans un gaylord (grande caisse sur palette), et les <strong style="color: #ff6b00;">NONSORT</strong> sont empil&eacute;s directement sur une palette.</div>
          </div>
        </div>
      </details>

      <!-- 3. RTFC: The Process (Exact Original Text & Images from txtRTFCstowStage) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. RTFC : Le processus (Ouvrir, Ranger, Fermer et Faire le Stage)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Section 1: Stowing RTFC -->
          <div style="margin-bottom: 24px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow &rarr; Stow packages</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 10px;">
              Les codes QR au sol sont les emplacements. Celui de Problem Solve s&rsquo;y trouve &eacute;galement.
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
              Soyez soign&eacute; et r&eacute;fl&eacute;chissez en empilant ! Ne laissez pas de Nonsort par terre !
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
              Si un article ne se range pas, inductez-le &agrave; nouveau sous URL1.
              <div style="margin-top: 6px; padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px dashed #ccff00;">
                <div>- Si cela ne fonctionne pas (ou si l&rsquo;&eacute;tiquette indique AMZL), essayez Receive puis Induct.</div>
                <div>- Toujours rien ? Passez alors dans Problem Solve et voyez ce qu&rsquo;il en est.</div>
                <div>- S&rsquo;il affiche toujours &laquo; Tasks &raquo;, suivez les &eacute;tapes pour les colis en Purgatory.</div>
              </div>
            </div>
          </div>

          <!-- Section 2: Closing, Staging, & Opening Pallets -->
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128260; Fermer, faire le stage et ouvrir des palettes</div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 14px;">
            Lorsqu&rsquo;une palette est pleine, filmez-la, fermez-la et remplacez-la d&egrave;s que possible.
          </div>

          <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 12px;">Stow &rarr; Manage stow area &rarr; Close a container &rarr; Pallet</div>

          <!-- Step Breakdown -->
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 16px;">

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
              Suivez les invites.
              <div style="margin-top: 4px; color: #ffffff;">- Scannez la palette (code QR au sol).</div>
              <div style="margin-top: 4px; color: #ffffff;">- Continue to Stage.</div>
              <div style="margin-top: 4px; color: #ffffff;">- Scannez &agrave; nouveau la palette (cela peut ne pas fonctionner du premier coup ; r&eacute;essayez simplement).</div>
            </div>

            <!-- Troubleshooting Nested Points -->
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; color: #aaaaaa; display: flex; flex-direction: column; gap: 6px;">
              <div>&bull; Si cela ne fonctionne pas, revenez sur l&rsquo;&eacute;cran principal de l&rsquo;appareil et ouvrez Stage &agrave; la place. Appuyez sur &laquo; Stage any container &raquo;, puis suivez les invites pour faire le stage d&rsquo;une palette.</div>
              <div class="ps-img-box">
                <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" />
              </div>
              <div>&bull; Si rien ne fonctionne ici, allez dans les param&egrave;tres de votre appareil et v&eacute;rifiez que le Bluetooth est activ&eacute;.</div>
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">
- Imprimez les &eacute;tiquettes et collez-en une de chaque c&ocirc;t&eacute; de la palette.
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">
- Scannez une &eacute;tiquette, puis RTFC_STAGING.
            </div>

            <!-- Embedded Base64 QR Image Box -->
            <div class="ps-qr-card">
              <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 8px; letter-spacing: 0.5px;">RTFC_STAGING</div>
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC Staging Barcode" />
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
- Pour refaire le stage (par exemple pour d&eacute;placer la palette vers la remorque le moment venu), ouvrez Stage et scannez l&rsquo;&eacute;tiquette cr&eacute;&eacute;e ici, puis le nouvel emplacement de staging. *
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #aaaaaa; color: #aaaaaa;">
- D&eacute;placez la palette dans la zone de staging et apportez une nouvelle palette (ainsi qu&rsquo;un nouveau gaylord, si vous remplacez un OBFC Sortable).
            </div>

            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-top: 4px;">
- Stow &rarr; Manage stow area &rarr; Open a container &rarr; Pallet
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
- Scannez le code QR de la palette au sol et v&eacute;rifiez la confirmation verte sur votre &eacute;cran indiquant qu&rsquo;elle est ouverte.
            </div>

          </div>

        </div>
      </details>

      <!-- 4. SWA & Missorts -->
      <details class="ps-sub">
        <summary class="ps-sum">4. SWA ET MISSORTS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="margin-bottom: 14px;">
            Lorsqu&rsquo;ils sont d&eacute;pos&eacute;s par un chauffeur, ils doivent &ecirc;tre induct&eacute;s sous <strong style="color: #ccff00;">URL1</strong> comme tout le reste. S&rsquo;ils sont d&eacute;j&agrave; dans Problem Solve depuis le tri pr&eacute;c&eacute;dent, ce n&rsquo;est pas n&eacute;cessaire.
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 16px;">
            <div style="color: #ffffff; margin-bottom: 6px;">Lorsque vous scannez le colis, s&rsquo;il n&rsquo;a pas d&eacute;j&agrave; &eacute;t&eacute; replanifi&eacute;, vous serez invit&eacute; &agrave; le <strong style="color: #ff6b00;">replanifier</strong>. Cliquez dessus et imprimez l&rsquo;&eacute;tiquette si cela vous est demand&eacute;. <strong style="color: #ccff00;">Couvrez l&rsquo;ancienne &eacute;tiquette avec la nouvelle.</strong></div>
            <div style="padding-left: 12px; border-left: 2px solid #555555; font-size: 0.85rem; color: #cccccc; margin-bottom: 8px;">
              &bull; S&rsquo;il ne demande pas d&rsquo;imprimer une &eacute;tiquette, alors il est bon tel quel.
            </div>
            <div style="margin-bottom: 8px;">Lorsque vous avez un chariot complet de DS qui vont tous vers la m&ecirc;me station, il n&rsquo;est pas toujours n&eacute;cessaire de replanifier et de r&eacute;&eacute;tiqueter les colis un par un ; vous pouvez replanifier l&rsquo;ensemble du contenant. (La liste des stations pour lesquelles ce traitement est acceptable n&rsquo;est plus affich&eacute;e dans Problem Solve, alors v&eacute;rifiez aupr&egrave;s de l&rsquo;encadrement pour vous assurer que vous pouvez le faire). Ouvrez Receive -&gt; Receive Carts -&gt; Scannez l&rsquo;&eacute;tiquette actuelle du chariot -&gt; appuyez sur Yes.</div>
            <div>Ouvrez maintenant Problem Solve. En haut &agrave; droite, juste au-dessus de la barre de recherche, appuyez sur Change. S&eacute;lectionnez Container dans le menu d&eacute;roulant et scannez 5 colis sur le chariot. Laissez le syst&egrave;me se mettre &agrave; jour pendant environ 15 minutes, puis faites d&eacute;filer vers le bas sur l&rsquo;&eacute;cran Problem Solve et ouvrez la file Receive. Imprimez la nouvelle &eacute;tiquette.</div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">DS = Different Station</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ccff00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; Le colis est arriv&eacute; au mauvais site par erreur (Missort) ou est achemin&eacute; via notre site vers un site capable de le traiter (SWA).</div>
              <div>&bull; La plupart d&rsquo;entre eux sont rang&eacute;s en <strong style="color: #ffffff;">SWA (S-1A, etc.)</strong>, mais certains auront des <strong style="color: #ff6b00;">emplacements Missort (SC-REPLAN, etc.)</strong>.</div>
              <div>&bull; Parfois, le volume d&rsquo;autres stations est pris pour une autre raison et maintenu s&eacute;par&eacute; de ces processus (Volume Transfer ou autres plans communiqu&eacute;s par l&rsquo;encadrement).</div>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">3P ID = &laquo; Third Party &raquo;</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; Amazon n&rsquo;est pas le transporteur (c&rsquo;est UPS, DHL, USPS, etc. &ndash; m&ecirc;me s&rsquo;il n&rsquo;est pas induct&eacute;, cela se voit sur l&rsquo;&eacute;tiquette d&rsquo;exp&eacute;dition) ou c&rsquo;est une entreprise externe utilisant la livraison Amazon (SWA).</div>
              <div>&bull; Ceux-ci sont rang&eacute;s en <strong style="color: #ffffff;">SWA (S-1A, etc.)</strong> ou <strong style="color: #ff6b00;">Missorts (SC-REPLAN, etc.)</strong>.</div>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.08); border-left: 3px solid #ccff00; padding: 8px 12px; border-radius: 0 4px 4px 0; font-size: 0.85rem; color: #ffffff;">
            &bull; La station et/ou le transporteur peuvent changer lorsque le colis est replanifi&eacute;.
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

ht: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🔄 KLASIFIKASYON: SIDELINES, RTFC, CRETS AK SWA</summary>
    <div class="ps-body">

      <!-- 1. Sidelines (Exact Original Text, Scary Title Callout & RTFC_STAGING QR) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Sidelines</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Comically Scary Title Callout Block -->
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 2px dashed #ff6b00; padding: 14px; border-radius: 8px; text-align: center; margin-bottom: 16px; box-shadow: 0 0 15px rgba(255, 107, 0, 0.15);">
            <div style="font-size: 1.45rem; font-weight: 900; color: #ff6b00; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px; font-family: 'Impact', sans-serif; text-shadow: 2px 2px #000000;">
              &#128128; Bagay ki pi p&egrave; nan tout bilding lan &#128128;
            </div>
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; font-style: italic;">
              ...pou k&egrave;k rezon? &#128123;&#128376;&#65039;
            </div>
          </div>

          <!-- Intro Text -->
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            Yo pa vr&egrave;man f&egrave; p&egrave; ditou, men yo enp&ograve;tan! Epi se yon vr&egrave; pwobl&egrave;m si yo neglije yo, ki se egzakteman sa moun ki p&egrave; yo gen tandans f&egrave;.
          </div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Pak&egrave; sa yo gen yon dat livrezon espesifik ki pwograme, kontr&egrave;man ak pif&ograve; pak&egrave;, ki atann pi vit posib. Yo rive nan DS nou an tw&ograve; bon&egrave;, epi sist&egrave;m nan p ap p&egrave;m&egrave;t yo endiksyone pou livrezon ank&ograve;, donk yo bezwen estibe nan pw&ograve;p z&ograve;n pa yo jiskaske jou yo rive.
          </div>

          <!-- Bullet Reasons List -->
          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- K&ograve;mand ab&ograve;nman oswa livrezon pwograme ki te anbale/ekspedye soti nan FC a bon&egrave;
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Dat livrezon an te chanje an wout, epi kounye a li par&egrave;t k&ograve;m Sideline pou retade livrezon an jiskaske l&egrave; sa a
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Kont biznis la gen yon bagay nan param&egrave;t li pou evite livrezon nan jou yo pa ouv&egrave;, oswa l&egrave; yo pa la
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Kliyan an kanpe livrezon pandan l an vakans, elatriye, men li kontinye k&ograve;mande oswa li gen yon k&ograve;mand ab&ograve;nman
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Lis la kontinye, men ou konprann lide a!
            </div>
          </div>

          <!-- Weekend Callout -->
          <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4; color: #ffffff; margin-bottom: 20px;">
            Nou gen tandans resevwa plis Sidelines nan wikenn (Sideline Sunday!) akoz anpil bilding biwo ak div&egrave;s etablisman ki f&egrave;men.
          </div>

          <!-- SAL Label Info -->
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 20px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">Etik&egrave;t SAL la di S-1</div>
            <div style="font-size: 0.9rem; font-family: monospace; color: #ff6b00; margin-bottom: 6px;">(S-1.1A, S-1.1B, S-1.1C, oswa S-1.1D)</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Chak kote koresponn ak yon dat livrezon &ndash; pif&ograve; nan tan yo, chak pak&egrave; sou yon charyo ap gen menm dat la. Yo bezwen tcheke regily&egrave;man epi swiv yo pou yo pa rate fen&egrave;t livrezon yo.
            </div>
          </div>

          <!-- Process Rules -->
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Pou w&egrave; dat la, tou senpleman eskane yon pak&egrave; epi desann sou ekran an.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Si dat la poko rive, anyen ou f&egrave; p ap f&egrave; pak&egrave; a endiksyone k&ograve;m anyen l&ograve;t pase S-1, Sideline.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Nan dat la, charyo a retounen sou waf la pou yo endiksyone l nan klasifikasyon akty&egrave;l la, epi yo ale pou yo estibe ak livre.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; border-left: 2px solid #ccff00; padding-left: 12px; background-color: rgba(255, 107, 0, 0.04); padding-top: 6px; padding-bottom: 6px; padding-right: 6px; border-radius: 0 4px 4px 0;">
              &bull; Si yo rete pase dat yo, er&egrave; sist&egrave;m yo ka varye. Soti nan purgatory rive nan bouk Cycle ki t&egrave;t di, rive par&egrave;t k&ograve;m RTFC oswa tou senpleman refize reponn, li ka f&egrave; w fache anpil oswa li ka konpl&egrave;tman enposib pou ranje yon Sideline ki pase dat li. (San nou pa bliye jan sa enjis pou kliyan ki te pran penn pwograme livrezon sa a epi nou pa t kenbe paw&ograve;l nou).
            </div>
          </div>

          <!-- Workflow Section -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Jere Sidelines tr&egrave; sanble ak CRETS, Missorts, ak SWA. SE S&Egrave;LMAN ESTIBE.</div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">Sa ki diferan ak Sidelines:</div>

          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; padding-left: 4px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Yo pa monte nan yon trel&egrave; epi kite bilding lan apr&egrave; yo fin klase ak estibe. Yo rete nan pw&ograve;p z&ograve;n Problem Solve yo jiskaske dat yo rive epi yo retounen dir&egrave;kteman sou waf la pou endiksyon.
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- Yo estibe dir&egrave;kteman nan charyo kote y ap prale a, pa nan kote a li menm k&ograve;m yon pal&egrave;t (nan ka nou bezwen jwenn yon pak&egrave; espesifik rapid pita, epi pou kenbe tras an jeneral, sitou pandan pery&ograve;d ki chaje yo).
            </div>
          </div>

          <!-- Technical System Steps -->
          <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.9rem; line-height: 1.4; margin-bottom: 24px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow -&gt; Manage Stow Area -&gt; Open Container -&gt; Carts</div>

            <div style="padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px solid #ccff00;">
              <div>- Eskane k&ograve;d-ba ki sou charyo a (gen youn sou chak kote toupre t&egrave;t la sou dey&ograve; charyo a, youn d&egrave;y&egrave;, ak yon pi piti sou planche anndan charyo a)</div>
              <div>- Eskane k&ograve;d QR ki at&egrave; a pou kote ou vle tache ak charyo sa a (1A, 1B, 1C, oswa 1D)</div>
              <div>- W ap w&egrave; yon bany&egrave; v&egrave;t ki konfime kote a ouv&egrave;</div>
              <div>- Retounen nan Stow Packages</div>
              <div>- K&ograve;d QR ki at&egrave; a se kote estibaj ou a (l ap swiv charyo a paske li konekte av&egrave; l kounye a) &ndash; eskane k&ograve;d ki at&egrave; a, pa charyo a!</div>
              <div>- L&egrave; charyo a plen, f&egrave;men p&ograve;t yo epi retounen nan Manage Stow Area</div>
              <div>- Close Container -&gt; menm pwosesis la ank&ograve;</div>
              <div>- Continue to Stage</div>
              <div>- RTFC_STAGING</div>

              <!-- RTFC_STAGING QR Code placed right with the staging step -->
              <div class="ps-qr-card" style="margin: 6px 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC_STAGING QR Code" />
                <div style="font-weight: bold; color: #ccff00; font-size: 0.9rem;">RTFC_STAGING</div>
              </div>

              <div>- Pouse charyo a d&egrave;y&egrave; pou l rantre nan liy pou kote sa a, rale yon charyo vid devan l epi ouvri l vity&egrave;lman, epi kontinye estibe</div>
              <div>- Repete jan sa neses&egrave;</div>
              <div>- L&egrave; pa gen plis pak&egrave; pou kote sa a, si d&egrave;nye charyo a pa plen, kite l ouv&egrave; (Sidelines kontinye san rete &ndash; pa gen okenn trel&egrave; k ap tann pou pran charyo yo, epi plis Sidelines ap vini)</div>
            </div>
          </div>

          <!-- Tips Heading -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Kons&egrave;y:</div>

          <!-- Tips Container -->
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
- Si n ap ch&egrave;che f&egrave; yon crash RTS men pa gen anpil bagay nan Debrief, tcheke si nenp&ograve;t nan Sidelines yo pare pou ale men UTR te rate yo rezoud de pwobl&egrave;m an menm tan! Jounen an poko fini, donk nou toujou f&egrave; yo soti nan dat yo l&egrave; yo ta pral ekspire otreman, epi nou jwenn ase pak&egrave; pou f&egrave; crash nou an.
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
- Si jodi a se jou pou yon Sideline men li t&egrave;t di pou l endiksyone, li anjeneral senp menm jan ak resevwa l epi endiksyone l ank&ograve;.
            </div>
          </div>

        </div>
      </details>

      <!-- 2. RTFC & CRETS -->
      <details class="ps-sub">
        <summary class="ps-sum">2. RTFC AK CRETS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="background-color: rgba(255, 107, 0, 0.08); border-left: 3px solid #ff6b00; padding: 10px; border-radius: 0 4px 4px 0; color: #ffffff; margin-bottom: 14px;">
            Pak&egrave; ki te anile oswa ki tw&ograve; domaje pou livre. Yo voye yo tounen nan Fulfillment Center la sou trel&egrave; asw&egrave; a, se pout&egrave;t sa pafwa yo rele yo <strong style="color: #ccff00;">&ldquo;Returns&rdquo;</strong>.
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">RTFC &ndash; Return To Fulfillment Center</div>
            <div style="color: #dddddd; margin-bottom: 8px;">Pak&egrave; a se pou Amazon, l ap retounen nan Amazon, epi Amazon ap trete l.</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">Pal&egrave;t yo:</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_NONSORT</span>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 4px;">CRETS &ndash; Customer Returns</div>
            <div style="color: #dddddd; margin-bottom: 8px;">Ranmasaj kliyan mande ak dep&ograve; yo f&egrave; poukont yo nan kote twazy&egrave;m pati (tankou Staples ak Whole Foods) pou k&ograve;mand y ap retounen. Pak&egrave; sa yo prale yon l&ograve;t kote, kote yon depatman espesyal pral trete atik yo pou revann yo oswa jete yo k&ograve;m sa dwa.</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">Pal&egrave;t yo:</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_NONSORT</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SOFTLINE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_DTD</span>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.35); border-radius: 6px; padding: 12px; color: #ffffff; margin-bottom: 12px;">
            <strong style="color: #ccff00;">Sortable vs. Nonsort:</strong> Det&egrave;mine pa gwos&egrave; ak pwa pak&egrave; a. Nonsort refere a pak&egrave; ki tw&ograve; gwo/lou, epi Sortable se tout r&egrave;s la.
          </div>
          <div style="margin-bottom: 12px;">
            <strong style="color: #ccff00;">Hardlines vs. Softlines vs. DTD:</strong> Hardlines se bagay tankou apar&egrave;y elektwom&eacute;naj&egrave;, dekorasyon kay, ak l&ograve;t bagay ki di oswa lou. Softlines se bagay tankou rad, dra kabann, s&egrave;vy&egrave;t, elatriye. DTD se atik ki domaje/HAZMAT k ap ale pou yo detwi oswa evalye pou jete yo k&ograve;m sa dwa, tankou move batri oswa atik ki domaje ak pwodui chimik.
          </div>

          <div style="border-left: 2px solid #ccff00; padding-left: 10px; font-size: 0.88rem; color: #cccccc;">
            <div style="margin-bottom: 6px;">&bull; Chak kategori gen pw&ograve;p kote pa l nan z&ograve;n Problem Solve la ak k&ograve;d QR at&egrave; a.</div>
            <div>&bull; Pak&egrave; <strong style="color: #ccff00;">SORTABLE</strong> yo ale nan yon gaylord (gwo bwat sou yon pal&egrave;t), epi <strong style="color: #ff6b00;">NONSORT</strong> yo anpile dir&egrave;kteman sou yon pal&egrave;t.</div>
          </div>
        </div>
      </details>

      <!-- 3. RTFC: The Process (Exact Original Text & Images from txtRTFCstowStage) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. RTFC: Pwosesis la (Ouvri, Estibe, F&egrave;men ak F&egrave; Stage)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Section 1: Stowing RTFC -->
          <div style="margin-bottom: 24px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow &rarr; Stow packages</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 10px;">
              K&ograve;d QR ki at&egrave; a se kote yo. Sa pou Problem Solve la la tou.
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
              F&egrave; travay la pw&ograve;p epi s&egrave;vi ak t&egrave;t ou l&egrave; w ap anpile! Pa kite Nonsort at&egrave;!
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
              Si yon bagay pa vle estibe, endiksyone l anba URL1 ank&ograve;.
              <div style="margin-top: 6px; padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px dashed #ccff00;">
                <div>- Si sa pa mache (oswa etik&egrave;t la di AMZL), eseye Receive epi Induct.</div>
                <div>- Toujou pa mache? L&egrave; sa a chanje ale nan Problem Solve epi w&egrave; sa k ap pase av&egrave; l.</div>
                <div>- Si l kontinye di &ldquo;Tasks&rdquo;, swiv etap pou pak&egrave; Purgatory yo.</div>
              </div>
            </div>
          </div>

          <!-- Section 2: Closing, Staging, & Opening Pallets -->
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128260; F&egrave;men, F&egrave; Stage, ak Ouvri Pal&egrave;t</div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 14px;">
            L&egrave; yon pal&egrave;t plen, vlope l, f&egrave;men l, epi ranplase l pi vit posib.
          </div>

          <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 12px;">Stow &rarr; Manage stow area &rarr; Close a container &rarr; Pallet</div>

          <!-- Step Breakdown -->
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 16px;">

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
              Swiv enstriksyon yo.
              <div style="margin-top: 4px; color: #ffffff;">- Eskane pal&egrave;t la (k&ograve;d QR at&egrave; a).</div>
              <div style="margin-top: 4px; color: #ffffff;">- Continue to Stage.</div>
              <div style="margin-top: 4px; color: #ffffff;">- Eskane pal&egrave;t la ank&ograve; (li ka pa mache premye fwa a; jis eseye ank&ograve;).</div>
            </div>

            <!-- Troubleshooting Nested Points -->
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; color: #aaaaaa; display: flex; flex-direction: column; gap: 6px;">
              <div>&bull; Si l pa mache, soti ale nan ekran prensipal apar&egrave;y la epi ouvri Stage pito. Peze &ldquo;Stage any container&rdquo;, epi swiv enstriksyon yo pou f&egrave; stage yon pal&egrave;t.</div>
              <div class="ps-img-box">
                <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" />
              </div>
              <div>&bull; Si anyen pa mache la a, ale nan param&egrave;t apar&egrave;y ou an epi asire w Bluetooth ou limen.</div>
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">
- Enprime etik&egrave;t yo epi kole youn sou chak kote pal&egrave;t la.
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">
- Eskane yon etik&egrave;t, epi RTFC_STAGING.
            </div>

            <!-- Embedded Base64 QR Image Box -->
            <div class="ps-qr-card">
              <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 8px; letter-spacing: 0.5px;">RTFC_STAGING</div>
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC Staging Barcode" />
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
- Pou ref&egrave; stage (tankou deplase pal&egrave;t la nan trel&egrave; a l&egrave; l&egrave; a rive), ouvri Stage epi eskane etik&egrave;t ou te kreye la a, epi nouvo kote staging lan. *
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #aaaaaa; color: #aaaaaa;">
- Deplase pal&egrave;t la nan z&ograve;n staging lan epi pote yon nouvo pal&egrave;t (ak yon nouvo gaylord, si w ap ranplase OBFC Sortable).
            </div>

            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-top: 4px;">
- Stow &rarr; Manage stow area &rarr; Open a container &rarr; Pallet
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
- Eskane k&ograve;d QR pal&egrave;t la ki at&egrave; a epi w&egrave; konfimasyon v&egrave;t la sou ekran ou an ki montre li ouv&egrave;.
            </div>

          </div>

        </div>
      </details>

      <!-- 4. SWA & Missorts -->
      <details class="ps-sub">
        <summary class="ps-sum">4. SWA AK MISSORTS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="margin-bottom: 14px;">
            L&egrave; yon chof&egrave; depoze yo, yo bezwen endiksyone anba <strong style="color: #ccff00;">URL1</strong> menm jan ak nenp&ograve;t l&ograve;t bagay. Si yo deja nan Problem Solve depi klasifikasyon anvan an, sa pa neses&egrave;.
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 16px;">
            <div style="color: #ffffff; margin-bottom: 6px;">L&egrave; ou eskane pak&egrave; a, si l poko replanifye, y ap mande w pou w <strong style="color: #ff6b00;">replanifye</strong> l. Klike sou sa epi enprime etik&egrave;t la si l mande w sa. <strong style="color: #ccff00;">Kouvri ansyen etik&egrave;t la ak nouvo a.</strong></div>
            <div style="padding-left: 12px; border-left: 2px solid #555555; font-size: 0.85rem; color: #cccccc; margin-bottom: 8px;">
              &bull; Si l pa mande pou enprime yon etik&egrave;t, al&ograve; li bon jan l ye a.
            </div>
            <div style="margin-bottom: 8px;">L&egrave; ou gen yon charyo konpl&egrave; DS ki tout prale nan menm estasyon an, li pa toujou neses&egrave; pou replanifye ak re-etikete pak&egrave; yo youn pa youn; ou ka replanifye tout konten&egrave; a. (Lis estasyon kote li akseptab pou trete yo konsa a pa pandye nan Problem Solve ank&ograve;, donk verifye ak lid&egrave;chip la pou w asire w ou gen dwa f&egrave; sa). Ouvri Receive -&gt; Receive Carts -&gt; Eskane etik&egrave;t akty&egrave;l charyo a -&gt; peze Yes.</div>
            <div>Kounye a ouvri Problem Solve. Nan kwen anwo adwat, jis anwo ba rech&egrave;ch la, peze Change. Chwazi Container nan meni deroulan an epi eskane 5 pak&egrave; sou charyo a. Ba li anviwon 15 minit pou l mete ajou nan sist&egrave;m nan, epi desann sou ekran Problem Solve la epi ouvri liy Receive la. Enprime nouvo etik&egrave;t la.</div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">DS = Different Station</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ccff00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; Pak&egrave; a te rive nan move sit la pa er&egrave; (Missort) oswa y ap achemine l atrav&egrave; sit nou an ale nan yon sit ki ka trete l (SWA).</div>
              <div>&bull; Pif&ograve; nan sa yo estibe nan <strong style="color: #ffffff;">SWA (S-1A, elatriye)</strong>, men k&egrave;k ap gen <strong style="color: #ff6b00;">kote Missort (SC-REPLAN, elatriye)</strong>.</div>
              <div>&bull; Pafwa yo pran volim l&ograve;t estasyon pou yon l&ograve;t rezon epi yo kenbe l separe de pwosesis sa yo (Volume Transfer oswa l&ograve;t plan lid&egrave;chip la f&egrave; konnen).</div>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">3P ID = &ldquo;Third Party&rdquo;</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; Amazon pa transp&ograve;t&egrave; a (se UPS, DHL, USPS, elatriye &ndash; menm si l pa endiksyone, sa kl&egrave; sou etik&egrave;t ekspedisyon an) oswa se yon biznis ekst&egrave;n k ap itilize livrezon Amazon (SWA).</div>
              <div>&bull; Sa yo estibe nan <strong style="color: #ffffff;">SWA (S-1A, elatriye)</strong> oswa <strong style="color: #ff6b00;">Missorts (SC-REPLAN, elatriye)</strong>.</div>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.08); border-left: 3px solid #ccff00; padding: 8px 12px; border-radius: 0 4px 4px 0; font-size: 0.85rem; color: #ffffff;">
            &bull; Estasyon an ak/oswa transp&ograve;t&egrave; a ka chanje l&egrave; yo replanifye pak&egrave; a.
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

hi: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🔄 सॉर्टेशन: SIDELINES, RTFC, CRETS और SWA</summary>
    <div class="ps-body">

      <!-- 1. Sidelines (Exact Original Text, Scary Title Callout & RTFC_STAGING QR) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Sidelines</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Comically Scary Title Callout Block -->
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 2px dashed #ff6b00; padding: 14px; border-radius: 8px; text-align: center; margin-bottom: 16px; box-shadow: 0 0 15px rgba(255, 107, 0, 0.15);">
            <div style="font-size: 1.45rem; font-weight: 900; color: #ff6b00; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px; font-family: 'Impact', sans-serif; text-shadow: 2px 2px #000000;">
              &#128128; इमारत की सबसे डरावनी चीज़ &#128128;
            </div>
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; font-style: italic;">
              ...किसी वजह से? &#128123;&#128376;&#65039;
            </div>
          </div>

          <!-- Intro Text -->
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            ये वास्तव में बिल्कुल भी डरावने नहीं हैं, लेकिन महत्वपूर्ण हैं! और यदि इनकी अनदेखी की जा रही है तो यह एक वास्तविक समस्या है, जो कि ठीक वही है जो इनसे डरने वाले लोग करते हैं।
          </div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            अधिकांश पैकेजों के विपरीत, जिनकी अपेक्षा ASAP (जितनी जल्दी हो सके) होती है, इन पैकेजों की एक विशिष्ट निर्धारित डिलीवरी तिथि होती है। वे हमारे DS पर बहुत जल्दी आ गए हैं, और सिस्टम अभी तक उन्हें डिलीवरी के लिए इंडक्ट करने की अनुमति नहीं देगा, इसलिए उनका दिन आने तक उन्हें उनके अपने क्षेत्र में स्टो करने की आवश्यकता है।
          </div>

          <!-- Bullet Reasons List -->
          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- सब्सक्रिप्शन या निर्धारित डिलीवरी ऑर्डर जो FC से जल्दी पैक/शिप हो गए
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- रास्ते में डिलीवरी की तारीख बदल गई, और अब तब तक डिलीवरी में देरी करने के लिए यह Sideline आ रहा है
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- बिज़नेस अकाउंट की सेटिंग्स में कुछ ऐसा है जिससे वे उन दिनों में डिलीवरी से बचते हैं जब वे खुले नहीं होते, या जब वे बाहर होते हैं
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- ग्राहक ने छुट्टी आदि के दौरान डिलीवरी रोक दी है लेकिन ऑर्डर करना जारी रखता है या उसका सब्सक्रिप्शन ऑर्डर है
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- सूची आगे बढ़ती जाती है, लेकिन आप समझ गए होंगे!
            </div>
          </div>

          <!-- Weekend Callout -->
          <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4; color: #ffffff; margin-bottom: 20px;">
            बहुत सी ऑफिस बिल्डिंग्स और विभिन्न प्रतिष्ठानों के बंद होने के कारण हमें सप्ताहांत (Sideline Sunday!) में सबसे अधिक Sidelines मिलते हैं।
          </div>

          <!-- SAL Label Info -->
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 20px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">SAL लेबल पर S-1 लिखा होता है</div>
            <div style="font-size: 0.9rem; font-family: monospace; color: #ff6b00; margin-bottom: 6px;">(S-1.1A, S-1.1B, S-1.1C, या S-1.1D)</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              प्रत्येक लोकेशन एक डिलीवरी तिथि से मेल खाती है &ndash; अधिकांश समय, कार्ट पर मौजूद प्रत्येक पैकेज की तिथि एक ही होगी। उनकी नियमित रूप से जाँच और ट्रैकिंग करने की आवश्यकता है ताकि उनकी डिलीवरी विंडो न छूटे।
            </div>
          </div>

          <!-- Process Rules -->
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; तिथि देखने के लिए, बस एक पैकेज स्कैन करें और स्क्रीन पर नीचे स्क्रॉल करें।
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; यदि तिथि अभी तक नहीं आई है, तो आप कुछ भी कर लें, पैकेज S-1, Sideline के अलावा किसी अन्य रूप में इंडक्ट नहीं होगा।
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; निर्धारित तिथि पर, कार्ट वर्तमान सॉर्ट में इंडक्ट होने के लिए वापस डॉक पर जाता है, और वे स्टो और डिलीवर होने के लिए निकल जाते हैं।
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; border-left: 2px solid #ccff00; padding-left: 12px; background-color: rgba(255, 107, 0, 0.04); padding-top: 6px; padding-bottom: 6px; padding-right: 6px; border-radius: 0 4px 4px 0;">
              &bull; यदि वे अपनी तिथि के बाद भी पड़े रहते हैं, तो सिस्टम त्रुटियाँ भिन्न हो सकती हैं। पर्गेटरी (purgatory) से लेकर जिद्दी Cycle लूप तक, RTFC के रूप में सामने आने से लेकर बस प्रतिक्रिया देने से इनकार करने तक, अपनी तिथि बीत चुके Sideline को ठीक करना क्रोधित करने वाला या बिल्कुल असंभव हो सकता है। (उस ग्राहक के प्रति अनुचित होने का तो कहना ही क्या जिसने इस डिलीवरी को शेड्यूल करने की ज़हमत उठाई और फिर हम अपना वादा निभाने में विफल रहे)।
            </div>
          </div>

          <!-- Workflow Section -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Sidelines को संभालना CRETS, Missorts और SWA के बहुत समान है। यह केवल स्टोइंग (STOWING) है।</div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">Sidelines के बारे में क्या अलग है:</div>

          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; padding-left: 4px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- सॉर्ट और स्टो होने के बाद वे ट्रेलर पर नहीं जाते और इमारत से बाहर नहीं निकलते। वे अपनी तिथि आने तक Problem Solve के अपने क्षेत्र में रहते हैं और इंडक्ट के लिए सीधे वापस डॉक पर जाते हैं।
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ff6b00;">
- उन्हें सीधे उस कार्ट में स्टो किया जाता है जिसमें वे जा रहे हैं, न कि पैलेट के रूप में स्वयं लोकेशन पर (यदि हमें बाद में किसी विशेष पैकेज को जल्दी से ट्रैक करने की आवश्यकता हो, और सामान्य रूप से ट्रैक रखने के लिए, विशेष रूप से व्यस्त समय के दौरान)।
            </div>
          </div>

          <!-- Technical System Steps -->
          <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.9rem; line-height: 1.4; margin-bottom: 24px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow -&gt; Manage Stow Area -&gt; Open Container -&gt; Carts</div>

            <div style="padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px solid #ccff00;">
              <div>- कार्ट पर मौजूद बारकोड स्कैन करें (कार्ट के बाहर शीर्ष के पास प्रत्येक तरफ एक, पीछे की तरफ एक, और कार्ट के अंदरूनी फर्श पर एक छोटा बारकोड होता है)</div>
              <div>- जिस लोकेशन को आप उस कार्ट से जोड़ना चाहते हैं (1A, 1B, 1C, या 1D), उसके लिए फर्श पर मौजूद QR कोड स्कैन करें</div>
              <div>- आपको एक हरा पुष्टिकरण बैनर दिखाई देगा कि लोकेशन खुल गई है</div>
              <div>- वापस Stow Packages पर जाएं</div>
              <div>- फर्श पर मौजूद QR कोड आपकी स्टो लोकेशन है (यह कार्ट को ट्रैक करेगा क्योंकि यह अब इससे जुड़ा हुआ है) &ndash; फर्श पर कोड स्कैन करें, कार्ट पर नहीं!</div>
              <div>- जब कार्ट भर जाए, तो दरवाजे बंद करें और वापस Manage Stow Area पर जाएं</div>
              <div>- Close Container -&gt; फिर से वही प्रक्रिया</div>
              <div>- Continue to Stage</div>
              <div>- RTFC_STAGING</div>

              <!-- RTFC_STAGING QR Code placed right with the staging step -->
              <div class="ps-qr-card" style="margin: 6px 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC_STAGING QR Code" />
                <div style="font-weight: bold; color: #ccff00; font-size: 0.9rem;">RTFC_STAGING</div>
              </div>

              <div>- कार्ट को पीछे धकेलें ताकि वह उस लोकेशन की लाइन में शामिल हो जाए, उसके सामने एक खाली कार्ट खींचें और उसे वर्चुअली खोलें, और स्टो करना जारी रखें</div>
              <div>- आवश्यकतानुसार दोहराएं</div>
              <div>- जब उस लोकेशन के लिए और पैकेज न हों, यदि आखिरी कार्ट भरा नहीं है, तो उसे खुला छोड़ दें (Sidelines निरंतर चलता रहता है &ndash; कार्ट ले जाने के लिए कोई ट्रेलर इंतजार नहीं कर रहा है, और अधिक Sidelines आएंगे)</div>
            </div>
          </div>

          <!-- Tips Heading -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; border-bottom: 1px solid #333333; padding-bottom: 4px;">सुझाव (Tips):</div>

          <!-- Tips Container -->
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
- यदि हम RTS क्रैश करने की सोच रहे हैं लेकिन Debrief में ज़्यादा कुछ नहीं है, तो यह जाँचना कि क्या कोई Sidelines जाने के लिए तैयार हैं लेकिन UTR से छूट गए हैं, एक साथ दो समस्याओं को हल करता है! दिन अभी खत्म नहीं हुआ है, इसलिए हम उन्हें उनकी तिथि पर बाहर निकाल देते हैं जो अन्यथा समाप्त हो जाती, और हमें अपना क्रैश करने के लिए पर्याप्त पैकेज मिल जाते हैं।
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">
- यदि आज किसी Sideline का दिन है लेकिन वह इंडक्ट होने में आनाकानी कर रहा है, तो यह आमतौर पर उतना ही सरल है जितना कि उसे रिसीव करना और फिर से इंडक्ट करना।
            </div>
          </div>

        </div>
      </details>

      <!-- 2. RTFC & CRETS -->
      <details class="ps-sub">
        <summary class="ps-sum">2. RTFC और CRETS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="background-color: rgba(255, 107, 0, 0.08); border-left: 3px solid #ff6b00; padding: 10px; border-radius: 0 4px 4px 0; color: #ffffff; margin-bottom: 14px;">
            वे पैकेज जो रद्द कर दिए गए हैं या डिलीवर करने के लिए बहुत अधिक क्षतिग्रस्त हैं। उन्हें रात के ट्रेलर पर वापस फुलफिलमेंट सेंटर (Fulfillment Center) भेज दिया जाता है, यही कारण है कि उन्हें कभी-कभी <strong style="color: #ccff00;">&ldquo;Returns&rdquo;</strong> कहा जाता है।
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">RTFC &ndash; Return To Fulfillment Center</div>
            <div style="color: #dddddd; margin-bottom: 8px;">पैकेज Amazon का है, वापस Amazon जा रहा है, और Amazon द्वारा ही प्रोसेस किया जाएगा।</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">पैलेट्स:</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">OBFC_NONSORT</span>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 4px;">CRETS &ndash; Customer Returns</div>
            <div style="color: #dddddd; margin-bottom: 8px;">ग्राहकों द्वारा अनुरोधित पिकअप और थर्ड-पार्टी स्थानों (जैसे Staples और Whole Foods) पर स्वयं किए गए ड्रॉप-ऑफ, उन ऑर्डरों के लिए जिन्हें वे वापस कर रहे हैं। ये पैकेज कहीं और जा रहे हैं, जहाँ एक समर्पित विभाग पुनर्विक्रय या उचित निपटान के लिए वस्तुओं को प्रोसेस करेगा।</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">पैलेट्स:</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_NONSORT</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_SOFTLINE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-left: 4px;">RTFC_DTD</span>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.35); border-radius: 6px; padding: 12px; color: #ffffff; margin-bottom: 12px;">
            <strong style="color: #ccff00;">Sortable बनाम Nonsort:</strong> पैकेज के आकार और वजन से निर्धारित होता है। Nonsort बड़े/भारी पैकेजों को संदर्भित करता है, और Sortable बाकी सब कुछ है।
          </div>
          <div style="margin-bottom: 12px;">
            <strong style="color: #ccff00;">Hardlines बनाम Softlines बनाम DTD:</strong> Hardlines में उपकरण, होम डेकोर और अन्य कठोर या भारी चीजें शामिल हैं। Softlines में कपड़े, बिस्तर, तौलिये आदि चीजें शामिल हैं। DTD क्षतिग्रस्त/HAZMAT आइटम हैं जिन्हें नष्ट किया जाना है या उचित निपटान के लिए मूल्यांकन किया जाना है, जैसे खराब बैटरी या रासायनिक रूप से क्षतिग्रस्त आइटम।
          </div>

          <div style="border-left: 2px solid #ccff00; padding-left: 10px; font-size: 0.88rem; color: #cccccc;">
            <div style="margin-bottom: 6px;">&bull; प्रत्येक श्रेणी की Problem Solve क्षेत्र में अपनी लोकेशन होती है जिसके लिए फर्श पर QR कोड होते हैं।</div>
            <div>&bull; <strong style="color: #ccff00;">SORTABLE</strong> पैकेज गेलॉर्ड (पैलेट पर बड़ा बॉक्स) में जाते हैं, और <strong style="color: #ff6b00;">NONSORT</strong> को सीधे पैलेट पर स्टैक किया जाता है।</div>
          </div>
        </div>
      </details>

      <!-- 3. RTFC: The Process (Exact Original Text & Images from txtRTFCstowStage) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. RTFC: प्रक्रिया (खोलना, स्टो करना, बंद करना और स्टेज करना)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Section 1: Stowing RTFC -->
          <div style="margin-bottom: 24px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow &rarr; Stow packages</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 10px;">
              फर्श पर मौजूद QR कोड लोकेशन हैं। Problem Solve वाला कोड भी वहीं है।
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.1); border-left: 3px solid #ff6b00; padding: 10px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
              स्टैकिंग करते समय सफाई रखें और दिमाग का इस्तेमाल करें! Nonsort को फर्श पर न छोड़ें!
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
              यदि कुछ स्टो नहीं हो रहा है, तो URL1 के तहत फिर से इंडक्ट करें।
              <div style="margin-top: 6px; padding-left: 12px; display: flex; flex-direction: column; gap: 6px; border-left: 1px dashed #ccff00;">
                <div>- यदि वह काम नहीं करता है (या लेबल पर AMZL लिखा है), तो Receive और Induct आज़माएं।</div>
                <div>- अभी भी नहीं हुआ? तो Problem Solve पर स्विच करें और देखें कि इसके साथ क्या समस्या है।</div>
                <div>- यदि यह &ldquo;Tasks&rdquo; कहता रहता है, तो Purgatory पैकेजों के चरणों का पालन करें।</div>
              </div>
            </div>
          </div>

          <!-- Section 2: Closing, Staging, & Opening Pallets -->
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128260; पैलेट बंद करना, स्टेज करना और खोलना</div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 14px;">
            जब पैलेट भर जाए, तो उसे रैप करें, बंद करें और ASAP बदल दें।
          </div>

          <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 12px;">Stow &rarr; Manage stow area &rarr; Close a container &rarr; Pallet</div>

          <!-- Step Breakdown -->
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 16px;">

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
              प्रॉम्प्ट का पालन करें।
              <div style="margin-top: 4px; color: #ffffff;">- पैलेट स्कैन करें (फर्श पर QR कोड)।</div>
              <div style="margin-top: 4px; color: #ffffff;">- Continue to Stage.</div>
              <div style="margin-top: 4px; color: #ffffff;">- पैलेट को फिर से स्कैन करें (यह पहली बार में काम नहीं कर सकता है; बस फिर से प्रयास करें)।</div>
            </div>

            <!-- Troubleshooting Nested Points -->
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; color: #aaaaaa; display: flex; flex-direction: column; gap: 6px;">
              <div>&bull; यदि यह काम नहीं कर रहा है, तो डिवाइस की मुख्य स्क्रीन पर बाहर जाएं और इसके बजाय Stage खोलें। &ldquo;Stage any container&rdquo; दबाएं, फिर पैलेट को स्टेज करने के लिए प्रॉम्प्ट का पालन करें।</div>
              <div class="ps-img-box">
                <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" />
              </div>
              <div>&bull; यदि यहां कुछ भी काम नहीं कर रहा है, तो अपनी डिवाइस सेटिंग्स में जाएं और सुनिश्चित करें कि आपका ब्लूटूथ चालू है।</div>
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">
- लेबल प्रिंट करें और पैलेट के प्रत्येक तरफ एक-एक चिपकाएं।
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">
- एक लेबल स्कैन करें, फिर RTFC_STAGING।
            </div>

            <!-- Embedded Base64 QR Image Box -->
            <div class="ps-qr-card">
              <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 8px; letter-spacing: 0.5px;">RTFC_STAGING</div>
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC Staging Barcode" />
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
- री-स्टेज करने के लिए (जैसे समय होने पर पैलेट को ट्रेलर में ले जाना), Stage खोलें और यहां बनाए गए लेबल को स्कैन करें, फिर नई स्टेजिंग लोकेशन को स्कैन करें। *
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #aaaaaa; color: #aaaaaa;">
- पैलेट को स्टेजिंग क्षेत्र में ले जाएं और एक नया पैलेट लाएं (और यदि OBFC Sortable बदल रहे हैं, तो एक नया गेलॉर्ड भी लाएं)।
            </div>

            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-top: 4px;">
- Stow &rarr; Manage stow area &rarr; Open a container &rarr; Pallet
            </div>

            <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #aaaaaa;">
- फर्श पर पैलेट का QR कोड स्कैन करें और अपनी स्क्रीन पर हरी पुष्टि देखें कि यह खुल गया है।
            </div>

          </div>

        </div>
      </details>

      <!-- 4. SWA & Missorts -->
      <details class="ps-sub">
        <summary class="ps-sum">4. SWA और MISSORTS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="margin-bottom: 14px;">
            जब ड्राइवर द्वारा छोड़ा जाता है, तो उन्हें किसी भी अन्य चीज़ की तरह <strong style="color: #ccff00;">URL1</strong> के तहत इंडक्ट करने की आवश्यकता होती है। यदि पिछले सॉर्ट से पहले से ही Problem Solve में हैं, तो यह अनावश्यक है।
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 16px;">
            <div style="color: #ffffff; margin-bottom: 6px;">जब आप पैकेज स्कैन करते हैं, यदि इसे पहले से रीप्लान (replan) नहीं किया गया है, तो आपको <strong style="color: #ff6b00;">replan</strong> करने के लिए कहा जाएगा। उस पर क्लिक करें और यदि आपसे कहा जाए तो लेबल प्रिंट करें। <strong style="color: #ccff00;">पुराने लेबल को नए लेबल से ढक दें।</strong></div>
            <div style="padding-left: 12px; border-left: 2px solid #555555; font-size: 0.85rem; color: #cccccc; margin-bottom: 8px;">
              &bull; यदि यह लेबल प्रिंट करने के लिए नहीं कहता है, तो यह जैसा है वैसा ही ठीक है।
            </div>
            <div style="margin-bottom: 8px;">जब आपके पास DS का एक पूरा कार्ट हो जो सभी एक ही स्टेशन के लिए जा रहे हों, तो पैकेजों को व्यक्तिगत रूप से रीप्लान और रीलेबल करना हमेशा आवश्यक नहीं होता है; आप पूरे कंटेनर को रीप्लान कर सकते हैं। (जिन स्टेशनों के लिए इस तरह से प्रोसेस करना स्वीकार्य है उनकी सूची अब Problem Solve में नहीं लटकी है, इसलिए यह सुनिश्चित करने के लिए लीडरशिप से दोबारा जाँच लें कि आप ऐसा कर सकते हैं)। Receive -&gt; Receive Carts खोलें -&gt; कार्ट का वर्तमान लेबल स्कैन करें -&gt; Yes दबाएं।</div>
            <div>अब Problem Solve खोलें। ऊपर दाईं ओर, सर्च बार के ठीक ऊपर, Change दबाएं। ड्रॉपडाउन से Container चुनें और कार्ट पर मौजूद 5 पैकेजों को स्कैन करें। सिस्टम में अपडेट होने के लिए इसे लगभग 15 मिनट दें, फिर Problem Solve स्क्रीन पर नीचे स्क्रॉल करें और Receive कतार (queue) खोलें। नया लेबल प्रिंट करें।</div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">DS = Different Station</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ccff00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; पैकेज गलती से गलत साइट पर आ गया (Missort) या हमारी साइट के माध्यम से उस साइट पर रूट किया जा रहा है जो इसे प्रोसेस कर सकती है (SWA)।</div>
              <div>&bull; इनमें से अधिकांश को <strong style="color: #ffffff;">SWA (S-1A, आदि)</strong> में स्टो किया जाता है, लेकिन कुछ में <strong style="color: #ff6b00;">Missort लोकेशन (SC-REPLAN, आदि)</strong> होंगे।</div>
              <div>&bull; कभी-कभी किसी अलग कारण से अन्य स्टेशनों का वॉल्यूम लिया जाता है और इन प्रक्रियाओं से अलग रखा जाता है (Volume Transfer या लीडरशिप द्वारा सूचित अन्य योजनाएं)।</div>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">3P ID = &ldquo;Third Party&rdquo;</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; Amazon शिपर नहीं है (यह UPS, DHL, USPS, आदि है - भले ही इसे इंडक्ट न किया गया हो, यह शिपिंग लेबल से स्पष्ट है) या यह Amazon शिपिंग (SWA) का उपयोग करने वाला बाहरी व्यवसाय है।</div>
              <div>&bull; इन्हें <strong style="color: #ffffff;">SWA (S-1A, आदि)</strong> या <strong style="color: #ff6b00;">Missorts (SC-REPLAN, आदि)</strong> में स्टो किया जाता है।</div>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.08); border-left: 3px solid #ccff00; padding: 8px 12px; border-radius: 0 4px 4px 0; font-size: 0.85rem; color: #ffffff;">
            &bull; पैकेज रीप्लान होने पर स्टेशन और/या शिपर बदल सकता है।
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

ur: `
  <div class="ps-wrap" dir="rtl">
  <details class="ps-acc">
    <summary class="ps-sum">🔄 سورٹیشن: SIDELINES، RTFC، CRETS اور SWA</summary>
    <div class="ps-body">

      <!-- 1. Sidelines (Exact Original Text, Scary Title Callout & RTFC_STAGING QR) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Sidelines</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Comically Scary Title Callout Block -->
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 2px dashed #ff6b00; padding: 14px; border-radius: 8px; text-align: center; margin-bottom: 16px; box-shadow: 0 0 15px rgba(255, 107, 0, 0.15);">
            <div style="font-size: 1.45rem; font-weight: 900; color: #ff6b00; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px; font-family: 'Impact', sans-serif; text-shadow: 2px 2px #000000;">
              &#128128; عمارت کی سب سے خوفناک چیز &#128128;
            </div>
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; font-style: italic;">
              ...کسی وجہ سے؟ &#128123;&#128376;&#65039;
            </div>
          </div>

          <!-- Intro Text -->
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            یہ دراصل بالکل بھی ڈراؤنے نہیں ہیں، لیکن اہم ہیں! اور اگر انہیں نظر انداز کیا جا رہا ہو تو یہ ایک حقیقی مسئلہ ہے، جو کہ بالکل وہی ہے جو ان سے ڈرنے والے لوگ کرتے ہیں۔
          </div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            زیادہ تر پیکجز کے برعکس، جن کی توقع ASAP (جتنی جلدی ممکن ہو) کی جاتی ہے، ان پیکجز کی ایک مخصوص طے شدہ ڈیلیوری تاریخ ہوتی ہے۔ یہ ہماری DS پر بہت جلدی آ گئے ہیں، اور سسٹم ابھی انہیں ڈیلیوری کے لیے انڈکٹ کرنے کی اجازت نہیں دے گا، اس لیے ان کا دن آنے تک انہیں ان کے اپنے حصے میں اسٹو کرنے کی ضرورت ہے۔
          </div>

          <!-- Bullet Reasons List -->
          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-right: 12px; border-right: 2px solid #ff6b00;">
- سبسکرپشن یا طے شدہ ڈیلیوری آرڈرز جو FC سے وقت سے پہلے پیک/شپ ہو گئے
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-right: 12px; border-right: 2px solid #ff6b00;">
- راستے میں ڈیلیوری کی تاریخ تبدیل ہو گئی، اور اب اس تاریخ تک ڈیلیوری مؤخر کرنے کے لیے یہ Sideline آ رہا ہے
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-right: 12px; border-right: 2px solid #ff6b00;">
- بزنس اکاؤنٹ کی سیٹنگز میں کچھ ایسا ہے جس سے وہ ان دنوں میں ڈیلیوری سے بچتے ہیں جب وہ کھلے نہیں ہوتے، یا جب وہ باہر ہوتے ہیں
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-right: 12px; border-right: 2px solid #ff6b00;">
- گاہک نے چھٹیوں وغیرہ کے دوران ڈیلیوری روک دی ہے لیکن آرڈر کرنا جاری رکھتا ہے یا اس کا سبسکرپشن آرڈر ہے
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-right: 12px; border-right: 2px solid #ff6b00;">
- فہرست طویل ہے، لیکن آپ بات سمجھ گئے ہوں گے!
            </div>
          </div>

          <!-- Weekend Callout -->
          <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4; color: #ffffff; margin-bottom: 20px;">
            بہت سی آفس بلڈنگز اور مختلف اداروں کے بند ہونے کی وجہ سے ہمیں ویک اینڈز (Sideline Sunday!) پر سب سے زیادہ Sidelines ملتے ہیں۔
          </div>

          <!-- SAL Label Info -->
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 20px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">SAL لیبل پر S-1 لکھا ہوتا ہے</div>
            <div style="font-size: 0.9rem; font-family: monospace; color: #ff6b00; margin-bottom: 6px;">(S-1.1A, S-1.1B, S-1.1C، یا S-1.1D)</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              ہر لوکیشن ایک ڈیلیوری تاریخ سے مطابقت رکھتی ہے &ndash; زیادہ تر وقت، کارٹ پر موجود ہر پیکج کی تاریخ ایک ہی ہوگی۔ ان کی باقاعدگی سے جانچ پڑتال اور ٹریکنگ ضروری ہے تاکہ ان کی ڈیلیوری ونڈو ضائع نہ ہو۔
            </div>
          </div>

          <!-- Process Rules -->
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-right: 12px; border-right: 2px solid #ccff00;">
              &bull; تاریخ دیکھنے کے لیے، بس ایک پیکج اسکین کریں اور اسکرین پر نیچے سکرول کریں۔
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-right: 12px; border-right: 2px solid #ccff00;">
              &bull; اگر تاریخ ابھی تک نہیں آئی ہے، تو آپ کچھ بھی کر لیں، پیکج S-1, Sideline کے علاوہ کسی اور چیز کے طور پر انڈکٹ نہیں ہوگا۔
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-right: 12px; border-right: 2px solid #ccff00;">
              &bull; مقررہ تاریخ پر، کارٹ موجودہ سورٹ میں انڈکٹ ہونے کے لیے واپس ڈاک پر جاتا ہے، اور وہ اسٹو اور ڈیلیور ہونے کے لیے نکل جاتے ہیں۔
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; border-right: 2px solid #ccff00; padding-right: 12px; background-color: rgba(255, 107, 0, 0.04); padding-top: 6px; padding-bottom: 6px; padding-left: 6px; border-radius: 4px 0 0 4px;">
              &bull; اگر وہ اپنی تاریخ کے بعد بھی پڑے رہتے ہیں، تو سسٹم کی خرابیاں مختلف ہو سکتی ہیں۔ پرگیٹری (purgatory) سے لے کر ضدی Cycle لوپس تک، RTFC کے طور پر سامنے آنے سے لے کر محض جواب دینے سے انکار کرنے تک، اپنی تاریخ گزر جانے والے Sideline کو ٹھیک کرنا غصہ دلانے والا یا بالکل ناممکن ہو سکتا ہے۔ (اس گاہک کے ساتھ ناانصافی کا تو ذکر ہی کیا جس نے اس ڈیلیوری کو شیڈول کرنے کی زحمت کی اور پھر ہم اپنا وعدہ پورا کرنے میں ناکام رہے)۔
            </div>
          </div>

          <!-- Workflow Section -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">Sidelines کو سنبھالنا CRETS، Missorts اور SWA سے بہت ملتا جلتا ہے۔ یہ صرف اسٹوئنگ (STOWING) ہے۔</div>
          <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">Sidelines کے بارے میں کیا مختلف ہے:</div>

          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; padding-right: 4px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-right: 12px; border-right: 2px solid #ff6b00;">
- سورٹ اور اسٹو ہونے کے بعد یہ ٹریلر پر نہیں جاتے اور عمارت سے باہر نہیں نکلتے۔ یہ اپنی تاریخ آنے تک Problem Solve کے اپنے حصے میں رہتے ہیں اور انڈکٹ کے لیے سیدھے واپس ڈاک پر جاتے ہیں۔
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; padding-right: 12px; border-right: 2px solid #ff6b00;">
- انہیں براہِ راست اس کارٹ میں اسٹو کیا جاتا ہے جس میں وہ جا رہے ہیں، نہ کہ پیلٹ کے طور پر خود لوکیشن پر (اگر ہمیں بعد میں کسی خاص پیکج کو جلدی سے ٹریک کرنے کی ضرورت ہو، اور عام طور پر ریکارڈ رکھنے کے لیے، خاص طور پر مصروف اوقات کے دوران)۔
            </div>
          </div>

          <!-- Technical System Steps -->
          <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.9rem; line-height: 1.4; margin-bottom: 24px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow -&gt; Manage Stow Area -&gt; Open Container -&gt; Carts</div>

            <div style="padding-right: 12px; display: flex; flex-direction: column; gap: 6px; border-right: 1px solid #ccff00;">
              <div>- کارٹ پر موجود بارکوڈ اسکین کریں (کارٹ کے باہر اوپر کی جانب ہر طرف ایک، پیچھے کی طرف ایک، اور کارٹ کے اندرونی فرش پر ایک چھوٹا بارکوڈ ہوتا ہے)</div>
              <div>- جس لوکیشن کو آپ اس کارٹ سے منسلک کرنا چاہتے ہیں (1A, 1B, 1C، یا 1D)، اس کے لیے فرش پر موجود QR کوڈ اسکین کریں</div>
              <div>- آپ کو ایک سبز تصدیقی بینر نظر آئے گا کہ لوکیشن کھل گئی ہے</div>
              <div>- واپس Stow Packages پر جائیں</div>
              <div>- فرش پر موجود QR کوڈ آپ کی اسٹو لوکیشن ہے (یہ کارٹ کو ٹریک کرے گا کیونکہ یہ اب اس سے منسلک ہے) &ndash; فرش پر کوڈ اسکین کریں، کارٹ پر نہیں!</div>
              <div>- جب کارٹ بھر جائے، تو دروازے بند کریں اور واپس Manage Stow Area پر جائیں</div>
              <div>- Close Container -&gt; دوبارہ وہی عمل</div>
              <div>- Continue to Stage</div>
              <div>- RTFC_STAGING</div>

              <!-- RTFC_STAGING QR Code placed right with the staging step -->
              <div class="ps-qr-card" style="margin: 6px 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC_STAGING QR Code" />
                <div style="font-weight: bold; color: #ccff00; font-size: 0.9rem;">RTFC_STAGING</div>
              </div>

              <div>- کارٹ کو پیچھے دھکیلیں تاکہ وہ اس لوکیشن کی لائن میں شامل ہو جائے، اس کے سامنے ایک خالی کارٹ کھینچیں اور اسے ورچوئلی کھولیں، اور اسٹو کرنا جاری رکھیں</div>
              <div>- ضرورت کے مطابق دہرائیں</div>
              <div>- جب اس لوکیشن کے لیے مزید پیکجز نہ ہوں، اگر آخری کارٹ بھرا ہوا نہیں ہے، تو اسے کھلا چھوڑ دیں (Sidelines مسلسل چلتا رہتا ہے &ndash; کارٹس لے جانے کے لیے کوئی ٹریلر انتظار نہیں کر رہا ہے، اور مزید Sidelines آئیں گے)</div>
            </div>
          </div>

          <!-- Tips Heading -->
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; border-bottom: 1px solid #333333; padding-bottom: 4px;">تجاویز (Tips):</div>

          <!-- Tips Container -->
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-right: 3px solid #ccff00;">
- اگر ہم RTS کریش کرنے کا سوچ رہے ہیں لیکن Debrief میں زیادہ کچھ نہیں ہے، تو یہ چیک کرنا کہ آیا کوئی Sidelines جانے کے لیے تیار ہیں لیکن UTR سے رہ گئے ہیں، ایک ساتھ دو مسائل حل کر دیتا ہے! دن ابھی ختم نہیں ہوا ہے، اس لیے ہم انہیں ان کی تاریخ پر باہر نکال دیتے ہیں جو بصورتِ دیگر گزر جاتی، اور ہمیں اپنا کریش کرنے کے لیے کافی پیکجز مل جاتے ہیں۔
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-right: 3px solid #ccff00;">
- اگر آج کسی Sideline کا دن ہے لیکن وہ انڈکٹ ہونے میں ضد کر رہا ہے، تو یہ عام طور پر اتنا ہی آسان ہے جتنا کہ اسے ریسیو کرنا اور پھر دوبارہ انڈکٹ کرنا۔
            </div>
          </div>

        </div>
      </details>

      <!-- 2. RTFC & CRETS -->
      <details class="ps-sub">
        <summary class="ps-sum">2. RTFC اور CRETS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="background-color: rgba(255, 107, 0, 0.08); border-right: 3px solid #ff6b00; padding: 10px; border-radius: 4px 0 0 4px; color: #ffffff; margin-bottom: 14px;">
            وہ پیکجز جو منسوخ کر دیے گئے ہیں یا ڈیلیور کرنے کے لیے بہت زیادہ خراب ہیں۔ انہیں رات کے ٹریلر پر واپس فلمنت سینٹر (Fulfillment Center) بھیج دیا جاتا ہے، یہی وجہ ہے کہ انہیں کبھی کبھی <strong style="color: #ccff00;">&ldquo;Returns&rdquo;</strong> کہا جاتا ہے۔
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 4px;">RTFC &ndash; Return To Fulfillment Center</div>
            <div style="color: #dddddd; margin-bottom: 8px;">پیکج Amazon کا ہے، واپس Amazon جا رہا ہے، اور Amazon ہی اسے پروسیس کرے گا۔</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">پیلٹس:</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-right: 4px;">OBFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ccff00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-right: 4px;">OBFC_NONSORT</span>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; border-radius: 6px; padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 4px;">CRETS &ndash; Customer Returns</div>
            <div style="color: #dddddd; margin-bottom: 8px;">گاہکوں کی درخواست پر پک اپس اور تھرڈ پارٹی مقامات (جیسے Staples اور Whole Foods) پر خود کیے گئے ڈراپ آف، ان آرڈرز کے لیے جو وہ واپس کر رہے ہیں۔ یہ پیکجز کسی اور جگہ جا رہے ہیں، جہاں ایک مخصوص شعبہ دوبارہ فروخت یا مناسب تلفی کے لیے اشیاء کو پروسیس کرے گا۔</div>
            <div style="border-top: 1px solid #333333; padding-top: 8px;">
              <span style="color: #ffffff; font-weight: bold;">پیلٹس:</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-right: 4px;">RTFC_SORTABLE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-right: 4px;">RTFC_NONSORT</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-right: 4px;">RTFC_SOFTLINE</span>
              <span style="background: #2b2b2b; color: #ff6b00; padding: 2px 6px; border-radius: 3px; font-size: 0.85rem; margin-right: 4px;">RTFC_DTD</span>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.06); border: 1px solid rgba(204, 255, 0, 0.35); border-radius: 6px; padding: 12px; color: #ffffff; margin-bottom: 12px;">
            <strong style="color: #ccff00;">Sortable بمقابلہ Nonsort:</strong> پیکج کے سائز اور وزن سے طے ہوتا ہے۔ Nonsort سے مراد بڑے/بھاری پیکجز ہیں، اور Sortable باقی سب کچھ ہے۔
          </div>
          <div style="margin-bottom: 12px;">
            <strong style="color: #ccff00;">Hardlines بمقابلہ Softlines بمقابلہ DTD:</strong> Hardlines میں آلات، گھر کی سجاوٹ اور دیگر سخت یا بھاری چیزیں شامل ہیں۔ Softlines میں کپڑے، بستر، تولیے وغیرہ شامل ہیں۔ DTD خراب شدہ/HAZMAT اشیاء ہیں جنہیں تلف کیا جانا ہے یا مناسب طریقے سے ٹھکانے لگانے کے لیے جانچا جانا ہے، جیسے خراب بیٹریاں یا کیمیائی طور پر خراب اشیاء۔
          </div>

          <div style="border-right: 2px solid #ccff00; padding-right: 10px; font-size: 0.88rem; color: #cccccc;">
            <div style="margin-bottom: 6px;">&bull; ہر زمرے کی Problem Solve کے حصے میں اپنی لوکیشن ہے جس کے لیے فرش پر QR کوڈز لگے ہیں۔</div>
            <div>&bull; <strong style="color: #ccff00;">SORTABLE</strong> پیکجز گیلورڈ (پیلٹ پر بڑا باکس) میں جاتے ہیں، اور <strong style="color: #ff6b00;">NONSORT</strong> کو براہِ راست پیلٹ پر اسٹیک کیا جاتا ہے۔</div>
          </div>
        </div>
      </details>

      <!-- 3. RTFC: The Process (Exact Original Text & Images from txtRTFCstowStage) -->
      <details class="ps-sub">
        <summary class="ps-sum">3. RTFC: طریقہ کار (کھولنا، اسٹو کرنا، بند کرنا اور اسٹیج کرنا)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">

          <!-- Section 1: Stowing RTFC -->
          <div style="margin-bottom: 24px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Stow &rarr; Stow packages</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 10px;">
              فرش پر موجود QR کوڈز ہی لوکیشنز ہیں۔ Problem Solve والا کوڈ بھی وہیں ہے۔
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.1); border-right: 3px solid #ff6b00; padding: 10px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
              اسٹیکنگ کرتے وقت صفائی رکھیں اور عقل کا استعمال کریں! Nonsort کو فرش پر نہ چھوڑیں!
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
              اگر کوئی چیز اسٹو نہیں ہو رہی، تو URL1 کے تحت دوبارہ انڈکٹ کریں۔
              <div style="margin-top: 6px; padding-right: 12px; display: flex; flex-direction: column; gap: 6px; border-right: 1px dashed #ccff00;">
                <div>- اگر وہ کام نہ کرے (یا لیبل پر AMZL لکھا ہو)، تو Receive اور Induct آزمائیں۔</div>
                <div>- اب بھی نہیں ہوا؟ تو Problem Solve پر جائیں اور دیکھیں کہ اس کے ساتھ کیا مسئلہ ہے۔</div>
                <div>- اگر یہ &ldquo;Tasks&rdquo; کہتا رہے، تو Purgatory پیکجز کے مراحل پر عمل کریں۔</div>
              </div>
            </div>
          </div>

          <!-- Section 2: Closing, Staging, & Opening Pallets -->
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128260; پیلٹس بند کرنا، اسٹیج کرنا اور کھولنا</div>

          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 14px;">
            جب پیلٹ بھر جائے، تو اسے ریپ کریں، بند کریں اور ASAP تبدیل کر دیں۔
          </div>

          <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 12px;">Stow &rarr; Manage stow area &rarr; Close a container &rarr; Pallet</div>

          <!-- Step Breakdown -->
          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 16px;">

            <div style="padding-right: 10px; border-right: 2px solid #ccff00; color: #aaaaaa;">
              ہدایات پر عمل کریں۔
              <div style="margin-top: 4px; color: #ffffff;">- پیلٹ اسکین کریں (فرش پر QR کوڈ)۔</div>
              <div style="margin-top: 4px; color: #ffffff;">- Continue to Stage.</div>
              <div style="margin-top: 4px; color: #ffffff;">- پیلٹ کو دوبارہ اسکین کریں (ہو سکتا ہے پہلی بار کام نہ کرے؛ بس دوبارہ کوشش کریں)۔</div>
            </div>

            <!-- Troubleshooting Nested Points -->
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; color: #aaaaaa; display: flex; flex-direction: column; gap: 6px;">
              <div>&bull; اگر یہ کام نہیں کر رہا ہے، تو ڈیوائس کی مین اسکرین پر باہر جائیں اور اس کے بجائے Stage کھولیں۔ &ldquo;Stage any container&rdquo; دبائیں، پھر پیلٹ کو اسٹیج کرنے کے لیے ہدایات پر عمل کریں۔</div>
              <div class="ps-img-box">
                <img src="https://res.cloudinary.com/melthesql/image/upload/pallets_screen_stage_options.jpg" alt="Stage Options" />
              </div>
              <div>&bull; اگر یہاں کچھ بھی کام نہیں کر رہا، تو اپنی ڈیوائس سیٹنگز میں جائیں اور یقینی بنائیں کہ آپ کا بلوٹوتھ آن ہے۔</div>
            </div>

            <div style="padding-right: 10px; border-right: 2px solid #ccff00; color: #ffffff;">
- لیبلز پرنٹ کریں اور پیلٹ کے ہر طرف ایک ایک چپکا دیں۔
            </div>

            <div style="padding-right: 10px; border-right: 2px solid #ff6b00; color: #ffffff;">
- ایک لیبل اسکین کریں، پھر RTFC_STAGING۔
            </div>

            <!-- Embedded Base64 QR Image Box -->
            <div class="ps-qr-card">
              <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 8px; letter-spacing: 0.5px;">RTFC_STAGING</div>
              <img src="https://res.cloudinary.com/melthesql/image/upload/v1796066562/rtfc_staging_aztec_16_a6be50bb_6bce_05a0_fdef_b4e603d37c2a.png" alt="RTFC Staging Barcode" />
            </div>

            <div style="padding-right: 10px; border-right: 2px solid #ccff00; color: #aaaaaa;">
- دوبارہ اسٹیج کرنے کے لیے (جیسے وقت ہونے پر پیلٹ کو ٹریلر میں لے جانا)، Stage کھولیں اور یہاں بنائے گئے لیبل کو اسکین کریں، پھر نئی اسٹیجنگ لوکیشن کو اسکین کریں۔ *
            </div>

            <div style="padding-right: 10px; border-right: 2px solid #aaaaaa; color: #aaaaaa;">
- پیلٹ کو اسٹیجنگ ایریا میں لے جائیں اور ایک نیا پیلٹ لائیں (اور اگر OBFC Sortable تبدیل کر رہے ہیں، تو ایک نیا گیلورڈ بھی لائیں)۔
            </div>

            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-top: 4px;">
- Stow &rarr; Manage stow area &rarr; Open a container &rarr; Pallet
            </div>

            <div style="padding-right: 10px; border-right: 2px solid #ccff00; color: #aaaaaa;">
- فرش پر پیلٹ کا QR کوڈ اسکین کریں اور اپنی اسکرین پر سبز تصدیق دیکھیں کہ یہ کھل گیا ہے۔
            </div>

          </div>

        </div>
      </details>

      <!-- 4. SWA & Missorts -->
      <details class="ps-sub">
        <summary class="ps-sum">4. SWA اور MISSORTS</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa;">
          <div style="margin-bottom: 14px;">
            جب ڈرائیور کے ذریعے چھوڑے جائیں، تو انہیں کسی بھی دوسری چیز کی طرح <strong style="color: #ccff00;">URL1</strong> کے تحت انڈکٹ کرنے کی ضرورت ہوتی ہے۔ اگر پچھلے سورٹ سے پہلے ہی Problem Solve میں ہیں، تو یہ غیر ضروری ہے۔
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 16px;">
            <div style="color: #ffffff; margin-bottom: 6px;">جب آپ پیکج اسکین کرتے ہیں، اگر اسے پہلے سے ری پلان (replan) نہیں کیا گیا ہے، تو آپ کو <strong style="color: #ff6b00;">replan</strong> کرنے کے لیے کہا جائے گا۔ اس پر کلک کریں اور اگر کہا جائے تو لیبل پرنٹ کریں۔ <strong style="color: #ccff00;">پرانے لیبل کو نئے لیبل سے ڈھانپ دیں۔</strong></div>
            <div style="padding-right: 12px; border-right: 2px solid #555555; font-size: 0.85rem; color: #cccccc; margin-bottom: 8px;">
              &bull; اگر یہ لیبل پرنٹ کرنے کا نہیں کہتا، تو یہ جیسا ہے ویسا ہی ٹھیک ہے۔
            </div>
            <div style="margin-bottom: 8px;">جب آپ کے پاس DS کا ایک پورا کارٹ ہو جو سب ایک ہی اسٹیشن کے لیے جا رہے ہوں، تو پیکجز کو انفرادی طور پر ری پلان اور ری لیبل کرنا ہمیشہ ضروری نہیں ہوتا؛ آپ پورے کنٹینر کو ری پلان کر سکتے ہیں۔ (جن اسٹیشنز کے لیے اس طرح پروسیس کرنا قابلِ قبول ہے ان کی فہرست اب Problem Solve میں نہیں لٹکی ہوئی، اس لیے یہ یقینی بنانے کے لیے قیادت سے دوبارہ چیک کر لیں کہ آپ ایسا کر سکتے ہیں)۔ Receive -&gt; Receive Carts کھولیں -&gt; کارٹ کا موجودہ لیبل اسکین کریں -&gt; Yes دبائیں۔</div>
            <div>اب Problem Solve کھولیں۔ اوپر دائیں جانب، سرچ بار کے بالکل اوپر، Change دبائیں۔ ڈراپ ڈاؤن سے Container منتخب کریں اور کارٹ پر موجود 5 پیکجز اسکین کریں۔ سسٹم میں اپ ڈیٹ ہونے کے لیے اسے تقریباً 15 منٹ دیں، پھر Problem Solve اسکرین پر نیچے سکرول کریں اور Receive قطار (queue) کھولیں۔ نیا لیبل پرنٹ کریں۔</div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">DS = Different Station</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-right: 10px; border-right: 2px solid #ccff00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; پیکج غلطی سے غلط سائٹ پر آ گیا (Missort) یا ہماری سائٹ کے ذریعے اس سائٹ پر روٹ کیا جا رہا ہے جو اسے پروسیس کر سکتی ہے (SWA)۔</div>
              <div>&bull; ان میں سے زیادہ تر کو <strong style="color: #ffffff;">SWA (S-1A وغیرہ)</strong> میں اسٹو کیا جاتا ہے، لیکن کچھ میں <strong style="color: #ff6b00;">Missort لوکیشنز (SC-REPLAN وغیرہ)</strong> ہوں گی۔</div>
              <div>&bull; بعض اوقات کسی مختلف وجہ سے دوسرے اسٹیشنز کا والیوم لیا جاتا ہے اور ان عملوں سے الگ رکھا جاتا ہے (Volume Transfer یا قیادت کی طرف سے بتائے گئے دیگر منصوبے)۔</div>
            </div>
          </div>

          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <div style="font-size: 0.95rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">3P ID = &ldquo;Third Party&rdquo;</div>
            <div style="display: flex; flex-direction: column; gap: 6px; padding-right: 10px; border-right: 2px solid #ff6b00; font-size: 0.88rem; color: #cccccc;">
              <div>&bull; Amazon شپر نہیں ہے (یہ UPS, DHL, USPS وغیرہ ہے - چاہے انڈکٹ نہ بھی ہو، شپنگ لیبل سے واضح ہوتا ہے) یا یہ Amazon شپنگ (SWA) استعمال کرنے والا بیرونی کاروبار ہے۔</div>
              <div>&bull; انہیں <strong style="color: #ffffff;">SWA (S-1A وغیرہ)</strong> یا <strong style="color: #ff6b00;">Missorts (SC-REPLAN وغیرہ)</strong> میں اسٹو کیا جاتا ہے۔</div>
            </div>
          </div>

          <div style="background-color: rgba(204, 255, 0, 0.08); border-right: 3px solid #ccff00; padding: 8px 12px; border-radius: 4px 0 0 4px; font-size: 0.85rem; color: #ffffff;">
            &bull; پیکج ری پلان ہونے پر اسٹیشن اور/یا شپر تبدیل ہو سکتا ہے۔
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`
};