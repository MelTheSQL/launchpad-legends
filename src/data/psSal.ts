import type { LangCode } from '../types/app';

export const sal: Record<LangCode, string> = {
  en: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🏷️ SAL LABELS &amp; ROUTING EXPLAINED</summary>
    <div class="ps-body">

      <!-- 1. What Is a SAL Label & How to Read It (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. What Is a SAL Label &amp; How to Read It</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin-top: 0;">The <strong style="color: #ccff00;">SAL (Sort Assist Label)</strong> is the small rectangular label the Avery gun prints. It shows where the package belongs in the building (bag position - cluster, aisle, shelf), the TBA (tracking ID from the SLAM label), and Driver Aid Number (helps drivers organize packages in stop order). Or it shows what its current routing status is (cycle and routing codes like FWD CYCLE, OBFC, RTFC, AMZL, C-PLAN, DS, etc).</p>
          <div class="ps-img-box">
            <img src="https://res.cloudinary.com/melthesql/image/upload/v1795275149/sal_label_annotated.jpg" alt="Annotated SAL Label" />
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">Cycle / Sort Code (Top, if it's there):</strong> Indicates which sort wave the package was inducted for (e.g., <span style="color: #ccff00;">CYCLE_1</span>, <span style="color: #ccff00;">RTS</span>, <span style="color: #ccff00;">SWA</span>).
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">
              <strong style="color: #ffffff;">Stow Location (Large Bold Text):</strong> Tells you where the package goes&mdash;such as a cluster/bag or a pallet/cart in a dedicated sorting area (<span style="color: #ccff00;">A-12.2B</span>), <span style="color: #ff6b00;">SIDELINE</span>, <span style="color: #ff6b00;">RTFC</span>, <span style="color: #ff6b00;">CRETS</span>, or <span style="color: #ff6b00;">S-1A</span>.
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">TBA &amp; Barcode:</strong> Matches the shipping label's tracking number. If the SAL label's TBA doesn't match the SLAM label (shipping label), <strong style="color: #ff6b00;">it's a mislabel or some kind of system error</strong> and you need to re-induct or check it in Problem Solve.
            </div>
          </div>
        </div>
      </details>

      <!-- 2. Why We Re-Induct & What Happens (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Why We Re-Induct &amp; What Happens</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 12px;">
            Re-inducting updates the package's virtual status in the station system and prints a fresh SAL label reflecting its <strong>current</strong> routing.
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>Cancelled / Expired in Transit:</strong> Re-inducting prints an <span style="color: #ff6b00; font-weight: bold;">Fc Ret, OBFC</span> or <span style="color: #ff6b00; font-weight: bold;">RTFC</span> label so it gets routed back to the FC instead of sitting in a cluster.</div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>Delayed / Rolled to Next Cycle:</strong> Re-inducting assigns a valid stow location (or <span style="color: #ccff00; font-weight: bold;">FWD CYCLE or Flex Route Code</span>) for the upcoming sort (or crash).</div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">&bull; <strong>Cover the Old Label:</strong> Always cover the old label with the new one when inducting, so the next person isn't confused by a package with multiple locations/statuses on it, and nothing ends up in the wrong place by mistake.</div>
          </div>
        </div>
      </details>

      <!-- 2B: DELAY, RECEIVE, INDUCT ORDER -->
      <details class="ps-sub">
        <summary class="ps-sum">
          <span>3. Delay, Receive, Induct - Why The Order Matters <span style="display: block; font-size: 0.78rem; font-weight: 500; font-style: italic; color: #aaaaaa; margin-top: 2px;">this one&rsquo;s for Tim</span></span>
        </summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0;">
            These scan functions are not just items on a checklist&mdash;each one actively changes the package&rsquo;s status in the system, impacts station metrics, alters how the package responds to subsequent scans, and updates tracking info on the customer&rsquo;s end.
          </p>
          <p style="margin: 0 0 14px 0;">
            Because each scan overwrites or builds on the last, the sequence you use dictates whether a package flows cleanly into the next sort or gets trapped in virtual purgatory.
          </p>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">What Each Scan Actually Does</div>
          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 6px;">
              <strong>Delay:</strong> Clears the active cycle lock from a previous shift or failed route, pushes the Expected Delivery Date (EDD) forward, and notifies the customer that their package is delayed. <em>(Note: This also triggers a station dwell/delay metric hit).</em>
            </li>
            <li style="margin-bottom: 6px;">
              <strong>Receive:</strong> Formally checks the physical package into our building&rsquo;s inventory (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code>), establishing site custody and updating customer tracking to show it has arrived at the delivery facility.
            </li>
            <li>
              <strong>Induct:</strong> Assigns the package to a specific delivery cycle and generates a routing label (SAL) from the Avery so it can be stowed.
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">Why Order Matters (And Why <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> Tricks People)</div>
          <p style="margin: 0 0 10px 0;">
            When you are inducting on RTS using <strong><code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code></strong>, the system is specifically built to push leftover or returned freight into the next day's forward cycle (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code>). Because <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> aggressively forces a <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> cycle assignment onto almost anything you scan, it often masks bad scan sequences&mdash;making it <em>look</em> like the order doesn't matter.
          </p>
          <p style="margin: 0 0 8px 0;">Here is what is actually happening behind the scenes when you change the order:</p>

          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 8px;">
              <strong>Delay &rarr; Receive &rarr; Induct (The Clean Reset):</strong>
              Delaying first clears out yesterday's failed cycle lock. Receiving it next cleanly establishes <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code> custody for the new shift. Inducting it last assigns it to <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> with a clean slate. <em>(If the package is already virtually checked into our building from the overnight shift, you can often go straight from <strong>Delay &rarr; Induct</strong>).</em>
            </li>
            <li style="margin-bottom: 8px;">
              <strong>Receive &rarr; Delay &rarr; Induct (The Backwards Trap):</strong>
              Receiving a package first checks it in as active at the station, and immediately scanning Delay right after tells the system the package arrived <em>and then</em> got delayed&mdash;creating duplicate tracking events and unnecessary metric hits. While <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> will still force a <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> label out of the Avery afterward, doing it backwards frequently leaves old route links or virtual holds intact. <strong style="color: #ffffff;">The label prints, so you think it worked&mdash;until the overnight shift tries to stow it and gets hit with a <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Cycle</code>, <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Hold</code>, or <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Container</code> error.</strong>
            </li>
            <li>
              <strong>Delaying Before Receiving Un-Manifested Freight:</strong>
              If a package came off an un-received trailer or wasn't properly debriefed by a driver, our building doesn't have virtual custody of it yet. Trying to Delay it before Receiving it either fails outright or creates a "ghost" delay on a package the system doesn't recognize as being on-site.
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 8px;">Quick-Reference: Common RTS Scenarios</div>
          <div style="overflow-x: auto; margin-bottom: 14px; border: 1px solid #2e2e2e; border-radius: 6px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem; text-align: left;">
              <thead>
                <tr style="background: #1c1c1c; color: #ccff00; border-bottom: 1px solid #333333;">
                  <th style="padding: 8px 10px;">Scenario</th>
                  <th style="padding: 8px 10px;">Correct Scan Order</th>
                  <th style="padding: 8px 10px;">Why It Works</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Leftover from overnight shift</strong><br>
                    <small style="color: #999999;"><em>(Never went out on road)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Add Receive if Induct rejects it)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">Clears the overnight cycle lock and immediately reassigns to <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code>.</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Driver return / Re-attempt</strong><br>
                    <small style="color: #999999;"><em>(Brought back after failed delivery)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ffffff;">Delay &rarr; Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;">Clears the failed route/cycle status, re-establishes <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">At Station</code> custody, and assigns to <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code>.</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Un-manifested / Missort arrival</strong><br>
                    <small style="color: #999999;"><em>(Off a trailer not yet received)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Delay only if cycle-locked)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">Establishes site custody first so the system knows the package is physically in the building.</td>
                </tr>
                <tr style="background: rgba(255, 107, 0, 0.12);">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ff6b00;">Wrong Order (an example)</strong><br>
                    <small style="color: #bbbbbb;"><em>(Scanning out of order)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Receive &rarr; Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Avoid:</strong> Prints a <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">FWD</code> sticker from the Avery, but risks duplicate tracking events, metric hits, and stow errors on the overnight shift.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; border-left: 4px solid #ccff00; padding: 10px 12px; border-radius: 6px; color: #ffffff;">
            <p style="margin: 0;">
              <strong style="color: #ccff00;">The Bottom Line:</strong> Just because <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> lets you force a <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> sticker out of the Avery doesn't mean the virtual status is fixed. Scan in the right order so the system updates cleanly&mdash;otherwise, you&rsquo;re just kicking a broken package down the road for the overnight shift to deal with.
            </p>
          </div>
        </div>
      </details>

      <!-- 4. Problem Solve Labels Guide (All 10 Label Cards - Exact Original Text & Images) -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Problem Solve Labels Guide (Photos &amp; Meanings)</summary>
        <div class="ps-body" style="font-size: 0.88rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 14px;">

          <!-- Card 1: Trk ID -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">The one that's NOT Problem Solve.</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>The Avery could not identify whatever it scanned (something else on the package or an obscured/dirty label).</li>
                  <li>There is nothing to fix. It means "check what you just scanned and try again".</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 2: AMZL -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">There is no <em>one</em> thing that AMZL means.</div>
                <p style="margin: 0 0 6px 0;">This label prints when a package is between statuses, needs to be received again after a status update, or is unable to induct for a variety of reasons.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Most of the time, <em>receiving and re-inducting</em> will get the package right back on track. But both the Receive and Problem Solve screens can give more details on what exactly the issue is.</li>
                  <li>Sometimes nothing works, and you simply have to give it time to update and try again later, or wait for the next cycle and see what it does (HUB drop-offs, Dropped status, etc).</li>
                  <li>Seeing this label does not automatically mean that the package is cancelled; actually, that is rarely the case.</li>
                  <li>A common myth is that these labels are difficult or impossible to fix, or can only be handled by someone with higher access. That is not true and never has been. It was a misunderstanding during a very busy day a long time ago that lazy and/or uneducated "experts" have distorted into an excuse ever since.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 3: Cycle -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_cycle.jpg" alt="Cycle Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">Package is not recognized as part of this cycle.</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>It missed its departure window from the previous shift, was never received from the trailer when it first arrived at the building, or there was some system error that knocked it out of its path.</li>
                  <li>Most of the time, <em>the package only needs to be received</em> - but scroll down on the Receive and Problem Solve screens for more info if you need to troubleshoot further.</li>
                  <li>Sometimes it will only respond during a certain shift (like during UTR when Cycle 1 is open).</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 4: Sidelines -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_sideline.jpg" alt="Sideline Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 2px;">Sidelines</div>
                <div style="font-style: italic; color: #ccff00; margin-bottom: 4px;">Scheduled or delayed by the system for a certain date.</div>
                <p style="margin: 0 0 6px 0;">Stow to the blue Go Carts on the outer side of Problem Solve.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Stow locations (1A, 1B, 1C, 1D) correspond to delivery dates.</li>
                  <li>Scan the package and scroll down to see the date.
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Before the date, there is nothing to fix. It only needs to be stowed so it's accounted for.</li>
                      <li>On the date, it needs to be inducted and integrated into the sort.</li>
                      <li>If the date has passed, the package will do any number of weird things (Cycle, stuck in purgatory, trapped in a loop, etc) - it can be very difficult to fix.</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 5: HOLD -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_hold.jpg" alt="HOLD Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Temporarily diverted from sortation</div>
                <p style="margin: 0 0 6px 0;">There is some discrepancy or issue happening behind the scenes.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Like Sidelines, the package info will show a date when it's expected to go out.</li>
                  <li>Unlike Sidelines, that date can change, and the package is likely to be cancelled or suddenly become active again, so it needs to be set aside and checked periodically until it gets where it's meant to go.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 6: RTFC (Returns) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_fc_ret.jpg" alt="FC Ret Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RTFC (Returns)</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Under Cycle 1's induct locations, the Avery prints a general "FC Return" message</li>
                  <li>Under the RTS induct location URL1, the actual pallet is specified</li>
                  <li>Either way, these labels mean a cancelled/damaged package is returning to the FC</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 7: SWA & Missorts -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_ds.jpg" alt="DS Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_3pid.jpg" alt="3P ID Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">SWA &amp; Missorts</div>
                <p style="margin: 0 0 6px 0;">When dropped off by a driver, they need to be inducted under URL1 like anything else. If already in Problem Solve from the previous sort, that is unnecessary.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                  <li>When you scan the package, if it has not already been replanned, you will be prompted to replan. Click that and print the label if it asks you to. Cover the old label with the new one.
                    <ul style="margin: 4px 0 0 0; padding-left: 18px;">
                      <li>If it doesn't ask to print a label, then it's good as it is.</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">DS = Different Station
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>The package arrived at the wrong site by mistake (Missort) or is being routed through our site to one that can process it (SWA).</li>
                      <li>Most of these get stowed to SWA (S-1A, etc), but some will have Missort locations (SC-REPLAN, etc).</li>
                      <li>Sometimes other stations' volume is taken for a different reason and kept separate from these processes (Volume Transfer or other plans communicated by leadership).</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">3P ID = "Third Party"
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Amazon is not the shipper (it's UPS, DHL, USPS, etc - even if it's not inducted, it's obvious by the shipping label) or it's an external business using Amazon shipping (SWA).</li>
                      <li>These are stowed to SWA (S-1A, etc) or Missorts (SC-REPLAN, etc).</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">Station and/or shipper may change when the package is replanned.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 8: RELABEL (also Addr) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_relabel.jpg" alt="RELABEL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">RELABEL (also Addr)</div>
                <p style="margin: 0 0 6px 0;">The shipping label info changed while the package was already in transit.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>When you scan the package with the device, you get a prompt to print a new label with updated information.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 9: Duplicate Package -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_dupe.jpg" alt="DUPE Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Duplicate Package</div>
                <p style="margin: 0 0 6px 0;">There are two identical packages; one was delivered and <em>this one</em> needs to go back to the FC.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>It may be an error on the seller's end/FC's system, a package marked as missing or timed out then found after the replacement shipped, or a damage not processed properly (common example: marked some of the salvageable items as damaged then shipped them with the rest of the contents anyway, and this is the unnecessary replacement being caught in transit).</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 10: C-Plan -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">"Container Plan"</div>
                <p style="margin: 0 0 6px 0;">The package was not assigned to a container during initial routing, so the automated system doesn't recognize it or can't assign it a stow location/route.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Receiving and re-inducting usually moves the package out of this status.</li>
                  <li>On RTS, they typically become RTFC.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </details>

    </div>
  </details>
</div>`,

es: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🏷️ ETIQUETAS SAL Y ENRUTAMIENTO EXPLICADOS</summary>
    <div class="ps-body">

      <!-- 1. What Is a SAL Label & How to Read It (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Qu&eacute; es una etiqueta SAL y c&oacute;mo leerla</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin-top: 0;">La <strong style="color: #ccff00;">SAL (Sort Assist Label)</strong> es la peque&ntilde;a etiqueta rectangular que imprime la pistola Avery. Muestra d&oacute;nde pertenece el paquete en el edificio (posici&oacute;n de bolsa - cl&uacute;ster, pasillo, estante), el TBA (ID de rastreo de la etiqueta SLAM) y el Driver Aid Number (ayuda a los conductores a organizar los paquetes por orden de parada). O muestra cu&aacute;l es su estado de enrutamiento actual (c&oacute;digos de ciclo y enrutamiento como FWD CYCLE, OBFC, RTFC, AMZL, C-PLAN, DS, etc.).</p>
          <div class="ps-img-box">
            <img src="https://res.cloudinary.com/melthesql/image/upload/v1795275149/sal_label_annotated.jpg" alt="Annotated SAL Label" />
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">C&oacute;digo de Ciclo / Clasificaci&oacute;n (Arriba, si est&aacute; presente):</strong> Indica para qu&eacute; ola de clasificaci&oacute;n se indujo el paquete (por ejemplo, <span style="color: #ccff00;">CYCLE_1</span>, <span style="color: #ccff00;">RTS</span>, <span style="color: #ccff00;">SWA</span>).
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">
              <strong style="color: #ffffff;">Ubicaci&oacute;n de Estiba (Texto Grande en Negrita):</strong> Te indica a d&oacute;nde va el paquete&mdash;como un cl&uacute;ster/bolsa o un pal&eacute;/carrito en un &aacute;rea de clasificaci&oacute;n dedicada (<span style="color: #ccff00;">A-12.2B</span>), <span style="color: #ff6b00;">SIDELINE</span>, <span style="color: #ff6b00;">RTFC</span>, <span style="color: #ff6b00;">CRETS</span> o <span style="color: #ff6b00;">S-1A</span>.
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">TBA y C&oacute;digo de Barras:</strong> Coincide con el n&uacute;mero de rastreo de la etiqueta de env&iacute;o. Si el TBA de la etiqueta SAL no coincide con la etiqueta SLAM (etiqueta de env&iacute;o), <strong style="color: #ff6b00;">es un mal etiquetado o alg&uacute;n tipo de error del sistema</strong> y necesitas volver a inducirlo o revisarlo en Problem Solve.
            </div>
          </div>
        </div>
      </details>

      <!-- 2. Why We Re-Induct & What Happens (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Por qu&eacute; volvemos a inducir y qu&eacute; sucede</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 12px;">
            Volver a inducir actualiza el estado virtual del paquete en el sistema de la estaci&oacute;n e imprime una etiqueta SAL nueva que refleja su enrutamiento <strong>actual</strong>.
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>Cancelado / Vencido en Tr&aacute;nsito:</strong> Volver a inducir imprime una etiqueta <span style="color: #ff6b00; font-weight: bold;">Fc Ret, OBFC</span> o <span style="color: #ff6b00; font-weight: bold;">RTFC</span> para que se env&iacute;e de vuelta al FC en lugar de quedarse en un cl&uacute;ster.</div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>Retrasado / Pasado al Siguiente Ciclo:</strong> Volver a inducir asigna una ubicaci&oacute;n de estiba v&aacute;lida (o <span style="color: #ccff00; font-weight: bold;">FWD CYCLE o C&oacute;digo de Ruta Flex</span>) para la pr&oacute;xima clasificaci&oacute;n (o crash).</div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">&bull; <strong>Cubre la Etiqueta Anterior:</strong> Siempre cubre la etiqueta anterior con la nueva al inducir, para que la siguiente persona no se confunda con un paquete que tiene m&uacute;ltiples ubicaciones o estados, y nada termine en el lugar equivocado por error.</div>
          </div>
        </div>
      </details>

      <!-- 2B: DELAY, RECEIVE, INDUCT ORDER -->
      <details class="ps-sub">
        <summary class="ps-sum">
          <span>3. Delay, Receive, Induct - Por qu&eacute; importa el orden <span style="display: block; font-size: 0.78rem; font-weight: 500; font-style: italic; color: #aaaaaa; margin-top: 2px;">este es para Tim</span></span>
        </summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0;">
            Estas funciones de escaneo no son solo puntos en una lista de verificaci&oacute;n&mdash;cada una cambia activamente el estado del paquete en el sistema, afecta las m&eacute;tricas de la estaci&oacute;n, altera c&oacute;mo responde el paquete a escaneos posteriores y actualiza la informaci&oacute;n de rastreo del lado del cliente.
          </p>
          <p style="margin: 0 0 14px 0;">
            Debido a que cada escaneo sobrescribe o se construye sobre el anterior, la secuencia que uses determina si un paquete fluye limpiamente hacia el siguiente sort o queda atrapado en el purgatorio virtual.
          </p>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">Qu&eacute; hace realmente cada escaneo</div>
          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 6px;">
              <strong>Delay:</strong> Borra el bloqueo de ciclo activo de un turno anterior o ruta fallida, adelanta la Fecha Estimada de Entrega (EDD) y notifica al cliente que su paquete est&aacute; retrasado. <em>(Nota: Esto tambi&eacute;n genera un impacto en la m&eacute;trica de dwell/retraso de la estaci&oacute;n).</em>
            </li>
            <li style="margin-bottom: 6px;">
              <strong>Receive:</strong> Registra formalmente el paquete f&iacute;sico en el inventario de nuestro edificio (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code>), estableciendo la custodia del sitio y actualizando el rastreo del cliente para mostrar que lleg&oacute; a la instalaci&oacute;n de entrega.
            </li>
            <li>
              <strong>Induct:</strong> Asigna el paquete a un ciclo de entrega espec&iacute;fico y genera una etiqueta de enrutamiento (SAL) en la Avery para que pueda ser guardado (stowed).
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">Por qu&eacute; importa el orden (y por qu&eacute; <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> enga&ntilde;a a la gente)</div>
          <p style="margin: 0 0 10px 0;">
            Cuando est&aacute;s haciendo induct en RTS usando <strong><code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code></strong>, el sistema est&aacute; dise&ntilde;ado espec&iacute;ficamente para empujar la carga sobrante o devuelta hacia el ciclo de env&iacute;o del d&iacute;a siguiente (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code>). Como <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> fuerza agresivamente una asignaci&oacute;n de ciclo <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> sobre casi cualquier cosa que escanees, a menudo oculta las malas secuencias de escaneo&mdash;haciendo que <em>parezca</em> que el orden no importa.
          </p>
          <p style="margin: 0 0 8px 0;">Esto es lo que realmente ocurre tras bambalinas cuando cambias el orden:</p>

          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 8px;">
              <strong>Delay &rarr; Receive &rarr; Induct (El reinicio limpio):</strong>
              Hacer Delay primero borra el bloqueo de ciclo fallido de ayer. Hacer Receive despu&eacute;s establece limpiamente la custodia <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code> para el nuevo turno. Hacer Induct al final lo asigna a <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> desde cero. <em>(Si el paquete ya est&aacute; registrado virtualmente en nuestro edificio desde el turno nocturno, a menudo puedes ir directo de <strong>Delay &rarr; Induct</strong>).</em>
            </li>
            <li style="margin-bottom: 8px;">
              <strong>Receive &rarr; Delay &rarr; Induct (La trampa al rev&eacute;s):</strong>
              Hacer Receive primero registra el paquete como activo en la estaci&oacute;n, y escanear Delay inmediatamente despu&eacute;s le dice al sistema que el paquete lleg&oacute; <em>y luego</em> se retras&oacute;&mdash;creando eventos de rastreo duplicados e impactos innecesarios en las m&eacute;tricas. Aunque <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> igual forzar&aacute; una etiqueta <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> en la Avery despu&eacute;s, hacerlo al rev&eacute;s con frecuencia deja intactos antiguos enlaces de ruta o retenciones virtuales. <strong style="color: #ffffff;">La etiqueta se imprime, as&iacute; que crees que funcion&oacute;&mdash;hasta que el turno nocturno intenta hacer stow y recibe un error de <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Cycle</code>, <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Hold</code> o <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Container</code>.</strong>
            </li>
            <li>
              <strong>Hacer Delay antes de hacer Receive a carga no manifestada:</strong>
              Si un paquete baj&oacute; de un tr&aacute;iler al que no se le ha hecho Receive o no fue debidamente procesado en Debrief por un conductor, nuestro edificio a&uacute;n no tiene custodia virtual sobre &eacute;l. Intentar hacerle Delay antes de Receive falla por completo o crea un retraso &ldquo;fantasma&rdquo; en un paquete que el sistema no reconoce como presente en el sitio.
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 8px;">Referencia r&aacute;pida: Escenarios comunes de RTS</div>
          <div style="overflow-x: auto; margin-bottom: 14px; border: 1px solid #2e2e2e; border-radius: 6px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem; text-align: left;">
              <thead>
                <tr style="background: #1c1c1c; color: #ccff00; border-bottom: 1px solid #333333;">
                  <th style="padding: 8px 10px;">Escenario</th>
                  <th style="padding: 8px 10px;">Orden correcto de escaneo</th>
                  <th style="padding: 8px 10px;">Por qu&eacute; funciona</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Sobrante del turno nocturno</strong><br>
                    <small style="color: #999999;"><em>(Nunca sali&oacute; a ruta)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Agrega Receive si Induct lo rechaza)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">Borra el bloqueo de ciclo nocturno y lo reasigna de inmediato a <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code>.</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Devoluci&oacute;n de conductor / Reintento</strong><br>
                    <small style="color: #999999;"><em>(Tra&iacute;do de vuelta tras entrega fallida)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ffffff;">Delay &rarr; Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;">Borra el estado fallido de ruta/ciclo, restablece la custodia <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">At Station</code> y asigna a <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code>.</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Llegada no manifestada / Missort</strong><br>
                    <small style="color: #999999;"><em>(De un tr&aacute;iler a&uacute;n sin Receive)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Delay solo si est&aacute; bloqueado por ciclo)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">Establece primero la custodia del sitio para que el sistema sepa que el paquete est&aacute; f&iacute;sicamente en el edificio.</td>
                </tr>
                <tr style="background: rgba(255, 107, 0, 0.12);">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ff6b00;">Orden incorrecto (un ejemplo)</strong><br>
                    <small style="color: #bbbbbb;"><em>(Escaneando fuera de orden)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Receive &rarr; Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Evitar:</strong> Imprime una etiqueta <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">FWD</code> en la Avery, pero arriesga eventos de rastreo duplicados, impactos en m&eacute;tricas y errores de stow en el turno nocturno.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; border-left: 4px solid #ccff00; padding: 10px 12px; border-radius: 6px; color: #ffffff;">
            <p style="margin: 0;">
              <strong style="color: #ccff00;">En resumen:</strong> El hecho de que <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> te permita sacar a la fuerza una etiqueta <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> de la Avery no significa que el estado virtual est&eacute; arreglado. Escanea en el orden correcto para que el sistema se actualice limpiamente&mdash;de lo contrario, solo est&aacute;s pateando un paquete da&ntilde;ado hacia adelante para que el turno nocturno tenga que lidiar con &eacute;l.
            </p>
          </div>
        </div>
      </details>

      <!-- 4. Problem Solve Labels Guide (All 10 Label Cards - Exact Original Text & Images) -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Gu&iacute;a de Etiquetas de Problem Solve (Fotos y Significados)</summary>
        <div class="ps-body" style="font-size: 0.88rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 14px;">

          <!-- Card 1: Trk ID -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">La que NO es Problem Solve.</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>La Avery no pudo identificar lo que escane&oacute; (otra cosa en el paquete o una etiqueta tapada/sucia).</li>
                  <li>No hay nada que arreglar. Significa &ldquo;revisa lo que acabas de escanear e int&eacute;ntalo de nuevo&rdquo;.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 2: AMZL -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">No existe <em>una sola</em> cosa que signifique AMZL.</div>
                <p style="margin: 0 0 6px 0;">Esta etiqueta se imprime cuando un paquete est&aacute; entre estados, necesita ser recibido nuevamente despu&eacute;s de una actualizaci&oacute;n de estado o no puede inducirse por diversas razones.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>La mayor&iacute;a de las veces, <em>recibir y volver a inducir</em> pondr&aacute; el paquete de nuevo en camino. Pero tanto la pantalla de Receive como la de Problem Solve pueden dar m&aacute;s detalles sobre cu&aacute;l es exactamente el problema.</li>
                  <li>A veces nada funciona y simplemente tienes que darle tiempo para que se actualice e intentarlo m&aacute;s tarde, o esperar al siguiente ciclo y ver qu&eacute; hace (entregas en HUB, estado Dropped, etc.).</li>
                  <li>Ver esta etiqueta no significa autom&aacute;ticamente que el paquete est&eacute; cancelado; de hecho, ese rara vez es el caso.</li>
                  <li>Un mito com&uacute;n es que estas etiquetas son dif&iacute;ciles o imposibles de arreglar, o que solo puede manejarlas alguien con mayor acceso. Eso no es cierto y nunca lo ha sido. Fue un malentendido durante un d&iacute;a muy ocupado hace mucho tiempo que &ldquo;expertos&rdquo; perezosos y/o sin preparaci&oacute;n han distorsionado como excusa desde entonces.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 3: Cycle -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_cycle.jpg" alt="Cycle Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">El paquete no se reconoce como parte de este ciclo.</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Perdi&oacute; su ventana de salida del turno anterior, nunca fue recibido del tr&aacute;iler cuando lleg&oacute; por primera vez al edificio o hubo alg&uacute;n error del sistema que lo sac&oacute; de su ruta.</li>
                  <li>La mayor&iacute;a de las veces, <em>el paquete solo necesita ser recibido</em> &ndash; pero despl&aacute;zate hacia abajo en las pantallas de Receive y Problem Solve para obtener m&aacute;s informaci&oacute;n si necesitas solucionar m&aacute;s problemas.</li>
                  <li>A veces solo responder&aacute; durante un turno determinado (como durante UTR cuando Cycle 1 est&aacute; abierto).</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 4: Sidelines -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_sideline.jpg" alt="Sideline Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 2px;">Sidelines</div>
                <div style="font-style: italic; color: #ccff00; margin-bottom: 4px;">Programado o retrasado por el sistema para una fecha determinada.</div>
                <p style="margin: 0 0 6px 0;">Estibar en los Go Carts azules en el lado exterior de Problem Solve.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Las ubicaciones de estiba (1A, 1B, 1C, 1D) corresponden a las fechas de entrega.</li>
                  <li>Escanea el paquete y despl&aacute;zate hacia abajo para ver la fecha.
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Antes de la fecha, no hay nada que arreglar. Solo debe estibarse para que quede registrado.</li>
                      <li>En la fecha, debe inducirse e integrarse en la clasificaci&oacute;n.</li>
                      <li>Si la fecha ya pas&oacute;, el paquete har&aacute; todo tipo de cosas raras (Cycle, atascado en purgatory, atrapado en un bucle, etc.) &ndash; puede ser muy dif&iacute;cil de arreglar.</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 5: HOLD -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_hold.jpg" alt="HOLD Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Desviado temporalmente de la clasificaci&oacute;n</div>
                <p style="margin: 0 0 6px 0;">Hay alguna discrepancia o problema ocurriendo entre bastidores.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Al igual que Sidelines, la informaci&oacute;n del paquete mostrar&aacute; una fecha en la que se espera que salga.</li>
                  <li>A diferencia de Sidelines, esa fecha puede cambiar y es probable que el paquete se cancele o vuelva a activarse repentinamente, por lo que debe apartarse y revisarse peri&oacute;dicamente hasta que llegue a donde debe ir.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 6: RTFC (Returns) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_fc_ret.jpg" alt="FC Ret Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RTFC (Returns)</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>En las ubicaciones de inducci&oacute;n de Cycle 1, la Avery imprime un mensaje general &ldquo;FC Return&rdquo;</li>
                  <li>En la ubicaci&oacute;n de inducci&oacute;n URL1 de RTS, se especifica el pal&eacute; real</li>
                  <li>De cualquier manera, estas etiquetas significan que un paquete cancelado/da&ntilde;ado est&aacute; regresando al FC</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 7: SWA & Missorts -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_ds.jpg" alt="DS Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_3pid.jpg" alt="3P ID Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">SWA y Missorts</div>
                <p style="margin: 0 0 6px 0;">Cuando los deja un conductor, deben inducirse bajo <strong style="color: #ccff00;">URL1</strong> como cualquier otra cosa. Si ya est&aacute;n en Problem Solve de la clasificaci&oacute;n anterior, eso es innecesario.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                  <li>Cuando escaneas el paquete, si a&uacute;n no ha sido replanificado, se te pedir&aacute; que lo replanifiques. Haz clic ah&iacute; e imprime la etiqueta si te lo pide. Cubre la etiqueta anterior con la nueva.
                    <ul style="margin: 4px 0 0 0; padding-left: 18px;">
                      <li>Si no pide imprimir una etiqueta, entonces est&aacute; bien tal como est&aacute;.</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">DS = Different Station
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>El paquete lleg&oacute; al sitio equivocado por error (Missort) o se est&aacute; enrutando a trav&eacute;s de nuestro sitio hacia uno que pueda procesarlo (SWA).</li>
                      <li>La mayor&iacute;a de estos se estiban en SWA (S-1A, etc.), pero algunos tendr&aacute;n ubicaciones Missort (SC-REPLAN, etc.).</li>
                      <li>A veces se toma el volumen de otras estaciones por una raz&oacute;n diferente y se mantiene separado de estos procesos (Volume Transfer u otros planes comunicados por el liderazgo).</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">3P ID = &ldquo;Third Party&rdquo;
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Amazon no es el transportista (es UPS, DHL, USPS, etc. &ndash; incluso si no est&aacute; inducido, es obvio por la etiqueta de env&iacute;o) o es una empresa externa que utiliza env&iacute;os de Amazon (SWA).</li>
                      <li>Estos se estiban en SWA (S-1A, etc.) o Missorts (SC-REPLAN, etc.).</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">La estaci&oacute;n y/o el transportista pueden cambiar cuando se replanifica el paquete.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 8: RELABEL (also Addr) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_relabel.jpg" alt="RELABEL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">RELABEL (tambi&eacute;n Addr)</div>
                <p style="margin: 0 0 6px 0;">La informaci&oacute;n de la etiqueta de env&iacute;o cambi&oacute; mientras el paquete ya estaba en tr&aacute;nsito.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Cuando escaneas el paquete con el dispositivo, recibes una solicitud para imprimir una nueva etiqueta con la informaci&oacute;n actualizada.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 9: Duplicate Package -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_dupe.jpg" alt="DUPE Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Paquete Duplicado</div>
                <p style="margin: 0 0 6px 0;">Hay dos paquetes id&eacute;nticos; uno fue entregado y <em>este</em> debe regresar al FC.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Puede ser un error por parte del vendedor o del sistema del FC, un paquete marcado como perdido o vencido y luego encontrado despu&eacute;s de que se envi&oacute; el reemplazo, o un da&ntilde;o no procesado correctamente (ejemplo com&uacute;n: marcar algunos de los art&iacute;culos rescatables como da&ntilde;ados y luego enviarlos con el resto del contenido de todos modos, y este es el reemplazo innecesario interceptado en tr&aacute;nsito).</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 10: C-Plan -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">"Container Plan"</div>
                <p style="margin: 0 0 6px 0;">El paquete no fue asignado a un contenedor durante el enrutamiento inicial, por lo que el sistema automatizado no lo reconoce o no puede asignarle una ubicaci&oacute;n de estiba/ruta.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Recibir y volver a inducir generalmente saca al paquete de este estado.</li>
                  <li>En RTS, normalmente se convierten en RTFC.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </details>

    </div>
  </details>
</div>`,

fr: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🏷️ &Eacute;TIQUETTES SAL ET ACHEMINEMENT EXPLIQU&Eacute;S</summary>
    <div class="ps-body">

      <!-- 1. What Is a SAL Label & How to Read It (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Qu&rsquo;est-ce qu&rsquo;une &eacute;tiquette SAL et comment la lire</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin-top: 0;">La <strong style="color: #ccff00;">SAL (Sort Assist Label)</strong> est la petite &eacute;tiquette rectangulaire imprim&eacute;e par le pistolet Avery. Elle indique o&ugrave; le colis doit aller dans le b&acirc;timent (position du sac &ndash; cluster, all&eacute;e, &eacute;tag&egrave;re), le TBA (num&eacute;ro de suivi de l&rsquo;&eacute;tiquette SLAM) et le Driver Aid Number (aide les chauffeurs &agrave; organiser les colis dans l&rsquo;ordre des arr&ecirc;ts). Ou elle indique son statut d&rsquo;acheminement actuel (codes de cycle et d&rsquo;acheminement comme FWD CYCLE, OBFC, RTFC, AMZL, C-PLAN, DS, etc.).</p>
          <div class="ps-img-box">
            <img src="https://res.cloudinary.com/melthesql/image/upload/v1795275149/sal_label_annotated.jpg" alt="Annotated SAL Label" />
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">Code de cycle / tri (En haut, s&rsquo;il est pr&eacute;sent) :</strong> Indique pour quelle vague de tri le colis a &eacute;t&eacute; induct&eacute; (par ex., <span style="color: #ccff00;">CYCLE_1</span>, <span style="color: #ccff00;">RTS</span>, <span style="color: #ccff00;">SWA</span>).
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">
              <strong style="color: #ffffff;">Emplacement de rangement (Gros texte en gras) :</strong> Vous indique o&ugrave; va le colis &mdash; comme un cluster/sac ou une palette/un chariot dans une zone de tri d&eacute;di&eacute;e (<span style="color: #ccff00;">A-12.2B</span>), <span style="color: #ff6b00;">SIDELINE</span>, <span style="color: #ff6b00;">RTFC</span>, <span style="color: #ff6b00;">CRETS</span> ou <span style="color: #ff6b00;">S-1A</span>.
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">TBA et code-barres :</strong> Correspond au num&eacute;ro de suivi de l&rsquo;&eacute;tiquette d&rsquo;exp&eacute;dition. Si le TBA de l&rsquo;&eacute;tiquette SAL ne correspond pas &agrave; l&rsquo;&eacute;tiquette SLAM (&eacute;tiquette d&rsquo;exp&eacute;dition), <strong style="color: #ff6b00;">il s&rsquo;agit d&rsquo;une erreur d&rsquo;&eacute;tiquetage ou d&rsquo;une erreur syst&egrave;me</strong> et vous devez le r&eacute;inducter ou le v&eacute;rifier dans Problem Solve.
            </div>
          </div>
        </div>
      </details>

      <!-- 2. Why We Re-Induct & What Happens (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Pourquoi nous r&eacute;inductons et ce qui se passe</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 12px;">
            La r&eacute;induction met &agrave; jour le statut virtuel du colis dans le syst&egrave;me de la station et imprime une nouvelle &eacute;tiquette SAL refl&eacute;tant son acheminement <strong>actuel</strong>.
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>Annul&eacute; / Expir&eacute; en transit :</strong> La r&eacute;induction imprime une &eacute;tiquette <span style="color: #ff6b00; font-weight: bold;">Fc Ret, OBFC</span> ou <span style="color: #ff6b00; font-weight: bold;">RTFC</span> afin qu&rsquo;il soit renvoy&eacute; au FC au lieu de rester dans un cluster.</div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>Retard&eacute; / Report&eacute; au cycle suivant :</strong> La r&eacute;induction attribue un emplacement de rangement valide (ou <span style="color: #ccff00; font-weight: bold;">FWD CYCLE ou code d&rsquo;itin&eacute;raire Flex</span>) pour le prochain tri (ou crash).</div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">&bull; <strong>Recouvrez l&rsquo;ancienne &eacute;tiquette :</strong> Recouvrez toujours l&rsquo;ancienne &eacute;tiquette avec la nouvelle lors de l&rsquo;induction, afin que la personne suivante ne soit pas d&eacute;rout&eacute;e par un colis affichant plusieurs emplacements ou statuts, et que rien ne finisse au mauvais endroit par erreur.</div>
          </div>
        </div>
      </details>

      <!-- 2B: DELAY, RECEIVE, INDUCT ORDER -->
      <details class="ps-sub">
        <summary class="ps-sum">
          <span>3. Delay, Receive, Induct - Pourquoi l&rsquo;ordre compte <span style="display: block; font-size: 0.78rem; font-weight: 500; font-style: italic; color: #aaaaaa; margin-top: 2px;">celle-ci est pour Tim</span></span>
        </summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0;">
            Ces fonctions de scan ne sont pas de simples cases &agrave; cocher&mdash;chacune modifie activement le statut du colis dans le syst&egrave;me, impacte les indicateurs de la station, change la fa&ccedil;on dont le colis r&eacute;agit aux scans suivants et met &agrave; jour les informations de suivi c&ocirc;t&eacute; client.
          </p>
          <p style="margin: 0 0 14px 0;">
            Comme chaque scan &eacute;crase le pr&eacute;c&eacute;dent ou s&rsquo;appuie dessus, la s&eacute;quence que vous utilisez d&eacute;termine si un colis passe proprement au tri suivant ou reste coinc&eacute; dans un purgatoire virtuel.
          </p>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">Ce que fait r&eacute;ellement chaque scan</div>
          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 6px;">
              <strong>Delay :</strong> Efface le verrouillage de cycle actif d&rsquo;un shift pr&eacute;c&eacute;dent ou d&rsquo;une tourn&eacute;e &eacute;chou&eacute;e, repousse la date de livraison pr&eacute;vue (EDD) et informe le client que son colis est retard&eacute;. <em>(Remarque : cela d&eacute;clenche &eacute;galement un impact sur les m&eacute;triques de dwell/retard de la station).</em>
            </li>
            <li style="margin-bottom: 6px;">
              <strong>Receive :</strong> Enregistre officiellement le colis physique dans l&rsquo;inventaire de notre b&acirc;timent (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code>), &eacute;tablissant la garde sur site et mettant &agrave; jour le suivi client pour indiquer qu&rsquo;il est arriv&eacute; au centre de livraison.
            </li>
            <li>
              <strong>Induct :</strong> Affecte le colis &agrave; un cycle de livraison pr&eacute;cis et g&eacute;n&egrave;re une &eacute;tiquette de routage (SAL) depuis l&rsquo;Avery afin qu&rsquo;il puisse &ecirc;tre rang&eacute; (stowed).
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">Pourquoi l&rsquo;ordre compte (et pourquoi <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> trompe les gens)</div>
          <p style="margin: 0 0 10px 0;">
            Lorsque vous faites l&rsquo;induct au RTS avec <strong><code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code></strong>, le syst&egrave;me est sp&eacute;cifiquement con&ccedil;u pour pousser le fret restant ou retourn&eacute; vers le cycle sortant du lendemain (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code>). Comme <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> force agressivement une affectation de cycle <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> sur presque tout ce que vous scannez, il masque souvent les mauvaises s&eacute;quences de scan&mdash;donnant <em>l&rsquo;impression</em> que l&rsquo;ordre n&rsquo;a pas d&rsquo;importance.
          </p>
          <p style="margin: 0 0 8px 0;">Voici ce qui se passe r&eacute;ellement en coulisses lorsque vous changez l&rsquo;ordre :</p>

          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 8px;">
              <strong>Delay &rarr; Receive &rarr; Induct (La r&eacute;initialisation propre) :</strong>
              Faire Delay en premier efface le verrouillage de cycle &eacute;chou&eacute; de la veille. Faire Receive ensuite &eacute;tablit proprement la garde <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code> pour le nouveau shift. Faire Induct en dernier l&rsquo;affecte &agrave; <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> sur une base saine. <em>(Si le colis est d&eacute;j&agrave; enregistr&eacute; virtuellement dans notre b&acirc;timent depuis le shift de nuit, vous pouvez souvent passer directement de <strong>Delay &rarr; Induct</strong>).</em>
            </li>
            <li style="margin-bottom: 8px;">
              <strong>Receive &rarr; Delay &rarr; Induct (Le pi&egrave;ge &agrave; l&rsquo;envers) :</strong>
              Faire Receive en premier enregistre le colis comme actif &agrave; la station, et scanner Delay juste apr&egrave;s indique au syst&egrave;me que le colis est arriv&eacute; <em>puis</em> a &eacute;t&eacute; retard&eacute;&mdash;cr&eacute;ant des &eacute;v&eacute;nements de suivi en double et des p&eacute;nalit&eacute;s inutiles sur les indicateurs. Bien que <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> sorte quand m&ecirc;me de force une &eacute;tiquette <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> de l&rsquo;Avery ensuite, le faire &agrave; l&rsquo;envers laisse fr&eacute;quemment intactes d&rsquo;anciennes liaisons de tourn&eacute;e ou des blocages virtuels. <strong style="color: #ffffff;">L&rsquo;&eacute;tiquette s&rsquo;imprime, alors vous pensez que &ccedil;a a march&eacute;&mdash;jusqu&rsquo;&agrave; ce que le shift de nuit essaie de le ranger (stow) et tombe sur une erreur <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Cycle</code>, <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Hold</code> ou <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Container</code>.</strong>
            </li>
            <li>
              <strong>Faire Delay avant de faire Receive sur du fret non manifest&eacute; :</strong>
              Si un colis provient d&rsquo;une remorque non encore r&eacute;ceptionn&eacute;e (un-received) ou n&rsquo;a pas &eacute;t&eacute; correctement pass&eacute; au debrief par un chauffeur, notre b&acirc;timent n&rsquo;en a pas encore la garde virtuelle. Essayer de lui appliquer Delay avant Receive &eacute;choue compl&egrave;tement ou cr&eacute;e un retard &laquo; fant&ocirc;me &raquo; sur un colis que le syst&egrave;me ne reconna&icirc;t pas comme pr&eacute;sent sur site.
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 8px;">R&eacute;f&eacute;rence rapide : Sc&eacute;narios RTS courants</div>
          <div style="overflow-x: auto; margin-bottom: 14px; border: 1px solid #2e2e2e; border-radius: 6px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem; text-align: left;">
              <thead>
                <tr style="background: #1c1c1c; color: #ccff00; border-bottom: 1px solid #333333;">
                  <th style="padding: 8px 10px;">Sc&eacute;nario</th>
                  <th style="padding: 8px 10px;">Bon ordre de scan</th>
                  <th style="padding: 8px 10px;">Pourquoi &ccedil;a fonctionne</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Reste du shift de nuit</strong><br>
                    <small style="color: #999999;"><em>(N&rsquo;est jamais parti sur la route)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Ajouter Receive si Induct le rejette)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">Efface le verrouillage du cycle de nuit et r&eacute;affecte imm&eacute;diatement &agrave; <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code>.</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Retour chauffeur / Nouvelle tentative</strong><br>
                    <small style="color: #999999;"><em>(Ramen&eacute; apr&egrave;s &eacute;chec de livraison)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ffffff;">Delay &rarr; Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;">Efface le statut &eacute;chou&eacute; de tourn&eacute;e/cycle, r&eacute;tablit la garde <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">At Station</code> et affecte &agrave; <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code>.</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Arriv&eacute;e non manifest&eacute;e / Missort</strong><br>
                    <small style="color: #999999;"><em>(D&rsquo;une remorque pas encore r&eacute;ceptionn&eacute;e)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Delay uniquement si verrouill&eacute; par cycle)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">&Eacute;tablit d&rsquo;abord la garde sur site afin que le syst&egrave;me sache que le colis est physiquement dans le b&acirc;timent.</td>
                </tr>
                <tr style="background: rgba(255, 107, 0, 0.12);">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ff6b00;">Mauvais ordre (un exemple)</strong><br>
                    <small style="color: #bbbbbb;"><em>(Scan dans le d&eacute;sordre)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Receive &rarr; Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">&Agrave; &eacute;viter :</strong> Imprime un autocollant <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">FWD</code> depuis l&rsquo;Avery, mais risque des &eacute;v&eacute;nements de suivi en double, des p&eacute;nalit&eacute;s sur les indicateurs et des erreurs de stow au shift de nuit.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; border-left: 4px solid #ccff00; padding: 10px 12px; border-radius: 6px; color: #ffffff;">
            <p style="margin: 0;">
              <strong style="color: #ccff00;">En r&eacute;sum&eacute; :</strong> Ce n&rsquo;est pas parce que <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> vous permet de sortir de force une &eacute;tiquette <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> de l&rsquo;Avery que le statut virtuel est r&eacute;par&eacute;. Scannez dans le bon ordre pour que le syst&egrave;me se mette &agrave; jour proprement&mdash;sinon, vous ne faites que refiler un colis cass&eacute; au shift de nuit.
            </p>
          </div>
        </div>
      </details>

      <!-- 4. Problem Solve Labels Guide (All 10 Label Cards - Exact Original Text & Images) -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Guide des &eacute;tiquettes Problem Solve (Photos et significations)</summary>
        <div class="ps-body" style="font-size: 0.88rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 14px;">

          <!-- Card 1: Trk ID -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">Celle qui N&rsquo;EST PAS Problem Solve.</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>L&rsquo;Avery n&rsquo;a pas pu identifier ce qu&rsquo;il a scann&eacute; (autre chose sur le colis ou une &eacute;tiquette masqu&eacute;e/sale).</li>
                  <li>Il n&rsquo;y a rien &agrave; r&eacute;parer. Cela signifie &laquo; v&eacute;rifiez ce que vous venez de scanner et r&eacute;essayez &raquo;.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 2: AMZL -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Il n&rsquo;y a pas qu&rsquo;<em>une seule</em> signification pour AMZL.</div>
                <p style="margin: 0 0 6px 0;">Cette &eacute;tiquette s&rsquo;imprime lorsqu&rsquo;un colis se trouve entre deux statuts, doit &ecirc;tre r&eacute;ceptionn&eacute; &agrave; nouveau apr&egrave;s une mise &agrave; jour de statut ou ne peut pas &ecirc;tre induct&eacute; pour diverses raisons.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>La plupart du temps, <em>r&eacute;ceptionner et r&eacute;inducter</em> remettra le colis sur les rails. Mais les &eacute;crans Receive et Problem Solve peuvent tous deux donner plus de d&eacute;tails sur le probl&egrave;me exact.</li>
                  <li>Parfois rien ne fonctionne et il faut simplement lui laisser le temps de se mettre &agrave; jour et r&eacute;essayer plus tard, ou attendre le cycle suivant et voir ce qu&rsquo;il fait (d&eacute;p&ocirc;ts HUB, statut Dropped, etc.).</li>
                  <li>Voir cette &eacute;tiquette ne signifie pas automatiquement que le colis est annul&eacute; ; en fait, c&rsquo;est rarement le cas.</li>
                  <li>Un mythe r&eacute;pandu pr&eacute;tend que ces &eacute;tiquettes sont difficiles ou impossibles &agrave; r&eacute;parer, ou ne peuvent &ecirc;tre trait&eacute;es que par quelqu&rsquo;un ayant un acc&egrave;s sup&eacute;rieur. C&rsquo;est faux et &ccedil;a ne l&rsquo;a jamais &eacute;t&eacute;. C&rsquo;&eacute;tait un malentendu lors d&rsquo;une journ&eacute;e tr&egrave;s charg&eacute;e il y a longtemps que des &laquo; experts &raquo; paresseux et/ou ignorants ont d&eacute;form&eacute; en excuse depuis.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 3: Cycle -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_cycle.jpg" alt="Cycle Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">Le colis n&rsquo;est pas reconnu comme faisant partie de ce cycle.</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Il a manqu&eacute; son cr&eacute;neau de d&eacute;part lors de l&rsquo;&eacute;quipe pr&eacute;c&eacute;dente, n&rsquo;a jamais &eacute;t&eacute; r&eacute;ceptionn&eacute; depuis la remorque &agrave; son arriv&eacute;e dans le b&acirc;timent, ou une erreur syst&egrave;me l&rsquo;a sorti de son parcours.</li>
                  <li>La plupart du temps, <em>le colis a simplement besoin d&rsquo;&ecirc;tre r&eacute;ceptionn&eacute;</em> &ndash; mais faites d&eacute;filer vers le bas sur les &eacute;crans Receive et Problem Solve pour plus d&rsquo;infos si vous devez approfondir le d&eacute;pannage.</li>
                  <li>Parfois, il ne r&eacute;pondra que pendant une certaine &eacute;quipe (comme pendant UTR lorsque Cycle 1 est ouvert).</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 4: Sidelines -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_sideline.jpg" alt="Sideline Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 2px;">Sidelines</div>
                <div style="font-style: italic; color: #ccff00; margin-bottom: 4px;">Programm&eacute; ou retard&eacute; par le syst&egrave;me pour une date pr&eacute;cise.</div>
                <p style="margin: 0 0 6px 0;">Rangez-le dans les Go Carts bleus sur le c&ocirc;t&eacute; ext&eacute;rieur de Problem Solve.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Les emplacements de rangement (1A, 1B, 1C, 1D) correspondent aux dates de livraison.</li>
                  <li>Scannez le colis et faites d&eacute;filer vers le bas pour voir la date.
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Avant la date, il n&rsquo;y a rien &agrave; r&eacute;parer. Il suffit de le ranger pour qu&rsquo;il soit pris en compte.</li>
                      <li>Le jour de la date, il doit &ecirc;tre induct&eacute; et int&eacute;gr&eacute; au tri.</li>
                      <li>Si la date est pass&eacute;e, le colis fera toutes sortes de choses bizarres (Cycle, bloqu&eacute; en purgatory, pris dans une boucle, etc.) &ndash; il peut &ecirc;tre tr&egrave;s difficile &agrave; r&eacute;parer.</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 5: HOLD -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_hold.jpg" alt="HOLD Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Temporairement d&eacute;tourn&eacute; du tri</div>
                <p style="margin: 0 0 6px 0;">Il y a une anomalie ou un probl&egrave;me en arri&egrave;re-plan.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Comme pour les Sidelines, les infos du colis afficheront une date pr&eacute;vue de d&eacute;part.</li>
                  <li>Contrairement aux Sidelines, cette date peut changer et le colis risque d&rsquo;&ecirc;tre annul&eacute; ou de redevenir actif soudainement ; il faut donc le mettre de c&ocirc;t&eacute; et le v&eacute;rifier p&eacute;riodiquement jusqu&rsquo;&agrave; ce qu&rsquo;il arrive &agrave; bon port.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 6: RTFC (Returns) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_fc_ret.jpg" alt="FC Ret Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RTFC (Returns)</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Sous les emplacements d&rsquo;induction de Cycle 1, l&rsquo;Avery imprime un message g&eacute;n&eacute;ral &laquo; FC Return &raquo;</li>
                  <li>Sous l&rsquo;emplacement d&rsquo;induction RTS URL1, la palette r&eacute;elle est sp&eacute;cifi&eacute;e</li>
                  <li>Quoi qu&rsquo;il en soit, ces &eacute;tiquettes signifient qu&rsquo;un colis annul&eacute; ou endommag&eacute; retourne au FC</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 7: SWA & Missorts -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_ds.jpg" alt="DS Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_3pid.jpg" alt="3P ID Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">SWA et Missorts</div>
                <p style="margin: 0 0 6px 0;">Lorsqu&rsquo;ils sont d&eacute;pos&eacute;s par un chauffeur, ils doivent &ecirc;tre induct&eacute;s sous <strong style="color: #ccff00;">URL1</strong> comme tout le reste. S&rsquo;ils sont d&eacute;j&agrave; dans Problem Solve depuis le tri pr&eacute;c&eacute;dent, ce n&rsquo;est pas n&eacute;cessaire.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                  <li>Lorsque vous scannez le colis, s&rsquo;il n&rsquo;a pas d&eacute;j&agrave; &eacute;t&eacute; replanifi&eacute;, vous serez invit&eacute; &agrave; le replanifier. Cliquez dessus et imprimez l&rsquo;&eacute;tiquette si cela vous est demand&eacute;. Couvrez l&rsquo;ancienne &eacute;tiquette avec la nouvelle.
                    <ul style="margin: 4px 0 0 0; padding-left: 18px;">
                      <li>S&rsquo;il ne demande pas d&rsquo;imprimer une &eacute;tiquette, alors il est bon tel quel.</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">DS = Different Station
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Le colis est arriv&eacute; au mauvais site par erreur (Missort) ou est achemin&eacute; via notre site vers un site capable de le traiter (SWA).</li>
                      <li>La plupart d&rsquo;entre eux sont rang&eacute;s en SWA (S-1A, etc.), mais certains auront des emplacements Missort (SC-REPLAN, etc.).</li>
                      <li>Parfois, le volume d&rsquo;autres stations est pris pour une autre raison et maintenu s&eacute;par&eacute; de ces processus (Volume Transfer ou autres plans communiqu&eacute;s par l&rsquo;encadrement).</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">3P ID = &laquo; Third Party &raquo;
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Amazon n&rsquo;est pas le transporteur (c&rsquo;est UPS, DHL, USPS, etc. &ndash; m&ecirc;me s&rsquo;il n&rsquo;est pas induct&eacute;, cela se voit sur l&rsquo;&eacute;tiquette d&rsquo;exp&eacute;dition) ou c&rsquo;est une entreprise externe utilisant la livraison Amazon (SWA).</li>
                      <li>Ceux-ci sont rang&eacute;s en SWA (S-1A, etc.) ou Missorts (SC-REPLAN, etc.).</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">La station et/ou le transporteur peuvent changer lorsque le colis est replanifi&eacute;.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 8: RELABEL (also Addr) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_relabel.jpg" alt="RELABEL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">RELABEL (aussi Addr)</div>
                <p style="margin: 0 0 6px 0;">Les informations de l&rsquo;&eacute;tiquette d&rsquo;exp&eacute;dition ont chang&eacute; pendant que le colis &eacute;tait d&eacute;j&agrave; en transit.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Lorsque vous scannez le colis avec l&rsquo;appareil, une invite s&rsquo;affiche pour imprimer une nouvelle &eacute;tiquette avec les informations mises &agrave; jour.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 9: Duplicate Package -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_dupe.jpg" alt="DUPE Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Colis en double</div>
                <p style="margin: 0 0 6px 0;">Il y a deux colis identiques ; l&rsquo;un a &eacute;t&eacute; livr&eacute; et <em>celui-ci</em> doit retourner au FC.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Il peut s&rsquo;agir d&rsquo;une erreur c&ocirc;t&eacute; vendeur ou syst&egrave;me du FC, d&rsquo;un colis marqu&eacute; comme manquant ou expir&eacute; puis retrouv&eacute; apr&egrave;s l&rsquo;exp&eacute;dition du remplacement, ou d&rsquo;un dommage mal trait&eacute; (exemple courant : marquer certains articles r&eacute;cup&eacute;rables comme endommag&eacute;s puis les exp&eacute;dier quand m&ecirc;me avec le reste du contenu, et voici le remplacement inutile intercept&eacute; en transit).</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 10: C-Plan -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">&laquo; Container Plan &raquo;</div>
                <p style="margin: 0 0 6px 0;">Le colis n&rsquo;a pas &eacute;t&eacute; affect&eacute; &agrave; un contenant lors de l&rsquo;acheminement initial, de sorte que le syst&egrave;me automatis&eacute; ne le reconna&icirc;t pas ou ne peut pas lui attribuer un emplacement de rangement ou un itin&eacute;raire.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Recevoir et r&eacute;inducter fait g&eacute;n&eacute;ralement sortir le colis de cet &eacute;tat.</li>
                  <li>En RTS, ils deviennent g&eacute;n&eacute;ralement RTFC.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </details>

    </div>
  </details>
</div>`,

ht: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🏷️ ETIK&Egrave;T SAL AK ROUTAJ EKSPLIKE</summary>
    <div class="ps-body">

      <!-- 1. What Is a SAL Label & How to Read It (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Ki sa yon etik&egrave;t SAL ye ak kijan pou li l</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin-top: 0;">Yon <strong style="color: #ccff00;">SAL (Sort Assist Label)</strong> se ti etik&egrave;t rektangil&egrave; zam Avery a enprime. Li montre kote pak&egrave; a dwe ale nan bilding lan (pozisyon sak la - kl&ograve;sta, ale, etaj&egrave;), TBA a (nimewo swivi ki sou etik&egrave;t SLAM lan), ak Driver Aid Number (ede chof&egrave; yo &ograve;ganize pak&egrave; yo selon l&ograve;d ar&egrave; yo). Oswa li montre ki estati routaj li genyen kounye a (k&ograve;d sik ak wout tankou FWD CYCLE, OBFC, RTFC, AMZL, C-PLAN, DS, elatriye).</p>
          <div class="ps-img-box">
            <img src="https://res.cloudinary.com/melthesql/image/upload/v1795275149/sal_label_annotated.jpg" alt="Annotated SAL Label" />
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">K&ograve;d Sik / Klasifikasyon (Anwo, si l la) :</strong> Endike pou ki vag klasifikasyon yo te endiksyone pak&egrave; a (pa egzanp, <span style="color: #ccff00;">CYCLE_1</span>, <span style="color: #ccff00;">RTS</span>, <span style="color: #ccff00;">SWA</span>).
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">
              <strong style="color: #ffffff;">Kote pou Mete l (Gwo T&egrave;ks Gra) :</strong> Di w kote pak&egrave; a prale&mdash;tankou yon kl&ograve;sta/sak oswa yon pal&egrave;t/charyo nan yon z&ograve;n klasifikasyon espesyal (<span style="color: #ccff00;">A-12.2B</span>), <span style="color: #ff6b00;">SIDELINE</span>, <span style="color: #ff6b00;">RTFC</span>, <span style="color: #ff6b00;">CRETS</span>, oswa <span style="color: #ff6b00;">S-1A</span>.
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">TBA &amp; K&ograve;d-ba :</strong> Koresponn ak nimewo swivi ki sou etik&egrave;t ekspedisyon an. Si TBA etik&egrave;t SAL la pa koresponn ak etik&egrave;t SLAM lan (etik&egrave;t ekspedisyon an), <strong style="color: #ff6b00;">se yon move etik&egrave;t oswa yon kalite er&egrave; sist&egrave;m</strong> epi ou bezwen re-endiksyone l oswa tcheke l nan Problem Solve.
            </div>
          </div>
        </div>
      </details>

      <!-- 2. Why We Re-Induct & What Happens (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Poukisa nou re-endiksyone ak sa k rive</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 12px;">
            Re-endiksyone mete estati vity&egrave;l pak&egrave; a ajou nan sist&egrave;m estasyon an epi enprime yon nouvo etik&egrave;t SAL ki reflete routaj <strong>akty&egrave;l</strong> li.
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>Anile / Ekspire an Transp&ograve; :</strong> Re-endiksyone enprime yon etik&egrave;t <span style="color: #ff6b00; font-weight: bold;">Fc Ret, OBFC</span> oswa <span style="color: #ff6b00; font-weight: bold;">RTFC</span> pou l ka retounen nan FC a olye l rete nan yon kl&ograve;sta.</div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>Retade / Pase nan Pwochen Sik la :</strong> Re-endiksyone bay yon kote valid pou mete l (oswa <span style="color: #ccff00; font-weight: bold;">FWD CYCLE oswa K&ograve;d Wout Flex</span>) pou pwochen klasifikasyon an (oswa crash).</div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">&bull; <strong>Kouvri Ansyen Etik&egrave;t la :</strong> Toujou kouvri ansyen etik&egrave;t la ak nouvo a l&egrave; w ap endiksyone, pou pwochen moun nan pa konfonn ak yon pak&egrave; ki gen plizy&egrave; kote oswa estati sou li, epi pou anyen pa fini nan move kote pa er&egrave;.</div>
          </div>
        </div>
      </details>

      <!-- 2B: DELAY, RECEIVE, INDUCT ORDER -->
      <details class="ps-sub">
        <summary class="ps-sum">
          <span>3. Delay, Receive, Induct - Poukisa l&ograve;d la enp&ograve;tan <span style="display: block; font-size: 0.78rem; font-weight: 500; font-style: italic; color: #aaaaaa; margin-top: 2px;">sa a se pou Tim</span></span>
        </summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0;">
            Fonksyon eskan&egrave; sa yo pa s&egrave;lman bagay sou yon lis verifikasyon&mdash;chak youn chanje estati pak&egrave; a aktivman nan sist&egrave;m nan, afekte metrik estasyon an, chanje fason pak&egrave; a reyaji ak eskan&egrave; ki vin apre yo, epi mete ajou enf&ograve;masyon swivi b&ograve; kote kliyan an.
          </p>
          <p style="margin: 0 0 14px 0;">
            Paske chak eskan&egrave; efase oswa bati sou d&egrave;nye a, sekans ou itilize a det&egrave;mine si yon pak&egrave; pase pw&ograve;p nan pwochen triyaj la oswa si l rete bloke nan yon pigatwa vity&egrave;l.
          </p>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">Sa chak eskan&egrave; f&egrave; toutbon</div>
          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 6px;">
              <strong>Delay:</strong> Netwaye blokaj sik aktif ki soti nan yon chift anvan oswa yon wout ki echwe, pouse Dat Livrezon Prevwa a (EDD) pi devan, epi av&egrave;ti kliyan an ke pak&egrave; li an reta. <em>(N&ograve;t: Sa a deklanche tou yon enpak sou metrik dwell/reta estasyon an).</em>
            </li>
            <li style="margin-bottom: 6px;">
              <strong>Receive:</strong> Anrejistre pak&egrave; fizik la f&ograve;m&egrave;lman nan envant&egrave; bilding nou an (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code>), etabli responsabilite sit la epi mete ajou swivi kliyan an pou montre li rive nan sant livrezon an.
            </li>
            <li>
              <strong>Induct:</strong> Asiyen pak&egrave; a nan yon sik livrezon espesifik epi jenere yon etik&egrave;t woutaj (SAL) soti nan Avery a pou yo ka plase l (stowed).
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">Poukisa l&ograve;d la enp&ograve;tan (Epi poukisa <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> twonpe moun)</div>
          <p style="margin: 0 0 10px 0;">
            L&egrave; w ap f&egrave; induct nan RTS av&egrave;k <strong><code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code></strong>, sist&egrave;m nan f&egrave;t espesyalman pou pouse machandiz ki rete oswa ki retounen nan sik livrezon jou kap vini an (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code>). Paske <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> f&ograve;se yon asiyasyon sik <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> av&egrave;k f&ograve;s sou prèske nenp&ograve;t sa ou eskane, li souvan kache move sekans eskan&egrave;&mdash;sa ki f&egrave; li <em>sanble</em> l&ograve;d la pa enp&ograve;tan.
          </p>
          <p style="margin: 0 0 8px 0;">Men sa k ap pase toutbon d&egrave;y&egrave; s&egrave;n nan l&egrave; ou chanje l&ograve;d la:</p>

          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 8px;">
              <strong>Delay &rarr; Receive &rarr; Induct (Reset pw&ograve;p la):</strong>
              F&egrave; Delay anvan netwaye blokaj sik ki te echwe y&egrave; a. F&egrave; Receive apre sa etabli pw&ograve;pman responsabilite <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code> pou nouvo chift la. F&egrave; Induct d&egrave;nye asiyen li nan <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> sou yon paj n&egrave;f. <em>(Si pak&egrave; a deja anrejistre vity&egrave;lman nan bilding nou an depi chift lannwit lan, ou ka souvan ale dir&egrave;kteman soti nan <strong>Delay &rarr; Induct</strong>).</em>
            </li>
            <li style="margin-bottom: 8px;">
              <strong>Receive &rarr; Delay &rarr; Induct (Py&egrave;j lanv&egrave; a):</strong>
              F&egrave; Receive anvan anrejistre pak&egrave; a k&ograve;m aktif nan estasyon an, epi eskane Delay touswit apre di sist&egrave;m nan pak&egrave; a rive <em>epi apre sa</em> li pran reta&mdash;sa ki kreye ev&egrave;nman swivi an doub ak enpak metrik ki pa neses&egrave;. Menm si <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> ap toujou f&ograve;se yon etik&egrave;t <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> soti nan Avery a apre sa, f&egrave; l lanv&egrave; souvan kite ansyen lyen wout oswa blokaj vity&egrave;l entak. <strong style="color: #ffffff;">Etik&egrave;t la enprime, donk ou panse li mache&mdash;jiskaske chift lannwit lan eseye plase l (stow) epi li frape ak yon er&egrave; <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Cycle</code>, <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Hold</code>, oswa <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Container</code>.</strong>
            </li>
            <li>
              <strong>F&egrave; Delay anvan f&egrave; Receive sou machandiz ki pa sou manif&egrave;s:</strong>
              Si yon pak&egrave; desann soti nan yon trel&egrave; ki poko resevwa oswa yon chof&egrave; pa t byen pase l nan debrief, bilding nou an poko gen responsabilite vity&egrave;l sou li. Eseye f&egrave; Delay sou li anvan ou f&egrave; Receive swa echwe n&egrave;t oswa kreye yon reta &ldquo;fant&ograve;m&rdquo; sou yon pak&egrave; sist&egrave;m nan pa rekon&egrave;t k&ograve;m prezan sou sit la.
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 8px;">Referans rapid: Senaryo RTS komen</div>
          <div style="overflow-x: auto; margin-bottom: 14px; border: 1px solid #2e2e2e; border-radius: 6px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem; text-align: left;">
              <thead>
                <tr style="background: #1c1c1c; color: #ccff00; border-bottom: 1px solid #333333;">
                  <th style="padding: 8px 10px;">Senaryo</th>
                  <th style="padding: 8px 10px;">Bon l&ograve;d eskan&egrave;</th>
                  <th style="padding: 8px 10px;">Poukisa li mache</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">R&egrave;s ki soti nan chift lannwit lan</strong><br>
                    <small style="color: #999999;"><em>(Pa janm soti sou wout la)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Ajoute Receive si Induct rejte l)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">Netwaye blokaj sik lannwit lan epi reasiyen l touswit nan <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code>.</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Retou chof&egrave; / Re-eseye</strong><br>
                    <small style="color: #999999;"><em>(Pote tounen apre livrezon ki echwe)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ffffff;">Delay &rarr; Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;">Netwaye estati wout/sik ki echwe a, retabli responsabilite <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">At Station</code>, epi asiyen nan <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code>.</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Arive ki pa sou manif&egrave;s / Missort</strong><br>
                    <small style="color: #999999;"><em>(Soti nan yon trel&egrave; ki poko resevwa)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Delay s&egrave;lman si l bloke pa sik)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">Etabli responsabilite sit la anvan pou sist&egrave;m nan konnen pak&egrave; a fizikman nan bilding nan.</td>
                </tr>
                <tr style="background: rgba(255, 107, 0, 0.12);">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ff6b00;">Move l&ograve;d (yon egzanp)</strong><br>
                    <small style="color: #bbbbbb;"><em>(Eskane nan move l&ograve;d)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Receive &rarr; Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Evite:</strong> Enprime yon etik&egrave;t <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">FWD</code> soti nan Avery a, men li riske ev&egrave;nman swivi an doub, enpak metrik, ak er&egrave; stow nan chift lannwit lan.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; border-left: 4px solid #ccff00; padding: 10px 12px; border-radius: 6px; color: #ffffff;">
            <p style="margin: 0;">
              <strong style="color: #ccff00;">An rezime:</strong> Jis paske <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> kite w f&ograve;se yon etik&egrave;t <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> soti nan Avery a pa vle di estati vity&egrave;l la ranje. Eskane nan bon l&ograve;d la pou sist&egrave;m nan mete ajou pw&ograve;pman&mdash;sinon, ou jis ap pouse yon pak&egrave; ki gen pwobl&egrave;m pi devan pou chift lannwit lan jere.
            </p>
          </div>
        </div>
      </details>

      <!-- 4. Problem Solve Labels Guide (All 10 Label Cards - Exact Original Text & Images) -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Gid Etik&egrave;t Problem Solve (Foto &amp; Siyifikasyon)</summary>
        <div class="ps-body" style="font-size: 0.88rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 14px;">

          <!-- Card 1: Trk ID -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">Sa a ki PA Problem Solve.</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Zam Avery a pa t ka idantifye sa l te eskane a (yon l&ograve;t bagay sou pak&egrave; a oswa yon etik&egrave;t ki kache/ki sal).</li>
                  <li>Pa gen anyen pou ranje. Sa vle di &ldquo;tcheke sa w sot eskane a epi eseye ank&ograve;&rdquo;.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 2: AMZL -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Pa gen <em>yon s&egrave;l</em> bagay AMZL vle di.</div>
                <p style="margin: 0 0 6px 0;">Etik&egrave;t sa a enprime l&egrave; yon pak&egrave; ant de estati, l&egrave; l bezwen resevwa ank&ograve; apr&egrave; yon mizajou estati, oswa l&egrave; l pa ka endiksyone pou plizy&egrave; rezon.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Pif&ograve; nan tan yo, <em>resevwa epi re-endiksyone</em> ap remete pak&egrave; a sou bon chemen an. Men tou de ekran Receive ak Problem Solve yo ka bay plis detay sou ki pwobl&egrave;m nan egzakteman.</li>
                  <li>Pafwa anyen pa mache, epi ou senpleman dwe ba l tan pou l mete ajou epi eseye ank&ograve; pita, oswa tann pwochen sik la epi w&egrave; sa l ap f&egrave; (dep&ocirc; HUB, estati Dropped, elatriye).</li>
                  <li>L&egrave; w w&egrave; etik&egrave;t sa a pa vle di otomatikman pak&egrave; a anile; an reyalite, sa r&egrave;d anpil.</li>
                  <li>Yon manti ki komen se ke etik&egrave;t sa yo difisil oswa enposib pou ranje, oswa se s&egrave;lman yon moun ki gen pi gwo aks&egrave; ki ka okipe yo. Sa pa vre epi li pa janm vre. Se te yon malantandi pandan yon jounen ki te chaje anpil lontan ke &ldquo;eksp&egrave;&rdquo; parese ak/oswa ki pa konn anyen def&ograve;me tounen yon eskiz depi l&egrave;.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 3: Cycle -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_cycle.jpg" alt="Cycle Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">Pak&egrave; a pa rekon&egrave;t k&ograve;m yon pati nan sik sa a.</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Li te rate l&egrave; depa li nan chanjman anvan an, yo pa janm te resevwa l soti nan trel&egrave; a l&egrave; l te f&egrave;k rive nan bilding lan, oswa te gen yon er&egrave; sist&egrave;m ki te mete l dey&ograve; nan chemen li.</li>
                  <li>Pif&ograve; nan tan yo, <em>pak&egrave; a s&egrave;lman bezwen resevwa</em> &ndash; men desann sou ekran Receive ak Problem Solve yo pou plis enf&ograve;masyon si w bezwen depanaje plis.</li>
                  <li>Pafwa li ap reponn s&egrave;lman pandan yon s&egrave;ten chanjman (tankou pandan UTR l&egrave; Cycle 1 ouvri).</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 4: Sidelines -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_sideline.jpg" alt="Sideline Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 2px;">Sidelines</div>
                <div style="font-style: italic; color: #ccff00; margin-bottom: 4px;">Pwograme oswa retade pa sist&egrave;m nan pou yon dat espesifik.</div>
                <p style="margin: 0 0 6px 0;">Mete nan Go Carts ble yo sou kote dey&ograve; Problem Solve la.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Kote pou mete yo (1A, 1B, 1C, 1D) koresponn ak dat livrezon yo.</li>
                  <li>Skane pak&egrave; a epi desann pou w w&egrave; dat la.
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Anvan dat la, pa gen anyen pou ranje. Li s&egrave;lman bezwen mete an plas pou l konte.</li>
                      <li>Nan dat la, li bezwen endiksyone epi entegre nan klasifikasyon an.</li>
                      <li>Si dat la pase, pak&egrave; a ap f&egrave; tout kalite bagay dw&ograve;l (Cycle, bloke nan purgatory, prizon nan yon bouk, elatriye) &ndash; li ka tr&egrave; difisil pou ranje.</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 5: HOLD -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_hold.jpg" alt="HOLD Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Detounen tanpor&egrave;man nan klasifikasyon</div>
                <p style="margin: 0 0 6px 0;">Gen k&egrave;k diskrepans oswa pwobl&egrave;m k ap pase an kach&egrave;t.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Menm jan ak Sidelines, enf&ograve;masyon pak&egrave; a ap montre yon dat yo prevwa l ap soti.</li>
                  <li>Kontr&egrave;man ak Sidelines, dat sa a ka chanje, epi pak&egrave; a gen chans anile oswa vin aktif ank&ograve; bridsoukou, donk li bezwen mete sou kote epi tcheke detanzantan jiskaske l rive kote l dwe ale.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 6: RTFC (Returns) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_fc_ret.jpg" alt="FC Ret Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RTFC (Returns)</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Anba kote endiksyon Cycle 1 yo, zam Avery a enprime yon mesaj jeneral &ldquo;FC Return&rdquo;</li>
                  <li>Anba kote endiksyon RTS URL1 lan, yo presize pal&egrave;t rey&egrave;l la</li>
                  <li>Nan tou de ka, etik&egrave;t sa yo vle di yon pak&egrave; ki anile oswa ki domaje ap retounen nan FC a</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 7: SWA & Missorts -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_ds.jpg" alt="DS Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_3pid.jpg" alt="3P ID Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">SWA &amp; Missorts</div>
                <p style="margin: 0 0 6px 0;">L&egrave; yon chof&egrave; depoze yo, yo bezwen endiksyone anba <strong style="color: #ccff00;">URL1</strong> menm jan ak nenp&ograve;t l&ograve;t bagay. Si yo deja nan Problem Solve depi klasifikasyon anvan an, sa pa neses&egrave;.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                  <li>L&egrave; ou eskane pak&egrave; a, si l poko replanifye, y ap mande w pou w replanifye l. Klike sou sa epi enprime etik&egrave;t la si l mande w sa. Kouvri ansyen etik&egrave;t la ak nouvo a.
                    <ul style="margin: 4px 0 0 0; padding-left: 18px;">
                      <li>Si l pa mande pou enprime yon etik&egrave;t, al&ograve; li bon jan l ye a.</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">DS = Different Station
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Pak&egrave; a te rive nan move sit la pa er&egrave; (Missort) oswa y ap achemine l atrav&egrave; sit nou an ale nan yon sit ki ka trete l (SWA).</li>
                      <li>Pif&ograve; nan sa yo mete nan SWA (S-1A, elatriye), men k&egrave;k ap gen kote Missort (SC-REPLAN, elatriye).</li>
                      <li>Pafwa yo pran volim l&ograve;t estasyon pou yon l&ograve;t rezon epi yo kenbe l separe de pwosesis sa yo (Volume Transfer oswa l&ograve;t plan lid&egrave;chip la f&egrave; konnen).</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">3P ID = &ldquo;Third Party&rdquo;
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Amazon pa transp&ograve;t&egrave; a (se UPS, DHL, USPS, elatriye &ndash; menm si l pa endiksyone, sa kl&egrave; sou etik&egrave;t ekspedisyon an) oswa se yon biznis ekst&egrave;n k ap itilize livrezon Amazon (SWA).</li>
                      <li>Sa yo mete nan SWA (S-1A, elatriye) oswa Missorts (SC-REPLAN, elatriye).</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">Estasyon an ak/oswa transp&ograve;t&egrave; a ka chanje l&egrave; yo replanifye pak&egrave; a.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 8: RELABEL (also Addr) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_relabel.jpg" alt="RELABEL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">RELABEL (Addr tou)</div>
                <p style="margin: 0 0 6px 0;">Enf&ograve;masyon etik&egrave;t ekspedisyon an te chanje pandan pak&egrave; a te deja an transp&ograve;.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>L&egrave; ou eskane pak&egrave; a ak apar&egrave;y la, ou jwenn yon envit pou enprime yon nouvo etik&egrave;t ki gen enf&ograve;masyon ki mete ajou yo.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 9: Duplicate Package -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_dupe.jpg" alt="DUPE Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Pak&egrave; an Doub</div>
                <p style="margin: 0 0 6px 0;">Gen de pak&egrave; ki idantik; youn te livre epi <em>sa a</em> dwe retounen nan FC a.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Li ka yon er&egrave; nan sist&egrave;m vand&egrave; a / sist&egrave;m FC a, yon pak&egrave; yo te make k&ograve;m mankan oswa ki te ekspire epi yo jwenn apre ranplasman an te ekspedye, oswa yon domaj yo pa t trete k&ograve;m sa dwe (egzanp komen : make k&egrave;k atik ki sove k&ograve;m domaje epi ekspedye yo ak r&egrave;s sa ki te anndan an kanmenm, epi sa a se ranplasman initil la yo kenbe an transp&ograve;).</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 10: C-Plan -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">&ldquo;Container Plan&rdquo;</div>
                <p style="margin: 0 0 6px 0;">Pak&egrave; a pa t asiyen nan yon konten&egrave; pandan routaj inisyal la, kidonk sist&egrave;m otomatik la pa rekon&egrave;t li oswa li pa ka ba l yon kote pou mete l / yon wout.</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Resevwa epi re-endiksyone anjeneral f&egrave; pak&egrave; a soti nan estati sa a.</li>
                  <li>Nan RTS, yo tipikman vin RTFC.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </details>

    </div>
  </details>
</div>`,

hi: `
  <div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">🏷️ SAL लेबल और रूटिंग की व्याख्या</summary>
    <div class="ps-body">

      <!-- 1. What Is a SAL Label & How to Read It (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. SAL लेबल क्या है और इसे कैसे पढ़ें</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin-top: 0;"><strong style="color: #ccff00;">SAL (Sort Assist Label)</strong> वह छोटा आयताकार लेबल है जिसे Avery गन प्रिंट करती है। यह दिखाता है कि पैकेज इमारत में कहाँ जाता है (बैग पोजीशन - क्लस्टर, आइल, शेल्फ़), TBA (SLAM लेबल से ट्रैकिंग ID), और Driver Aid Number (ड्राइवरों को स्टॉप क्रम में पैकेज व्यवस्थित करने में मदद करता है)। या यह दिखाता है कि इसकी वर्तमान रूटिंग स्थिति क्या है (साइकिल और रूटिंग कोड जैसे FWD CYCLE, OBFC, RTFC, AMZL, C-PLAN, DS, आदि)।</p>
          <div class="ps-img-box">
            <img src="https://res.cloudinary.com/melthesql/image/upload/v1795275149/sal_label_annotated.jpg" alt="Annotated SAL Label" />
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">साइकिल / सॉर्ट कोड (ऊपर, यदि मौजूद हो):</strong> यह दर्शाता है कि पैकेज को किस सॉर्ट वेव के लिए इंडक्ट किया गया था (जैसे, <span style="color: #ccff00;">CYCLE_1</span>, <span style="color: #ccff00;">RTS</span>, <span style="color: #ccff00;">SWA</span>)।
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">
              <strong style="color: #ffffff;">स्टो लोकेशन (बड़ा बोल्ड टेक्स्ट):</strong> आपको बताता है कि पैकेज कहाँ जाता है&mdash;जैसे किसी क्लस्टर/बैग या समर्पित सॉर्टिंग क्षेत्र में पैलेट/कार्ट (<span style="color: #ccff00;">A-12.2B</span>), <span style="color: #ff6b00;">SIDELINE</span>, <span style="color: #ff6b00;">RTFC</span>, <span style="color: #ff6b00;">CRETS</span>, या <span style="color: #ff6b00;">S-1A</span>।
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">
              <strong style="color: #ffffff;">TBA और बारकोड:</strong> शिपिंग लेबल के ट्रैकिंग नंबर से मेल खाता है। यदि SAL लेबल का TBA, SLAM लेबल (शिपिंग लेबल) से मेल नहीं खाता है, तो <strong style="color: #ff6b00;">यह मिसलेबल या किसी तरह की सिस्टम त्रुटि है</strong> और आपको इसे री-इंडक्ट करना होगा या Problem Solve में जाँचना होगा।
            </div>
          </div>
        </div>
      </details>

      <!-- 2. Why We Re-Induct & What Happens (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">2. हम री-इंडक्ट क्यों करते हैं और क्या होता है</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 12px;">
            री-इंडक्ट करने से स्टेशन सिस्टम में पैकेज की वर्चुअल स्थिति अपडेट होती है और इसकी <strong>वर्तमान</strong> रूटिंग को दर्शाने वाला नया SAL लेबल प्रिंट होता है।
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>ट्रांज़िट में रद्द / समाप्त:</strong> री-इंडक्ट करने से <span style="color: #ff6b00; font-weight: bold;">Fc Ret, OBFC</span> या <span style="color: #ff6b00; font-weight: bold;">RTFC</span> लेबल प्रिंट होता है ताकि क्लस्टर में रहने के बजाय यह वापस FC में रूट हो जाए।</div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">&bull; <strong>विलंबित / अगले साइकिल में भेजा गया:</strong> री-इंडक्ट करने से आगामी सॉर्ट (या क्रैश) के लिए एक वैध स्टो लोकेशन (या <span style="color: #ccff00; font-weight: bold;">FWD CYCLE या Flex रूट कोड</span>) असाइन होती है।</div>
            <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">&bull; <strong>पुराने लेबल को ढकें:</strong> इंडक्ट करते समय हमेशा पुराने लेबल को नए लेबल से ढक दें, ताकि अगला व्यक्ति एक ही पैकेज पर कई लोकेशन या स्टेटस देखकर भ्रमित न हो, और गलती से कुछ भी गलत जगह न जाए।</div>
          </div>
        </div>
      </details>

      <!-- 2B: DELAY, RECEIVE, INDUCT ORDER -->
      <details class="ps-sub">
        <summary class="ps-sum">
          <span>3. Delay, Receive, Induct - क्रम क्यों मायने रखता है <span style="display: block; font-size: 0.78rem; font-weight: 500; font-style: italic; color: #aaaaaa; margin-top: 2px;">यह टिम (Tim) के लिए है</span></span>
        </summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0;">
            ये स्कैन फ़ंक्शन केवल चेकलिस्ट के आइटम नहीं हैं&mdash;प्रत्येक फ़ंक्शन सिस्टम में पैकेज के स्टेटस को सक्रिय रूप से बदलता है, स्टेशन मेट्रिक्स को प्रभावित करता है, बाद के स्कैन पर पैकेज की प्रतिक्रिया को बदलता है, और ग्राहक की ओर ट्रैकिंग जानकारी को अपडेट करता है।
          </p>
          <p style="margin: 0 0 14px 0;">
            चूंकि प्रत्येक स्कैन पिछले स्कैन को ओवरराइट करता है या उस पर आगे बढ़ता है, इसलिए आप जो क्रम (sequence) उपयोग करते हैं वही तय करता है कि पैकेज अगले सॉर्ट में आसानी से जाएगा या वर्चुअल दुविधा में फंस जाएगा।
          </p>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">प्रत्येक स्कैन वास्तव में क्या करता है</div>
          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 6px;">
              <strong>Delay:</strong> पिछली शिफ्ट या विफल रूट से सक्रिय साइकिल लॉक को साफ़ करता है, अपेक्षित डिलीवरी तिथि (EDD) को आगे बढ़ाता है, और ग्राहक को सूचित करता है कि उनका पैकेज विलंबित है। <em>(नोट: इससे स्टेशन ड्वेल/डिले मेट्रिक पर भी असर पड़ता है)।</em>
            </li>
            <li style="margin-bottom: 6px;">
              <strong>Receive:</strong> भौतिक पैकेज को औपचारिक रूप से हमारी बिल्डिंग की इन्वेंट्री (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code>) में चेक-इन करता है, साइट कस्टडी स्थापित करता है और ग्राहक ट्रैकिंग को अपडेट करके दिखाता है कि यह डिलीवरी सुविधा केंद्र पर पहुंच गया है।
            </li>
            <li>
              <strong>Induct:</strong> पैकेज को एक विशिष्ट डिलीवरी साइकिल में असाइन करता है और Avery से एक रूटिंग लेबल (SAL) जनरेट करता है ताकि इसे stow किया जा सके।
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">क्रम क्यों मायने रखता है (और <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> लोगों को कैसे भ्रमित करता है)</div>
          <p style="margin: 0 0 10px 0;">
            जब आप <strong><code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code></strong> का उपयोग करके RTS पर induct कर रहे होते हैं, तो सिस्टम विशेष रूप से बचे हुए या लौटाए गए माल को अगले दिन के फ़ॉरवर्ड साइकिल (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code>) में धकेलने के लिए बनाया गया है। चूंकि <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> आपके द्वारा स्कैन की जाने वाली लगभग हर चीज़ पर आक्रामक रूप से <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> साइकिल असाइनमेंट थोप देता है, यह अक्सर गलत स्कैन क्रम को छिपा देता है&mdash;जिससे ऐसा <em>लगता</em> है कि क्रम मायने नहीं रखता।
          </p>
          <p style="margin: 0 0 8px 0;">जब आप क्रम बदलते हैं तो पर्दे के पीछे वास्तव में क्या होता है, यह यहां दिया गया है:</p>

          <ul style="margin: 0 0 14px 18px; padding: 0;">
            <li style="margin-bottom: 8px;">
              <strong>Delay &rarr; Receive &rarr; Induct (साफ़ रीसेट):</strong>
              पहले Delay करने से कल का विफल साइकिल लॉक साफ़ हो जाता है। इसके बाद Receive करने से नई शिफ्ट के लिए <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code> कस्टडी साफ़ तौर पर स्थापित हो जाती है। अंत में Induct करने से यह एक नई शुरुआत के साथ <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> को असाइन हो जाता है। <em>(यदि पैकेज ओवरनाइट शिफ्ट से पहले ही हमारी बिल्डिंग में वर्चुअल रूप से चेक-इन है, तो आप अक्सर सीधे <strong>Delay &rarr; Induct</strong> पर जा सकते हैं)।</em>
            </li>
            <li style="margin-bottom: 8px;">
              <strong>Receive &rarr; Delay &rarr; Induct (उल्टा जाल):</strong>
              पहले पैकेज को Receive करने से वह स्टेशन पर सक्रिय रूप से चेक-इन हो जाता है, और तुरंत उसके बाद Delay स्कैन करने से सिस्टम को यह संदेश जाता है कि पैकेज पहुंचा <em>और फिर</em> विलंबित हो गया&mdash;जिससे डुप्लिकेट ट्रैकिंग इवेंट बनते हैं और मेट्रिक्स पर अनावश्यक असर पड़ता है। हालांकि <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> बाद में भी Avery से जबरदस्ती एक <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> लेबल निकाल देगा, लेकिन इसे उल्टा करने से अक्सर पुराने रूट लिंक या वर्चुअल होल्ड बरकरार रह जाते हैं। <strong style="color: #ffffff;">लेबल प्रिंट हो जाता है, इसलिए आपको लगता है कि यह काम कर गया&mdash;जब तक कि ओवरनाइट शिफ्ट इसे stow करने की कोशिश नहीं करती और उसे <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Cycle</code>, <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Hold</code>, या <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Container</code> त्रुटि का सामना नहीं करना पड़ता।</strong>
            </li>
            <li>
              <strong>अन-मैनिफ़ेस्टेड माल को Receive करने से पहले Delay करना:</strong>
              यदि कोई पैकेज ऐसे ट्रेलर से उतरा है जिसे Receive नहीं किया गया है या ड्राइवर द्वारा ठीक से डीब्रीफ नहीं किया गया है, तो हमारी बिल्डिंग के पास अभी तक उसकी वर्चुअल कस्टडी नहीं है। इसे Receive करने से पहले Delay करने का प्रयास या तो सीधे विफल हो जाता है या उस पैकेज पर &ldquo;घोस्ट&rdquo; डिले बना देता है जिसे सिस्टम ऑन-साइट मौजूद नहीं मानता।
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 8px;">त्वरित संदर्भ: सामान्य RTS परिदृश्य</div>
          <div style="overflow-x: auto; margin-bottom: 14px; border: 1px solid #2e2e2e; border-radius: 6px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem; text-align: left;">
              <thead>
                <tr style="background: #1c1c1c; color: #ccff00; border-bottom: 1px solid #333333;">
                  <th style="padding: 8px 10px;">परिदृश्य</th>
                  <th style="padding: 8px 10px;">सही स्कैन क्रम</th>
                  <th style="padding: 8px 10px;">यह क्यों काम करता है</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">ओवरनाइट शिफ्ट से बचा हुआ</strong><br>
                    <small style="color: #999999;"><em>(कभी सड़क पर डिलीवरी के लिए नहीं गया)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(यदि Induct अस्वीकार करे तो Receive जोड़ें)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">ओवरनाइट साइकिल लॉक को साफ़ करता है और तुरंत <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code> में पुनः असाइन करता है।</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">ड्राइवर रिटर्न / पुनः प्रयास</strong><br>
                    <small style="color: #999999;"><em>(विफल डिलीवरी के बाद वापस लाया गया)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ffffff;">Delay &rarr; Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;">विफल रूट/साइकिल स्टेटस को साफ़ करता है, <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">At Station</code> कस्टडी पुनः स्थापित करता है, और <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code> को असाइन करता है।</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">अन-मैनिफ़ेस्टेड / मिसॉर्ट आगमन</strong><br>
                    <small style="color: #999999;"><em>(ऐसे ट्रेलर से जिसे अभी Receive नहीं किया गया)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Delay केवल तभी जब साइकिल-लॉक हो)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">पहले साइट कस्टडी स्थापित करता है ताकि सिस्टम को पता चले कि पैकेज भौतिक रूप से बिल्डिंग में है।</td>
                </tr>
                <tr style="background: rgba(255, 107, 0, 0.12);">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ff6b00;">गलत क्रम (एक उदाहरण)</strong><br>
                    <small style="color: #bbbbbb;"><em>(गलत क्रम में स्कैन करना)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Receive &rarr; Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">बचें:</strong> Avery से <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">FWD</code> स्टिकर तो प्रिंट कर देता है, लेकिन डुप्लिकेट ट्रैकिंग इवेंट, मेट्रिक हिट और ओवरनाइट शिफ्ट में stow त्रुटियों का जोखिम पैदा करता है।</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; border-left: 4px solid #ccff00; padding: 10px 12px; border-radius: 6px; color: #ffffff;">
            <p style="margin: 0;">
              <strong style="color: #ccff00;">निष्कर्ष (The Bottom Line):</strong> केवल इसलिए कि <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> आपको Avery से जबरदस्ती <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> स्टिकर निकालने देता है, इसका मतलब यह नहीं है कि वर्चुअल स्टेटस ठीक हो गया है। सही क्रम में स्कैन करें ताकि सिस्टम साफ़-सुथरे तरीके से अपडेट हो&mdash;अन्यथा, आप बस एक खराब पैकेज को आगे ओवरनाइट शिफ्ट के सिर मढ़ रहे हैं।
            </p>
          </div>
        </div>
      </details>

      <!-- 4. Problem Solve Labels Guide (All 10 Label Cards - Exact Original Text & Images) -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Problem Solve लेबल गाइड (फ़ोटो और अर्थ)</summary>
        <div class="ps-body" style="font-size: 0.88rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 14px;">

          <!-- Card 1: Trk ID -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">वह लेबल जो Problem Solve का नहीं है।</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Avery जो भी स्कैन किया उसे पहचान नहीं सका (पैकेज पर कुछ और या ढका हुआ/गंदा लेबल)।</li>
                  <li>ठीक करने के लिए कुछ नहीं है। इसका मतलब है &ldquo;आपने अभी जो स्कैन किया है उसे जाँचें और दोबारा प्रयास करें&rdquo;।</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 2: AMZL -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">AMZL का <em>एक</em> निश्चित अर्थ नहीं है।</div>
                <p style="margin: 0 0 6px 0;">यह लेबल तब प्रिंट होता है जब कोई पैकेज दो स्टेटस के बीच हो, स्टेटस अपडेट के बाद उसे दोबारा रिसीव करने की ज़रूरत हो, या विभिन्न कारणों से इंडक्ट न हो पा रहा हो।</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>ज़्यादातर समय, <em>रिसीव करने और री-इंडक्ट करने</em> से पैकेज वापस सही रास्ते पर आ जाएगा। लेकिन Receive और Problem Solve दोनों स्क्रीन सटीक समस्या के बारे में अधिक विवरण दे सकती हैं।</li>
                  <li>कभी-कभी कुछ भी काम नहीं करता है, और आपको बस इसे अपडेट होने का समय देना होता है और बाद में दोबारा प्रयास करना होता है, या अगले साइकिल की प्रतीक्षा करनी होती है और देखना होता है कि यह क्या करता है (HUB ड्रॉप-ऑफ़, Dropped स्टेटस, आदि)।</li>
                  <li>यह लेबल देखने का स्वचालित रूप से यह मतलब नहीं है कि पैकेज रद्द हो गया है; वास्तव में, ऐसा शायद ही कभी होता है।</li>
                  <li>एक आम मिथक यह है कि इन लेबलों को ठीक करना कठिन या असंभव है, या इन्हें केवल अधिक एक्सेस वाला व्यक्ति ही संभाल सकता है। यह सच नहीं है और कभी नहीं रहा। यह बहुत समय पहले एक बेहद व्यस्त दिन के दौरान हुई गलतफ़हमी थी जिसे आलसी और/या अल्पज्ञानी &ldquo;विशेषज्ञों&rdquo; ने तब से एक बहाने के रूप में तोड़-मरोड़ दिया है।</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 3: Cycle -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_cycle.jpg" alt="Cycle Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">पैकेज को इस साइकिल के हिस्से के रूप में पहचाना नहीं गया है।</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>पिछली शिफ्ट से इसकी प्रस्थान विंडो छूट गई, इमारत में पहली बार आने पर ट्रेलर से इसे कभी रिसीव नहीं किया गया, या कोई सिस्टम त्रुटि हुई जिससे यह अपने रास्ते से बाहर निकल गया।</li>
                  <li>ज़्यादातर समय, <em>पैकेज को केवल रिसीव करने की ज़रूरत होती है</em> &ndash; लेकिन आगे ट्रबलशूट करने की ज़रूरत हो तो अधिक जानकारी के लिए Receive और Problem Solve स्क्रीन पर नीचे स्क्रॉल करें।</li>
                  <li>कभी-कभी यह केवल किसी विशेष शिफ्ट के दौरान ही प्रतिक्रिया देगा (जैसे UTR के दौरान जब Cycle 1 खुला हो)।</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 4: Sidelines -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_sideline.jpg" alt="Sideline Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 2px;">Sidelines</div>
                <div style="font-style: italic; color: #ccff00; margin-bottom: 4px;">सिस्टम द्वारा किसी निश्चित तिथि के लिए निर्धारित या विलंबित।</div>
                <p style="margin: 0 0 6px 0;">Problem Solve के बाहरी हिस्से पर नीले Go Carts में स्टो करें।</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>स्टो लोकेशन (1A, 1B, 1C, 1D) डिलीवरी तिथियों से मेल खाते हैं।</li>
                  <li>पैकेज स्कैन करें और तिथि देखने के लिए नीचे स्क्रॉल करें।
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>तिथि से पहले, ठीक करने के लिए कुछ नहीं है। इसे केवल स्टो करना ज़रूरी है ताकि इसका हिसाब रहे।</li>
                      <li>उस तिथि पर, इसे इंडक्ट करके सॉर्ट में शामिल करना ज़रूरी है।</li>
                      <li>यदि तिथि बीत चुकी है, तो पैकेज कई अजीब चीजें करेगा (Cycle, purgatory में फँसा रहना, लूप में फँसना, आदि) &ndash; इसे ठीक करना बहुत कठिन हो सकता है।</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 5: HOLD -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_hold.jpg" alt="HOLD Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">सॉर्टेशन से अस्थायी रूप से डायवर्ट किया गया</div>
                <p style="margin: 0 0 6px 0;">पर्दे के पीछे कोई विसंगति या समस्या चल रही है।</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Sidelines की तरह, पैकेज की जानकारी में वह तिथि दिखेगी जब इसके जाने की उम्मीद है।</li>
                  <li>Sidelines के विपरीत, वह तिथि बदल सकती है, और पैकेज के रद्द होने या अचानक फिर से सक्रिय होने की संभावना रहती है, इसलिए इसे अलग रखना और जहाँ इसे जाना है वहाँ पहुँचने तक समय-समय पर जाँचते रहना ज़रूरी है।</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 6: RTFC (Returns) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_fc_ret.jpg" alt="FC Ret Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RTFC (Returns)</div>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Cycle 1 की इंडक्ट लोकेशन के तहत, Avery एक सामान्य &ldquo;FC Return&rdquo; संदेश प्रिंट करता है</li>
                  <li>RTS इंडक्ट लोकेशन URL1 के तहत, वास्तविक पैलेट निर्दिष्ट होता है</li>
                  <li>किसी भी तरह, इन लेबलों का मतलब है कि कोई रद्द या क्षतिग्रस्त पैकेज FC वापस जा रहा है</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 7: SWA & Missorts -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_ds.jpg" alt="DS Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_3pid.jpg" alt="3P ID Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">SWA और Missorts</div>
                <p style="margin: 0 0 6px 0;">जब ड्राइवर द्वारा छोड़े जाते हैं, तो इन्हें किसी अन्य चीज़ की तरह <strong style="color: #ccff00;">URL1</strong> के तहत इंडक्ट करना ज़रूरी है। यदि पिछले सॉर्ट से पहले से Problem Solve में हैं, तो यह अनावश्यक है।</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;">
                  <li>जब आप पैकेज स्कैन करते हैं, यदि इसे पहले से रीप्लान नहीं किया गया है, तो आपको रीप्लान करने के लिए कहा जाएगा। उस पर क्लिक करें और यदि कहा जाए तो लेबल प्रिंट करें। पुराने लेबल को नए लेबल से ढक दें।
                    <ul style="margin: 4px 0 0 0; padding-left: 18px;">
                      <li>यदि लेबल प्रिंट करने के लिए नहीं कहता है, तो यह जैसा है वैसा ही ठीक है।</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">DS = Different Station
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>पैकेज गलती से गलत साइट पर पहुँच गया (Missort) या इसे प्रोसेस कर सकने वाली साइट पर भेजने के लिए हमारी साइट के माध्यम से रूट किया जा रहा है (SWA)।</li>
                      <li>इनमें से ज़्यादातर को SWA (S-1A, आदि) में स्टो किया जाता है, लेकिन कुछ में Missort लोकेशन (SC-REPLAN, आदि) होंगे।</li>
                      <li>कभी-कभी किसी अन्य कारण से अन्य स्टेशनों का वॉल्यूम लिया जाता है और इन प्रक्रियाओं से अलग रखा जाता है (Volume Transfer या लीडरशिप द्वारा बताई गई अन्य योजनाएँ)।</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">3P ID = &ldquo;Third Party&rdquo;
                    <ul style="margin: 4px 0 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Amazon शिपर नहीं है (यह UPS, DHL, USPS, आदि है &ndash; इंडक्ट न भी हो तो शिपिंग लेबल से स्पष्ट है) या यह Amazon शिपिंग का उपयोग करने वाला बाहरी व्यवसाय है (SWA)।</li>
                      <li>इन्हें SWA (S-1A, आदि) या Missorts (SC-REPLAN, आदि) में स्टो किया जाता है।</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">पैकेज रीप्लान होने पर स्टेशन और/या शिपर बदल सकता है।</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 8: RELABEL (also Addr) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_relabel.jpg" alt="RELABEL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">RELABEL (Addr भी)</div>
                <p style="margin: 0 0 6px 0;">पैकेज के ट्रांज़िट में रहते हुए ही शिपिंग लेबल की जानकारी बदल गई।</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>जब आप डिवाइस से पैकेज स्कैन करते हैं, तो अपडेट की गई जानकारी के साथ नया लेबल प्रिंट करने का प्रॉम्प्ट आता है।</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 9: Duplicate Package -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_dupe.jpg" alt="DUPE Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Duplicate Package (डुप्लिकेट पैकेज)</div>
                <p style="margin: 0 0 6px 0;">दो एक जैसे पैकेज हैं; एक डिलीवर हो चुका है और <em>यह वाला</em> वापस FC जाना है।</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>यह विक्रेता की तरफ़ या FC के सिस्टम की त्रुटि हो सकती है, कोई पैकेज जिसे गुम या टाइम-आउट चिह्नित किया गया था और रिप्लेसमेंट शिप होने के बाद मिल गया, या ठीक से प्रोसेस न हुआ नुकसान हो सकता है (आम उदाहरण: कुछ बचाने योग्य वस्तुओं को क्षतिग्रस्त चिह्नित किया और फिर भी बाकी सामग्री के साथ उन्हें शिप कर दिया, और यह ट्रांज़िट में पकड़ा गया अनावश्यक रिप्लेसमेंट है)।</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 10: C-Plan -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">&ldquo;Container Plan&rdquo;</div>
                <p style="margin: 0 0 6px 0;">प्रारंभिक रूटिंग के दौरान पैकेज को किसी कंटेनर में असाइन नहीं किया गया था, इसलिए स्वचालित सिस्टम इसे पहचान नहीं पाता या इसे स्टो लोकेशन/रूट असाइन नहीं कर पाता।</p>
                <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>रिसीव और री-इंडक्ट करने से आमतौर पर पैकेज इस स्थिति से बाहर निकल जाता है।</li>
                  <li>RTS पर, ये आमतौर पर RTFC बन जाते हैं।</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </details>

    </div>
  </details>
</div>`,

ur: `
  <div class="ps-wrap" dir="rtl">
  <details class="ps-acc">
    <summary class="ps-sum">🏷️ SAL لیبلز اور روٹنگ کی وضاحت</summary>
    <div class="ps-body">

      <!-- 1. What Is a SAL Label & How to Read It (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">1. SAL لیبل کیا ہے اور اسے کیسے پڑھا جائے</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin-top: 0;"><strong style="color: #ccff00;">SAL (Sort Assist Label)</strong> وہ چھوٹا مستطیل لیبل ہے جو Avery گن پرنٹ کرتی ہے۔ یہ دکھاتا ہے کہ پیکج عمارت میں کہاں جاتا ہے (بیگ پوزیشن - کلسٹر، آئل، شیلف)، TBA (SLAM لیبل سے ٹریکنگ ID)، اور Driver Aid Number (ڈرائیورز کو اسٹاپ کی ترتیب سے پیکجز منظم کرنے میں مدد دیتا ہے)۔ یا یہ دکھاتا ہے کہ اس کی موجودہ روٹنگ کی صورتحال کیا ہے (سائیکل اور روٹنگ کوڈز جیسے FWD CYCLE, OBFC, RTFC, AMZL, C-PLAN, DS وغیرہ)۔</p>
          <div class="ps-img-box">
            <img src="https://res.cloudinary.com/melthesql/image/upload/v1795275149/sal_label_annotated.jpg" alt="Annotated SAL Label" />
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-right: 3px solid #ccff00;">
              <strong style="color: #ffffff;">سائیکل / سورٹ کوڈ (اوپر، اگر موجود ہو):</strong> یہ ظاہر کرتا ہے کہ پیکج کو کس سورٹ ویو کے لیے انڈکٹ کیا گیا تھا (مثلاً <span style="color: #ccff00;">CYCLE_1</span>, <span style="color: #ccff00;">RTS</span>, <span style="color: #ccff00;">SWA</span>)۔
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-right: 3px solid #ff6b00;">
              <strong style="color: #ffffff;">اسٹو لوکیشن (بڑا جلی متن):</strong> آپ کو بتاتا ہے کہ پیکج کہاں جاتا ہے&mdash;جیسے کسی کلسٹر/بیگ یا مخصوص سورٹنگ ایریا میں پیلٹ/کارٹ (<span style="color: #ccff00;">A-12.2B</span>)، <span style="color: #ff6b00;">SIDELINE</span>، <span style="color: #ff6b00;">RTFC</span>، <span style="color: #ff6b00;">CRETS</span>، یا <span style="color: #ff6b00;">S-1A</span>۔
            </div>
            <div style="background: #141414; padding: 10px; border-radius: 4px; border-right: 3px solid #ccff00;">
              <strong style="color: #ffffff;">TBA اور بارکوڈ:</strong> شپنگ لیبل کے ٹریکنگ نمبر سے میل کھاتا ہے۔ اگر SAL لیبل کا TBA، SLAM لیبل (شپنگ لیبل) سے میل نہیں کھاتا، تو <strong style="color: #ff6b00;">یہ غلط لیبل یا کسی قسم کی سسٹم خرابی ہے</strong> اور آپ کو اسے دوبارہ انڈکٹ کرنا ہو گا یا Problem Solve میں چیک کرنا ہو گا۔
            </div>
          </div>
        </div>
      </details>

      <!-- 2. Why We Re-Induct & What Happens (Your Exact Edited Version) -->
      <details class="ps-sub">
        <summary class="ps-sum">2. ہم دوبارہ انڈکٹ کیوں کرتے ہیں اور کیا ہوتا ہے</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 12px;">
            دوبارہ انڈکٹ کرنے سے اسٹیشن سسٹم میں پیکج کی ورچوئل صورتحال اپ ڈیٹ ہوتی ہے اور اس کی <strong>موجودہ</strong> روٹنگ کو ظاہر کرنے والا نیا SAL لیبل پرنٹ ہوتا ہے۔
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <div style="padding-right: 10px; border-right: 2px solid #ccff00;">&bull; <strong>ٹرانزٹ میں منسوخ / زائد المیعاد:</strong> دوبارہ انڈکٹ کرنے سے <span style="color: #ff6b00; font-weight: bold;">Fc Ret, OBFC</span> یا <span style="color: #ff6b00; font-weight: bold;">RTFC</span> لیبل پرنٹ ہوتا ہے تاکہ یہ کلسٹر میں پڑے رہنے کے بجائے واپس FC روٹ ہو جائے۔</div>
            <div style="padding-right: 10px; border-right: 2px solid #ccff00;">&bull; <strong>تاخیر شدہ / اگلے سائیکل میں منتقل:</strong> دوبارہ انڈکٹ کرنے سے آنے والے سورٹ (یا کریش) کے لیے ایک درست اسٹو لوکیشن (یا <span style="color: #ccff00; font-weight: bold;">FWD CYCLE یا Flex روٹ کوڈ</span>) تفویض ہوتی ہے۔</div>
            <div style="padding-right: 10px; border-right: 2px solid #ff6b00;">&bull; <strong>پرانے لیبل کو ڈھانپ دیں:</strong> انڈکٹ کرتے وقت ہمیشہ پرانے لیبل کو نئے لیبل سے ڈھانپ دیں، تاکہ اگلا شخص ایک ہی پیکج پر متعدد لوکیشنز یا اسٹیٹس دیکھ کر الجھن کا شکار نہ ہو، اور غلطی سے کوئی چیز غلط جگہ نہ جائے۔</div>
          </div>
        </div>
      </details>

      <!-- 2B: DELAY, RECEIVE, INDUCT ORDER -->
      <details class="ps-sub" dir="rtl">
        <summary class="ps-sum">
          <span>3. Delay, Receive, Induct - ترتیب کیوں اہم ہے <span style="display: block; font-size: 0.78rem; font-weight: 500; font-style: italic; color: #aaaaaa; margin-top: 2px;">یہ ٹم (Tim) کے لیے ہے</span></span>
        </summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0;">
            یہ اسکین فنکشنز محض چیک لسٹ کے آئٹمز نہیں ہیں&mdash;ہر ایک سسٹم میں پیکج کے اسٹیٹس کو فعال طور پر بدلتا ہے، اسٹیشن میٹرکس پر اثر ڈالتا ہے، بعد کے اسکینز پر پیکج کے ردعمل کو بدلتا ہے، اور کسٹمر کی جانب ٹریکنگ کی معلومات کو اپ ڈیٹ کرتا ہے۔
          </p>
          <p style="margin: 0 0 14px 0;">
            چونکہ ہر اسکین پچھلے اسکین کو اوور رائٹ کرتا ہے یا اس پر آگے بڑھتا ہے، اس لیے آپ جو ترتیب استعمال کرتے ہیں وہی طے کرتی ہے کہ آیا پیکج اگلے سورٹ میں صاف طریقے سے جائے گا یا ورچوئل الجھن میں پھنس جائے گا۔
          </p>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">ہر اسکین دراصل کیا کرتا ہے</div>
          <ul style="margin: 0 18px 14px 0; padding: 0;">
            <li style="margin-bottom: 6px;">
              <strong>Delay:</strong> پچھلی شفٹ یا ناکام روٹ سے فعال سائیکل لاک کو صاف کرتا ہے، متوقع ڈیلیوری کی تاریخ (EDD) کو آگے بڑھاتا ہے، اور کسٹمر کو مطلع کرتا ہے کہ ان کا پیکج تاخیر کا شکار ہے۔ <em>(نوٹ: اس سے اسٹیشن ڈویل/ڈیلے میٹرک پر بھی اثر پڑتا ہے)۔</em>
            </li>
            <li style="margin-bottom: 6px;">
              <strong>Receive:</strong> جسمانی پیکج کو باضابطہ طور پر ہماری عمارت کی انوینٹری (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code>) میں چیک ان کرتا ہے، سائٹ کی تحویل قائم کرتا ہے اور کسٹمر ٹریکنگ کو اپ ڈیٹ کر کے دکھاتا ہے کہ یہ ڈیلیوری سینٹر پہنچ گیا ہے۔
            </li>
            <li>
              <strong>Induct:</strong> پیکج کو ایک مخصوص ڈیلیوری سائیکل میں تفویض کرتا ہے اور Avery سے روٹنگ لیبل (SAL) پرنٹ کرتا ہے تاکہ اسے stow کیا جا سکے۔
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 6px;">ترتیب کیوں اہم ہے (اور <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> لوگوں کو کیسے دھوکہ دیتا ہے)</div>
          <p style="margin: 0 0 10px 0;">
            جب آپ <strong><code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code></strong> کا استعمال کرتے ہوئے RTS پر induct کر رہے ہوتے ہیں، تو سسٹم خاص طور پر بچے ہوئے یا واپس آنے والے سامان کو اگلے دن کے فارورڈ سائیکل (<code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code>) میں دھکیلنے کے لیے بنایا گیا ہے۔ چونکہ <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> آپ کے اسکین کردہ تقریباً ہر پیکج پر زبردستی <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> سائیکل تفویض کر دیتا ہے، اس لیے یہ اکثر غلط اسکین ترتیب کو چھپا دیتا ہے&mdash;جس سے ایسا <em>لگتا</em> ہے کہ ترتیب سے کوئی فرق نہیں پڑتا۔
          </p>
          <p style="margin: 0 0 8px 0;">جب آپ ترتیب بدلتے ہیں تو پس پردہ دراصل کیا ہوتا ہے، یہ یہاں درج ہے:</p>

          <ul style="margin: 0 18px 14px 0; padding: 0;">
            <li style="margin-bottom: 8px;">
              <strong>Delay &rarr; Receive &rarr; Induct (صاف ری سیٹ):</strong>
              پہلے Delay کرنے سے کل کا ناکام سائیکل لاک صاف ہو جاتا ہے۔ اس کے بعد Receive کرنے سے نئی شفٹ کے لیے <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">At Station</code> تحویل صاف طور پر قائم ہو جاتی ہے۔ آخر میں Induct کرنے سے یہ ایک نئی شروعات کے ساتھ <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> کو تفویض ہو جاتا ہے۔ <em>(اگر پیکج اوور نائٹ شفٹ سے پہلے ہی ہماری عمارت میں ورچوئل طور پر چیک ان ہے، تو آپ اکثر سیدھا <strong>Delay &rarr; Induct</strong> پر جا سکتے ہیں)۔</em>
            </li>
            <li style="margin-bottom: 8px;">
              <strong>Receive &rarr; Delay &rarr; Induct (الٹا جال):</strong>
              پہلے پیکج کو Receive کرنے سے وہ اسٹیشن پر فعال طور پر چیک ان ہو جاتا ہے، اور فوراً اس کے بعد Delay اسکین کرنے سے سسٹم کو یہ پیغام جاتا ہے کہ پیکج پہنچا <em>اور پھر</em> تاخیر کا شکار ہو گیا&mdash;جس سے ڈپلیکیٹ ٹریکنگ ایونٹس بنتے ہیں اور میٹرکس پر غیر ضروری اثر پڑتا ہے۔ اگرچہ <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> بعد میں بھی Avery سے زبردستی <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> لیبل نکال دے گا، لیکن اسے الٹا کرنے سے اکثر پرانے روٹ لنکس یا ورچوئل ہولڈز برقرار رہ جاتے ہیں۔ <strong style="color: #ffffff;">لیبل پرنٹ ہو جاتا ہے، اس لیے آپ سمجھتے ہیں کہ یہ کام کر گیا&mdash;یہاں تک کہ اوور نائٹ شفٹ اسے stow کرنے کی کوشش کرتی ہے اور اسے <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Cycle</code>، <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Hold</code>، یا <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ff6b00;">Container</code> ایرر کا سامنا کرنا پڑتا ہے۔</strong>
            </li>
            <li>
              <strong>ان مینی فیسٹڈ سامان کو Receive کرنے سے پہلے Delay کرنا:</strong>
              اگر کوئی پیکج ایسے ٹریلر سے اترا ہے جسے Receive نہیں کیا گیا یا ڈرائیور کے ذریعے ٹھیک سے ڈیبریف نہیں کیا گیا، تو ہماری عمارت کے پاس ابھی تک اس کی ورچوئل تحویل نہیں ہے۔ اسے Receive کرنے سے پہلے Delay کرنے کی کوشش یا تو سیدھا ناکام ہو جاتی ہے یا اس پیکج پر &ldquo;گھوسٹ&rdquo; ڈیلے بنا دیتی ہے جسے سسٹم آن سائٹ موجود نہیں مانتا۔
            </li>
          </ul>

          <div style="font-weight: 700; color: #ccff00; font-size: 0.95rem; margin-bottom: 8px;">فوری حوالہ: عام RTS صورتحال</div>
          <div style="overflow-x: auto; margin-bottom: 14px; border: 1px solid #2e2e2e; border-radius: 6px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem; text-align: right;">
              <thead>
                <tr style="background: #1c1c1c; color: #ccff00; border-bottom: 1px solid #333333;">
                  <th style="padding: 8px 10px;">صورتحال</th>
                  <th style="padding: 8px 10px;">صحیح اسکین ترتیب</th>
                  <th style="padding: 8px 10px;">یہ کیوں کام کرتا ہے</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">اوور نائٹ شفٹ سے بچا ہوا</strong><br>
                    <small style="color: #999999;"><em>(کبھی سڑک پر ڈیلیوری کے لیے نہیں گیا)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(اگر Induct مسترد کرے تو Receive شامل کریں)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">اوور نائٹ سائیکل لاک کو صاف کرتا ہے اور فوراً <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code> میں دوبارہ تفویض کرتا ہے۔</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">ڈرائیور ریٹرن / دوبارہ کوشش</strong><br>
                    <small style="color: #999999;"><em>(ناکام ڈیلیوری کے بعد واپس لایا گیا)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ffffff;">Delay &rarr; Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;">ناکام روٹ/سائیکل اسٹیٹس کو صاف کرتا ہے، <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">At Station</code> تحویل دوبارہ قائم کرتا ہے، اور <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">FWD</code> کو تفویض کرتا ہے۔</td>
                </tr>
                <tr style="border-bottom: 1px solid #262626;">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">ان مینی فیسٹڈ / مسورٹ آمد</strong><br>
                    <small style="color: #999999;"><em>(ایسے ٹریلر سے جسے ابھی Receive نہیں کیا گیا)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ffffff;">Receive &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ccff00;">URL1</code>)</strong><br>
                    <small style="color: #999999;"><em>(Delay صرف تب جب سائیکل لاک ہو)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;">پہلے سائٹ تحویل قائم کرتا ہے تاکہ سسٹم کو معلوم ہو کہ پیکج جسمانی طور پر عمارت میں ہے۔</td>
                </tr>
                <tr style="background: rgba(255, 107, 0, 0.12);">
                  <td style="padding: 8px 10px; vertical-align: top;">
                    <strong style="color: #ff6b00;">غلط ترتیب (ایک مثال)</strong><br>
                    <small style="color: #bbbbbb;"><em>(غلط ترتیب میں اسکین کرنا)</em></small>
                  </td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">Receive &rarr; Delay &rarr; Induct (<code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">URL1</code>)</strong></td>
                  <td style="padding: 8px 10px; vertical-align: top;"><strong style="color: #ff6b00;">بچیں:</strong> Avery سے <code style="background: #222222; padding: 1px 4px; border-radius: 3px; color: #ff6b00;">FWD</code> اسٹیکر تو پرنٹ کر دیتا ہے، لیکن ڈپلیکیٹ ٹریکنگ ایونٹس، میٹرک ہٹس، اور اوور نائٹ شفٹ میں stow ایررز کا خطرہ پیدا کرتا ہے۔</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="background: rgba(204, 255, 0, 0.08); border: 1px solid #ccff00; border-right: 4px solid #ccff00; padding: 10px 12px; border-radius: 6px; color: #ffffff;">
            <p style="margin: 0;">
              <strong style="color: #ccff00;">نتیجہ (The Bottom Line):</strong> محض اس وجہ سے کہ <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">URL1</code> آپ کو Avery سے زبردستی <code style="background: #222222; padding: 1px 5px; border-radius: 3px; color: #ccff00;">FWD</code> اسٹیکر نکالنے دیتا ہے، اس کا مطلب یہ نہیں کہ ورچوئل اسٹیٹس ٹھیک ہو گیا ہے۔ صحیح ترتیب میں اسکین کریں تاکہ سسٹم صاف طریقے سے اپ ڈیٹ ہو&mdash;ورنہ، آپ بس ایک خراب پیکج کو آگے اوور نائٹ شفٹ کے سر ڈال رہے ہیں۔
            </p>
          </div>
        </div>
      </details>

      <!-- 4. Problem Solve Labels Guide (All 10 Label Cards - Exact Original Text & Images) -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Problem Solve لیبلز گائیڈ (تصاویر اور معانی)</summary>
        <div class="ps-body" style="font-size: 0.88rem; line-height: 1.45; color: #cccccc; display: flex; flex-direction: column; gap: 14px;">

          <!-- Card 1: Trk ID -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_trk_id.jpg" alt="Trk ID Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">وہ لیبل جو Problem Solve کا نہیں ہے۔</div>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Avery جو بھی اسکین کیا اسے پہچان نہیں سکا (پیکج پر کوئی اور چیز یا ڈھکا ہوا/گندا لیبل)۔</li>
                  <li>ٹھیک کرنے کے لیے کچھ نہیں ہے۔ اس کا مطلب ہے &ldquo;آپ نے ابھی جو اسکین کیا ہے اسے چیک کریں اور دوبارہ کوشش کریں&rdquo;۔</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 2: AMZL -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_amzl.jpg" alt="AMZL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">AMZL کا کوئی <em>ایک</em> مطلب نہیں ہے۔</div>
                <p style="margin: 0 0 6px 0;">یہ لیبل تب پرنٹ ہوتا ہے جب کوئی پیکج دو اسٹیٹس کے درمیان ہو، اسٹیٹس اپ ڈیٹ کے بعد اسے دوبارہ ریسیو کرنے کی ضرورت ہو، یا مختلف وجوہات کی بنا پر انڈکٹ نہ ہو پا رہا ہو۔</p>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>زیادہ تر وقت، <em>ریسیو کرنے اور دوبارہ انڈکٹ کرنے</em> سے پیکج واپس صحیح راستے پر آ جائے گا۔ لیکن Receive اور Problem Solve دونوں اسکرینیں اصل مسئلے کے بارے میں مزید تفصیلات دے سکتی ہیں۔</li>
                  <li>کبھی کبھار کچھ بھی کام نہیں کرتا، اور آپ کو بس اسے اپ ڈیٹ ہونے کا وقت دینا ہوتا ہے اور بعد میں دوبارہ کوشش کرنی ہوتی ہے، یا اگلے سائیکل کا انتظار کرنا ہوتا ہے اور دیکھنا ہوتا ہے کہ یہ کیا کرتا ہے (HUB ڈراپ آف، Dropped اسٹیٹس وغیرہ)۔</li>
                  <li>یہ لیبل دیکھنے کا خود بخود یہ مطلب نہیں ہے کہ پیکج منسوخ ہو گیا ہے؛ درحقیقت، ایسا شاذ و نادر ہی ہوتا ہے۔</li>
                  <li>ایک عام غلط فہمی یہ ہے کہ ان لیبلز کو ٹھیک کرنا مشکل یا ناممکن ہے، یا انہیں صرف زیادہ رسائی والا شخص ہی سنبھال سکتا ہے۔ یہ سچ نہیں ہے اور کبھی نہیں رہا۔ یہ بہت عرصہ پہلے ایک انتہائی مصروف دن کے دوران ہونے والی غلط فہمی تھی جسے سست اور/یا ناواقف &ldquo;ماہرین&rdquo; نے تب سے ایک بہانے کے طور پر توڑ مروڑ کر پیش کیا ہے۔</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 3: Cycle -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_cycle.jpg" alt="Cycle Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">پیکج کو اس سائیکل کے حصے کے طور پر نہیں پہچانا جا رہا۔</div>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>پچھلی شفٹ سے اس کی روانگی کی ونڈو چھوٹ گئی، عمارت میں پہلی بار آنے پر ٹریلر سے اسے کبھی ریسیو نہیں کیا گیا، یا کوئی سسٹم خرابی ہوئی جس نے اسے اس کے راستے سے باہر کر دیا۔</li>
                  <li>زیادہ تر وقت، <em>پیکج کو صرف ریسیو کرنے کی ضرورت ہوتی ہے</em> &ndash; لیکن اگر آپ کو مزید ٹربل شوٹنگ کرنی ہو تو مزید معلومات کے لیے Receive اور Problem Solve اسکرینز پر نیچے سکرول کریں۔</li>
                  <li>کبھی کبھار یہ صرف کسی خاص شفٹ کے دوران ہی ردعمل ظاہر کرے گا (جیسے UTR کے دوران جب Cycle 1 کھلا ہو)۔</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 4: Sidelines -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/label_sideline.jpg" alt="Sideline Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 2px;">Sidelines</div>
                <div style="font-style: italic; color: #ccff00; margin-bottom: 4px;">سسٹم کی طرف سے کسی مخصوص تاریخ کے لیے طے شدہ یا تاخیر شدہ۔</div>
                <p style="margin: 0 0 6px 0;">Problem Solve کے بیرونی حصے پر نیلے Go Carts میں اسٹو کریں۔</p>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>اسٹو لوکیشنز (1A, 1B, 1C, 1D) ڈیلیوری کی تاریخوں سے مطابقت رکھتی ہیں۔</li>
                  <li>پیکج اسکین کریں اور تاریخ دیکھنے کے لیے نیچے سکرول کریں۔
                    <ul style="margin: 4px 0 0 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>تاریخ سے پہلے، ٹھیک کرنے کے لیے کچھ نہیں ہے۔ اسے صرف اسٹو کرنا ضروری ہے تاکہ اس کا حساب رہے۔</li>
                      <li>اس تاریخ پر، اسے انڈکٹ کر کے سورٹ میں شامل کرنا ضروری ہے۔</li>
                      <li>اگر تاریخ گزر چکی ہے، تو پیکج کئی عجیب حرکتیں کرے گا (Cycle، purgatory میں پھنسا رہنا، لوپ میں پھنس جانا وغیرہ) &ndash; اسے ٹھیک کرنا بہت مشکل ہو سکتا ہے۔</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 5: HOLD -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_hold.jpg" alt="HOLD Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">سورٹیشن سے عارضی طور پر موڑا گیا</div>
                <p style="margin: 0 0 6px 0;">پسِ پردہ کوئی تضاد یا مسئلہ چل رہا ہے۔</p>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Sidelines کی طرح، پیکج کی معلومات میں وہ تاریخ نظر آئے گی جب اس کے نکلنے کی توقع ہے۔</li>
                  <li>Sidelines کے برعکس، وہ تاریخ بدل سکتی ہے، اور پیکج کے منسوخ ہونے یا اچانک دوبارہ فعال ہونے کا امکان رہتا ہے، اس لیے اسے الگ رکھنا اور جہاں اسے جانا ہے وہاں پہنچنے تک وقفے وقفے سے چیک کرتے رہنا ضروری ہے۔</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 6: RTFC (Returns) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_fc_ret.jpg" alt="FC Ret Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_sortable.jpg" alt="OBFC Sortable Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_obfc_nonsort.jpg" alt="OBFC Nonsort Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RTFC (Returns)</div>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>Cycle 1 کی انڈکٹ لوکیشنز کے تحت، Avery ایک عمومی &ldquo;FC Return&rdquo; پیغام پرنٹ کرتا ہے</li>
                  <li>RTS انڈکٹ لوکیشن URL1 کے تحت، اصل پیلٹ کی وضاحت کی جاتی ہے</li>
                  <li>کسی بھی طرح، ان لیبلز کا مطلب ہے کہ منسوخ شدہ یا خراب پیکج واپس FC جا رہا ہے</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 7: SWA & Missorts -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <div style="display: flex; flex-direction: column; gap: 6px; width: 120px; max-width: 100%; flex-shrink: 0;">
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_ds.jpg" alt="DS Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
                <img src="https://res.cloudinary.com/melthesql/image/upload/label_3pid.jpg" alt="3P ID Label" style="width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333;" />
              </div>
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">SWA اور Missorts</div>
                <p style="margin: 0 0 6px 0;">جب ڈرائیور کے ذریعے چھوڑے جائیں، تو انہیں کسی بھی دوسری چیز کی طرح <strong style="color: #ccff00;">URL1</strong> کے تحت انڈکٹ کرنا ضروری ہے۔ اگر پچھلے سورٹ سے پہلے ہی Problem Solve میں ہوں، تو اس کی ضرورت نہیں ہے۔</p>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 6px;">
                  <li>جب آپ پیکج اسکین کرتے ہیں، اگر اسے پہلے سے ری پلان نہیں کیا گیا ہے، تو آپ کو ری پلان کرنے کا کہا جائے گا۔ اس پر کلک کریں اور اگر کہا جائے تو لیبل پرنٹ کریں۔ پرانے لیبل کو نئے لیبل سے ڈھانپ دیں۔
                    <ul style="margin: 4px 0 0 0; padding-right: 18px;">
                      <li>اگر لیبل پرنٹ کرنے کا نہیں کہتا، تو یہ جیسا ہے ویسا ہی ٹھیک ہے۔</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">DS = Different Station
                    <ul style="margin: 4px 0 0 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>پیکج غلطی سے غلط سائٹ پر پہنچ گیا (Missort) یا اسے پروسیس کر سکنے والی سائٹ تک پہنچانے کے لیے ہماری سائٹ کے ذریعے روٹ کیا جا رہا ہے (SWA)۔</li>
                      <li>ان میں سے زیادہ تر کو SWA (S-1A وغیرہ) میں اسٹو کیا جاتا ہے، لیکن کچھ میں Missort لوکیشنز (SC-REPLAN وغیرہ) ہوں گی۔</li>
                      <li>بعض اوقات کسی اور وجہ سے دوسرے اسٹیشنز کا والیوم لیا جاتا ہے اور ان عملوں سے الگ رکھا جاتا ہے (Volume Transfer یا قیادت کی طرف سے بتائے گئے دیگر منصوبے)۔</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">3P ID = &ldquo;Third Party&rdquo;
                    <ul style="margin: 4px 0 0 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                      <li>Amazon شپر نہیں ہے (یہ UPS, DHL, USPS وغیرہ ہے &ndash; چاہے انڈکٹ نہ بھی ہو، شپنگ لیبل سے واضح ہوتا ہے) یا یہ Amazon شپنگ استعمال کرنے والا بیرونی کاروبار ہے (SWA)۔</li>
                      <li>انہیں SWA (S-1A وغیرہ) یا Missorts (SC-REPLAN وغیرہ) میں اسٹو کیا جاتا ہے۔</li>
                    </ul>
                  </li>
                  <li style="border-top: 1px solid #2a2a2a; padding-top: 6px;">پیکج ری پلان ہونے پر اسٹیشن اور/یا شپر تبدیل ہو سکتا ہے۔</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 8: RELABEL (also Addr) -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_relabel.jpg" alt="RELABEL Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">RELABEL (Addr بھی)</div>
                <p style="margin: 0 0 6px 0;">پیکج کے ٹرانزٹ میں رہتے ہوئے ہی شپنگ لیبل کی معلومات تبدیل ہو گئیں۔</p>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>جب آپ ڈیوائس سے پیکج اسکین کرتے ہیں، تو اپ ڈیٹ شدہ معلومات کے ساتھ نیا لیبل پرنٹ کرنے کا پرامپٹ ملتا ہے۔</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 9: Duplicate Package -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ff6b00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/ps_label_dupe.jpg" alt="DUPE Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">Duplicate Package (ڈپلیکیٹ پیکج)</div>
                <p style="margin: 0 0 6px 0;">دو ایک جیسے پیکجز ہیں؛ ایک ڈیلیور ہو چکا ہے اور <em>یہ والا</em> واپس FC جانا ہے۔</p>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>یہ بیچنے والے کی طرف یا FC کے سسٹم کی غلطی ہو سکتی ہے، کوئی پیکج جسے گمشدہ یا زائد المیعاد قرار دیا گیا تھا اور متبادل شپ ہونے کے بعد مل گیا، یا صحیح طریقے سے پروسیس نہ ہونے والا نقصان ہو سکتا ہے (عام مثال: کچھ قابلِ استعمال اشیاء کو خراب قرار دیا اور پھر بھی باقی سامان کے ساتھ شپ کر دیا، اور یہ ٹرانزٹ میں پکڑا جانے والا غیر ضروری متبادل ہے)۔</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 10: C-Plan -->
          <div style="background: #141414; border: 1px solid #2e2e2e; border-right: 3px solid #ccff00; border-radius: 6px; padding: 12px;">
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start;">
              <img src="https://res.cloudinary.com/melthesql/image/upload/labels_cplan.jpg" alt="C-Plan Label" style="width: 120px; max-width: 100%; height: auto; border-radius: 6px; border: 1px solid #333333; flex-shrink: 0;" />
              <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 4px;">&ldquo;Container Plan&rdquo;</div>
                <p style="margin: 0 0 6px 0;">ابتدائی روٹنگ کے دوران پیکج کو کسی کنٹینر میں تفویض نہیں کیا گیا تھا، اس لیے خودکار سسٹم اسے پہچان نہیں پاتا یا اسے اسٹو لوکیشن/روٹ تفویض نہیں کر پاتا۔</p>
                <ul style="margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 4px;">
                  <li>ریسیو اور دوبارہ انڈکٹ کرنے سے عام طور پر پیکج اس صورتحال سے باہر نکل جاتا ہے۔</li>
                  <li>RTS پر، یہ عام طور پر RTFC بن جاتے ہیں۔</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </details>

    </div>
  </details>
</div>`
};