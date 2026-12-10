import type { LangCode } from '../types/app';

export const fixes: Record<LangCode, string> = {
  en: `
<div class="ps-wrap">
  <details class="ps-acc orange">
    <summary class="ps-sum">🔧 SYSTEM FIXES, OVERRIDES &amp; EDGE CASES</summary>
    <div class="ps-body">

      <!-- 5A: DELAY -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Delay a Package</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9203; DELAY A PACKAGE</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Packages left behind from a previous shift should be delayed, so the system doesn&rsquo;t think they&rsquo;re missing or mistakenly prompt a driver to deliver a package they don&rsquo;t actually have.
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Open Problem Solve and scan the package</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit &ldquo;Driver Problem&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit &ldquo;Missort&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Scroll down and hit &ldquo;Continue solving&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit &ldquo;Cluster Transfer&rdquo; on the next screen</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; All done!</div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 14px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            You can scan multiple packages in a row before hitting Driver Problem and delay all of them at once. The general rule when you have a lot is to stop after 10, delay those, then do 10 more. The Problem Solve system is notoriously buggy, and you don&rsquo;t want to get 30 packages deep just to have it freeze or crash and make you start over.
          </div>
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed #ff6b00; padding: 12px; border-radius: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 20px;">
            <span style="color: #ff6b00; font-weight: bold;">Very important:</span> Be careful not to hit &ldquo;Cube out&rdquo; by accident. Rather than just suggesting that the package ended up in the wrong place, like Missort does, this tells the system that the package was left behind because the van was so packed that it physically could not fit. Though it will technically delay the package for the next crash or shift, which is what you want to do, it can affect the driver or skew metrics unnecessarily. The option you want is &ldquo;Missort&rdquo;.
          </div>
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">ONE MORE TIME WITH PICTURES!</div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Open Problem Solve and scan the package</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Hit &ldquo;Driver Problem&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Driver Problem" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Hit &ldquo;Missort&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_driver_problem_options.jpg" alt="Hit Missort" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Scroll down and hit &ldquo;Continue solving&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_continue.jpg" alt="Continue Solving" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Hit &ldquo;Cluster Transfer&rdquo; on the next screen
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_cluster_transfer.jpg" alt="Cluster Transfer" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; All done!</div>
          </div>
        </div>
      </details>

      <!-- 5B: MANUAL / FORCE RETURN -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Manual / Force Return</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="background-color: #141414; border: 1px solid #333333; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px; margin-bottom: 20px;">
            <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 2px; line-height: 1.3;">When You Know It&rsquo;s a Return, But It&rsquo;s Not Inducting That Way</div>
            <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; font-style: italic;">(Driver Probably Marked It Wrong, or System Error)</div>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 12px;">
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">In Problem Solve:</div>
              <div style="padding-left: 12px; border-left: 2px solid #ff6b00; color: #ffffff;">Package problem &rarr; Manual return to FC</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">Choose the reason.</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff; font-weight: bold;">Hit &ldquo;Get Manager Approval&rdquo; (blue button).</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">After approval, scan in Problem Solve again and follow prompts (Return to origin/Print RTFC label).</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">Stow to OBFC Sortable or Nonsort.</div>
            </div>
            <div style="background-color: #1a1a1a; border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              <div>&bull; If it won&rsquo;t stow, Induct again under URL1.</div>
              <div>&bull; If that doesn&rsquo;t work, Receive and Induct again.</div>
            </div>
          </div>

          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128308; FORCE A RETURN: The Longer Explanation</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            Drivers sometimes bring back packages that the customer rejected (duplicate, tried to cancel but it was out for delivery already, realized it was not what they wanted while the driver was still there, etc), or that have an invalid address (no such address exists, that customer no longer lives/works there, or it must be a subscription order but the building is now closed down, owned by someone else, moved to different address, or was destroyed).
          </div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            The driver doesn&rsquo;t always mark the package properly on their end, or they can&rsquo;t for some reason. So when we process it, it looks like an active package that should go back out in the next sort. But if you already know that&rsquo;s not the case, then don&rsquo;t hide behind the lazy excuse &ldquo;well, the label says FWD CYCLE&rdquo;.
          </div>
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">You have two options here:</div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">1.</strong> If the manager on duty knows how and you think they&rsquo;ll actually do it, explain why the package is a return (or needs its info updated) and ask them to put in a ticket for Customer Service to handle it.
          </div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">2.</strong> If they&rsquo;re too busy or you don&rsquo;t trust them not to throw it right back on the green cart while you&rsquo;re on break, open Problem Solve and make it RTFC yourself.
            <div style="margin-top: 12px; padding-left: 8px; display: flex; flex-direction: column; gap: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.3);">
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">a.</strong> Scan the package, hit "Package problem", and scroll down through the options.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Problem Solve Options" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">b.</strong> Hit &ldquo;Manual Return to FC&rdquo;.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Manual Return" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">c.</strong> The options are pretty vague, but pick whatever is closest to the situation.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_options.jpg" alt="Force Return - Reason" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> It will go to Manager Approval - Confirm that and alert the manager that they need to approve it (be ready to explain why).</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_mgr_app.jpg" alt="Force Return - Manager Approval" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> Once it&rsquo;s approved, scan it again in Problem Solve and follow whatever prompts you get. You&rsquo;ll end up printing the RTFC label, and will most likely need to induct it one more time before you can stow it.</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4; background-color: rgba(255, 107, 0, 0.04); padding: 8px; border-radius: 4px;"><strong style="color: #ff6b00;">e.</strong> Do not leave it for UTR &ndash; it either resets when the shift changes or their managers deny it, and then it will sit there in the mess until it gets damaged or finally times out while the customer has to wait unnecessarily for things to move forward with whatever the problem was - Follow up and make sure it gets approved before you leave for the night!</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">f.</strong> Don&rsquo;t be afraid &ndash; you&rsquo;re not doing anything wrong, no matter who sees it as scary or inconvenient. You&rsquo;re saving everyone valuable time by not sending another driver (or the same one) back to the same place with the same package all over again when we already know it&rsquo;s pointless.</div>
            </div>
          </div>
        </div>
      </details>

      <!-- 5C: OVERRIDE A FLEX DRIVER -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Override a Flex Driver</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9889; OVERRIDE A FLEX DRIVER</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            When there is no barcode to scan, or it&rsquo;s not working for some reason, we can override through Problem Solve to allow Flex Drivers to scan their packages.
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit &ldquo;Change&rdquo; in the upper right, just above the search bar (the same as you would for Loose Items)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit &ldquo;Driver&rdquo; in the dropdown menu</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; On the driver&rsquo;s phone, scan the QR code for their ID (depending on their device, the page and link to pull this up can vary &ndash; you can also type in their name and see if it comes up)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit the &ldquo;Override&rdquo; option</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; For the reason, hit &ldquo;No Picklist Available&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Confirm, and they should be able to start scanning packages</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              If they have packages on their itinerary that are missing from the cart, have them hit the question mark on their phone or whatever their device has and confirm the packages as missing.
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">- A QR code will come up on their screen. Scan it with Problem Solve open and confirm it on your end to remove those packages from their list.</div>
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              If they reject a package that is on their itinerary, scan the package in Problem Solve
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">- Hit &ldquo;Driver Problem&rdquo; and then &ldquo;Driver Rejected&rdquo; to log the reason and remove it from their list.</div>
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              If a package will not scan for the driver, double check that it&rsquo;s on the right cart. It&rsquo;s probably just not theirs.
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00;">- But if a lot or all of the packages are not scanning, try overriding the driver again, make sure they&rsquo;re not on the wrong page or something in their account, or check with the manager in case it&rsquo;s a check-in or system issue.</div>
            </div>
            <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              If they point out a package on their cart that is not on their list, just put it aside. Hopefully you&rsquo;ll figure out which cart it belongs to before it&rsquo;s too late, but a lot of times it will be too hectic out there to bother. It&rsquo;s normal to have a few leftover packages after the Flex Drivers roll out.
            </div>
          </div>
        </div>
      </details>

      <!-- 5D: AD HOC LABELS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Ad Hoc Labels (Reprinting Stuck Labels)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="color: #ff6b00; font-weight: bold; margin-bottom: 14px;">Technically not a Problem Solve thing, but it can help get a stubborn Purgatory or other weird error &ldquo;unstuck&rdquo;.</div>
          <div style="margin-bottom: 16px; display: flex; flex-direction: column; gap: 10px;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; On the device main screen, open Print Labels and hit Ad Hoc Label Printing.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Scan the printer or package as prompted (you may have to hit Ad Hoc again).</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; You will either get a duplicate of the original label or an updated version that reflects the package&rsquo;s actual current status, depending on what was going on with it.
              <div style="margin-top: 6px; padding-left: 12px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Either way, doing this can sometimes move things along and make it responsive in Problem Solve again.</div>
            </div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">Generally, we don&rsquo;t use this to reprint a label unless we&rsquo;re doing it to fix a problem for which we&rsquo;ve already exhausted all other ideas.</div>
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem; color: #aaaaaa;">
            <div style="background-color: rgba(204, 255, 0, 0.04); border-left: 4px solid #ccff00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">Normal Label Reprint:</strong> For a normal label reprint, just scan the package in Problem Solve, hit Package Problem, and hit Damaged Label.</div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">Closed Pallet Reprint:</strong> To reprint the label on a closed pallet, scan a few packages on the pallet (whatever is working or the device asks you to do), hit Pallet Problem, and follow the prompts to print a new label. What it asks you for may vary.</div>
          </div>
        </div>
      </details>

      <!-- 5E: TASKS PURGATORY -->
      <details class="ps-sub">
        <summary class="ps-sum">5. Tasks Purgatory (Stuck in Tasks Loop)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div class="ps-img-box" style="margin-top: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_purgatory_banner_isolated.jpg" alt="Tasks Purgatory Device Banner" /></div>
          <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <strong>It keeps telling you to work the package in Tasks no matter what you do.</strong><br/>
            <span style="color: #ff6b00; font-weight: bold;">Do NOT automatically throw this in RTFC. System error does not mean cancelled.</span>
          </div>
          <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 10px;">&#128203; Quick Fix Sequence</div>
          <div style="background-color: #141414; border: 1px solid #333333; padding: 14px; border-radius: 6px; margin-bottom: 14px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">1. INDUCT <span style="font-weight: normal; color: #aaaaaa; font-size: 0.85rem;">&ndash; If that didn&rsquo;t help, then follow this sequence:</span></div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00; margin-left: 4px; display: flex; flex-direction: column; gap: 10px;">
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">TASKS</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span></div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">Handover</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ccff00; font-weight: bold;">NC1</span></div>
              <div>
                <span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">OVERVIEW</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span>
                <div style="margin-top: 4px; font-size: 0.85rem; color: #aaaaaa; padding-left: 10px; border-left: 1px dashed #ff6b00;">Confirm it&rsquo;s not damaged, not missing <span style="color: #ccff00; font-weight: bold;">&rarr; Done</span></div>
              </div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">RECEIVE</span></div>
              <div><span style="background-color: #ccff00; color: #000000; padding: 2px 6px; border-radius: 3px; font-weight: bold;">INDUCT</span></div>
            </div>
          </div>

          <div class="ps-qr-card">
            <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">SCAN FOR HANDOVER (NC1)</div>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEsAAABLAQAAAAAQNUdHAAAAiklEQVR4nJWSwQ0DMQgEBzew7iD9d5USuAo28sm65KREEB4Wj9FoDeBUykIMrvpoSWsx6ed3YLzbAO+mZFEB3DLgVZ0MQxwRER1vQAoOmA02Ya4n6wye4IRHI0Nen6y97Lk1vGNOiFnI/p/DEESc4v7eqPeG9iB+HeKNtSRbbrA+xVInr6002fG+ANFJOKanVi+FAAAAAElFTkSuQmCC" alt="NC1 QR Code" />
            <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">NC1</div>
          </div>

          <details class="ps-sub" style="margin-top: 12px;">
            <summary class="ps-sum">The Long Version (Step-by-Step with Screenshots &amp; Explanations)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="color: #aaaaaa; margin-bottom: 10px;">The system is programmed on some infuriating premises:</div>
              <div style="margin-bottom: 14px; padding-left: 8px; border-left: 2px solid #ff6b00; color: #cccccc;">
                <div style="margin-bottom: 6px;">1. Things always happen exactly the way they&rsquo;re expected to, and there is no need to account for anomalies or problems, because they simply do not happen.</div>
                <div style="margin-bottom: 6px;">2. It is more beneficial to the metrics/image for anything not going as planned to disappear or seem impossible to fix until it times out.</div>
                <div>3. The people behind the system have very little understanding of the real-life workflow, so we&rsquo;re pretty much on our own with this, for the sake of the customers.</div>
              </div>
              <div style="color: #aaaaaa; margin-bottom: 10px;">Credit goes to Lily, a beloved and sorely missed former Problem Solve Veteran, for finally figuring out the exact steps to guide a package back to us from Purgatory. Currently, a good portion of these packages will respond if simply inducted again, though you may have to try several different induct locations until one works (URL1, NC1, DRS1). If that&rsquo;s not working, here are the standard steps:</div>
              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 14px;">You must do it in this order, or it won&rsquo;t work!</div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">1. THE PROBLEM SOLVE PART: Open Problem Solve.</div>
                <div style="margin-top: 2px;">Switch to the Tasks tab in the upper right of the screen.<br/>Scan the package.<br/>It will ask if it is Damaged or Not Damaged.<br/>Hit Damaged.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Open Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_options.jpg" alt="Tasks Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(The explanation: Yes, you are putting it in a damaged queue, but it&rsquo;s temporary. What it is doing is moving the package from where it is stuck in the system to somewhere we can manipulate it again on our end.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">2. Go to the Handover.</div>
                <div style="margin-top: 2px;">You may see two options if you have scanned multiple packages or if others were already waiting in the queue.<br/>&ldquo;Handover packages to problem solve area&rdquo; is the option you want when you selected &ldquo;Damaged&rdquo;.<br/>(You will also see numbers indicating how many packages are waiting, if you&rsquo;re not sure).<br/>Hit &ldquo;Start Handover&rdquo;.<br/>Scan the QR code for NC1.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_handover.jpg" alt="The Handover" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(The explanation: This officially confirms in the system that Problem Solve has the package and it&rsquo;s being worked on, and all connected info updates accordingly.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">3. Switch back to the Problem Solve Overview tab (the Problem Solve main screen).</div>
                <div style="margin-top: 2px;">Scan the package again<br/>If you have options now, you have successfully pulled it out of Tasks (if it&rsquo;s still throwing the error, go back to Tasks and try again, or try the Receive/Induct tricks again).<br/>Hit &ldquo;Package Problem&rdquo;<br/>Hit &ldquo;Packaging/Item Damaged&rdquo;<br/>Continue through the screens, confirming the item(s) NOT damaged, NOT missing<br/>Hit Done (you don&rsquo;t need to print a new label here unless the package happens to need one).</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Overview Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(The explanation: You are officially inspecting the potentially damaged package in Problem Solve now and confirming that nothing is missing and it is not damaged.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">4. Open Receive</div>
                <div style="margin-top: 2px;">Receive the package</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive After Tasks" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(The explanation: If it wasn&rsquo;t off its path before, it is now. You&rsquo;re accepting it back to our site and our system so the routing will pick it back up again.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">5. Open Induct. For inducting on the device, hit &ldquo;Receive packages&rdquo;. Using the Avery, hit &ldquo;Print label &amp; receive&rdquo;</div>
                <div style="margin-top: 2px;">You may have to try different induct locations until something is successful (URL1, NC1, DRS1)</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Induct After Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Induct After Tasks - Location" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(The explanation: Receiving it brought it back to us, but inducting it gives it a destination, whether it&rsquo;s RTFC or going out with the next sort.)</div>
              </div>

              <div>
                <div style="font-weight: bold; color: #ccff00;">6. To see if it worked:</div>
                <div style="margin-top: 2px;">Open Stow and try to stow the package, or scan it again in Problem Solve and confirm that the options and info on the main screen look normal again<br/><br/>If you are able to manipulate the package on the Problem Solve main screen now, but the options look weird (shorter, smaller, just not like they should) &ndash; either you didn&rsquo;t Receive and Induct yet, or it needs to be done again<br/><br/>If it&rsquo;s still throwing the Purgatory error, repeat all the steps again &ndash; sometimes you have to do it a couple of times until it works</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Alternate Steps (When the Above Is Not Working)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4; display: flex; flex-direction: column; gap: 14px;">
              <div>
                <div style="font-weight: bold; color: #ccff00;">1. In Tasks: Hit &ldquo;Not Damaged&rdquo;</div>
                <div style="margin-top: 2px;">Hit &ldquo;Stow Package&rdquo;<br/>See if it lets you stow it or if it just kicks back to Purgatory again</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(The explanation: Purgatory is not always caused by the same issue. Occasionally, you will see packages trapped in stow locations that make no sense, like somewhere in the clusters during an RTS shift and refusing to change, or a package stubbornly assigned to a certain cycle that missed its delivery window. Sometimes this alternative works and sometimes it doesn&rsquo;t.)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">2. Do the Tasks part as standard</div>
                <div style="margin-top: 2px;">In the Overview part, hit &ldquo;Damaged Label&rdquo; instead of &ldquo;Packaging/Item Damaged&rdquo;<br/>Print a new label<br/>Continue on to Receive and Induct</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(The explanation: We don&rsquo;t know why this sometimes works, but its success rate has inspired us to keep it in mind as an option for stubborn Purgatory situations. It is probably because the system is satisfied that the potential damage reported in Tasks was not something to do with an unsalvageable item, but simply a label reprint, and it releases the package from that hold.)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">3. Sometimes they&rsquo;re just STUCK and nothing is working.</div>
                <div style="margin-top: 2px;">Giving the package some time may help.</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(The explanation: Something must have been updating behind the scenes; the same &ldquo;stuck&rdquo; package might suddenly respond to inducting or to the standard steps a few hours later, or suddenly act normal on the next shift.)</div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 5F: MISCELLANEOUS EDGE CASES -->
      <details class="ps-sub">
        <summary class="ps-sum">6. Miscellaneous Edge Cases</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 4px;">THE WAY THE DRIVER MARKED IT GOT IT STARTED (OR STUCK) ON OUR END</div>
          <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 14px;">Easy Fixes</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 18px;">
            Some fixes are quick and easy, and only require recognizing messages and following prompts from what a driver or the system already did. A lot of people seem to be scared to death of these things, and will go to great lengths to hide them rather than ask someone, or lie and argue about why they are impossible to fix. So here&rsquo;s a little breakdown of the most common examples:
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DELIVERED BUT FOUND AT STATION</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">The driver marked the package Delivered, and yet here it is!</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - You&rsquo;ll see this often, especially on empty packages (maybe they have no option for &ldquo;empty&rdquo; and they get penalized for marking it as damaged, or maybe the options are way too close together on their screen; not sure)<br/>
              - The screen gives a prompt to Replan, but it doesn&rsquo;t work; at the bottom, the reason says &ldquo;Delivered but found at station&rdquo;<br/>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delivered_but_found.jpg" alt="Delivered But Found At Station" /></div>
              - For a long time, there was no way to fix this, and we just had to throw them into the RTFC pallet and hope someone was dealing with it back at the FC<br/>
              - Credit goes to Richard for discovering they had FINALLY fixed that, so here is the simple solution:
              <div style="margin-top: 6px; margin-bottom: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #ffffff;">
                * Back out of Problem Solve and open Receive.<br/>
                * Hit &ldquo;Receive packages&rdquo;.<br/>
                * Scan the package to pull it out of that weird "stuck" state and back to us.<br/>
                * Now go back to Problem Solve and you can proceed as normal.
              </div>
              - This also works on most other weird little issues from the way a driver marked something - you&rsquo;ll see some pretty odd things when there are new drivers on the road, so try this before you panic!
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">INVALID ROUTE</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Something was up with the route, or that driver is no longer available to do it.</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - When you scan the package, the prompt you need will pop right up.<br/>
              - Click on it and do whatever it wants you to do in this case, and that&rsquo;s it!<br/>
              - The package gets delayed or reassigned accordingly, and all is well again.
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DROPPED</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">These induct as AMZL and refuse to respond to Receive, Induct, or any Problem Solve actions.</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - The package was removed from the driver&rsquo;s route for any number of reasons on their end (route reduction/consolidation, out of time, damaged/missing, overload).<br/>
              - Now it&rsquo;s stuck on our end (tied to a route that didn&rsquo;t close properly, mapped to a container that&rsquo;s closed or was never received in the first place, or hard-locked to UTR [Cycle 1] where it started).<br/>
              - A manager or PA can go into the Station Operations Dashboard, find the Route ID or Container ID it was dropped from, and force-close it to release the package for processing, but most will not know how or be willing to bother.<br/>
              - Generally, we leave these for the next shift. They usually reset by then, and UTR&rsquo;s Problem Solve is able to get them back out for delivery.
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RETURN TO ORIGIN</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - The package was flagged as cancelled.
              <div style="margin-top: 4px; margin-bottom: 4px; padding-left: 10px; color: #ffffff;">
                * We don&rsquo;t necessarily know from inducting or trying to stow a package that this is the case. It may only come up when scanned in Problem Solve to see why it&rsquo;s acting weird, or in the midst of fixing a different issue already.<br/>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_return_to_origin.jpg" alt="Return to Origin" /></div>
                * It&rsquo;s very straightforward. Hit the &ldquo;Return to origin&rdquo; prompt that popped up on the screen and print the RTFC label.<br/>
                * Stow the package to the pallets.<br/>
                * If it won&rsquo;t stow, try inducting it under URL1 and then try to stow it again.
              </div>
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RELABEL</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - Something about the information or destination on the SLAM label was changed in the system after the package was already in transit, and it&rsquo;s flagged for Problem Solve so it can get an updated label before any more scans or moves.
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_relabel.jpg" alt="Relabel" /></div>
              <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
                * Open Problem Solve and scan the package.<br/>
                * The option to print the new label will be right there on the screen - hit that.<br/>
                * It says &ldquo;Print reverse label&rdquo; at the bottom as the reason, and you can scroll down for more details on what exactly is up with this package if needed.<br/>
                * Cover the old SLAM label with the new one and the package is good to go!
              </div>
            </div>
          </div>
          <!-- Section 6: ADDR -->
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">ADDR</div>
            - Same as or similar to Relabel.
            <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
              * Specifically flagged for an address change while the package was already in transit.<br/>
              * Just like Relabel, scan the package and the prompt to print the updated label will pop right up on the screen.<br/>
              * That&rsquo;s all it needs. It&rsquo;s good to go now!
            </div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

es: `
<div class="ps-wrap">
  <details class="ps-acc orange">
    <summary class="ps-sum">🔧 CORRECCIONES DEL SISTEMA, ANULACIONES Y CASOS ESPECIALES</summary>
    <div class="ps-body">

      <!-- 5A: DELAY -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Retrasar un paquete (Delay a Package)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9203; RETRASAR UN PAQUETE</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Los paquetes que quedaron de un turno anterior deben retrasarse para que el sistema no piense que est&aacute;n faltantes ni pida por error a un conductor que entregue un paquete que en realidad no tiene.
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Abre Problem Solve y escanea el paquete</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pulsa &ldquo;Driver Problem&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pulsa &ldquo;Missort&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Despl&aacute;zate hacia abajo y pulsa &ldquo;Continue solving&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pulsa &ldquo;Cluster Transfer&rdquo; en la siguiente pantalla</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &iexcl;Todo listo!</div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 14px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            Puedes escanear varios paquetes seguidos antes de pulsar Driver Problem y retrasarlos todos de una vez. La regla general cuando tienes muchos es detenerte despu&eacute;s de 10, retrasar esos y luego hacer 10 m&aacute;s. El sistema de Problem Solve es notoriamente propenso a fallos, y no querr&aacute;s llevar 30 paquetes solo para que se congele o se cierre y te haga empezar de nuevo.
          </div>
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed #ff6b00; padding: 12px; border-radius: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 20px;">
            <span style="color: #ff6b00; font-weight: bold;">Muy importante:</span> Ten cuidado de no pulsar &ldquo;Cube out&rdquo; por accidente. En lugar de solo indicar que el paquete termin&oacute; en el lugar equivocado, como hace Missort, esto le dice al sistema que el paquete se qued&oacute; atr&aacute;s porque la camioneta estaba tan llena que f&iacute;sicamente no cab&iacute;a. Aunque t&eacute;cnicamente retrasar&aacute; el paquete para el siguiente ciclo/turno (crash), que es lo que quieres hacer, puede afectar al conductor o distorsionar las m&eacute;tricas innecesariamente. La opci&oacute;n que quieres es &ldquo;Missort&rdquo;.
          </div>
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&iexcl;UNA VEZ M&Aacute;S CON IM&Aacute;GENES!</div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Abre Problem Solve y escanea el paquete</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Pulsa &ldquo;Driver Problem&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Driver Problem" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Pulsa &ldquo;Missort&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_driver_problem_options.jpg" alt="Hit Missort" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Despl&aacute;zate hacia abajo y pulsa &ldquo;Continue solving&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_continue.jpg" alt="Continue Solving" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Pulsa &ldquo;Cluster Transfer&rdquo; en la siguiente pantalla
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_cluster_transfer.jpg" alt="Cluster Transfer" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &iexcl;Todo listo!</div>
          </div>
        </div>
      </details>

      <!-- 5B: MANUAL / FORCE RETURN -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Devoluci&oacute;n manual / Forzar devoluci&oacute;n (Manual / Force Return)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="background-color: #141414; border: 1px solid #333333; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px; margin-bottom: 20px;">
            <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 2px; line-height: 1.3;">Cuando sabes que es una devoluci&oacute;n, pero no hace induct de esa manera</div>
            <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; font-style: italic;">(Probablemente el conductor lo marc&oacute; mal, o error del sistema)</div>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 12px;">
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">En Problem Solve:</div>
              <div style="padding-left: 12px; border-left: 2px solid #ff6b00; color: #ffffff;">Package problem &rarr; Manual return to FC</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">Elige el motivo.</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff; font-weight: bold;">Pulsa &ldquo;Get Manager Approval&rdquo; (bot&oacute;n azul).</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">Despu&eacute;s de la aprobaci&oacute;n, escanea de nuevo en Problem Solve y sigue las indicaciones (Return to origin/Print RTFC label).</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">Guarda (Stow) en OBFC Sortable o Nonsort.</div>
            </div>
            <div style="background-color: #1a1a1a; border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              <div>&bull; Si no permite hacer stow, haz Induct de nuevo bajo URL1.</div>
              <div>&bull; Si eso no funciona, haz Receive e Induct de nuevo.</div>
            </div>
          </div>

          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128308; FORZAR UNA DEVOLUCI&Oacute;N: la explicaci&oacute;n larga</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            A veces los conductores traen de vuelta paquetes que el cliente rechaz&oacute; (duplicado, intent&oacute; cancelarlo pero ya estaba en camino para entrega, se dio cuenta de que no era lo que quer&iacute;a mientras el conductor segu&iacute;a ah&iacute;, etc.) o que tienen una direcci&oacute;n no v&aacute;lida (no existe tal direcci&oacute;n, ese cliente ya no vive ni trabaja ah&iacute;, o debe ser un pedido por suscripci&oacute;n pero el edificio ahora est&aacute; cerrado, pertenece a otra persona, se mud&oacute; a otra direcci&oacute;n o fue destruido).
          </div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            El conductor no siempre marca el paquete correctamente desde su lado, o no puede hacerlo por alguna raz&oacute;n. As&iacute; que cuando lo procesamos, parece un paquete activo que deber&iacute;a salir en la siguiente clasificaci&oacute;n (sort). Pero si ya sabes que ese no es el caso, no te escondas detr&aacute;s de la excusa perezosa de &ldquo;bueno, la etiqueta dice FWD CYCLE&rdquo;.
          </div>
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">Tienes dos opciones aqu&iacute;:</div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">1.</strong> Si el gerente de turno sabe c&oacute;mo hacerlo y crees que realmente lo har&aacute;, expl&iacute;cale por qu&eacute; el paquete es una devoluci&oacute;n (o necesita actualizar su informaci&oacute;n) y p&iacute;dele que abra un ticket para que Servicio al Cliente se encargue.
          </div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">2.</strong> Si est&aacute;n demasiado ocupados o no conf&iacute;as en que no lo vuelvan a tirar directamente al carrito verde mientras est&aacute;s en tu descanso, abre Problem Solve y hazlo RTFC t&uacute; mismo.
            <div style="margin-top: 12px; padding-left: 8px; display: flex; flex-direction: column; gap: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.3);">
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">a.</strong> Escanea el paquete, pulsa &ldquo;Package problem&rdquo; y despl&aacute;zate por las opciones.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Problem Solve Options" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">b.</strong> Pulsa &ldquo;Manual Return to FC&rdquo;.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Manual Return" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">c.</strong> Las opciones son bastante vagas, pero elige la que m&aacute;s se acerque a la situaci&oacute;n.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_options.jpg" alt="Force Return - Reason" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> Ir&aacute; a Manager Approval &ndash; Confirma eso y avisa al gerente de que necesita aprobarlo (prep&aacute;rate para explicar por qu&eacute;).</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_mgr_app.jpg" alt="Force Return - Manager Approval" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> Una vez aprobado, escan&eacute;alo de nuevo en Problem Solve y sigue las indicaciones que aparezcan. Terminar&aacute;s imprimiendo la etiqueta RTFC y lo m&aacute;s probable es que necesites hacerle induct una vez m&aacute;s antes de poder guardarlo (stow).</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4; background-color: rgba(255, 107, 0, 0.04); padding: 8px; border-radius: 4px;"><strong style="color: #ff6b00;">e.</strong> No lo dejes para UTR &ndash; o se reinicia cuando cambia el turno o sus gerentes lo rechazan, y luego quedar&aacute; ah&iacute; en el desorden hasta que se da&ntilde;e o finalmente venza el tiempo mientras el cliente tiene que esperar innecesariamente a que avance lo que sea que haya pasado &ndash; &iexcl;Dale seguimiento y aseg&uacute;rate de que se apruebe antes de irte por la noche!</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">f.</strong> No tengas miedo &ndash; no est&aacute;s haciendo nada malo, sin importar a qui&eacute;n le parezca aterrador o inc&oacute;modo. Le est&aacute;s ahorrando tiempo valioso a todos al no enviar a otro conductor (o al mismo) de vuelta al mismo lugar con el mismo paquete una y otra vez cuando ya sabemos que no tiene sentido.</div>
            </div>
          </div>
        </div>
      </details>

      <!-- 5C: OVERRIDE A FLEX DRIVER -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Anular / Autorizar a un conductor Flex (Override a Flex Driver)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9889; ANULAR / AUTORIZAR A UN CONDUCTOR FLEX</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Cuando no hay un c&oacute;digo de barras para escanear, o no funciona por alguna raz&oacute;n, podemos hacer una anulaci&oacute;n (override) a trav&eacute;s de Problem Solve para permitir que los conductores Flex escaneen sus paquetes.
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pulsa &ldquo;Change&rdquo; arriba a la derecha, justo encima de la barra de b&uacute;squeda (igual que har&iacute;as para Loose Items)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pulsa &ldquo;Driver&rdquo; en el men&uacute; desplegable</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; En el tel&eacute;fono del conductor, escanea el c&oacute;digo QR de su ID (seg&uacute;n su dispositivo, la pantalla y el enlace para mostrarlo pueden variar &ndash; tambi&eacute;n puedes escribir su nombre para ver si aparece)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pulsa la opci&oacute;n &ldquo;Override&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Como motivo, pulsa &ldquo;No Picklist Available&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Confirma, y deber&iacute;a poder empezar a escanear paquetes</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si tiene paquetes en su itinerario que faltan en el carrito, p&iacute;dele que pulse el signo de interrogaci&oacute;n en su tel&eacute;fono o lo que tenga su dispositivo y confirme los paquetes como faltantes.
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">- Aparecer&aacute; un c&oacute;digo QR en su pantalla. Escan&eacute;alo con Problem Solve abierto y conf&iacute;rmalo desde tu lado para quitar esos paquetes de su lista.</div>
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si rechaza un paquete que est&aacute; en su itinerario, escanea el paquete en Problem Solve
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">- Pulsa &ldquo;Driver Problem&rdquo; y luego &ldquo;Driver Rejected&rdquo; para registrar el motivo y quitarlo de su lista.</div>
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si un paquete no se escanea para el conductor, verifica bien que est&eacute; en el carrito correcto. Probablemente simplemente no sea suyo.
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00;">- Pero si muchos o todos los paquetes no se escanean, intenta anular/autorizar al conductor de nuevo, aseg&uacute;rate de que no est&eacute; en la pantalla equivocada o de que haya algo en su cuenta, o consulta con el gerente por si es un problema de registro (check-in) o del sistema.</div>
            </div>
            <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si se&ntilde;ala un paquete en su carrito que no est&aacute; en su lista, simplemente d&eacute;jalo a un lado. Con suerte descubrir&aacute;s a qu&eacute; carrito pertenece antes de que sea demasiado tarde, pero muchas veces estar&aacute; demasiado ca&oacute;tico ah&iacute; afuera como para ocuparse en el momento. Es normal que queden algunos paquetes sobrantes despu&eacute;s de que salen los conductores Flex.
            </div>
          </div>
        </div>
      </details>

      <!-- 5D: AD HOC LABELS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Etiquetas Ad Hoc (Reimprimir etiquetas atascadas)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="color: #ff6b00; font-weight: bold; margin-bottom: 14px;">T&eacute;cnicamente no es algo de Problem Solve, pero puede ayudar a &ldquo;destrabar&rdquo; un Purgatory terco u otro error raro.</div>
          <div style="margin-bottom: 16px; display: flex; flex-direction: column; gap: 10px;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; En la pantalla principal del dispositivo, abre Print Labels.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Escanea el paquete.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Obtendr&aacute;s un duplicado de la etiqueta original o una versi&oacute;n actualizada que refleja el estado actual real del paquete, dependiendo de lo que estuviera pasando con &eacute;l.
              <div style="margin-top: 6px; padding-left: 12px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* De cualquier modo, hacer esto a veces puede destrabar las cosas y hacer que vuelva a responder en Problem Solve.</div>
            </div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">Por lo general, no usamos esto para reimprimir una etiqueta a menos que lo hagamos para resolver un problema para el que ya agotamos todas las dem&aacute;s ideas.</div>
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem; color: #aaaaaa;">
            <div style="background-color: rgba(204, 255, 0, 0.04); border-left: 4px solid #ccff00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">Reimpresi&oacute;n normal de etiqueta:</strong> Para una reimpresi&oacute;n normal de etiqueta, solo escanea el paquete en Problem Solve, pulsa Package Problem y pulsa Damaged Label.</div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">Reimpresi&oacute;n en tarima/palet cerrado:</strong> Para reimprimir la etiqueta de una tarima o palet cerrado, escanea algunos paquetes en la tarima (lo que funcione o lo que te pida el dispositivo), pulsa Pallet Problem y sigue las indicaciones para imprimir una nueva etiqueta. Lo que te pida puede variar.</div>
          </div>
        </div>
      </details>

      <!-- 5E: TASKS PURGATORY -->
      <details class="ps-sub">
        <summary class="ps-sum">5. Tasks Purgatory (Atascado en el bucle de Tasks)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div class="ps-img-box" style="margin-top: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_purgatory_banner_isolated.jpg" alt="Tasks Purgatory Device Banner" /></div>
          <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <strong>Sigue dici&eacute;ndote que trabajes el paquete en Tasks sin importar lo que hagas.</strong><br/>
            <span style="color: #ff6b00; font-weight: bold;">NO tires esto autom&aacute;ticamente a RTFC. Un error del sistema no significa cancelado.</span>
          </div>
          <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 10px;">&#128203; Secuencia de soluci&oacute;n r&aacute;pida</div>
          <div style="background-color: #141414; border: 1px solid #333333; padding: 14px; border-radius: 6px; margin-bottom: 14px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">1. INDUCT <span style="font-weight: normal; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si eso no ayud&oacute;, entonces sigue esta secuencia:</span></div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00; margin-left: 4px; display: flex; flex-direction: column; gap: 10px;">
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">TASKS</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span></div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">Handover</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ccff00; font-weight: bold;">NC1</span></div>
              <div>
                <span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">OVERVIEW</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span>
                <div style="margin-top: 4px; font-size: 0.85rem; color: #aaaaaa; padding-left: 10px; border-left: 1px dashed #ff6b00;">Confirma que no est&aacute; da&ntilde;ado ni faltante <span style="color: #ccff00; font-weight: bold;">&rarr; Done</span></div>
              </div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">RECEIVE</span></div>
              <div><span style="background-color: #ccff00; color: #000000; padding: 2px 6px; border-radius: 3px; font-weight: bold;">INDUCT</span></div>
            </div>
          </div>

          <div class="ps-qr-card">
            <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">ESCANEAR PARA HANDOVER (NC1)</div>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEsAAABLAQAAAAAQNUdHAAAAiklEQVR4nJWSwQ0DMQgEBzew7iD9d5USuAo28sm65KREEB4Wj9FoDeBUykIMrvpoSWsx6ed3YLzbAO+mZFEB3DLgVZ0MQxwRER1vQAoOmA02Ya4n6wye4IRHI0Nen6y97Lk1vGNOiFnI/p/DEESc4v7eqPeG9iB+HeKNtSRbbrA+xVInr6002fG+ANFJOKanVi+FAAAAAElFTkSuQmCC" alt="NC1 QR Code" />
            <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">NC1</div>
          </div>

          <details class="ps-sub" style="margin-top: 12px;">
            <summary class="ps-sum">La versi&oacute;n larga (Paso a paso con capturas y explicaciones)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="color: #aaaaaa; margin-bottom: 10px;">El sistema est&aacute; programado bajo premisas exasperantes:</div>
              <div style="margin-bottom: 14px; padding-left: 8px; border-left: 2px solid #ff6b00; color: #cccccc;">
                <div style="margin-bottom: 6px;">1. Las cosas siempre ocurren exactamente de la manera en que se esperan, y no hace falta prever anomal&iacute;as ni problemas, porque simplemente no pasan.</div>
                <div style="margin-bottom: 6px;">2. Es m&aacute;s favorable para las m&eacute;tricas/imagen que cualquier cosa que no salga seg&uacute;n lo previsto desaparezca o parezca imposible de arreglar hasta que venza el tiempo.</div>
                <div>3. Quienes est&aacute;n detr&aacute;s del sistema tienen muy poca comprensi&oacute;n del flujo de trabajo en la vida real, as&iacute; que estamos pr&aacute;cticamente solos en esto, por el bien de los clientes.</div>
              </div>
              <div style="color: #aaaaaa; margin-bottom: 10px;">El cr&eacute;dito es para Lily, una querida y muy extra&ntilde;ada exveterana de Problem Solve, por descubrir finalmente los pasos exactos para guiar un paquete de vuelta hacia nosotros desde el Purgatory. Actualmente, una buena parte de estos paquetes responder&aacute; si simplemente se le hace induct de nuevo, aunque es posible que tengas que probar varios lugares de induct hasta que uno funcione (URL1, NC1, DRS1). Si eso no funciona, aqu&iacute; est&aacute;n los pasos est&aacute;ndar:</div>
              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 14px;">&iexcl;Debes hacerlo en este orden, o no funcionar&aacute;!</div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">1. LA PARTE DE PROBLEM SOLVE: Abre Problem Solve.</div>
                <div style="margin-top: 2px;">Cambia a la pesta&ntilde;a Tasks arriba a la derecha de la pantalla.<br/>Escanea el paquete.<br/>Preguntar&aacute; si est&aacute; Damaged o Not Damaged.<br/>Pulsa Damaged.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Open Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_options.jpg" alt="Tasks Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(La explicaci&oacute;n: S&iacute;, lo est&aacute;s poniendo en una cola de da&ntilde;ados, pero es temporal. Lo que hace es mover el paquete de donde est&aacute; atascado en el sistema a un lugar donde podemos manipularlo de nuevo desde nuestro lado.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">2. Ve al Handover.</div>
                <div style="margin-top: 2px;">Puedes ver dos opciones si escaneaste varios paquetes o si otros ya estaban esperando en la cola.<br/>&ldquo;Handover packages to problem solve area&rdquo; es la opci&oacute;n que quieres cuando seleccionaste &ldquo;Damaged&rdquo;.<br/>(Tambi&eacute;n ver&aacute;s n&uacute;meros que indican cu&aacute;ntos paquetes est&aacute;n esperando, por si no est&aacute;s seguro).<br/>Pulsa &ldquo;Start Handover&rdquo;.<br/>Escanea el c&oacute;digo QR de NC1.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_handover.jpg" alt="The Handover" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(La explicaci&oacute;n: Esto confirma oficialmente en el sistema que Problem Solve tiene el paquete y que se est&aacute; trabajando en &eacute;l, y toda la informaci&oacute;n conectada se actualiza en consecuencia.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">3. Vuelve a la pesta&ntilde;a Problem Solve Overview (la pantalla principal de Problem Solve).</div>
                <div style="margin-top: 2px;">Escanea el paquete de nuevo<br/>Si ahora tienes opciones, lograste sacarlo de Tasks (si sigue lanzando el error, vuelve a Tasks e int&eacute;ntalo de nuevo, o vuelve a probar los trucos de Receive/Induct).<br/>Pulsa &ldquo;Package Problem&rdquo;<br/>Pulsa &ldquo;Packaging/Item Damaged&rdquo;<br/>Contin&uacute;a por las pantallas confirmando que el/los art&iacute;culo(s) NO est&aacute;n da&ntilde;ados y NO faltan<br/>Pulsa Done (no necesitas imprimir una etiqueta nueva aqu&iacute; a menos que el paquete necesite una).</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Overview Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(La explicaci&oacute;n: Ahora est&aacute;s inspeccionando oficialmente el paquete potencialmente da&ntilde;ado en Problem Solve y confirmando que no falta nada y que no est&aacute; da&ntilde;ado.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">4. Abre Receive</div>
                <div style="margin-top: 2px;">Haz Receive del paquete</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive After Tasks" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(La explicaci&oacute;n: Si no estaba fuera de su ruta antes, ahora lo est&aacute;. Lo est&aacute;s aceptando de vuelta en nuestro sitio y nuestro sistema para que el enrutamiento lo retome.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">5. Abre Induct. Para hacer induct en el dispositivo, pulsa &ldquo;Receive packages&rdquo;. Usando la Avery, pulsa &ldquo;Print label &amp; receive&rdquo;</div>
                <div style="margin-top: 2px;">Es posible que tengas que probar diferentes ubicaciones de induct hasta que alguna tenga &eacute;xito (URL1, NC1, DRS1)</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Induct After Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Induct After Tasks - Location" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(La explicaci&oacute;n: Hacer Receive lo trajo de vuelta con nosotros, pero hacer Induct le da un destino, ya sea RTFC o salir en la siguiente clasificaci&oacute;n.)</div>
              </div>

              <div>
                <div style="font-weight: bold; color: #ccff00;">6. Para ver si funcion&oacute;:</div>
                <div style="margin-top: 2px;">Abre Stow e intenta guardar el paquete, o escan&eacute;alo de nuevo en Problem Solve y confirma que las opciones y la informaci&oacute;n en la pantalla principal vuelven a verse normales<br/><br/>Si puedes manipular el paquete en la pantalla principal de Problem Solve ahora, pero las opciones se ven raras (m&aacute;s cortas, m&aacute;s peque&ntilde;as, simplemente no como deber&iacute;an) &ndash; o todav&iacute;a no hiciste Receive e Induct, o hay que hacerlo de nuevo<br/><br/>Si sigue lanzando el error de Purgatory, repite todos los pasos de nuevo &ndash; a veces hay que hacerlo un par de veces hasta que funcione</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Pasos alternativos (Cuando lo anterior no funciona)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4; display: flex; flex-direction: column; gap: 14px;">
              <div>
                <div style="font-weight: bold; color: #ccff00;">1. En Tasks: Pulsa &ldquo;Not Damaged&rdquo;</div>
                <div style="margin-top: 2px;">Pulsa &ldquo;Stow Package&rdquo;<br/>Mira si te deja guardarlo o si simplemente rebota de vuelta a Purgatory</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(La explicaci&oacute;n: Purgatory no siempre es causado por el mismo problema. De vez en cuando ver&aacute;s paquetes atrapados en ubicaciones de stow sin sentido, como en alg&uacute;n lugar de los cl&uacute;steres durante un turno RTS neg&aacute;ndose a cambiar, o un paquete asignado terca y obstinadamente a cierto ciclo cuya ventana de entrega perdi&oacute;. A veces esta alternativa funciona y a veces no.)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">2. Haz la parte de Tasks como es est&aacute;ndar</div>
                <div style="margin-top: 2px;">En la parte de Overview, pulsa &ldquo;Damaged Label&rdquo; en lugar de &ldquo;Packaging/Item Damaged&rdquo;<br/>Imprime una etiqueta nueva<br/>Contin&uacute;a hacia Receive e Induct</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(La explicaci&oacute;n: No sabemos por qu&eacute; esto funciona a veces, pero su tasa de &eacute;xito nos ha inspirado a tenerlo presente como opci&oacute;n para situaciones tercas de Purgatory. Probablemente se deba a que el sistema queda satisfecho de que el da&ntilde;o potencial reportado en Tasks no era algo relacionado con un art&iacute;culo irrecuperable, sino simplemente una reimpresi&oacute;n de etiqueta, y libera el paquete de esa retenci&oacute;n.)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">3. A veces simplemente est&aacute;n ATASCADOS y nada funciona.</div>
                <div style="margin-top: 2px;">Darle algo de tiempo al paquete puede ayudar.</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(La explicaci&oacute;n: Algo debe haber estado actualiz&aacute;ndose entre bastidores; el mismo paquete &ldquo;atascado&rdquo; puede responder de repente al induct o a los pasos est&aacute;ndar unas horas m&aacute;s tarde, o comportarse con normalidad en el siguiente turno.)</div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 5F: MISCELLANEOUS EDGE CASES -->
      <details class="ps-sub">
        <summary class="ps-sum">6. Casos especiales varios (Miscellaneous Edge Cases)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 4px;">LA FORMA EN QUE LO MARC&Oacute; EL CONDUCTOR LO INICI&Oacute; (O ATASC&Oacute;) DE NUESTRO LADO</div>
          <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 14px;">Soluciones f&aacute;ciles</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 18px;">
            Algunas soluciones son r&aacute;pidas y f&aacute;ciles, y solo requieren reconocer mensajes y seguir indicaciones a partir de lo que un conductor o el sistema ya hizo. Mucha gente parece tenerles p&aacute;nico y har&aacute; lo que sea por ocultarlas en lugar de preguntar a alguien, o mentir&aacute; y discutir&aacute; sobre por qu&eacute; son imposibles de arreglar. As&iacute; que aqu&iacute; tienes un peque&ntilde;o desglose de los ejemplos m&aacute;s comunes:
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DELIVERED BUT FOUND AT STATION</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">&iexcl;El conductor marc&oacute; el paquete como Delivered, y sin embargo aqu&iacute; est&aacute;!</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Ver&aacute;s esto a menudo, especialmente en paquetes vac&iacute;os (tal vez no tienen una opci&oacute;n de &ldquo;vac&iacute;o&rdquo; y los penalizan si lo marcan como da&ntilde;ado, o tal vez las opciones est&aacute;n demasiado juntas en su pantalla; no estoy segura)<br/>
- La pantalla muestra una indicaci&oacute;n para Replan, pero no funciona; abajo, el motivo dice &ldquo;Delivered but found at station&rdquo;<br/>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delivered_but_found.jpg" alt="Delivered But Found At Station" /></div>
- Durante mucho tiempo, no hab&iacute;a forma de arreglar esto, y simplemente ten&iacute;amos que tirarlos al palet/tarima RTFC y esperar que alguien se encargara de vuelta en el FC<br/>
- El cr&eacute;dito es para Richard por descubrir que POR FIN lo hab&iacute;an arreglado, as&iacute; que aqu&iacute; est&aacute; la soluci&oacute;n sencilla:
              <div style="margin-top: 6px; margin-bottom: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #ffffff;">
- Sal de Problem Solve y abre Receive.<br/>
- Pulsa &ldquo;Receive packages&rdquo;.<br/>
- Escanea el paquete para sacarlo de ese estado raro de &ldquo;atascado&rdquo; y traerlo de vuelta con nosotros.<br/>
- Ahora vuelve a Problem Solve y podr&aacute;s continuar con normalidad.
              </div>
- Esto tambi&eacute;n funciona en la mayor&iacute;a de los dem&aacute;s peque&ntilde;os problemas raros por la forma en que un conductor marc&oacute; algo &ndash; ver&aacute;s cosas bastante extra&ntilde;as cuando hay conductores nuevos en la ruta, &iexcl;as&iacute; que prueba esto antes de entrar en p&aacute;nico!
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">INVALID ROUTE</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Algo pas&oacute; con la ruta, o ese conductor ya no est&aacute; disponible para hacerla.</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Cuando escanees el paquete, aparecer&aacute; justo ah&iacute; la indicaci&oacute;n que necesitas.<br/>
- Haz clic en ella y haz lo que te pida hacer en este caso, &iexcl;y listo!<br/>
- El paquete se retrasa o reasigna seg&uacute;n corresponda, y todo vuelve a la normalidad.
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DROPPED</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Hacen induct como AMZL y se niegan a responder a Receive, Induct o cualquier acci&oacute;n en Problem Solve.</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- El paquete fue retirado de la ruta del conductor por cualquier cantidad de razones de su lado (reducci&oacute;n/consolidaci&oacute;n de ruta, falta de tiempo, da&ntilde;ado/faltante, sobrecarga).<br/>
- Ahora est&aacute; atascado de nuestro lado (vinculado a una ruta que no cerr&oacute; correctamente, asignado a un contenedor que est&aacute; cerrado o nunca se recibi&oacute; en primer lugar, o bloqueado r&iacute;gidamente en UTR [Cycle 1] donde comenz&oacute;).<br/>
- Un gerente o PA puede entrar al Station Operations Dashboard, buscar el Route ID o Container ID del que fue retirado (dropped) y forzar su cierre para liberar el paquete y procesarlo, pero la mayor&iacute;a no sabr&aacute; c&oacute;mo hacerlo o no querr&aacute; molestarse.<br/>
- Por lo general, dejamos estos para el siguiente turno. Por lo general se reinician para entonces, y el Problem Solve de UTR puede sacarlos de nuevo a entrega.
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RETURN TO ORIGIN</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- El paquete fue marcado como cancelado.
              <div style="margin-top: 4px; margin-bottom: 4px; padding-left: 10px; color: #ffffff;">
- No necesariamente lo sabemos al hacer induct o al intentar guardar (stow) un paquete. A veces solo aparece cuando se escanea en Problem Solve para ver por qu&eacute; se comporta raro, o mientras ya se est&aacute; arreglando otro problema.<br/>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_return_to_origin.jpg" alt="Return to Origin" /></div>
- Es muy directo. Pulsa la indicaci&oacute;n &ldquo;Return to origin&rdquo; que apareci&oacute; en pantalla e imprime la etiqueta RTFC.<br/>
- Guarda (Stow) el paquete en las tarimas/palets.<br/>
- Si no permite hacer stow, intenta hacerle induct bajo URL1 y luego vuelve a intentar guardarlo.
              </div>
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RELABEL</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Algo en la informaci&oacute;n o el destino en la etiqueta SLAM se cambi&oacute; en el sistema despu&eacute;s de que el paquete ya estaba en tr&aacute;nsito, y est&aacute; marcado para Problem Solve para que obtenga una etiqueta actualizada antes de cualquier otro escaneo o movimiento.
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_relabel.jpg" alt="Relabel" /></div>
              <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
- Abre Problem Solve y escanea el paquete.<br/>
- La opci&oacute;n para imprimir la nueva etiqueta estar&aacute; ah&iacute; mismo en la pantalla &ndash; p&uacute;lsala.<br/>
- Abajo dice &ldquo;Print reverse label&rdquo; como motivo, y puedes desplazarte hacia abajo para ver m&aacute;s detalles sobre qu&eacute; pasa exactamente con este paquete si hace falta.<br/>
- &iexcl;Cubre la etiqueta SLAM anterior con la nueva y el paquete est&aacute; listo para salir!
              </div>
            </div>
          </div>
          <!-- Section 6: ADDR -->
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">ADDR</div>
- Igual o similar a Relabel.
            <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
- Marcado espec&iacute;ficamente por un cambio de direcci&oacute;n mientras el paquete ya estaba en tr&aacute;nsito.<br/>
- Al igual que con Relabel, escanea el paquete y la indicaci&oacute;n para imprimir la etiqueta actualizada aparecer&aacute; directamente en la pantalla.<br/>
- Eso es todo lo que necesita. &iexcl;Ya est&aacute; listo!
            </div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

fr: `
<div class="ps-wrap">
  <details class="ps-acc orange">
    <summary class="ps-sum">🔧 CORRECTIONS SYST&Egrave;ME, FOR&Ccedil;AGES ET CAS PARTICULIERS</summary>
    <div class="ps-body">

      <!-- 5A: DELAY -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Retarder un colis (Delay a Package)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9203; RETARDER UN COLIS</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Les colis laiss&eacute;s sur place lors d&rsquo;un quart pr&eacute;c&eacute;dent doivent &ecirc;tre retard&eacute;s afin que le syst&egrave;me ne les croie pas manquants ou n&rsquo;invite pas par erreur un chauffeur &agrave; livrer un colis qu&rsquo;il n&rsquo;a pas r&eacute;ellement.
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Ouvrez Problem Solve et scannez le colis</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur &laquo; Driver Problem &raquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur &laquo; Missort &raquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Faites d&eacute;filer vers le bas et appuyez sur &laquo; Continue solving &raquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur &laquo; Cluster Transfer &raquo; sur l&rsquo;&eacute;cran suivant</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; C&rsquo;est tout !</div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 14px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            Vous pouvez scanner plusieurs colis d&rsquo;affil&eacute;e avant d&rsquo;appuyer sur Driver Problem et tous les retarder en une seule fois. En r&egrave;gle g&eacute;n&eacute;rale, lorsque vous en avez beaucoup, arr&ecirc;tez-vous apr&egrave;s 10, retardez-les, puis faites-en 10 de plus. Le syst&egrave;me Problem Solve est r&eacute;put&eacute; pour ses bugs, et vous ne voulez pas en &ecirc;tre &agrave; 30 colis pour qu&rsquo;il se fige ou plante et vous oblige &agrave; tout recommencer.
          </div>
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed #ff6b00; padding: 12px; border-radius: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 20px;">
            <span style="color: #ff6b00; font-weight: bold;">Tr&egrave;s important :</span> Veillez &agrave; ne pas appuyer par erreur sur &laquo; Cube out &raquo;. Plut&ocirc;t que de simplement indiquer que le colis s&rsquo;est retrouv&eacute; au mauvais endroit, comme le fait Missort, cela indique au syst&egrave;me que le colis a &eacute;t&eacute; laiss&eacute; sur place parce que la camionnette &eacute;tait tellement pleine qu&rsquo;il ne pouvait physiquement pas rentrer. Bien que cela retarde techniquement le colis pour la prochaine vague (crash) ou le prochain quart, ce que vous voulez faire, cela peut affecter le chauffeur ou fausser les indicateurs inutilement. L&rsquo;option souhait&eacute;e est &laquo; Missort &raquo;.
          </div>
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">ENCORE UNE FOIS EN IMAGES !</div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Ouvrez Problem Solve et scannez le colis</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Appuyez sur &laquo; Driver Problem &raquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Driver Problem" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Appuyez sur &laquo; Missort &raquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_driver_problem_options.jpg" alt="Hit Missort" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Faites d&eacute;filer vers le bas et appuyez sur &laquo; Continue solving &raquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_continue.jpg" alt="Continue Solving" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Appuyez sur &laquo; Cluster Transfer &raquo; sur l&rsquo;&eacute;cran suivant
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_cluster_transfer.jpg" alt="Cluster Transfer" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; C&rsquo;est tout !</div>
          </div>
        </div>
      </details>

      <!-- 5B: MANUAL / FORCE RETURN -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Retour manuel / Forcer un retour (Manual / Force Return)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="background-color: #141414; border: 1px solid #333333; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px; margin-bottom: 20px;">
            <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 2px; line-height: 1.3;">Lorsque vous savez que c&rsquo;est un retour, mais qu&rsquo;il ne s&rsquo;enregistre pas ainsi &agrave; l&rsquo;induct</div>
            <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; font-style: italic;">(Le chauffeur l&rsquo;a probablement mal marqu&eacute;, ou erreur syst&egrave;me)</div>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 12px;">
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">Dans Problem Solve :</div>
              <div style="padding-left: 12px; border-left: 2px solid #ff6b00; color: #ffffff;">Package problem &rarr; Manual return to FC</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">Choisissez la raison.</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff; font-weight: bold;">Appuyez sur &laquo; Get Manager Approval &raquo; (bouton bleu).</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">Apr&egrave;s approbation, scannez &agrave; nouveau dans Problem Solve et suivez les invites (Return to origin/Print RTFC label).</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">Rangez (Stow) en OBFC Sortable ou Nonsort.</div>
            </div>
            <div style="background-color: #1a1a1a; border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              <div>&bull; S&rsquo;il refuse de se ranger, faites un Induct &agrave; nouveau sous URL1.</div>
              <div>&bull; Si cela ne fonctionne pas, faites Receive puis Induct &agrave; nouveau.</div>
            </div>
          </div>

          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128308; FORCER UN RETOUR : l&rsquo;explication d&eacute;taill&eacute;e</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            Les chauffeurs rapportent parfois des colis refus&eacute;s par le client (doublon, tentative d&rsquo;annulation alors qu&rsquo;il &eacute;tait d&eacute;j&agrave; en livraison, constatation que ce n&rsquo;&eacute;tait pas ce qu&rsquo;il voulait pendant que le chauffeur &eacute;tait encore l&agrave;, etc.) ou ayant une adresse invalide (adresse inexistante, le client n&rsquo;habite ou ne travaille plus l&agrave;, ou c&rsquo;est forc&eacute;ment un abonnement mais le b&acirc;timent est d&eacute;sormais ferm&eacute;, appartient &agrave; quelqu&rsquo;un d&rsquo;autre, a d&eacute;m&eacute;nag&eacute; ou a &eacute;t&eacute; d&eacute;truit).
          </div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Le chauffeur ne marque pas toujours le colis correctement de son c&ocirc;t&eacute;, ou ne le peut pas pour une raison quelconque. Alors, lorsque nous le traitons, il ressemble &agrave; un colis actif qui doit repartir au prochain tri. Mais si vous savez d&eacute;j&agrave; que ce n&rsquo;est pas le cas, ne vous cachez pas derri&egrave;re l&rsquo;excuse paresseuse &laquo; bah, l&rsquo;&eacute;tiquette indique FWD CYCLE &raquo;.
          </div>
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">Vous avez deux options ici :</div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">1.</strong> Si le responsable de service sait comment faire et que vous pensez qu&rsquo;il le fera r&eacute;ellement, expliquez pourquoi le colis est un retour (ou a besoin d&rsquo;une mise &agrave; jour de ses informations) et demandez-lui d&rsquo;ouvrir un ticket pour que le Service client s&rsquo;en occupe.
          </div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">2.</strong> S&rsquo;il est trop occup&eacute; ou que vous ne lui faites pas confiance pour ne pas le rejeter directement sur le chariot vert pendant votre pause, ouvrez Problem Solve et passez-le vous-m&ecirc;me en RTFC.
            <div style="margin-top: 12px; padding-left: 8px; display: flex; flex-direction: column; gap: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.3);">
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">a.</strong> Scannez le colis, appuyez sur &laquo; Package problem &raquo; et faites d&eacute;filer les options.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Problem Solve Options" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">b.</strong> Appuyez sur &laquo; Manual Return to FC &raquo;.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Manual Return" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">c.</strong> Les options sont assez vagues, mais choisissez celle qui se rapproche le plus de la situation.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_options.jpg" alt="Force Return - Reason" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> Il passera en Manager Approval &ndash; Confirmez et signalez au responsable qu&rsquo;il doit l&rsquo;approuver (soyez pr&ecirc;t &agrave; expliquer pourquoi).</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_mgr_app.jpg" alt="Force Return - Manager Approval" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> Une fois approuv&eacute;, scannez-le &agrave; nouveau dans Problem Solve et suivez les invites. Vous finirez par imprimer l&rsquo;&eacute;tiquette RTFC et devrez tr&egrave;s probablement l&rsquo;inducter une fois de plus avant de pouvoir le ranger.</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4; background-color: rgba(255, 107, 0, 0.04); padding: 8px; border-radius: 4px;"><strong style="color: #ff6b00;">e.</strong> Ne le laissez pas pour UTR &ndash; soit il se r&eacute;initialise au changement de quart, soit leurs responsables le refusent, et il restera l&agrave; dans le fouillis jusqu&rsquo;&agrave; ce qu&rsquo;il soit endommag&eacute; ou qu&rsquo;il expire finalement, pendant que le client doit attendre inutilement que les choses avancent sur le probl&egrave;me &ndash; Faites le suivi et assurez-vous qu&rsquo;il est approuv&eacute; avant de partir le soir !</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">f.</strong> N&rsquo;ayez pas peur &ndash; vous ne faites rien de mal, peu importe qui trouve cela effrayant ou g&ecirc;nant. Vous faites gagner un temps pr&eacute;cieux &agrave; tout le monde en &eacute;vitant de renvoyer un autre chauffeur (ou le m&ecirc;me) au m&ecirc;me endroit avec le m&ecirc;me colis alors que nous savons d&eacute;j&agrave; que c&rsquo;est inutile.</div>
            </div>
          </div>
        </div>
      </details>

      <!-- 5C: OVERRIDE A FLEX DRIVER -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Forcer l&rsquo;acc&egrave;s d&rsquo;un chauffeur Flex (Override a Flex Driver)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9889; FORCER L&rsquo;ACC&Egrave;S D&rsquo;UN CHAUFFEUR FLEX</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Lorsqu&rsquo;il n&rsquo;y a pas de code-barres &agrave; scanner ou qu&rsquo;il ne fonctionne pas pour une raison quelconque, nous pouvons effectuer un override via Problem Solve pour permettre aux chauffeurs Flex de scanner leurs colis.
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur &laquo; Change &raquo; en haut &agrave; droite, juste au-dessus de la barre de recherche (comme pour les Loose Items)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur &laquo; Driver &raquo; dans le menu d&eacute;roulant</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Sur le t&eacute;l&eacute;phone du chauffeur, scannez le code QR de son identifiant (selon l&rsquo;appareil, la page et le lien pour l&rsquo;afficher peuvent varier &ndash; vous pouvez aussi saisir son nom pour voir s&rsquo;il appara&icirc;t)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur l&rsquo;option &laquo; Override &raquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Comme motif, appuyez sur &laquo; No Picklist Available &raquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Confirmez, et il devrait pouvoir commencer &agrave; scanner les colis</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              S&rsquo;il a des colis sur son itin&eacute;raire qui manquent sur le chariot, demandez-lui d&rsquo;appuyer sur le point d&rsquo;interrogation sur son t&eacute;l&eacute;phone ou ce que propose son appareil et de confirmer les colis comme manquants.
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">- Un code QR appara&icirc;tra sur son &eacute;cran. Scannez-le avec Problem Solve ouvert et confirmez de votre c&ocirc;t&eacute; pour retirer ces colis de sa liste.</div>
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              S&rsquo;il refuse un colis qui figure sur son itin&eacute;raire, scannez le colis dans Problem Solve
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">- Appuyez sur &laquo; Driver Problem &raquo; puis sur &laquo; Driver Rejected &raquo; pour enregistrer le motif et le retirer de sa liste.</div>
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si un colis ne se scanne pas pour le chauffeur, v&eacute;rifiez bien qu&rsquo;il est sur le bon chariot. Il n&rsquo;est probablement tout simplement pas &agrave; lui.
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00;">- Mais si beaucoup de colis ou tous ne se scannent pas, essayez &agrave; nouveau de forcer l&rsquo;acc&egrave;s du chauffeur, v&eacute;rifiez qu&rsquo;il n&rsquo;est pas sur la mauvaise page ou qu&rsquo;il n&rsquo;y a pas un souci sur son compte, ou v&eacute;rifiez avec le responsable au cas o&ugrave; ce serait un probl&egrave;me d&rsquo;enregistrement (check-in) ou de syst&egrave;me.</div>
            </div>
            <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              S&rsquo;il signale un colis sur son chariot qui ne figure pas sur sa liste, mettez-le simplement de c&ocirc;t&eacute;. Avec un peu de chance, vous trouverez &agrave; quel chariot il appartient avant qu&rsquo;il ne soit trop tard, mais souvent ce sera trop mouvement&eacute; dehors pour s&rsquo;en occuper. Il est normal d&rsquo;avoir quelques colis restants apr&egrave;s le d&eacute;part des chauffeurs Flex.
            </div>
          </div>
        </div>
      </details>

      <!-- 5D: AD HOC LABELS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. &Eacute;tiquettes Ad Hoc (R&eacute;impression d&rsquo;&eacute;tiquettes bloqu&eacute;es)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="color: #ff6b00; font-weight: bold; margin-bottom: 14px;">Techniquement, ce n&rsquo;est pas une fonction de Problem Solve, mais cela peut aider &agrave; &laquo; d&eacute;bloquer &raquo; un Purgatory r&eacute;calcitrant ou une autre erreur &eacute;trange.</div>
          <div style="margin-bottom: 16px; display: flex; flex-direction: column; gap: 10px;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Sur l&rsquo;&eacute;cran principal de l&rsquo;appareil, ouvrez Print Labels.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Scannez le colis.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Vous obtiendrez soit un double de l&rsquo;&eacute;tiquette d&rsquo;origine, soit une version mise &agrave; jour refl&eacute;tant l&rsquo;&eacute;tat actuel r&eacute;el du colis, selon ce qui se passait avec lui.
              <div style="margin-top: 6px; padding-left: 12px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Quoi qu&rsquo;il en soit, faire cela peut parfois faire avancer les choses et le rendre &agrave; nouveau r&eacute;actif dans Problem Solve.</div>
            </div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">En g&eacute;n&eacute;ral, nous n&rsquo;utilisons pas cela pour r&eacute;imprimer une &eacute;tiquette sauf si nous le faisons pour r&eacute;soudre un probl&egrave;me pour lequel nous avons d&eacute;j&agrave; &eacute;puis&eacute; toutes les autres id&eacute;es.</div>
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem; color: #aaaaaa;">
            <div style="background-color: rgba(204, 255, 0, 0.04); border-left: 4px solid #ccff00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">R&eacute;impression normale d&rsquo;&eacute;tiquette :</strong> Pour une r&eacute;impression normale d&rsquo;&eacute;tiquette, scannez simplement le colis dans Problem Solve, appuyez sur Package Problem, puis sur Damaged Label.</div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">R&eacute;impression sur palette ferm&eacute;e :</strong> Pour r&eacute;imprimer l&rsquo;&eacute;tiquette d&rsquo;une palette ferm&eacute;e, scannez quelques colis sur la palette (ce qui fonctionne ou ce que l&rsquo;appareil vous demande de faire), appuyez sur Pallet Problem et suivez les invites pour imprimer une nouvelle &eacute;tiquette. Ce qu&rsquo;il vous demande peut varier.</div>
          </div>
        </div>
      </details>

      <!-- 5E: TASKS PURGATORY -->
      <details class="ps-sub">
        <summary class="ps-sum">5. Tasks Purgatory (Bloqu&eacute; dans la boucle Tasks)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div class="ps-img-box" style="margin-top: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_purgatory_banner_isolated.jpg" alt="Tasks Purgatory Device Banner" /></div>
          <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <strong>Il continue de vous demander de traiter le colis dans Tasks quoi que vous fassiez.</strong><br/>
            <span style="color: #ff6b00; font-weight: bold;">Ne jetez PAS automatiquement cela en RTFC. Une erreur syst&egrave;me ne signifie pas annul&eacute;.</span>
          </div>
          <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 10px;">&#128203; S&eacute;quence de correction rapide</div>
          <div style="background-color: #141414; border: 1px solid #333333; padding: 14px; border-radius: 6px; margin-bottom: 14px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">1. INDUCT <span style="font-weight: normal; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si cela n&rsquo;a pas aid&eacute;, suivez cette s&eacute;quence :</span></div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00; margin-left: 4px; display: flex; flex-direction: column; gap: 10px;">
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">TASKS</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span></div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">Handover</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ccff00; font-weight: bold;">NC1</span></div>
              <div>
                <span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">OVERVIEW</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span>
                <div style="margin-top: 4px; font-size: 0.85rem; color: #aaaaaa; padding-left: 10px; border-left: 1px dashed #ff6b00;">Confirmez qu&rsquo;il n&rsquo;est ni endommag&eacute; ni manquant <span style="color: #ccff00; font-weight: bold;">&rarr; Done</span></div>
              </div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">RECEIVE</span></div>
              <div><span style="background-color: #ccff00; color: #000000; padding: 2px 6px; border-radius: 3px; font-weight: bold;">INDUCT</span></div>
            </div>
          </div>

          <div class="ps-qr-card">
            <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">SCANNER POUR HANDOVER (NC1)</div>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEsAAABLAQAAAAAQNUdHAAAAiklEQVR4nJWSwQ0DMQgEBzew7iD9d5USuAo28sm65KREEB4Wj9FoDeBUykIMrvpoSWsx6ed3YLzbAO+mZFEB3DLgVZ0MQxwRER1vQAoOmA02Ya4n6wye4IRHI0Nen6y97Lk1vGNOiFnI/p/DEESc4v7eqPeG9iB+HeKNtSRbbrA+xVInr6002fG+ANFJOKanVi+FAAAAAElFTkSuQmCC" alt="NC1 QR Code" />
            <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">NC1</div>
          </div>

          <details class="ps-sub" style="margin-top: 12px;">
            <summary class="ps-sum">La version longue (&Eacute;tape par &eacute;tape avec captures d&rsquo;&eacute;cran et explications)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="color: #aaaaaa; margin-bottom: 10px;">Le syst&egrave;me est programm&eacute; sur des pr&eacute;misses exasp&eacute;rantes :</div>
              <div style="margin-bottom: 14px; padding-left: 8px; border-left: 2px solid #ff6b00; color: #cccccc;">
                <div style="margin-bottom: 6px;">1. Les choses se passent toujours exactement comme pr&eacute;vu, et il n&rsquo;est pas n&eacute;cessaire de pr&eacute;voir des anomalies ou des probl&egrave;mes, parce qu&rsquo;ils n&rsquo;arrivent tout simplement pas.</div>
                <div style="margin-bottom: 6px;">2. Il est plus avantageux pour les indicateurs/l&rsquo;image que tout ce qui ne se passe pas comme pr&eacute;vu disparaisse ou semble impossible &agrave; r&eacute;soudre jusqu&rsquo;&agrave; expiration du d&eacute;lai.</div>
                <div>3. Les personnes derri&egrave;re le syst&egrave;me ont tr&egrave;s peu compr&eacute;hension du flux de travail r&eacute;el, donc nous sommes pratiquement livr&eacute;s &agrave; nous-m&ecirc;mes sur ce point, pour le bien des clients.</div>
              </div>
              <div style="color: #aaaaaa; margin-bottom: 10px;">Merci &agrave; Lily, ancienne v&eacute;t&eacute;rane de Problem Solve ador&eacute;e et grandement regrett&eacute;e, d&rsquo;avoir fini par trouver les &eacute;tapes exactes pour ramener un colis jusqu&rsquo;&agrave; nous depuis le Purgatory. Actuellement, une bonne partie de ces colis r&eacute;agiront s&rsquo;ils sont simplement induct&eacute;s &agrave; nouveau, bien que vous deviez parfois essayer plusieurs lieux d&rsquo;induct jusqu&rsquo;&agrave; ce que l&rsquo;un fonctionne (URL1, NC1, DRS1). Si cela ne marche pas, voici les &eacute;tapes standard :</div>
              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 14px;">Vous devez respecter cet ordre, sinon cela ne fonctionnera pas !</div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">1. LA PARTIE PROBLEM SOLVE : Ouvrez Problem Solve.</div>
                <div style="margin-top: 2px;">Passez &agrave; l&rsquo;onglet Tasks en haut &agrave; droite de l&rsquo;&eacute;cran.<br/>Scannez le colis.<br/>Il demandera s&rsquo;il est Damaged ou Not Damaged.<br/>Appuyez sur Damaged.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Open Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_options.jpg" alt="Tasks Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Explication : Oui, vous le mettez dans une file d&rsquo;attente endommag&eacute;, mais c&rsquo;est temporaire. Cela d&eacute;place le colis de l&rsquo;endroit o&ugrave; il est bloqu&eacute; dans le syst&egrave;me vers un endroit o&ugrave; nous pouvons &agrave; nouveau le manipuler de notre c&ocirc;t&eacute;.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">2. Allez au Handover.</div>
                <div style="margin-top: 2px;">Vous pouvez voir deux options si vous avez scann&eacute; plusieurs colis ou si d&rsquo;autres attendaient d&eacute;j&agrave; dans la file.<br/>&laquo; Handover packages to problem solve area &raquo; est l&rsquo;option souhait&eacute;e lorsque vous avez s&eacute;lectionn&eacute; &laquo; Damaged &raquo;.<br/>(Vous verrez &eacute;galement des chiffres indiquant combien de colis attendent, si vous n&rsquo;&ecirc;tes pas s&ucirc;r).<br/>Appuyez sur &laquo; Start Handover &raquo;.<br/>Scannez le code QR de NC1.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_handover.jpg" alt="The Handover" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Explication : Cela confirme officiellement dans le syst&egrave;me que Problem Solve a le colis et qu&rsquo;il est en cours de traitement, et toutes les informations li&eacute;es se mettent &agrave; jour en cons&eacute;quence.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">3. Revenez &agrave; l&rsquo;onglet Problem Solve Overview (l&rsquo;&eacute;cran principal de Problem Solve).</div>
                <div style="margin-top: 2px;">Scannez le colis &agrave; nouveau<br/>Si vous avez maintenant des options, vous l&rsquo;avez sorti de Tasks avec succ&egrave;s (s&rsquo;il affiche toujours l&rsquo;erreur, retournez dans Tasks et r&eacute;essayez, ou r&eacute;essayez les astuces Receive/Induct).<br/>Appuyez sur &laquo; Package Problem &raquo;<br/>Appuyez sur &laquo; Packaging/Item Damaged &raquo;<br/>Poursuivez sur les &eacute;crans en confirmant que le ou les articles ne sont NI endommag&eacute;s NI manquants<br/>Appuyez sur Done (vous n&rsquo;avez pas besoin d&rsquo;imprimer une nouvelle &eacute;tiquette ici sauf si le colis en a besoin).</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Overview Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Explication : Vous inspectez officiellement le colis potentiellement endommag&eacute; dans Problem Solve maintenant et confirmez que rien ne manque et qu&rsquo;il n&rsquo;est pas endommag&eacute;.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">4. Ouvrez Receive</div>
                <div style="margin-top: 2px;">Recevez le colis (Receive)</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive After Tasks" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Explication : S&rsquo;il n&rsquo;&eacute;tait pas hors de son circuit auparavant, il l&rsquo;est maintenant. Vous l&rsquo;acceptez de nouveau sur notre site et notre syst&egrave;me afin que le routage le reprenne.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">5. Ouvrez Induct. Pour l&rsquo;induct sur l&rsquo;appareil, appuyez sur &laquo; Receive packages &raquo;. Avec l&rsquo;Avery, appuyez sur &laquo; Print label &amp; receive &raquo;</div>
                <div style="margin-top: 2px;">Vous devrez peut-&ecirc;tre essayer diff&eacute;rents lieux d&rsquo;induct jusqu&rsquo;&agrave; ce que l&rsquo;un d&rsquo;eux r&eacute;ussisse (URL1, NC1, DRS1)</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Induct After Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Induct After Tasks - Location" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Explication : Le recevoir (Receive) l&rsquo;a ramen&eacute; chez nous, mais l&rsquo;inducter lui donne une destination, que ce soit RTFC ou un d&eacute;part au prochain tri.)</div>
              </div>

              <div>
                <div style="font-weight: bold; color: #ccff00;">6. Pour v&eacute;rifier si cela a fonctionn&eacute; :</div>
                <div style="margin-top: 2px;">Ouvrez Stow et essayez de ranger le colis, ou scannez-le &agrave; nouveau dans Problem Solve et v&eacute;rifiez que les options et informations sur l&rsquo;&eacute;cran principal semblent &agrave; nouveau normales<br/><br/>Si vous pouvez manipuler le colis sur l&rsquo;&eacute;cran principal de Problem Solve maintenant, mais que les options semblent bizarres (plus courtes, plus petites, pas comme elles devraient l&rsquo;&ecirc;tre) &ndash; soit vous n&rsquo;avez pas encore fait Receive et Induct, soit il faut le refaire<br/><br/>S&rsquo;il affiche toujours l&rsquo;erreur Purgatory, r&eacute;p&eacute;tez toutes les &eacute;tapes &ndash; parfois il faut le faire plusieurs fois jusqu&rsquo;&agrave; ce que cela marche</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">&Eacute;tapes alternatives (Lorsque ce qui pr&eacute;c&egrave;de ne fonctionne pas)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4; display: flex; flex-direction: column; gap: 14px;">
              <div>
                <div style="font-weight: bold; color: #ccff00;">1. Dans Tasks : Appuyez sur &laquo; Not Damaged &raquo;</div>
                <div style="margin-top: 2px;">Appuyez sur &laquo; Stow Package &raquo;<br/>Voyez s&rsquo;il vous laisse le ranger ou s&rsquo;il renvoie simplement en Purgatory</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(Explication : Le Purgatory n&rsquo;est pas toujours caus&eacute; par le m&ecirc;me probl&egrave;me. Il arrive de voir des colis pi&eacute;g&eacute;s dans des emplacements de rangement (stow) absurdes, comme quelque part dans les clusters pendant un quart RTS en refusant de changer, ou un colis obstin&eacute;ment assign&eacute; &agrave; un certain cycle dont il a manqu&eacute; la fen&ecirc;tre de livraison. Parfois cette alternative fonctionne et parfois non.)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">2. Faites la partie Tasks normalement</div>
                <div style="margin-top: 2px;">Dans la partie Overview, appuyez sur &laquo; Damaged Label &raquo; au lieu de &laquo; Packaging/Item Damaged &raquo;<br/>Imprimez une nouvelle &eacute;tiquette<br/>Passez ensuite &agrave; Receive et Induct</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(Explication : Nous ne savons pas pourquoi cela fonctionne parfois, mais son taux de r&eacute;ussite nous a incit&eacute;s &agrave; le garder en t&ecirc;te comme option pour les situations de Purgatory tenaces. C&rsquo;est probablement parce que le syst&egrave;me est satisfait que le dommage potentiel signal&eacute; dans Tasks ne concernait pas un article irr&eacute;cup&eacute;rable, mais simplement une r&eacute;impression d&rsquo;&eacute;tiquette, et qu&rsquo;il lib&egrave;re le colis de cette retenue.)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">3. Parfois, ils sont juste BLOQU&Eacute;S et rien ne fonctionne.</div>
                <div style="margin-top: 2px;">Donner un peu de temps au colis peut aider.</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(Explication : Quelque chose devait &ecirc;tre en cours de mise &agrave; jour en coulisses ; le m&ecirc;me colis &laquo; bloqu&eacute; &raquo; peut soudainement r&eacute;pondre &agrave; l&rsquo;induct ou aux &eacute;tapes standard quelques heures plus tard, ou se comporter normalement au quart suivant.)</div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 5F: MISCELLANEOUS EDGE CASES -->
      <details class="ps-sub">
        <summary class="ps-sum">6. Cas particuliers divers (Miscellaneous Edge Cases)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 4px;">LA FA&Ccedil;ON DONT LE CHAUFFEUR L&rsquo;A MARQU&Eacute; A D&Eacute;CLENCH&Eacute; (OU BLOQU&Eacute;) LE PROBL&Egrave;ME DE NOTRE C&Ocirc;T&Eacute;</div>
          <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 14px;">Corrections faciles</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 18px;">
            Certaines corrections sont rapides et faciles, et n&eacute;cessitent seulement de reconna&icirc;tre les messages et de suivre les invites issues de ce qu&rsquo;un chauffeur ou le syst&egrave;me a d&eacute;j&agrave; fait. Beaucoup de gens semblent terrifi&eacute;s par ces situations et feront des pieds et des mains pour les cacher plut&ocirc;t que de demander de l&rsquo;aide, ou mentiront et argumenteront sur le fait qu&rsquo;elles sont impossibles &agrave; r&eacute;soudre. Voici donc un bref aper&ccedil;u des exemples les plus courants :
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DELIVERED BUT FOUND AT STATION</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Le chauffeur a marqu&eacute; le colis comme livr&eacute; (Delivered), et pourtant le voil&agrave; !</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Vous verrez cela souvent, surtout sur les colis vides (peut-&ecirc;tre n&rsquo;ont-ils pas d&rsquo;option &laquo; vide &raquo; et sont-ils p&eacute;nalis&eacute;s s&rsquo;ils le marquent comme endommag&eacute;, ou peut-&ecirc;tre les options sont-elles trop proches sur leur &eacute;cran ; difficile &agrave; dire)<br/>
- L&rsquo;&eacute;cran affiche une invite pour Replan, mais cela ne fonctionne pas ; en bas, la raison indique &laquo; Delivered but found at station &raquo;<br/>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delivered_but_found.jpg" alt="Delivered But Found At Station" /></div>
- Pendant longtemps, il n&rsquo;y avait aucun moyen de corriger cela, et nous devions simplement les jeter sur la palette RTFC en esp&eacute;rant que quelqu&rsquo;un s&rsquo;en occupe au FC<br/>
- Merci &agrave; Richard d&rsquo;avoir d&eacute;couvert qu&rsquo;ils avaient ENFIN corrig&eacute; cela, voici la solution simple :
              <div style="margin-top: 6px; margin-bottom: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #ffffff;">
- Quittez Problem Solve et ouvrez Receive.<br/>
- Appuyez sur &laquo; Receive packages &raquo;.<br/>
- Scannez le colis pour le sortir de cet &eacute;tat &laquo; bloqu&eacute; &raquo; bizarre et le ramener jusqu&rsquo;&agrave; nous.<br/>
- Revenez maintenant dans Problem Solve et vous pourrez continuer normalement.
              </div>
- Cela fonctionne aussi sur la plupart des autres petits probl&egrave;mes bizarres li&eacute;s &agrave; la fa&ccedil;on dont un chauffeur a marqu&eacute; quelque chose &ndash; vous verrez des choses assez &eacute;tranges lorsqu&rsquo;il y a de nouveaux chauffeurs sur la route, alors essayez ceci avant de paniquer !
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">INVALID ROUTE</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Il y avait un probl&egrave;me avec la tourn&eacute;e (route), ou ce chauffeur n&rsquo;est plus disponible pour l&rsquo;effectuer.</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Lorsque vous scannez le colis, l&rsquo;invite dont vous avez besoin appara&icirc;tra directement.<br/>
- Cliquez dessus et faites ce qu&rsquo;il vous demande dans ce cas, et c&rsquo;est tout !<br/>
- Le colis est retard&eacute; ou r&eacute;affect&eacute; en cons&eacute;quence, et tout rentre dans l&rsquo;ordre.
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DROPPED</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Ils s&rsquo;inductent comme AMZL et refusent de r&eacute;pondre &agrave; Receive, Induct ou toute action dans Problem Solve.</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Le colis a &eacute;t&eacute; retir&eacute; de la tourn&eacute;e du chauffeur pour diverses raisons de son c&ocirc;t&eacute; (r&eacute;duction/consolidation de tourn&eacute;e, manque de temps, endommag&eacute;/manquant, surcharge).<br/>
- Maintenant, il est bloqu&eacute; de notre c&ocirc;t&eacute; (li&eacute; &agrave; une tourn&eacute;e qui ne s&rsquo;est pas ferm&eacute;e correctement, associ&eacute; &agrave; un contenant ferm&eacute; ou jamais re&ccedil;u au d&eacute;part, ou verrouill&eacute; sur UTR [Cycle 1] o&ugrave; il a commenc&eacute;).<br/>
- Un responsable ou un PA peut aller dans le Station Operations Dashboard, trouver le Route ID ou le Container ID dont il a &eacute;t&eacute; retir&eacute; (dropped) et le forcer &agrave; se fermer pour lib&eacute;rer le colis en vue du traitement, mais la plupart ne sauront pas comment faire ou ne voudront pas s&rsquo;en donner la peine.<br/>
- En g&eacute;n&eacute;ral, nous laissons cela au quart suivant. Ils se r&eacute;initialisent habituellement d&rsquo;ici l&agrave;, et le Problem Solve d&rsquo;UTR peut les renvoyer en livraison.
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RETURN TO ORIGIN</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Le colis a &eacute;t&eacute; signal&eacute; comme annul&eacute;.
              <div style="margin-top: 4px; margin-bottom: 4px; padding-left: 10px; color: #ffffff;">
- Nous ne le savons pas n&eacute;cessairement lors de l&rsquo;induct ou en essayant de ranger un colis. Cela n&rsquo;appara&icirc;t parfois que lorsqu&rsquo;il est scann&eacute; dans Problem Solve pour comprendre son comportement bizarre, ou en corrigeant d&eacute;j&agrave; un autre probl&egrave;me.<br/>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_return_to_origin.jpg" alt="Return to Origin" /></div>
- C&rsquo;est tr&egrave;s simple. Appuyez sur l&rsquo;invite &laquo; Return to origin &raquo; qui est apparue &agrave; l&rsquo;&eacute;cran et imprimez l&rsquo;&eacute;tiquette RTFC.<br/>
- Rangez (Stow) le colis sur les palettes.<br/>
- S&rsquo;il refuse de se ranger, essayez de l&rsquo;inducter sous URL1 puis r&eacute;essayez de le ranger.
              </div>
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RELABEL</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Quelque chose dans les informations ou la destination sur l&rsquo;&eacute;tiquette SLAM a &eacute;t&eacute; modifi&eacute; dans le syst&egrave;me alors que le colis &eacute;tait d&eacute;j&agrave; en transit, et il est signal&eacute; pour Problem Solve afin de recevoir une &eacute;tiquette mise &agrave; jour avant tout autre scan ou d&eacute;placement.
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_relabel.jpg" alt="Relabel" /></div>
              <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
- Ouvrez Problem Solve et scannez le colis.<br/>
- L&rsquo;option pour imprimer la nouvelle &eacute;tiquette sera juste l&agrave; sur l&rsquo;&eacute;cran &ndash; appuyez dessus.<br/>
- Il est indiqu&eacute; &laquo; Print reverse label &raquo; en bas comme motif, et vous pouvez faire d&eacute;filer vers le bas pour plus de d&eacute;tails sur ce qui concerne exactement ce colis si n&eacute;cessaire.<br/>
- Recouvrez l&rsquo;ancienne &eacute;tiquette SLAM avec la nouvelle et le colis est pr&ecirc;t !
              </div>
            </div>
          </div>
          <!-- Section 6: ADDR -->
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">ADDR</div>
- Identique ou similaire &agrave; Relabel.
            <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
- Signal&eacute; sp&eacute;cifiquement pour un changement d&rsquo;adresse alors que le colis &eacute;tait d&eacute;j&agrave; en transit.<br/>
- Tout comme pour Relabel, scannez le colis et l&rsquo;invite pour imprimer l&rsquo;&eacute;tiquette mise &agrave; jour appara&icirc;tra directement &agrave; l&rsquo;&eacute;cran.<br/>
- C&rsquo;est tout ce qu&rsquo;il faut. Il est pr&ecirc;t maintenant !
            </div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

ht: `
<div class="ps-wrap">
  <details class="ps-acc orange">
    <summary class="ps-sum">🔧 KOREKSYON SIST&Egrave;M, ANILASYON AK KA ESPESYAL</summary>
    <div class="ps-body">

      <!-- 5A: DELAY -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Retade yon Pak&egrave; (Delay a Package)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9203; RETADE YON PAK&Egrave;</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Pak&egrave; ki rete d&egrave;y&egrave; soti nan yon chift anvan ta dwe retade, pou sist&egrave;m nan pa panse yo manke oswa mande yon chof&egrave; pa er&egrave; pou l livre yon pak&egrave; li pa vr&egrave;man genyen.
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Ouvri Problem Solve epi eskane pak&egrave; a</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze &ldquo;Driver Problem&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze &ldquo;Missort&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Desann anba epi peze &ldquo;Continue solving&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze &ldquo;Cluster Transfer&rdquo; sou pwochen ekran an</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Tout bagay fini!</div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 14px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            Ou ka eskane plizy&egrave; pak&egrave; youn apre l&ograve;t anvan w peze Driver Problem epi retade yo tout anmenmtan. R&egrave;g jeneral la l&egrave; w gen anpil se rete apre 10, retade sa yo, apresa f&egrave; 10 anplis. Sist&egrave;m Problem Solve la byen koni pou pin&egrave;z li yo, epi ou pa vle rive nan 30 pak&egrave; pou l bloke oswa kraze epi f&ograve;se w rek&ograve;manse.
          </div>
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed #ff6b00; padding: 12px; border-radius: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 20px;">
            <span style="color: #ff6b00; font-weight: bold;">Tr&egrave; enp&ograve;tan:</span> F&egrave; atansyon pou w pa peze &ldquo;Cube out&rdquo; pa er&egrave;. Olye pou l jis sijere pak&egrave; a te fini nan move kote, jan Missort f&egrave; l, sa di sist&egrave;m nan pak&egrave; a te rete d&egrave;y&egrave; paske machin nan te t&egrave;lman chaje l pa t ka antre fizikman. Menmsi teknikman l ap retade pak&egrave; a pou pwochen chajman (crash) oswa pwochen chift la, sa ki se sa w vle f&egrave;, li ka afekte chof&egrave; a oswa f&ograve;se rezilta yo san nesesite. Opsyon ou vle a se &ldquo;Missort&rdquo;.
          </div>
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">YON L&Ograve;T FWA AK FOTO!</div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Ouvri Problem Solve epi eskane pak&egrave; a</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Peze &ldquo;Driver Problem&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Driver Problem" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Peze &ldquo;Missort&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_driver_problem_options.jpg" alt="Hit Missort" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Desann anba epi peze &ldquo;Continue solving&rdquo;
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_continue.jpg" alt="Continue Solving" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; Peze &ldquo;Cluster Transfer&rdquo; sou pwochen ekran an
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_cluster_transfer.jpg" alt="Cluster Transfer" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Tout bagay fini!</div>
          </div>
        </div>
      </details>

      <!-- 5B: MANUAL / FORCE RETURN -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Retou Many&egrave;l / F&ograve;se yon Retou (Manual / Force Return)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="background-color: #141414; border: 1px solid #333333; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px; margin-bottom: 20px;">
            <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 2px; line-height: 1.3;">L&egrave; w Konnen Se Yon Retou, Men Li Pa F&egrave; Induct Konsa</div>
            <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; font-style: italic;">(Chof&egrave; a genl&egrave; make l mal, oswa er&egrave; sist&egrave;m)</div>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 12px;">
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">Nan Problem Solve:</div>
              <div style="padding-left: 12px; border-left: 2px solid #ff6b00; color: #ffffff;">Package problem &rarr; Manual return to FC</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">Chwazi rezon an.</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff; font-weight: bold;">Peze &ldquo;Get Manager Approval&rdquo; (bouton ble).</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">Apre apwobasyon an, eskane ank&ograve; nan Problem Solve epi swiv enstriksyon yo (Return to origin/Print RTFC label).</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">Estibe (Stow) nan OBFC Sortable oswa Nonsort.</div>
            </div>
            <div style="background-color: #1a1a1a; border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              <div>&bull; Si l pa vle estibe, f&egrave; Induct ank&ograve; anba URL1.</div>
              <div>&bull; Si sa pa mache, f&egrave; Receive epi Induct ank&ograve;.</div>
            </div>
          </div>

          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128308; F&Ograve;SE YON RETOU: Eksplikasyon Ki Pi Long lan</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            Pafwa chof&egrave; yo pote tounen pak&egrave; kliyan an te rejte (doub, te eseye anile l men li te deja sou wout pou livrezon, te reyalize se pa sa l te vle pandan chof&egrave; a te toujou la, elatriye), oswa ki gen yon adrès ki pa valid (adrès la pa egziste, kliyan sa a pa abite oswa travay la ank&ograve;, oswa li dwe yon k&ograve;mand ab&ograve;nman men bilding lan kounye a f&egrave;men, yon l&ograve;t moun posede l, li deplase nan yon l&ograve;t adrès, oswa li detwi).
          </div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            Chof&egrave; a pa toujou make pak&egrave; a k&ograve;r&egrave;kteman sou kote l, oswa li pa ka f&egrave; sa pou yon rezon oswa yon l&ograve;t. Donk l&egrave; nou trete l, li sanble ak yon pak&egrave; aktif ki ta dwe resoti nan pwochen triyaj la (sort). Men si w deja konnen se pa sa, pa kache d&egrave;y&egrave; eskiz parese &ldquo;enben, etik&egrave;t la di FWD CYCLE&rdquo;.
          </div>
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">Ou gen de opsyon isit la:</div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">1.</strong> Si manadj&egrave; ki an chaj la konnen kijan pou l f&egrave; l epi ou panse l ap vr&egrave;man f&egrave; l, eksplike poukisa pak&egrave; a se yon retou (oswa li bezwen mete enf&ograve;masyon li ajou) epi mande l pou l ouvri yon tik&egrave; pou S&egrave;vis Kliyant&egrave;l okipe l.
          </div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">2.</strong> Si yo tw&ograve; okipe oswa ou pa f&egrave; yo konfyans pou yo pa jete l dir&egrave;k sou charyo v&egrave;t la pandan w nan poz, ouvri Problem Solve epi f&egrave; l tounen RTFC ou menm.
            <div style="margin-top: 12px; padding-left: 8px; display: flex; flex-direction: column; gap: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.3);">
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">a.</strong> Eskane pak&egrave; a, peze &ldquo;Package problem&rdquo;, epi desann nan opsyon yo.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Problem Solve Options" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">b.</strong> Peze &ldquo;Manual Return to FC&rdquo;.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Manual Return" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">c.</strong> Opsyon yo ase vag, men chwazi sa ki pi pre sitiyasyon an.</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_options.jpg" alt="Force Return - Reason" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> L ap ale nan Manager Approval &ndash; Konfime sa epi f&egrave; manadj&egrave; a konnen li bezwen apwouve l (prepare w pou w eksplike poukisa).</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_mgr_app.jpg" alt="Force Return - Manager Approval" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> Yon fwa l apwouve, eskane l ank&ograve; nan Problem Solve epi swiv nenp&ograve;t enstriksyon ou jwenn. W ap fini pa enprime etik&egrave;t RTFC a, epi gen anpil chans pou w bezwen f&egrave; induct sou li yon fwa anplis anvan ou ka estibe l.</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4; background-color: rgba(255, 107, 0, 0.04); padding: 8px; border-radius: 4px;"><strong style="color: #ff6b00;">e.</strong> Pa kite l pou UTR &ndash; swa l ap rek&ograve;manse a zewo l&egrave; chift la chanje oswa manadj&egrave; yo ap rejte l, epi apresa l ap rete la nan dez&ograve;d la jiskaske l domaje oswa tan an fini pandan kliyan an oblije tann san nesesite pou bagay yo avanse sou pwobl&egrave;m nan &ndash; F&egrave; swivi epi asire w li apwouve anvan w ale asw&egrave; a!</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">f.</strong> Pa p&egrave; &ndash; ou pa ap f&egrave; anyen ki mal, kèlkeswa moun ki w&egrave; sa kòm bagay ki f&egrave; p&egrave; oswa ki pa pratik. W ap sove tout moun tan ki gen anpil val&egrave; l&egrave; w pa voye yon l&ograve;t chof&egrave; (oswa menm chof&egrave; a) tounen nan menm kote a ak menm pak&egrave; a ank&ograve; al&ograve;ske nou deja konnen sa pa gen sans.</div>
            </div>
          </div>
        </div>
      </details>

      <!-- 5C: OVERRIDE A FLEX DRIVER -->
      <details class="ps-sub">
        <summary class="ps-sum">3. F&ograve;se / Otorize yon Chof&egrave; Flex (Override a Flex Driver)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9889; F&Ograve;SE / OTORIZE YON CHOF&Egrave; FLEX</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            L&egrave; pa gen k&ograve;d-ba pou eskane, oswa l pa mache pou yon rezon oswa yon l&ograve;t, nou ka f&egrave; yon override atrav&egrave; Problem Solve pou p&egrave;m&egrave;t Chof&egrave; Flex yo eskane pak&egrave; yo.
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze &ldquo;Change&rdquo; anwo adwat, jis anwo ba rech&egrave;ch la (menm jan ou ta f&egrave; pou Loose Items)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze &ldquo;Driver&rdquo; nan meni deroulan an</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Sou telef&ograve;n chof&egrave; a, eskane k&ograve;d QR pou ID li a (selon apar&egrave;y li, paj la ak lyen pou rale l moute ka varye &ndash; ou ka tape non l tou pou w&egrave; si l par&egrave;t)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze opsyon &ldquo;Override&rdquo; la</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; K&ograve;m rezon, peze &ldquo;No Picklist Available&rdquo;</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Konfime, epi yo ta dwe kapab k&ograve;manse eskane pak&egrave; yo</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si yo gen pak&egrave; sou itin&egrave;r&egrave; yo ki manke sou charyo a, f&egrave; yo peze pwen ent&egrave;rogasyon an sou telef&ograve;n yo oswa kèlkeswa sa apar&egrave;y yo genyen epi konfime pak&egrave; yo k&ograve;m manke.
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">- Yon k&ograve;d QR ap par&egrave;t sou ekran yo. Eskane l ak Problem Solve ouvri epi konfime l sou pa w la pou retire pak&egrave; sa yo nan lis yo.</div>
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si yo rejte yon pak&egrave; ki sou itin&egrave;r&egrave; yo, eskane pak&egrave; a nan Problem Solve
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">- Peze &ldquo;Driver Problem&rdquo; epi apresa &ldquo;Driver Rejected&rdquo; pou anrejistre rezon an epi retire l nan lis yo.</div>
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si yon pak&egrave; pa vle eskane pou chof&egrave; a, rev&egrave;rifye ke l sou bon charyo a. Li genl&egrave; jis pa pou yo.
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00;">- Men si anpil oswa tout pak&egrave; yo pa ap eskane, eseye override chof&egrave; a ank&ograve;, asire w yo pa sou move paj la oswa gen yon bagay nan kont yo, oswa tcheke ak manadj&egrave; a okontr&egrave; se yon pwobl&egrave;m check-in oswa sist&egrave;m.</div>
            </div>
            <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              Si yo montre w yon pak&egrave; sou charyo yo ki pa sou lis yo, jis mete l sou kote. Av&egrave;k yon ti chans w ap dekouvri a ki charyo l apatni anvan li tw&ograve; ta, men anpil fwa l ap tw&ograve; ajite dey&ograve; a pou okipe l. Li n&ograve;mal pou gen k&egrave;k pak&egrave; ki rete apre Chof&egrave; Flex yo fin pati.
            </div>
          </div>
        </div>
      </details>

      <!-- 5D: AD HOC LABELS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Etik&egrave;t Ad Hoc (Re-enprime Etik&egrave;t ki Bloke)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="color: #ff6b00; font-weight: bold; margin-bottom: 14px;">Teknikman se pa yon bagay Problem Solve, men li ka ede &ldquo;debloke&rdquo; yon Purgatory ki t&egrave;t di oswa yon l&ograve;t er&egrave; dw&ograve;l.</div>
          <div style="margin-bottom: 16px; display: flex; flex-direction: column; gap: 10px;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Sou ekran prensipal apar&egrave;y la, ouvri Print Labels.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Eskane pak&egrave; a.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; W ap jwenn swa yon kopi etik&egrave;t orijinal la oswa yon v&egrave;syon ajou ki reflete vr&egrave; eta akty&egrave;l pak&egrave; a, selon sa k t ap pase av&egrave; l.
              <div style="margin-top: 6px; padding-left: 12px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Kèlkeswa ka a, f&egrave; sa pafwa ka f&egrave; bagay yo avanse epi rann li reyaji ank&ograve; nan Problem Solve.</div>
            </div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">An jeneral, nou pa s&egrave;vi ak sa pou re-enprime yon etik&egrave;t sof si n ap f&egrave; l pou rezoud yon pwobl&egrave;m kote nou deja fin s&egrave;vi ak tout l&ograve;t lide yo.</div>
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem; color: #aaaaaa;">
            <div style="background-color: rgba(204, 255, 0, 0.04); border-left: 4px solid #ccff00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">Re-enprime Etik&egrave;t N&ograve;mal:</strong> Pou yon re-enprime etik&egrave;t n&ograve;mal, jis eskane pak&egrave; a nan Problem Solve, peze Package Problem, epi peze Damaged Label.</div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">Re-enprime Pal&egrave;t F&egrave;men:</strong> Pou re-enprime etik&egrave;t sou yon pal&egrave;t ki f&egrave;men, eskane k&egrave;k pak&egrave; sou pal&egrave;t la (kèlkeswa sa k ap mache oswa sa apar&egrave;y la mande w f&egrave;), peze Pallet Problem, epi swiv enstriksyon yo pou enprime yon nouvo etik&egrave;t. Sa l mande w ka varye.</div>
          </div>
        </div>
      </details>

      <!-- 5E: TASKS PURGATORY -->
      <details class="ps-sub">
        <summary class="ps-sum">5. Tasks Purgatory (Bloke nan Bouk Tasks)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div class="ps-img-box" style="margin-top: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_purgatory_banner_isolated.jpg" alt="Tasks Purgatory Device Banner" /></div>
          <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <strong>Li kontinye ap di w pou w travay pak&egrave; a nan Tasks kèlkeswa sa w f&egrave;.</strong><br/>
            <span style="color: #ff6b00; font-weight: bold;">PA otomatikman jete sa nan RTFC. Er&egrave; sist&egrave;m pa vle di anile.</span>
          </div>
          <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 10px;">&#128203; Sekans Koreksyon Rapid</div>
          <div style="background-color: #141414; border: 1px solid #333333; padding: 14px; border-radius: 6px; margin-bottom: 14px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">1. INDUCT <span style="font-weight: normal; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si sa pa t ede, al&ograve; swiv sekans sa a:</span></div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00; margin-left: 4px; display: flex; flex-direction: column; gap: 10px;">
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">TASKS</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span></div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">Handover</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ccff00; font-weight: bold;">NC1</span></div>
              <div>
                <span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">OVERVIEW</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span>
                <div style="margin-top: 4px; font-size: 0.85rem; color: #aaaaaa; padding-left: 10px; border-left: 1px dashed #ff6b00;">Konfime l pa domaje, pa manke <span style="color: #ccff00; font-weight: bold;">&rarr; Done</span></div>
              </div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">RECEIVE</span></div>
              <div><span style="background-color: #ccff00; color: #000000; padding: 2px 6px; border-radius: 3px; font-weight: bold;">INDUCT</span></div>
            </div>
          </div>

          <div class="ps-qr-card">
            <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">ESKANE POU HANDOVER (NC1)</div>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEsAAABLAQAAAAAQNUdHAAAAiklEQVR4nJWSwQ0DMQgEBzew7iD9d5USuAo28sm65KREEB4Wj9FoDeBUykIMrvpoSWsx6ed3YLzbAO+mZFEB3DLgVZ0MQxwRER1vQAoOmA02Ya4n6wye4IRHI0Nen6y97Lk1vGNOiFnI/p/DEESc4v7eqPeG9iB+HeKNtSRbbrA+xVInr6002fG+ANFJOKanVi+FAAAAAElFTkSuQmCC" alt="NC1 QR Code" />
            <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">NC1</div>
          </div>

          <details class="ps-sub" style="margin-top: 12px;">
            <summary class="ps-sum">V&egrave;syon Long lan (Etap pa Etap ak Kapti Ekran ak Eksplikasyon)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="color: #aaaaaa; margin-bottom: 10px;">Sist&egrave;m nan pwograme sou k&egrave;k sipozisyon ki f&egrave; k&ograve;l&egrave;:</div>
              <div style="margin-bottom: 14px; padding-left: 8px; border-left: 2px solid #ff6b00; color: #cccccc;">
                <div style="margin-bottom: 6px;">1. Bagay yo toujou rive egzakteman jan yo prevwa a, epi pa gen bezwen prevwa anomali oswa pwobl&egrave;m, paske yo tou senpleman pa rive.</div>
                <div style="margin-bottom: 6px;">2. Li pi avantajye pou rezilta/imaj la si nenp&ograve;t bagay ki pa mache jan l te prevwa dispar&egrave;t oswa sanble enposib pou ranje jiskaske tan an ekspire.</div>
                <div>3. Moun ki d&egrave;y&egrave; sist&egrave;m nan gen tr&egrave; piti konpreyansyon sou pwosesis travay rey&egrave;l la, donk nou pratikman poukont nou nan sa, pou byen kliyan yo.</div>
              </div>
              <div style="color: #aaaaaa; margin-bottom: 10px;">M&egrave;si a Lily, yon ansyen veteran Problem Solve ki te tr&egrave; renmen e ki manke anpil, paske l finalman te jwenn etap egzak yo pou gide yon pak&egrave; tounen ba nou soti nan Purgatory. Kounye a, yon bon pati nan pak&egrave; sa yo ap reaji si yo jis f&egrave; induct sou yo ank&ograve;, byenke ou ka oblije eseye plizy&egrave; diferan kote induct jiskaske youn mache (URL1, NC1, DRS1). Si sa pa mache, men etap estanda yo:</div>
              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 14px;">Ou dwe f&egrave; l nan l&ograve;d sa a, oswa l p ap mache!</div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">1. PATI PROBLEM SOLVE LA: Ouvri Problem Solve.</div>
                <div style="margin-top: 2px;">Chanje ale sou onglet Tasks anwo adwat ekran an.<br/>Eskane pak&egrave; a.<br/>L ap mande si l Damaged oswa Not Damaged.<br/>Peze Damaged.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Open Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_options.jpg" alt="Tasks Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Eksplikasyon an: Wi, ou ap mete l nan yon fil atant domaje, men se tanpor&egrave;. Sa l ap f&egrave; se deplase pak&egrave; a soti kote l bloke nan sist&egrave;m nan ale nan yon kote nou ka manyen l ank&ograve; sou pa nou.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">2. Ale nan Handover.</div>
                <div style="margin-top: 2px;">Ou ka w&egrave; de opsyon si w te eskane plizy&egrave; pak&egrave; oswa si l&ograve;t te deja ap tann nan fil la.<br/>&ldquo;Handover packages to problem solve area&rdquo; se opsyon ou vle l&egrave; w te chwazi &ldquo;Damaged&rdquo;.<br/>(W ap w&egrave; chif tou ki endike konbyen pak&egrave; k ap tann, si w pa s&egrave;ten).<br/>Peze &ldquo;Start Handover&rdquo;.<br/>Eskane k&ograve;d QR pou NC1.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_handover.jpg" alt="The Handover" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Eksplikasyon an: Sa konfime ofisy&egrave;lman nan sist&egrave;m nan ke Problem Solve gen pak&egrave; a epi y ap travay sou li, epi tout enf&ograve;masyon ki konekte yo mete ajou k&ograve;msadwa.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">3. Retounen sou onglet Problem Solve Overview (ekran prensipal Problem Solve la).</div>
                <div style="margin-top: 2px;">Eskane pak&egrave; a ank&ograve;<br/>Si w gen opsyon kounye a, ou reyisi rale l soti nan Tasks (si l toujou ap voye er&egrave; a, retounen nan Tasks epi eseye ank&ograve;, oswa eseye teknik Receive/Induct yo ank&ograve;).<br/>Peze &ldquo;Package Problem&rdquo;<br/>Peze &ldquo;Packaging/Item Damaged&rdquo;<br/>Kontinye nan ekran yo, pandan w ap konfime atik la/yo PA domaje, PA manke<br/>Peze Done (ou pa bezwen enprime yon nouvo etik&egrave;t isit la sof si pak&egrave; a bezwen youn).</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Overview Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Eksplikasyon an: Kounye a ou ap enspekte ofisy&egrave;lman pak&egrave; ki potansy&egrave;lman domaje a nan Problem Solve epi konfime anyen pa manke epi li pa domaje.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">4. Ouvri Receive</div>
                <div style="margin-top: 2px;">Resevwa pak&egrave; a (Receive)</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive After Tasks" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Eksplikasyon an: Si l pa t dey&ograve; wout li anvan, kounye a li dey&ograve;. Ou ap aksepte l tounen nan sit nou an ak sist&egrave;m nou an pou routaj la reprann li ank&ograve;.)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">5. Ouvri Induct. Pou f&egrave; induct sou apar&egrave;y la, peze &ldquo;Receive packages&rdquo;. L&egrave; w ap s&egrave;vi ak Avery a, peze &ldquo;Print label &amp; receive&rdquo;</div>
                <div style="margin-top: 2px;">Ou ka oblije eseye diferan kote induct jiskaske yon bagay reyisi (URL1, NC1, DRS1)</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Induct After Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Induct After Tasks - Location" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(Eksplikasyon an: Resevwa l te pote l tounen ba nou, men f&egrave; induct sou li ba l yon destinasyon, kit se RTFC kit se ale ak pwochen triyaj la.)</div>
              </div>

              <div>
                <div style="font-weight: bold; color: #ccff00;">6. Pou w&egrave; si l mache:</div>
                <div style="margin-top: 2px;">Ouvri Stow epi eseye estibe pak&egrave; a, oswa eskane l ank&ograve; nan Problem Solve epi konfime opsyon yo ak enf&ograve;masyon sou ekran prensipal la sanble n&ograve;mal ank&ograve;<br/><br/>Si w kapab manyen pak&egrave; a sou ekran prensipal Problem Solve la kounye a, men opsyon yo sanble dw&ograve;l (pi kout, pi piti, jis pa jan yo ta dwe ye) &ndash; swa ou poko f&egrave; Receive ak Induct, oswa li bezwen f&egrave;t ank&ograve;<br/><br/>Si l toujou ap voye er&egrave; Purgatory a, repete tout etap yo ank&ograve; &ndash; pafwa ou dwe f&egrave; l k&egrave;k fwa jiskaske l mache</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Etap Alt&egrave;nativ (L&egrave; Sa Ki Anwo a Pa Mache)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4; display: flex; flex-direction: column; gap: 14px;">
              <div>
                <div style="font-weight: bold; color: #ccff00;">1. Nan Tasks: Peze &ldquo;Not Damaged&rdquo;</div>
                <div style="margin-top: 2px;">Peze &ldquo;Stow Package&rdquo;<br/>Gade si l kite w estibe l oswa si l jis voye l tounen nan Purgatory ank&ograve;</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(Eksplikasyon an: Purgatory pa toujou koze pa menm pwobl&egrave;m nan. Pafwa w ap w&egrave; pak&egrave; ki bloke nan kote stow ki pa gen okenn sans, tankou yon kote nan kl&ograve;ster yo pandan yon chift RTS k ap refize chanje, oswa yon pak&egrave; ki asiyen av&egrave;k t&egrave;t di a yon sèten sik kote l te rate fenn&egrave;t livrezon li. Pafwa alt&egrave;nativ sa a mache e pafwa non.)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">2. F&egrave; pati Tasks la jan l estanda</div>
                <div style="margin-top: 2px;">Nan pati Overview a, peze &ldquo;Damaged Label&rdquo; olye &ldquo;Packaging/Item Damaged&rdquo;<br/>Enprime yon nouvo etik&egrave;t<br/>Kontinye sou Receive epi Induct</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(Eksplikasyon an: Nou pa konnen poukisa sa mache pafwa, men to siks&egrave; li enspire nou pou n kenbe l nan t&egrave;t k&ograve;m yon opsyon pou sitiyasyon Purgatory ki t&egrave;t di. Li genl&egrave; paske sist&egrave;m nan satisf&egrave; ke domaj potansy&egrave;l ki rap&ograve;te nan Tasks la pa t yon bagay ki gen rap&ograve; ak yon atik ki pa ka sove, men jis yon re-enpresyon etik&egrave;t, epi l libere pak&egrave; a soti nan blokaj sa a.)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">3. Pafwa yo jis BLOKE epi anyen pa mache.</div>
                <div style="margin-top: 2px;">Bay pak&egrave; a yon ti tan ka ede.</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(Eksplikasyon an: Yon bagay te dwe ap mete ajou d&egrave;y&egrave; rido; menm pak&egrave; &ldquo;bloke&rdquo; a ka toudenkou reaji a induct oswa a etap estanda yo k&egrave;k &egrave;dtan apre, oswa toudenkou aji n&ograve;mal nan pwochen chift la.)</div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 5F: MISCELLANEOUS EDGE CASES -->
      <details class="ps-sub">
        <summary class="ps-sum">6. Div&egrave;s Ka Espesyal (Miscellaneous Edge Cases)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 4px;">FASON CHOF&Egrave; A TE MAKE L LA F&Egrave; L K&Ograve;MANSE (OSWA BLOKE) SOU PA NOU</div>
          <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 14px;">Solisyon Fasil</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 18px;">
            K&egrave;k solisyon rapid e fasil, epi yo s&egrave;lman mande pou rekon&egrave;t mesaj epi swiv enstriksyon ki soti nan sa yon chof&egrave; oswa sist&egrave;m nan deja f&egrave;. Anpil moun sanble gen gwo p&egrave; pou bagay sa yo epi y ap f&egrave; gwo ef&ograve; pou kache yo olye yo mande yon moun, oswa y ap bay manti epi diskite sou poukisa yo enposib pou ranje. Donk men yon ti analiz sou egzanp ki pi komen yo:
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DELIVERED BUT FOUND AT STATION</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Chof&egrave; a te make pak&egrave; a k&ograve;m Delivered, poutan men l la!</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- W ap w&egrave; sa souvan, sitou sou pak&egrave; vid (pet&egrave;t yo pa gen opsyon pou &ldquo;vid&rdquo; epi yo penalize yo si yo make l k&ograve;m domaje, oswa pet&egrave;t opsyon yo tw&ograve; kole ansanm sou ekran yo; pa s&egrave;ten)<br/>
- Ekran an bay yon envit pou Replan, men li pa mache; anba a, rezon an di &ldquo;Delivered but found at station&rdquo;<br/>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delivered_but_found.jpg" alt="Delivered But Found At Station" /></div>
- Pandan lontan, pa t gen okenn fason pou ranje sa, epi nou te jis oblije jete yo nan pal&egrave;t RTFC a epi espere yon moun t ap okipe sa tounen nan FC a<br/>
- M&egrave;si a Richard paske l dekouvri yo te FINALMAN ranje sa, donk men solisyon senp lan:
              <div style="margin-top: 6px; margin-bottom: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #ffffff;">
- Soti nan Problem Solve epi ouvri Receive.<br/>
- Peze &ldquo;Receive packages&rdquo;.<br/>
- Eskane pak&egrave; a pou rale l soti nan eta &ldquo;bloke&rdquo; dw&ograve;l sa a epi pote l tounen ba nou.<br/>
- Kounye a retounen nan Problem Solve epi ou ka kontinye n&ograve;malman.
              </div>
- Sa mache sou pif&ograve; l&ograve;t ti pwobl&egrave;m dw&ograve;l ki soti nan fason yon chof&egrave; te make yon bagay &ndash; w ap w&egrave; bagay ki assez etranj l&egrave; gen nouvo chof&egrave; sou wout la, donk eseye sa anvan w pran panik!
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">INVALID ROUTE</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Te gen yon bagay ki pa t mache ak wout la, oswa chof&egrave; sa a pa disponib ank&ograve; pou f&egrave; l.</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- L&egrave; w eskane pak&egrave; a, envit ou bezwen an ap par&egrave;t dir&egrave;kteman.<br/>
- Klike sou li epi f&egrave; kèlkeswa sa l vle w f&egrave; nan ka sa a, epi se sa!<br/>
- Pak&egrave; a retade oswa re-asiyen k&ograve;msadwa, epi tout bagay retounen n&ograve;mal.
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DROPPED</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">Yo f&egrave; induct k&ograve;m AMZL epi yo refize reponn a Receive, Induct, oswa nenp&ograve;t aksyon Problem Solve.</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Pak&egrave; a te retire nan wout chof&egrave; a pou nenp&ograve;t kantite rezon sou kote yo (rediksyon/konsolidasyon wout, tan fini, domaje/manke, tw&ograve;p chaj).<br/>
- Kounye a li bloke sou pa nou (mare ak yon wout ki pa t f&egrave;men k&ograve;r&egrave;kteman, asosye ak yon konten&egrave; ki f&egrave;men oswa ki pa janm resevwa depi okomansman, oswa f&egrave;men di sou UTR [Cycle 1] kote l te k&ograve;manse).<br/>
- Yon manadj&egrave; oswa yon PA ka antre nan Station Operations Dashboard la, jwenn Route ID oswa Container ID kote l te drop la epi f&ograve;se f&egrave;men l pou libere pak&egrave; a pou tretman, men pif&ograve; p ap konnen kijan oswa p ap vle pran penn.<br/>
- An jeneral, nou kite sa yo pou pwochen chift la. Yo anjeneral rek&ograve;manse a zewo l&egrave; sa a, epi Problem Solve UTR la kapab resoti yo pou livrezon.
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RETURN TO ORIGIN</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Pak&egrave; a te make k&ograve;m anile.
              <div style="margin-top: 4px; margin-bottom: 4px; padding-left: 10px; color: #ffffff;">
- Nou pa neses&egrave;man konnen sa l&egrave; n ap f&egrave; induct oswa eseye estibe yon pak&egrave;. Li ka s&egrave;lman par&egrave;t l&egrave; yo eskane l nan Problem Solve pou w&egrave; poukisa l ap aji dw&ograve;l, oswa pandan y ap ranje yon l&ograve;t pwobl&egrave;m deja.<br/>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_return_to_origin.jpg" alt="Return to Origin" /></div>
- Li tr&egrave; dir&egrave;k. Peze envit &ldquo;Return to origin&rdquo; ki par&egrave;t sou ekran an epi enprime etik&egrave;t RTFC a.<br/>
- Estibe (Stow) pak&egrave; a sou pal&egrave;t yo.<br/>
- Si l pa vle estibe, eseye f&egrave; induct sou li anba URL1 epi apresa eseye estibe l ank&ograve;.
              </div>
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RELABEL</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- Yon bagay nan enf&ograve;masyon oswa destinasyon ki sou etik&egrave;t SLAM nan te chanje nan sist&egrave;m nan apre pak&egrave; a te deja an transp&ograve;, epi li make pou Problem Solve pou l ka jwenn yon etik&egrave;t ajou anvan nenp&ograve;t l&ograve;t eskanaj oswa deplasman.
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_relabel.jpg" alt="Relabel" /></div>
              <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
- Ouvri Problem Solve epi eskane pak&egrave; a.<br/>
- Opsyon pou enprime nouvo etik&egrave;t la ap la menm sou ekran an &ndash; peze sa.<br/>
- Li di &ldquo;Print reverse label&rdquo; anba k&ograve;m rezon, epi ou ka desann anba pou plis detay sou sa k ap pase egzakteman ak pak&egrave; sa a si sa neses&egrave;.<br/>
- Kouvri ansyen etik&egrave;t SLAM nan ak nouvo a epi pak&egrave; a pare pou ale!
              </div>
            </div>
          </div>
          <!-- Section 6: ADDR -->
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">ADDR</div>
- Menm jan ak oswa sanble ak Relabel.
            <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
- Make espesyalman pou yon chanjman adrès pandan pak&egrave; a te deja an transp&ograve;.<br/>
- Menm jan ak Relabel, eskane pak&egrave; a epi envit pou enprime etik&egrave;t ajou a ap par&egrave;t dir&egrave;kteman sou ekran an.<br/>
- Se s&egrave;l sa l bezwen. Li pare kounye a!
            </div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`,

hi: `
<div class="ps-wrap">
  <details class="ps-acc orange">
    <summary class="ps-sum">🔧 सिस्टम फ़िक्स, ओवरराइड और विशेष मामले</summary>
    <div class="ps-body">

      <!-- 5A: DELAY -->
      <details class="ps-sub">
        <summary class="ps-sum">1. पैकेज को डिले करें (Delay a Package)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9203; पैकेज को डिले करें</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            पिछली शिफ्ट से बचे हुए पैकेजों को डिले (delay) किया जाना चाहिए, ताकि सिस्टम यह न समझे कि वे खो गए हैं या गलती से किसी ड्राइवर को ऐसा पैकेज डिलीवर करने के लिए न कहे जो उसके पास वास्तव में है ही नहीं।
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Problem Solve खोलें और पैकेज स्कैन करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Driver Problem&rdquo; पर टैप करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Missort&rdquo; पर टैप करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; नीचे स्क्रॉल करें और &ldquo;Continue solving&rdquo; पर टैप करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; अगली स्क्रीन पर &ldquo;Cluster Transfer&rdquo; पर टैप करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; हो गया!</div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 14px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            आप Driver Problem दबाने से पहले एक के बाद एक कई पैकेज स्कैन कर सकते हैं और उन सभी को एक साथ डिले कर सकते हैं। जब आपके पास बहुत सारे पैकेज हों, तो सामान्य नियम यह है कि 10 के बाद रुकें, उन्हें डिले करें, और फिर 10 और करें। Problem Solve सिस्टम बहुत ज़्यादा हैंग होता है, और आप नहीं चाहेंगे कि 30 पैकेज स्कैन करने के बाद यह फ़्रीज़ या क्रैश हो जाए और आपको फिर से शुरू करना पड़े।
          </div>
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed #ff6b00; padding: 12px; border-radius: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 20px;">
            <span style="color: #ff6b00; font-weight: bold;">बहुत महत्वपूर्ण:</span> ध्यान रखें कि गलती से &ldquo;Cube out&rdquo; न दब जाए। Missort की तरह यह सुझाव देने के बजाय कि पैकेज गलत जगह चला गया है, यह सिस्टम को बताता है कि पैकेज इसलिए छूट गया क्योंकि वैन इतनी भरी हुई थी कि वह अंदर फिट नहीं हो सका। हालाँकि यह तकनीकी रूप से पैकेज को अगले क्रैश या शिफ्ट के लिए डिले कर देगा, जो आप करना चाहते हैं, लेकिन यह ड्राइवर को प्रभावित कर सकता है या मेट्रिक्स को अनावश्यक रूप से बिगाड़ सकता है। आपको &ldquo;Missort&rdquo; विकल्प ही चुनना है।
          </div>
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">एक बार फिर तस्वीरों के साथ!</div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Problem Solve खोलें और पैकेज स्कैन करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; &ldquo;Driver Problem&rdquo; पर टैप करें
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Driver Problem" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; &ldquo;Missort&rdquo; पर टैप करें
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_driver_problem_options.jpg" alt="Hit Missort" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; नीचे स्क्रॉल करें और &ldquo;Continue solving&rdquo; पर टैप करें
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_continue.jpg" alt="Continue Solving" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; अगली स्क्रीन पर &ldquo;Cluster Transfer&rdquo; पर टैप करें
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_cluster_transfer.jpg" alt="Cluster Transfer" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; हो गया!</div>
          </div>
        </div>
      </details>

      <!-- 5B: MANUAL / FORCE RETURN -->
      <details class="ps-sub">
        <summary class="ps-sum">2. मैनुअल / फ़ोर्स रिटर्न (Manual / Force Return)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="background-color: #141414; border: 1px solid #333333; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px; margin-bottom: 20px;">
            <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 2px; line-height: 1.3;">जब आपको पता हो कि यह रिटर्न है, लेकिन उस तरह इंडक्ट नहीं हो रहा</div>
            <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; font-style: italic;">(संभवतः ड्राइवर ने इसे गलत मार्क किया है, या सिस्टम एरर है)</div>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 12px;">
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">Problem Solve में:</div>
              <div style="padding-left: 12px; border-left: 2px solid #ff6b00; color: #ffffff;">Package problem &rarr; Manual return to FC</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">कारण चुनें।</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff; font-weight: bold;">&ldquo;Get Manager Approval&rdquo; (नीला बटन) दबाएँ।</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">अप्रूवल के बाद, Problem Solve में फिर से स्कैन करें और निर्देशों का पालन करें (Return to origin/RTFC लेबल प्रिंट करें)।</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">OBFC Sortable या Nonsort में स्टो (Stow) करें।</div>
            </div>
            <div style="background-color: #1a1a1a; border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              <div>&bull; यदि यह स्टो न हो, तो URL1 के तहत फिर से इंडक्ट करें।</div>
              <div>&bull; यदि वह भी काम न करे, तो Receive और Induct फिर से करें।</div>
            </div>
          </div>

          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128308; रिटर्न फ़ोर्स करें: विस्तृत जानकारी</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            ड्राइवर कभी-कभी ऐसे पैकेज वापस लाते हैं जिन्हें ग्राहक ने अस्वीकार कर दिया था (डुप्लिकेट, रद्द करने की कोशिश की लेकिन वह पहले ही डिलीवरी के लिए निकल चुका था, ड्राइवर के वहीं रहते हुए एहसास हुआ कि यह वह नहीं था जो उन्हें चाहिए था, आदि), या जिनका पता अमान्य है (ऐसा कोई पता मौजूद नहीं है, वह ग्राहक अब वहाँ नहीं रहता/काम नहीं करता, या यह सब्सक्रिप्शन ऑर्डर है लेकिन इमारत अब बंद हो चुकी है, किसी और के पास है, दूसरे पते पर चली गई है, या नष्ट हो गई है)।
          </div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            ड्राइवर हमेशा अपनी तरफ़ से पैकेज को सही तरीके से मार्क नहीं करता, या किसी कारण से कर नहीं पाता। इसलिए जब हम इसे प्रोसेस करते हैं, तो यह एक सक्रिय पैकेज जैसा दिखता है जिसे अगले सॉर्ट में वापस बाहर जाना चाहिए। लेकिन अगर आप पहले से जानते हैं कि ऐसा नहीं है, तो &ldquo;लेबल पर FWD CYCLE लिखा है&rdquo; जैसे आलसी बहाने के पीछे न छिपें।
          </div>
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">यहाँ आपके पास दो विकल्प हैं:</div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">1.</strong> यदि ड्यूटी पर मौजूद मैनेजर जानता है कि कैसे करना है और आपको लगता है कि वे वास्तव में करेंगे, तो समझाएँ कि पैकेज रिटर्न क्यों है (या इसकी जानकारी अपडेट करने की आवश्यकता क्यों है) और उनसे कस्टमर सर्विस के लिए टिकट डालने को कहें।
          </div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">2.</strong> यदि वे बहुत व्यस्त हैं या आपको उन पर भरोसा नहीं है कि जब आप ब्रेक पर होंगे तो वे इसे वापस ग्रीन कार्ट पर नहीं फेंक देंगे, तो Problem Solve खोलें और इसे स्वयं RTFC बनाएँ।
            <div style="margin-top: 12px; padding-left: 8px; display: flex; flex-direction: column; gap: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.3);">
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">a.</strong> पैकेज स्कैन करें, &ldquo;Package problem&rdquo; दबाएँ, और विकल्पों में नीचे स्क्रॉल करें।</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Problem Solve Options" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">b.</strong> &ldquo;Manual Return to FC&rdquo; पर टैप करें।</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Manual Return" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">c.</strong> विकल्प काफी अस्पष्ट हैं, लेकिन स्थिति के सबसे करीब जो हो उसे चुनें।</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_options.jpg" alt="Force Return - Reason" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> यह Manager Approval के लिए जाएगा - इसकी पुष्टि करें और मैनेजर को सूचित करें कि उन्हें इसे अप्रूव करना है (कारण बताने के लिए तैयार रहें)।</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_mgr_app.jpg" alt="Force Return - Manager Approval" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> एक बार अप्रूव होने के बाद, इसे Problem Solve में फिर से स्कैन करें और मिलने वाले निर्देशों का पालन करें। अंत में आप RTFC लेबल प्रिंट करेंगे, और इसे स्टो करने से पहले संभवतः एक बार फिर इंडक्ट करना होगा।</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4; background-color: rgba(255, 107, 0, 0.04); padding: 8px; border-radius: 4px;"><strong style="color: #ff6b00;">e.</strong> इसे UTR के लिए न छोड़ें &ndash; शिफ्ट बदलने पर यह या तो रीसेट हो जाता है या उनके मैनेजर इसे अस्वीकार कर देते हैं, और फिर यह तब तक गंदगी में पड़ा रहता है जब तक कि क्षतिग्रस्त न हो जाए या टाइम आउट न हो जाए, जबकि ग्राहक को अनावश्यक रूप से इंतज़ार करना पड़ता है - फ़ॉलो अप करें और रात को जाने से पहले सुनिश्चित करें कि यह अप्रूव हो जाए!</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">f.</strong> डरें नहीं &ndash; आप कुछ भी गलत नहीं कर रहे हैं, चाहे कोई भी इसे डरावना या असुविधाजनक माने। आप उसी पैकेज के साथ दूसरे ड्राइवर (या उसी ड्राइवर) को उसी जगह वापस न भेजकर सभी का कीमती समय बचा रहे हैं जब हम पहले से जानते हैं कि इसका कोई फ़ायदा नहीं है।</div>
            </div>
          </div>
        </div>
      </details>

      <!-- 5C: OVERRIDE A FLEX DRIVER -->
      <details class="ps-sub">
        <summary class="ps-sum">3. फ़्लेक्स ड्राइवर को ओवरराइड करें (Override a Flex Driver)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9889; फ़्लेक्स ड्राइवर को ओवरराइड करें</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            जब स्कैन करने के लिए कोई बारकोड न हो, या किसी कारण से वह काम न कर रहा हो, तो हम फ़्लेक्स ड्राइवरों को उनके पैकेज स्कैन करने की अनुमति देने के लिए Problem Solve के माध्यम से ओवरराइड कर सकते हैं।
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ऊपर दाईं ओर, सर्च बार के ठीक ऊपर &ldquo;Change&rdquo; पर टैप करें (ठीक वैसे ही जैसे आप Loose Items के लिए करते हैं)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ड्रॉपडाउन मेनू में &ldquo;Driver&rdquo; पर टैप करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ड्राइवर के फ़ोन पर, उनकी ID का QR कोड स्कैन करें (उनके डिवाइस के आधार पर, इसे खोलने का पेज और लिंक अलग हो सकता है &ndash; आप उनका नाम टाइप करके भी देख सकते हैं कि वह आता है या नहीं)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Override&rdquo; विकल्प पर टैप करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; कारण के लिए, &ldquo;No Picklist Available&rdquo; पर टैप करें</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; पुष्टि करें, और वे पैकेज स्कैन करना शुरू कर पाएंगे</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              यदि उनके रूट (itinerary) पर ऐसे पैकेज हैं जो कार्ट से गायब हैं, तो उनसे उनके फ़ोन या डिवाइस पर प्रश्नवाचक चिह्न (?) दबाने और पैकेजों को मिसिंग (missing) के रूप में कन्फ़र्म करने को कहें।
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">- उनकी स्क्रीन पर एक QR कोड आएगा। उन पैकेजों को उनकी सूची से हटाने के लिए Problem Solve खुला रखकर उसे स्कैन करें और अपनी तरफ़ से पुष्टि करें।</div>
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              यदि वे अपने रूट के किसी पैकेज को अस्वीकार करते हैं, तो पैकेज को Problem Solve में स्कैन करें
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">- कारण दर्ज करने और इसे उनकी सूची से हटाने के लिए &ldquo;Driver Problem&rdquo; और फिर &ldquo;Driver Rejected&rdquo; पर टैप करें।</div>
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              यदि कोई पैकेज ड्राइवर के लिए स्कैन नहीं हो रहा है, तो दोबारा जाँच लें कि वह सही कार्ट पर है। संभवतः वह उनका नहीं है।
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00;">- लेकिन अगर बहुत सारे या सभी पैकेज स्कैन नहीं हो रहे हैं, तो ड्राइवर को फिर से ओवरराइड करने का प्रयास करें, सुनिश्चित करें कि वे अपने खाते में गलत पेज पर न हों, या चेक-इन या सिस्टम समस्या होने की स्थिति में मैनेजर से जाँच करें।</div>
            </div>
            <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              यदि वे अपने कार्ट पर किसी ऐसे पैकेज की ओर इशारा करते हैं जो उनकी सूची में नहीं है, तो उसे बस अलग रख दें। उम्मीद है कि बहुत देर होने से पहले आपको पता चल जाएगा कि यह किस कार्ट का है, लेकिन कई बार बाहर इतनी भागदौड़ होती है कि ध्यान देना मुश्किल होता है। फ़्लेक्स ड्राइवरों के निकलने के बाद कुछ बचे हुए पैकेज होना सामान्य है।
            </div>
          </div>
        </div>
      </details>

      <!-- 5D: AD HOC LABELS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. एड हॉक लेबल (अटके हुए लेबल दोबारा प्रिंट करना)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="color: #ff6b00; font-weight: bold; margin-bottom: 14px;">तकनीकी रूप से यह Problem Solve की चीज़ नहीं है, लेकिन यह किसी ज़िद्दी Purgatory या अन्य अजीब एरर को &ldquo;अनलॉक&rdquo; करने में मदद कर सकता है।</div>
          <div style="margin-bottom: 16px; display: flex; flex-direction: column; gap: 10px;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; डिवाइस की मुख्य स्क्रीन पर, Print Labels खोलें।</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; पैकेज स्कैन करें।</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; पैकेज के साथ क्या चल रहा था, इसके आधार पर आपको या तो मूल लेबल की डुप्लिकेट कॉपी मिलेगी या एक अपडेटेड वर्ज़न मिलेगा जो पैकेज की वास्तविक वर्तमान स्थिति दर्शाता है।
              <div style="margin-top: 6px; padding-left: 12px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* किसी भी तरह, ऐसा करने से कभी-कभी चीज़ें आगे बढ़ जाती हैं और यह Problem Solve में फिर से काम करने लगता है।</div>
            </div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">आमतौर पर, हम इसका उपयोग लेबल दोबारा प्रिंट करने के लिए तब तक नहीं करते जब तक कि हम किसी ऐसी समस्या को ठीक न कर रहे हों जिसके लिए हमने अन्य सभी उपाय आज़मा लिए हों।</div>
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem; color: #aaaaaa;">
            <div style="background-color: rgba(204, 255, 0, 0.04); border-left: 4px solid #ccff00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">सामान्य लेबल रीप्रिंट:</strong> सामान्य लेबल रीप्रिंट के लिए, बस Problem Solve में पैकेज स्कैन करें, Package Problem दबाएँ, और Damaged Label दबाएँ।</div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">बंद पैलेट रीप्रिंट:</strong> बंद पैलेट पर लेबल दोबारा प्रिंट करने के लिए, पैलेट पर कुछ पैकेज स्कैन करें (जो भी काम कर रहा हो या डिवाइस आपसे करने को कहे), Pallet Problem दबाएँ, और नया लेबल प्रिंट करने के लिए निर्देशों का पालन करें। यह आपसे क्या माँगता है यह अलग-अलग हो सकता है।</div>
          </div>
        </div>
      </details>

      <!-- 5E: TASKS PURGATORY -->
      <details class="ps-sub">
        <summary class="ps-sum">5. Tasks पर्गेटरी (Tasks लूप में फँसा हुआ)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div class="ps-img-box" style="margin-top: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_purgatory_banner_isolated.jpg" alt="Tasks Purgatory Device Banner" /></div>
          <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <strong>आप चाहे कुछ भी करें, यह आपको Tasks में पैकेज पर काम करने के लिए कहता रहता है।</strong><br/>
            <span style="color: #ff6b00; font-weight: bold;">इसे अपने आप RTFC में न डालें। सिस्टम एरर का मतलब कैंसिल होना नहीं है।</span>
          </div>
          <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 10px;">&#128203; त्वरित समाधान क्रम (Quick Fix Sequence)</div>
          <div style="background-color: #141414; border: 1px solid #333333; padding: 14px; border-radius: 6px; margin-bottom: 14px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">1. INDUCT <span style="font-weight: normal; color: #aaaaaa; font-size: 0.85rem;">&ndash; यदि इससे मदद न मिले, तो इस क्रम का पालन करें:</span></div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00; margin-left: 4px; display: flex; flex-direction: column; gap: 10px;">
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">TASKS</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span></div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">Handover</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ccff00; font-weight: bold;">NC1</span></div>
              <div>
                <span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">OVERVIEW</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span>
                <div style="margin-top: 4px; font-size: 0.85rem; color: #aaaaaa; padding-left: 10px; border-left: 1px dashed #ff6b00;">पुष्टि करें कि यह क्षतिग्रस्त नहीं है, गायब नहीं है <span style="color: #ccff00; font-weight: bold;">&rarr; Done</span></div>
              </div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">RECEIVE</span></div>
              <div><span style="background-color: #ccff00; color: #000000; padding: 2px 6px; border-radius: 3px; font-weight: bold;">INDUCT</span></div>
            </div>
          </div>

          <div class="ps-qr-card">
            <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">HANDOVER के लिए स्कैन करें (NC1)</div>
            <img src="https://res.cloudinary.com/melthesql/image/upload/v1796065163/aztec_22_NC1.png" alt="NC1 QR Code" />
            <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">NC1</div>
          </div>

          <details class="ps-sub" style="margin-top: 12px;">
            <summary class="ps-sum">विस्तृत संस्करण (स्क्रीनशॉट और स्पष्टीकरण के साथ चरण-दर-चरण)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="color: #aaaaaa; margin-bottom: 10px;">सिस्टम को कुछ बेहद परेशान करने वाली मान्यताओं पर प्रोग्राम किया गया है:</div>
              <div style="margin-bottom: 14px; padding-left: 8px; border-left: 2px solid #ff6b00; color: #cccccc;">
                <div style="margin-bottom: 6px;">1. चीज़ें हमेशा ठीक वैसी ही होती हैं जैसी उनसे उम्मीद की जाती है, और विसंगतियों या समस्याओं पर ध्यान देने की कोई आवश्यकता नहीं है, क्योंकि वे बस होती ही नहीं हैं।</div>
                <div style="margin-bottom: 6px;">2. मेट्रिक्स/छवि के लिए यह अधिक फायदेमंद है कि जो कुछ भी योजना के अनुसार नहीं चल रहा है वह गायब हो जाए या टाइम आउट होने तक ठीक करना असंभव लगे।</div>
                <div>3. सिस्टम बनाने वाले लोगों को वास्तविक जीवन के वर्कफ़्लो की बहुत कम समझ है, इसलिए ग्राहकों की खातिर हमें इससे खुद ही निपटना पड़ता है।</div>
              </div>
              <div style="color: #aaaaaa; margin-bottom: 10px;">इसका श्रेय Lily को जाता है, जो Problem Solve की एक प्रिय और बहुत याद की जाने वाली पूर्व अनुभवी सदस्य हैं, जिन्होंने अंततः Purgatory से पैकेज को वापस लाने के सटीक चरणों का पता लगाया। वर्तमान में, इनमें से अधिकांश पैकेज केवल दोबारा इंडक्ट करने पर काम करने लगते हैं, हालाँकि आपको तब तक कई अलग-अलग इंडक्ट स्थानों को आज़माना पड़ सकता है जब तक कि कोई एक काम न कर जाए (URL1, NC1, DRS1)। यदि वह काम नहीं कर रहा है, तो मानक चरण यहाँ दिए गए हैं:</div>
              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 14px;">आपको इसे इसी क्रम में करना होगा, वरना यह काम नहीं करेगा!</div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">1. PROBLEM SOLVE वाला हिस्सा: Problem Solve खोलें।</div>
                <div style="margin-top: 2px;">स्क्रीन के ऊपर दाईं ओर Tasks टैब पर जाएँ।<br/>पैकेज स्कैन करें।<br/>यह पूछेगा कि क्या यह Damaged है या Not Damaged।<br/>Damaged पर टैप करें।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Open Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_options.jpg" alt="Tasks Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(स्पष्टीकरण: हाँ, आप इसे डैमेज्ड क्यू में डाल रहे हैं, लेकिन यह अस्थायी है। यह पैकेज को सिस्टम में जहाँ फँसा हुआ है वहाँ से निकालकर ऐसी जगह ले जाता है जहाँ हम अपनी तरफ़ से इस पर फिर से काम कर सकें।)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">2. Handover पर जाएँ।</div>
                <div style="margin-top: 2px;">यदि आपने कई पैकेज स्कैन किए हैं या अन्य पैकेज पहले से क्यू में प्रतीक्षा कर रहे थे, तो आपको दो विकल्प दिखाई दे सकते हैं।<br/>जब आपने &ldquo;Damaged&rdquo; चुना हो, तो &ldquo;Handover packages to problem solve area&rdquo; ही वह विकल्प है जो आपको चाहिए।<br/>(यदि आप सुनिश्चित नहीं हैं, तो आपको यह बताने वाली संख्याएँ भी दिखेंगी कि कितने पैकेज प्रतीक्षा कर रहे हैं)।<br/>&ldquo;Start Handover&rdquo; पर टैप करें।<br/>NC1 के लिए QR कोड स्कैन करें।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_handover.jpg" alt="The Handover" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(स्पष्टीकरण: यह सिस्टम में आधिकारिक रूप से पुष्टि करता है कि पैकेज Problem Solve के पास है और उस पर काम किया जा रहा है, और सभी जुड़ी हुई जानकारी तदनुसार अपडेट हो जाती है।)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">3. वापस Problem Solve Overview टैब (Problem Solve की मुख्य स्क्रीन) पर जाएँ।</div>
                <div style="margin-top: 2px;">पैकेज को फिर से स्कैन करें<br/>यदि अब आपको विकल्प दिखाई दे रहे हैं, तो आपने इसे Tasks से सफलतापूर्वक बाहर निकाल लिया है (यदि यह अभी भी एरर दे रहा है, तो वापस Tasks में जाएँ और पुनः प्रयास करें, या Receive/Induct तरकीबें फिर से आज़माएँ)।<br/>&ldquo;Package Problem&rdquo; पर टैप करें<br/>&ldquo;Packaging/Item Damaged&rdquo; पर टैप करें<br/>स्क्रीन पर आगे बढ़ते रहें, और पुष्टि करें कि आइटम क्षतिग्रस्त नहीं है (NOT damaged), गायब नहीं है (NOT missing)<br/>Done पर टैप करें (आपको यहाँ नया लेबल प्रिंट करने की आवश्यकता नहीं है जब तक कि पैकेज को वास्तव में इसकी आवश्यकता न हो)।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Overview Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(स्पष्टीकरण: अब आप Problem Solve में संभावित रूप से क्षतिग्रस्त पैकेज का आधिकारिक रूप से निरीक्षण कर रहे हैं और पुष्टि कर रहे हैं कि कुछ भी गायब नहीं है और यह क्षतिग्रस्त नहीं है।)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">4. Receive खोलें</div>
                <div style="margin-top: 2px;">पैकेज को Receive करें</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive After Tasks" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(स्पष्टीकरण: यदि यह पहले अपने रास्ते से नहीं हटा था, तो अब हट गया है। आप इसे वापस हमारी साइट और हमारे सिस्टम में स्वीकार कर रहे हैं ताकि रूटिंग इसे फिर से पकड़ सके।)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">5. Induct खोलें। डिवाइस पर इंडक्ट करने के लिए, &ldquo;Receive packages&rdquo; दबाएँ। Avery का उपयोग करते समय, &ldquo;Print label &amp; receive&rdquo; दबाएँ</div>
                <div style="margin-top: 2px;">आपको तब तक विभिन्न इंडक्ट स्थानों को आज़माना पड़ सकता है जब तक कि कोई एक सफल न हो जाए (URL1, NC1, DRS1)</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Induct After Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Induct After Tasks - Location" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(स्पष्टीकरण: इसे Receive करने से यह हमारे पास वापस आ गया, लेकिन इंडक्ट करने से इसे एक गंतव्य मिलता है, चाहे वह RTFC हो या अगले सॉर्ट के साथ बाहर जाना हो।)</div>
              </div>

              <div>
                <div style="font-weight: bold; color: #ccff00;">6. यह देखने के लिए कि क्या यह काम कर गया:</div>
                <div style="margin-top: 2px;">Stow खोलें और पैकेज को स्टो करने का प्रयास करें, या इसे Problem Solve में फिर से स्कैन करें और पुष्टि करें कि मुख्य स्क्रीन पर विकल्प और जानकारी फिर से सामान्य दिख रही है<br/><br/>यदि आप अब Problem Solve की मुख्य स्क्रीन पर पैकेज पर काम कर पा रहे हैं, लेकिन विकल्प अजीब दिख रहे हैं (छोटे, कम, जैसे होने चाहिए वैसे नहीं) &ndash; तो या तो आपने अभी तक Receive और Induct नहीं किया है, या इसे फिर से करने की आवश्यकता है<br/><br/>यदि यह अभी भी Purgatory एरर दे रहा है, तो सभी चरणों को फिर से दोहराएँ &ndash; कभी-कभी इसके काम करने तक आपको इसे दो-तीन बार करना पड़ता है</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">वैकल्पिक चरण (जब उपरोक्त काम न कर रहा हो)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4; display: flex; flex-direction: column; gap: 14px;">
              <div>
                <div style="font-weight: bold; color: #ccff00;">1. Tasks में: &ldquo;Not Damaged&rdquo; पर टैप करें</div>
                <div style="margin-top: 2px;">&ldquo;Stow Package&rdquo; पर टैप करें<br/>देखें कि क्या यह आपको इसे स्टो करने देता है या बस वापस Purgatory में भेज देता है</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(स्पष्टीकरण: Purgatory हमेशा एक ही समस्या के कारण नहीं होता है। कभी-कभी, आपको ऐसे स्टो स्थानों में फँसे पैकेज दिखाई देंगे जिनका कोई मतलब नहीं है, जैसे RTS शिफ्ट के दौरान क्लस्टरों में कहीं और बदलने से इनकार करना, या किसी निश्चित चक्र को ज़िद्दी रूप से असाइन किया गया पैकेज जिसका डिलीवरी समय चूक गया हो। कभी यह विकल्प काम करता है और कभी नहीं।)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">2. Tasks वाला हिस्सा सामान्य रूप से करें</div>
                <div style="margin-top: 2px;">Overview वाले हिस्से में, &ldquo;Packaging/Item Damaged&rdquo; के बजाय &ldquo;Damaged Label&rdquo; पर टैप करें<br/>एक नया लेबल प्रिंट करें<br/>Receive और Induct पर आगे बढ़ें</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(स्पष्टीकरण: हम नहीं जानते कि यह कभी-कभी क्यों काम करता है, लेकिन इसकी सफलता दर ने हमें ज़िद्दी Purgatory स्थितियों के लिए इसे एक विकल्प के रूप में ध्यान में रखने के लिए प्रेरित किया है। ऐसा शायद इसलिए है क्योंकि सिस्टम संतुष्ट हो जाता है कि Tasks में रिपोर्ट की गई संभावित क्षति किसी खराब वस्तु से संबंधित नहीं थी, बल्कि केवल एक लेबल रीप्रिंट थी, और यह पैकेज को उस होल्ड से मुक्त कर देता है।)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">3. कभी-कभी वे बस अटक (STUCK) जाते हैं और कुछ भी काम नहीं करता।</div>
                <div style="margin-top: 2px;">पैकेज को थोड़ा समय देने से मदद मिल सकती है।</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(स्पष्टीकरण: पर्दे के पीछे कुछ अपडेट हो रहा होगा; वही &ldquo;अटका हुआ&rdquo; पैकेज कुछ घंटों बाद अचानक इंडक्टिंग या मानक चरणों पर प्रतिक्रिया कर सकता है, या अगली शिफ्ट में अचानक सामान्य व्यवहार करने लग सकता है।)</div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 5F: MISCELLANEOUS EDGE CASES -->
      <details class="ps-sub">
        <summary class="ps-sum">6. विविध विशेष मामले (Miscellaneous Edge Cases)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 4px;">ड्राइवर ने इसे जिस तरह मार्क किया उससे हमारी तरफ़ यह शुरू हुआ (या अटक गया)</div>
          <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 14px;">आसान समाधान</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 18px;">
            कुछ समाधान त्वरित और आसान हैं, और इसके लिए केवल संदेशों को पहचानने और ड्राइवर या सिस्टम द्वारा पहले किए गए कार्यों के संकेतों का पालन करने की आवश्यकता होती है। बहुत से लोग इन चीज़ों से बहुत डरते हैं, और किसी से पूछने के बजाय इन्हें छिपाने के लिए किसी भी हद तक चले जाते हैं, या झूठ बोलते हैं और बहस करते हैं कि इन्हें ठीक करना असंभव क्यों है। तो यहाँ सबसे आम उदाहरणों का एक छोटा सा विवरण दिया गया है:
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DELIVERED BUT FOUND AT STATION (डिलीवर मार्क किया गया लेकिन स्टेशन पर मिला)</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">ड्राइवर ने पैकेज को Delivered मार्क कर दिया, और फिर भी यह यहाँ है!</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - आप इसे अक्सर देखेंगे, खासकर खाली पैकेजों पर (शायद उनके पास &ldquo;खाली&rdquo; के लिए कोई विकल्प नहीं है और इसे क्षतिग्रस्त के रूप में चिह्नित करने पर उन्हें दंडित किया जाता है, या शायद उनकी स्क्रीन पर विकल्प बहुत पास-पास हैं; निश्चित नहीं)<br/>
              - स्क्रीन Replan करने के लिए कहती है, लेकिन यह काम नहीं करता; नीचे, कारण में &ldquo;Delivered but found at station&rdquo; लिखा होता है<br/>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delivered_but_found.jpg" alt="Delivered But Found At Station" /></div>
              - लंबे समय तक, इसे ठीक करने का कोई तरीका नहीं था, और हमें बस उन्हें RTFC पैलेट में फेंकना पड़ता था और उम्मीद करनी पड़ती थी कि FC में कोई इससे निपट रहा होगा<br/>
              - इसका श्रेय Richard को जाता है जिन्होंने पता लगाया कि उन्होंने अंततः इसे ठीक कर दिया है, तो यहाँ सरल समाधान है:
              <div style="margin-top: 6px; margin-bottom: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #ffffff;">
                * Problem Solve से बाहर निकलें और Receive खोलें।<br/>
                * &ldquo;Receive packages&rdquo; पर टैप करें।<br/>
                * पैकेज को उस अजीब &ldquo;अटकी हुई&rdquo; स्थिति से बाहर निकालने और वापस हमारे पास लाने के लिए स्कैन करें।<br/>
                * अब वापस Problem Solve पर जाएँ और आप सामान्य रूप से आगे बढ़ सकते हैं।
              </div>
              - यह ड्राइवर द्वारा किसी चीज़ को मार्क करने के तरीके से होने वाली अधिकांश अन्य अजीब छोटी समस्याओं पर भी काम करता है - जब सड़क पर नए ड्राइवर होते हैं तो आपको कुछ बहुत ही अजीब चीज़ें देखने को मिलेंगी, इसलिए घबराने से पहले इसे आज़माएँ!
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">INVALID ROUTE (अमान्य रूट)</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">रूट के साथ कुछ गड़बड़ थी, या वह ड्राइवर अब इसे करने के लिए उपलब्ध नहीं है।</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - जब आप पैकेज स्कैन करते हैं, तो आपको जिस संकेत की आवश्यकता है वह तुरंत पॉप अप हो जाएगा।<br/>
              - इस मामले में उस पर क्लिक करें और जो भी वह आपसे करने को कहे वह करें, और बस!<br/>
              - पैकेज तदनुसार डिले या री-असाइन हो जाता है, और सब कुछ फिर से ठीक हो जाता है।
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DROPPED (रूट से हटाया गया)</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">ये AMZL के रूप में इंडक्ट होते हैं और Receive, Induct, या किसी भी Problem Solve कार्रवाई पर प्रतिक्रिया करने से इनकार करते हैं।</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - उनकी तरफ़ से किसी भी कारण से पैकेज को ड्राइवर के रूट से हटा दिया गया था (रूट में कमी/समेकन, समय समाप्त होना, क्षतिग्रस्त/गायब, ओवरलोड)।<br/>
              - अब यह हमारी तरफ़ अटक गया है (ऐसे रूट से जुड़ा हुआ जो ठीक से बंद नहीं हुआ, ऐसे कंटेनर से मैप किया गया जो बंद है या पहली बार में कभी प्राप्त ही नहीं हुआ था, या UTR [Cycle 1] में हार्ड-लॉक हो गया जहाँ से यह शुरू हुआ था)।<br/>
              - एक मैनेजर या PA Station Operations Dashboard में जा सकता है, उस Route ID या Container ID को ढूंढ सकता है जिससे इसे हटाया गया था, और प्रोसेसिंग के लिए पैकेज को रिलीज़ करने के लिए इसे फ़ोर्स-क्लोज़ कर सकता है, लेकिन अधिकांश लोगों को यह नहीं पता होगा कि कैसे करना है या वे जहमत नहीं उठाना चाहेंगे।<br/>
              - आमतौर पर, हम इन्हें अगली शिफ्ट के लिए छोड़ देते हैं। तब तक वे आमतौर पर रीसेट हो जाते हैं, और UTR का Problem Solve उन्हें वापस डिलीवरी के लिए बाहर निकालने में सक्षम होता है।
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RETURN TO ORIGIN (मूल स्थान पर वापसी)</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - पैकेज को रद्द (cancelled) के रूप में चिह्नित किया गया था।
              <div style="margin-top: 4px; margin-bottom: 4px; padding-left: 10px; color: #ffffff;">
                * हमें आवश्यक रूप से किसी पैकेज को इंडक्ट करने या स्टो करने का प्रयास करने से यह पता नहीं चलता है कि ऐसा है। यह केवल तब सामने आ सकता है जब यह देखने के लिए Problem Solve में स्कैन किया जाए कि यह अजीब व्यवहार क्यों कर रहा है, या पहले से ही किसी अन्य समस्या को ठीक करने के बीच में।<br/>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_return_to_origin.jpg" alt="Return to Origin" /></div>
                * यह बहुत सीधा है। स्क्रीन पर पॉप अप हुए &ldquo;Return to origin&rdquo; प्रॉम्प्ट को दबाएँ और RTFC लेबल प्रिंट करें।<br/>
                * पैकेज को पैलेट पर स्टो करें।<br/>
                * यदि यह स्टो न हो, तो इसे URL1 के तहत इंडक्ट करने का प्रयास करें और फिर इसे फिर से स्टो करने का प्रयास करें।
              </div>
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RELABEL (दोबारा लेबल लगाएँ)</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              - पैकेज के पहले से ही ट्रांज़िट में होने के बाद सिस्टम में SLAM लेबल पर जानकारी या गंतव्य के बारे में कुछ बदल दिया गया था, और इसे Problem Solve के लिए फ़्लैग किया गया है ताकि किसी भी और स्कैन या मूवमेंट से पहले इसे अपडेटेड लेबल मिल सके।
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_relabel.jpg" alt="Relabel" /></div>
              <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
                * Problem Solve खोलें और पैकेज स्कैन करें।<br/>
                * नया लेबल प्रिंट करने का विकल्प स्क्रीन पर वहीं होगा - उसे दबाएँ।<br/>
                * नीचे कारण के रूप में &ldquo;Print reverse label&rdquo; लिखा होता है, और यदि आवश्यक हो तो आप इस पैकेज के साथ वास्तव में क्या हो रहा है इसके अधिक विवरण के लिए नीचे स्क्रॉल कर सकते हैं।<br/>
                * पुराने SLAM लेबल को नए लेबल से ढक दें और पैकेज जाने के लिए तैयार है!
              </div>
            </div>
          </div>

          <!-- Section 6: ADDR -->
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">ADDR (पता परिवर्तन)</div>
            - Relabel के समान या उससे मिलता-जुलता।
            <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
              * विशेष रूप से तब पता बदलने के लिए फ़्लैग किया गया जब पैकेज पहले से ही ट्रांज़िट में था।<br/>
              * Relabel की तरह ही, पैकेज स्कैन करें और अपडेटेड लेबल प्रिंट करने का प्रॉम्प्ट सीधे स्क्रीन पर पॉप अप हो जाएगा।<br/>
              * इसे बस इतना ही चाहिए। यह अब जाने के लिए तैयार है!
            </div>
          </div>

        </div>
      </details>
    </div>
  </details>
</div>`,

ur: `
<div class="ps-wrap">
  <details class="ps-acc orange">
    <summary class="ps-sum">🔧 سسٹم کی اصلاحات، اوور رائیڈز اور خصوصی معاملات</summary>
    <div class="ps-body">

      <!-- 5A: DELAY -->
      <details class="ps-sub">
        <summary class="ps-sum">1. پیکج میں تاخیر کرنا (Delay a Package)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9203; پیکج میں تاخیر کرنا</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            پچھلی شفٹ میں پیچھے رہ جانے والے پیکجز کو ڈیلے (delay) کیا جانا چاہیے، تاکہ سسٹم یہ نہ سمجھے کہ وہ مسنگ ہیں یا غلطی سے ڈرائیور کو کسی ایسے پیکج کی ڈیلیوری کرنے کا پرامپٹ نہ دے جو دراصل اس کے پاس ہے ہی نہیں۔
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Problem Solve کھولیں اور پیکج اسکین کریں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Driver Problem&rdquo; دبائیں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Missort&rdquo; دبائیں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; نیچے اسکرول کریں اور &ldquo;Continue solving&rdquo; دبائیں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; اگلی اسکرین پر &ldquo;Cluster Transfer&rdquo; دبائیں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; سب مکمل!</div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 14px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            آپ Driver Problem دبانے سے پہلے لگاتار کئی پیکجز اسکین کر سکتے ہیں اور ان سب کو ایک ساتھ ڈیلے کر سکتے ہیں۔ جب آپ کے پاس بہت زیادہ ہوں تو عام اصول یہ ہے کہ 10 کے بعد رک جائیں، انہیں ڈیلے کریں، اور پھر 10 مزید کریں۔ Problem Solve سسٹم اپنی خرابیوں کے لیے بدنام ہے، اور آپ نہیں چاہیں گے کہ 30 پیکجز تک پہنچ کر یہ فریز یا کریش ہو جائے اور آپ کو دوبارہ شروع کرنا پڑے۔
          </div>
          <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed #ff6b00; padding: 12px; border-radius: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 20px;">
            <span style="color: #ff6b00; font-weight: bold;">انتہائی اہم:</span> غلطی سے &ldquo;Cube out&rdquo; نہ دبائیں۔ محض یہ تجویز کرنے کے بجائے کہ پیکج غلط جگہ پہنچ گیا ہے (جیسا کہ Missort کرتا ہے)، یہ سسٹم کو بتاتا ہے کہ پیکج پیچھے رہ گیا کیونکہ وین اتنی بھری ہوئی تھی کہ وہ جسمانی طور پر اس میں سما نہیں سکا۔ اگرچہ تکنیکی طور پر یہ اگلے کریش یا شفٹ کے لیے پیکج کو ڈیلے کر دے گا (جو آپ کرنا چاہتے ہیں)، لیکن یہ ڈرائیور کو متاثر کر سکتا ہے یا بلاوجہ میٹرکس بگاڑ سکتا ہے۔ آپ کو جو آپشن چاہیے وہ &ldquo;Missort&rdquo; ہے۔
          </div>
          <div style="font-size: 1.1rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">ایک بار پھر تصاویر کے ساتھ!</div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Problem Solve کھولیں اور پیکج اسکین کریں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; &ldquo;Driver Problem&rdquo; دبائیں
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Driver Problem" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; &ldquo;Missort&rdquo; دبائیں
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_driver_problem_options.jpg" alt="Hit Missort" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; نیچے اسکرول کریں اور &ldquo;Continue solving&rdquo; دبائیں
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_continue.jpg" alt="Continue Solving" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; اگلی اسکرین پر &ldquo;Cluster Transfer&rdquo; دبائیں
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delay_cluster_transfer.jpg" alt="Cluster Transfer" /></div>
            </div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; سب مکمل!</div>
          </div>
        </div>
      </details>

      <!-- 5B: MANUAL / FORCE RETURN -->
      <details class="ps-sub">
        <summary class="ps-sum">2. مینوئل / فورس ریٹرن (Manual / Force Return)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="background-color: #141414; border: 1px solid #333333; border-left: 3px solid #ccff00; border-radius: 6px; padding: 12px; margin-bottom: 20px;">
            <div style="font-size: 1.05rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 2px; line-height: 1.3;">جب آپ جانتے ہوں کہ یہ ریٹرن ہے، لیکن انڈکٹ اس طرح نہیں ہو رہا</div>
            <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px; font-style: italic;">(ڈرائیور نے شاید اسے غلط مارک کیا ہے، یا سسٹم کی خرابی)</div>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; line-height: 1.4; margin-bottom: 12px;">
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">Problem Solve میں:</div>
              <div style="padding-left: 12px; border-left: 2px solid #ff6b00; color: #ffffff;">Package problem &rarr; Manual return to FC</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">وجہ منتخب کریں۔</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff; font-weight: bold;">&ldquo;Get Manager Approval&rdquo; (نیلا بٹن) دبائیں۔</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #aaaaaa;">منظوری کے بعد، Problem Solve میں دوبارہ اسکین کریں اور پرامپٹس پر عمل کریں (Return to origin/Print RTFC label)۔</div>
              <div style="padding-left: 12px; border-left: 2px solid #ccff00; color: #ffffff;">OBFC Sortable یا Nonsort میں اسٹو (Stow) کریں۔</div>
            </div>
            <div style="background-color: #1a1a1a; border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              <div>&bull; اگر اسٹو نہ ہو، تو URL1 کے تحت دوبارہ Induct کریں۔</div>
              <div>&bull; اگر وہ کام نہ کرے، تو Receive کریں اور دوبارہ Induct کریں۔</div>
            </div>
          </div>

          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px; border-top: 1px solid #333333; padding-top: 16px;">&#128308; ریٹرن فورس کرنا: تفصیلی وضاحت</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 12px;">
            ڈرائیورز کبھی کبھار ایسے پیکجز واپس لاتے ہیں جنہیں کسٹمر نے مسترد کر دیا ہو (ڈپلیکیٹ، منسوخ کرنے کی کوشش کی لیکن وہ پہلے ہی ڈیلیوری کے لیے نکل چکا تھا، ڈرائیور کے موجود ہوتے ہوئے ہی احساس ہوا کہ یہ وہ چیز نہیں ہے جو وہ چاہتے تھے، وغیرہ)، یا جن کا پتہ غلط ہو (ایسا کوئی پتہ موجود نہیں ہے، وہ کسٹمر اب وہاں نہیں رہتا/کام نہیں کرتا، یا وہ سبسکرپشن آرڈر ہونا چاہیے لیکن عمارت اب بند ہو چکی ہے، کسی اور کی ملکیت ہے، دوسرے پتے پر منتقل ہو گئی ہے، یا تباہ ہو چکی ہے)۔
          </div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            ڈرائیور ہمیشہ اپنے طور پر پیکج کو صحیح طریقے سے مارک نہیں کرتے، یا کسی وجہ سے نہیں کر پاتے۔ اس لیے جب ہم اسے پراسیس کرتے ہیں، تو یہ ایک فعال پیکج لگتا ہے جسے اگلی سارٹ میں دوبارہ باہر جانا چاہیے۔ لیکن اگر آپ پہلے سے جانتے ہیں کہ ایسا نہیں ہے، تو &ldquo;خیر، لیبل پر FWD CYCLE لکھا ہے&rdquo; جیسے سست بہانے کے پیچھے نہ چھپیں۔
          </div>
          <div style="font-size: 1.05rem; font-weight: bold; color: #ff6b00; margin-bottom: 12px;">یہاں آپ کے پاس دو اختیارات ہیں:</div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 12px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">1.</strong> اگر ڈیوٹی پر موجود منیجر کو طریقہ آتا ہے اور آپ کو لگتا ہے کہ وہ واقعی کر دیں گے، تو وضاحت کریں کہ پیکج ریٹرن کیوں ہے (یا اس کی معلومات اپ ڈیٹ کرنے کی ضرورت ہے) اور ان سے کہیں کہ کسٹمر سروس کے لیے ٹکٹ درج کریں۔
          </div>
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.9rem; line-height: 1.4;">
            <strong style="color: #ffffff;">2.</strong> اگر وہ بہت مصروف ہیں یا آپ کو ان پر بھروسہ نہیں کہ وہ آپ کے بریک کے دوران اسے سیدھا گرین کارٹ پر واپس نہ پھینک دیں، تو Problem Solve کھولیں اور اسے خود RTFC بنائیں۔
            <div style="margin-top: 12px; padding-left: 8px; display: flex; flex-direction: column; gap: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.3);">
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">a.</strong> پیکج اسکین کریں، &ldquo;Package problem&rdquo; دبائیں، اور اختیارات میں نیچے اسکرول کریں۔</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Problem Solve Options" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">b.</strong> &ldquo;Manual Return to FC&rdquo; دبائیں۔</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Manual Return" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">c.</strong> اختیارات کافی مبہم ہیں، لیکن جو صورتحال کے سب سے قریب ہو اسے منتخب کریں۔</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_options.jpg" alt="Force Return - Reason" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> یہ Manager Approval میں جائے گا &ndash; اس کی تصدیق کریں اور منیجر کو مطلع کریں کہ انہیں اسے منظور کرنا ہے (وجہ بیان کرنے کے لیے تیار رہیں)۔</div>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_force_return_mgr_app.jpg" alt="Force Return - Manager Approval" /></div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">d.</strong> منظور ہونے کے بعد، اسے Problem Solve میں دوبارہ اسکین کریں اور جو بھی پرامپٹ ملے اس پر عمل کریں۔ آپ بالآخر RTFC لیبل پرنٹ کر لیں گے، اور اسٹو کرنے سے پہلے غالباً ایک بار مزید انڈکٹ کرنا پڑے گا۔</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4; background-color: rgba(255, 107, 0, 0.04); padding: 8px; border-radius: 4px;"><strong style="color: #ff6b00;">e.</strong> اسے UTR کے لیے نہ چھوڑیں &ndash; شفٹ تبدیل ہونے پر یا تو یہ ری سیٹ ہو جاتا ہے یا ان کے منیجرز اسے مسترد کر دیتے ہیں، اور پھر یہ وہیں افراتفری میں پڑا رہے گا جب تک کہ خراب نہ ہو جائے یا بالآخر ٹائم آؤٹ نہ ہو جائے، جبکہ مسئلے پر پیش رفت کے لیے کسٹمر کو بلاوجہ انتظار کرنا پڑتا ہے &ndash; فالو اپ کریں اور رات کو جانے سے پہلے یقینی بنائیں کہ یہ منظور ہو جائے!</div>
              <div style="font-size: 0.85rem; color: #aaaaaa; line-height: 1.4;"><strong style="color: #ff6b00;">f.</strong> نہ گھبرائیں &ndash; آپ کوئی غلط کام نہیں کر رہے، چاہے کوئی بھی اسے ڈراونا یا ناخوشگوار سمجھے۔ جب ہم پہلے ہی جانتے ہیں کہ یہ بے سود ہے، تو اسی پیکج کے ساتھ کسی دوسرے ڈرائیور (یا اسی ڈرائیور) کو بار بار اسی جگہ نہ بھیج کر آپ سب کا قیمتی وقت بچا رہے ہیں۔</div>
            </div>
          </div>
        </div>
      </details>

      <!-- 5C: OVERRIDE A FLEX DRIVER -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Flex ڈرائیور کو اوور رائیڈ کرنا (Override a Flex Driver)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 12px;">&#9889; FLEX ڈرائیور کو اوور رائیڈ کرنا</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 16px;">
            جب اسکین کرنے کے لیے بارکوڈ نہ ہو، یا کسی وجہ سے کام نہ کر رہا ہو، تو ہم Flex ڈرائیورز کو اپنے پیکجز اسکین کرنے کی اجازت دینے کے لیے Problem Solve کے ذریعے اوور رائیڈ کر سکتے ہیں۔
          </div>
          <div style="margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; اوپری دائیں جانب سرچ بار کے بالکل اوپر &ldquo;Change&rdquo; دبائیں (جیسا کہ آپ Loose Items کے لیے کرتے ہیں)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ڈراپ ڈاؤن مینو میں &ldquo;Driver&rdquo; دبائیں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ڈرائیور کے فون پر، ان کی ID کا QR کوڈ اسکین کریں (ان کے ڈیوائس کے لحاظ سے، اسے لانے کا پیج اور لنک مختلف ہو سکتا ہے &ndash; آپ ان کا نام بھی ٹائپ کر کے دیکھ سکتے ہیں کہ آتا ہے یا نہیں)</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Override&rdquo; آپشن دبائیں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ffffff; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; وجہ کے طور پر، &ldquo;No Picklist Available&rdquo; دبائیں</div>
            <div style="font-size: 0.9rem; line-height: 1.4; color: #ccff00; font-weight: bold; padding-left: 12px; border-left: 2px solid #ccff00;">&bull; تصدیق کریں، اور انہیں پیکجز اسکین کرنا شروع کر دینا چاہیے</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              اگر ان کے سفر نامے (itinerary) میں ایسے پیکجز ہیں جو کارٹ پر موجود نہیں ہیں، تو ان سے کہیں کہ اپنے فون پر سوالیہ نشان یا ان کے ڈیوائس پر جو بھی آپشن ہو اسے دبائیں اور پیکجز کو مسنگ کے طور پر تصدیق کریں۔
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff;">- ان کی اسکرین پر ایک QR کوڈ آئے گا۔ Problem Solve کھلا رکھ کر اسے اسکین کریں اور ان پیکجز کو ان کی فہرست سے ہٹانے کے لیے اپنے طور پر تصدیق کریں۔</div>
            </div>
            <div style="background-color: #1a1a1a; padding: 12px; border-radius: 6px; border: 1px solid #333333; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              اگر وہ اپنے سفر نامے میں موجود کسی پیکج کو مسترد کرتے ہیں، تو پیکج کو Problem Solve میں اسکین کریں
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00; color: #ffffff;">- وجہ لاگ کرنے اور ان کی فہرست سے ہٹانے کے لیے &ldquo;Driver Problem&rdquo; اور پھر &ldquo;Driver Rejected&rdquo; دبائیں۔</div>
            </div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              اگر کوئی پیکج ڈرائیور کے لیے اسکین نہیں ہو رہا، تو دوبارہ چیک کریں کہ وہ صحیح کارٹ پر ہے۔ غالباً وہ بس ان کا نہیں ہے۔
              <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ff6b00;">- لیکن اگر بہت سے یا تمام پیکجز اسکین نہیں ہو رہے، تو ڈرائیور کو دوبارہ اوور رائیڈ کرنے کی کوشش کریں، یقینی بنائیں کہ وہ غلط پیج پر نہیں ہیں یا ان کے اکاؤنٹ میں کوئی مسئلہ نہیں ہے، یا چیک ان یا سسٹم کے مسئلے کی صورت میں منیجر سے چیک کریں۔</div>
            </div>
            <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
              اگر وہ اپنے کارٹ پر کسی ایسے پیکج کی نشاندہی کریں جو ان کی فہرست میں نہیں ہے، تو اسے بس ایک طرف رکھ دیں۔ امید ہے کہ دیر ہونے سے پہلے آپ کو پتہ چل جائے گا کہ وہ کس کارٹ کا ہے، لیکن اکثر باہر اتنی افراتفری ہوتی ہے کہ اس پر الجھنے کا وقت نہیں ملتا۔ Flex ڈرائیورز کے نکلنے کے بعد کچھ بچے ہوئے پیکجز رہ جانا معمول کی بات ہے۔
            </div>
          </div>
        </div>
      </details>

      <!-- 5D: AD HOC LABELS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Ad Hoc لیبلز (پھنسے ہوئے لیبلز دوبارہ پرنٹ کرنا)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="color: #ff6b00; font-weight: bold; margin-bottom: 14px;">تکنیکی طور پر یہ Problem Solve کا حصہ نہیں ہے، لیکن یہ کسی ضدی Purgatory یا کسی اور عجیب خرابی کو &ldquo;نکالنے&rdquo; میں مدد دے سکتا ہے۔</div>
          <div style="margin-bottom: 16px; display: flex; flex-direction: column; gap: 10px;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ڈیوائس کی مرکزی اسکرین پر، Print Labels کھولیں۔</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; پیکج اسکین کریں۔</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
              &bull; آپ کو یا تو اصل لیبل کی نقل ملے گی یا اپ ڈیٹ شدہ ورژن ملے گا جو پیکج کی اصل موجودہ صورتحال کو ظاہر کرتا ہے، اس بنیاد پر کہ اس کے ساتھ کیا ہو رہا تھا۔
              <div style="margin-top: 6px; padding-left: 12px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* بہرحال، ایسا کرنے سے بعض اوقات معاملات آگے بڑھ سکتے ہیں اور وہ Problem Solve میں دوبارہ جواب دینے لگتا ہے۔</div>
            </div>
          </div>
          <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">عام طور پر، ہم لیبل دوبارہ پرنٹ کرنے کے لیے اس کا استعمال تب تک نہیں کرتے جب تک ہم ایسا کسی ایسے مسئلے کو حل کرنے کے لیے نہ کر رہے ہوں جس کے لیے ہم دیگر تمام خیالات پہلے ہی آزما چکے ہوں۔</div>
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem; color: #aaaaaa;">
            <div style="background-color: rgba(204, 255, 0, 0.04); border-left: 4px solid #ccff00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">عام لیبل ری پرنٹ:</strong> عام لیبل ری پرنٹ کے لیے، بس Problem Solve میں پیکج اسکین کریں، Package Problem دبائیں، اور Damaged Label دبائیں۔</div>
            <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;"><strong style="color: #ffffff;">بند پیلیٹ ری پرنٹ:</strong> بند پیلیٹ پر لیبل دوبارہ پرنٹ کرنے کے لیے، پیلیٹ پر چند پیکجز اسکین کریں (جو بھی کام کر رہا ہو یا ڈیوائس کرنے کا کہے)، Pallet Problem دبائیں، اور نیا لیبل پرنٹ کرنے کے لیے پرامپٹس پر عمل کریں۔ یہ آپ سے کیا مانگتا ہے یہ مختلف ہو سکتا ہے۔</div>
          </div>
        </div>
      </details>

      <!-- 5E: TASKS PURGATORY -->
      <details class="ps-sub">
        <summary class="ps-sum">5. Tasks Purgatory (Tasks لوپ میں پھنسا ہوا)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div class="ps-img-box" style="margin-top: 0;"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_purgatory_banner_isolated.jpg" alt="Tasks Purgatory Device Banner" /></div>
          <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <strong>آپ کچھ بھی کریں، یہ بار بار پیکج پر Tasks میں کام کرنے کا کہتا رہتا ہے۔</strong><br/>
            <span style="color: #ff6b00; font-weight: bold;">اسے خودکار طور پر RTFC میں نہ پھینکیں۔ سسٹم کی خرابی کا مطلب منسوخ ہونا نہیں ہے۔</span>
          </div>
          <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 10px;">&#128203; فوری اصلاح کا سلسلہ (Quick Fix Sequence)</div>
          <div style="background-color: #141414; border: 1px solid #333333; padding: 14px; border-radius: 6px; margin-bottom: 14px;">
            <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">1. INDUCT <span style="font-weight: normal; color: #aaaaaa; font-size: 0.85rem;">&ndash; اگر اس سے مدد نہ ملے، تو اس ترتیب پر عمل کریں:</span></div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00; margin-left: 4px; display: flex; flex-direction: column; gap: 10px;">
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">TASKS</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span></div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">Handover</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ccff00; font-weight: bold;">NC1</span></div>
              <div>
                <span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">OVERVIEW</span> <span style="color: #ccff00; font-weight: bold;">&rarr;</span> <span style="color: #ff6b00; font-weight: bold;">Damaged</span>
                <div style="margin-top: 4px; font-size: 0.85rem; color: #aaaaaa; padding-left: 10px; border-left: 1px dashed #ff6b00;">تصدیق کریں کہ یہ خراب نہیں ہے، مسنگ نہیں ہے <span style="color: #ccff00; font-weight: bold;">&rarr; Done</span></div>
              </div>
              <div><span style="background-color: #333333; padding: 2px 6px; border-radius: 3px; font-weight: bold; color: #ffffff;">RECEIVE</span></div>
              <div><span style="background-color: #ccff00; color: #000000; padding: 2px 6px; border-radius: 3px; font-weight: bold;">INDUCT</span></div>
            </div>
          </div>

          <div class="ps-qr-card">
            <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">HANDOVER (NC1) کے لیے اسکین کریں</div>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEsAAABLAQAAAAAQNUdHAAAAiklEQVR4nJWSwQ0DMQgEBzew7iD9d5USuAo28sm65KREEB4Wj9FoDeBUykIMrvpoSWsx6ed3YLzbAO+mZFEB3DLgVZ0MQxwRER1vQAoOmA02Ya4n6wye4IRHI0Nen6y97Lk1vGNOiFnI/p/DEESc4v7eqPeG9iB+HeKNtSRbbrA+xVInr6002fG+ANFJOKanVi+FAAAAAElFTkSuQmCC" alt="NC1 QR Code" />
            <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">NC1</div>
          </div>

          <details class="ps-sub" style="margin-top: 12px;">
            <summary class="ps-sum">طویل ورژن (اسکرین شاٹس اور وضاحت کے ساتھ مرحلہ وار)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="color: #aaaaaa; margin-bottom: 10px;">سسٹم کچھ انتہائی چڑچڑا دینے والے مفروضوں پر پروگرام کیا گیا ہے:</div>
              <div style="margin-bottom: 14px; padding-left: 8px; border-left: 2px solid #ff6b00; color: #cccccc;">
                <div style="margin-bottom: 6px;">1. چیزیں ہمیشہ بالکل ویسے ہی ہوتی ہیں جیسی توقع کی جاتی ہے، اور غیر معمولی واقعات یا مسائل کا حساب رکھنے کی کوئی ضرورت نہیں، کیونکہ وہ سرے سے ہوتے ہی نہیں۔</div>
                <div style="margin-bottom: 6px;">2. میٹرکس/امیج کے لیے یہ زیادہ فائدہ مند ہے کہ منصوبے کے مطابق نہ چلنے والی کوئی بھی چیز غائب ہو جائے یا ٹائم آؤٹ ہونے تک ناقابلِ حل لگے۔</div>
                <div>3. سسٹم کے پیچھے موجود لوگوں کو حقیقی زندگی کے ورک فلو کی بہت کم سمجھ ہے، اس لیے کسٹمرز کی بھلائی کے لیے ہم اس معاملے میں تقریباً خود ہی ذمہ دار ہیں۔</div>
              </div>
              <div style="color: #aaaaaa; margin-bottom: 10px;">Purgatory سے کسی پیکج کو واپس ہمارے پاس لانے کے درست مراحل بالآخر دریافت کرنے کا کریڈٹ Lily کو جاتا ہے، جو ایک پیاری اور بے حد یاد آنے والی سابق Problem Solve تجربہ کار تھیں۔ فی الحال، ان پیکجز کا ایک اچھا حصہ محض دوبارہ انڈکٹ کرنے پر جواب دے جائے گا، اگرچہ ایک کے کام کرنے تک آپ کو کئی مختلف انڈکٹ مقامات (URL1، NC1، DRS1) آزمانے پڑ سکتے ہیں۔ اگر وہ کام نہ کرے، تو معیاری مراحل یہ ہیں:</div>
              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 14px;">آپ کو اسے اسی ترتیب میں کرنا ہوگا، ورنہ یہ کام نہیں کرے گا!</div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">1. PROBLEM SOLVE والا حصہ: Problem Solve کھولیں۔</div>
                <div style="margin-top: 2px;">اسکرین کے اوپری دائیں جانب Tasks ٹیب پر جائیں۔<br/>پیکج اسکین کریں۔<br/>یہ پوچھے گا کہ آیا یہ Damaged ہے یا Not Damaged۔<br/>Damaged دبائیں۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Open Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_options.jpg" alt="Tasks Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(وضاحت: جی ہاں، آپ اسے خراب قطار میں ڈال رہے ہیں، لیکن یہ عارضی ہے۔ یہ دراصل پیکج کو سسٹم میں اس جگہ سے نکال کر ایسی جگہ منتقل کر رہا ہے جہاں ہم اپنے طور پر دوبارہ اس میں تبدیلی کر سکیں۔)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">2. Handover پر جائیں۔</div>
                <div style="margin-top: 2px;">اگر آپ نے متعدد پیکجز اسکین کیے ہیں یا دیگر پہلے سے قطار میں انتظار کر رہے ہیں، تو آپ کو دو اختیارات نظر آ سکتے ہیں۔<br/>جب آپ نے &ldquo;Damaged&rdquo; منتخب کیا ہو تو آپ کو &ldquo;Handover packages to problem solve area&rdquo; آپشن چاہیے۔<br/>(اگر آپ کو یقین نہ ہو تو کتنے پیکجز انتظار کر رہے ہیں یہ بتانے والے اعداد بھی نظر آئیں گے)۔<br/>&ldquo;Start Handover&rdquo; دبائیں۔<br/>NC1 کا QR کوڈ اسکین کریں۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_tasks_handover.jpg" alt="The Handover" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(وضاحت: یہ سسٹم میں باضابطہ طور پر تصدیق کرتا ہے کہ Problem Solve کے پاس پیکج ہے اور اس پر کام ہو رہا ہے، اور تمام منسلک معلومات اسی کے مطابق اپ ڈیٹ ہو جاتی ہیں۔)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">3. واپس Problem Solve Overview ٹیب (Problem Solve کی مرکزی اسکرین) پر جائیں۔</div>
                <div style="margin-top: 2px;">پیکج دوبارہ اسکین کریں<br/>اگر آپ کے پاس اب اختیارات ہیں، تو آپ اسے کامیابی سے Tasks سے نکال چکے ہیں (اگر یہ ابھی بھی خرابی دے رہا ہے، تو Tasks پر واپس جائیں اور دوبارہ کوشش کریں، یا Receive/Induct کے طریقے دوبارہ آزمائیں)۔<br/>&ldquo;Package Problem&rdquo; دبائیں<br/>&ldquo;Packaging/Item Damaged&rdquo; دبائیں<br/>اسکرینز پر آگے بڑھیں، اس بات کی تصدیق کرتے ہوئے کہ آئٹم/آئٹمز خراب نہیں ہیں، مسنگ نہیں ہیں<br/>Done دبائیں (جب تک پیکج کو کسی لیبل کی ضرورت نہ ہو، تب تک آپ کو یہاں نیا لیبل پرنٹ کرنے کی ضرورت نہیں ہے)۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Overview Options" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(وضاحت: آپ اب Problem Solve میں ممکنہ طور پر خراب پیکج کا باضابطہ معائنہ کر رہے ہیں اور تصدیق کر رہے ہیں کہ کچھ بھی مسنگ نہیں ہے اور یہ خراب نہیں ہے۔)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">4. Receive کھولیں</div>
                <div style="margin-top: 2px;">پیکج کو Receive کریں</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/receive_main_screen.jpg" alt="Receive After Tasks" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(وضاحت: اگر یہ پہلے اپنے راستے سے باہر نہیں تھا، تو اب ہے۔ آپ اسے واپس ہماری سائٹ اور ہمارے سسٹم میں قبول کر رہے ہیں تاکہ راؤٹنگ اسے دوبارہ اٹھا سکے۔)</div>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-weight: bold; color: #ccff00;">5. Induct کھولیں۔ ڈیوائس پر انڈکٹ کرنے کے لیے، &ldquo;Receive packages&rdquo; دبائیں۔ Avery استعمال کرتے ہوئے، &ldquo;Print label &amp; receive&rdquo; دبائیں</div>
                <div style="margin-top: 2px;">کچھ کامیاب ہونے تک آپ کو مختلف انڈکٹ مقامات آزمانے پڑ سکتے ہیں (URL1، NC1، DRS1)</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_setup.jpg" alt="Induct After Tasks" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/induct_location.jpg" alt="Induct After Tasks - Location" /></div>
                <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.2); padding: 8px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa;">(وضاحت: Receive کرنے سے یہ ہمارے پاس واپس آ گیا، لیکن Induct کرنے سے اسے ایک منزل ملتی ہے، چاہے وہ RTFC ہو یا اگلی سارٹ کے ساتھ باہر جانا ہو۔)</div>
              </div>

              <div>
                <div style="font-weight: bold; color: #ccff00;">6. یہ دیکھنے کے لیے کہ آیا اس نے کام کیا:</div>
                <div style="margin-top: 2px;">Stow کھولیں اور پیکج کو اسٹو کرنے کی کوشش کریں، یا Problem Solve میں دوبارہ اسکین کریں اور تصدیق کریں کہ مرکزی اسکرین پر اختیارات اور معلومات دوبارہ معمول کے مطابق نظر آتی ہیں<br/><br/>اگر آپ اب Problem Solve کی مرکزی اسکرین پر پیکج میں تبدیلی کر سکتے ہیں، لیکن اختیارات عجیب لگتے ہیں (چھوٹے، مختصر، بس ویسے نہیں جیسے ہونے چاہئیں) &ndash; تو یا تو آپ نے ابھی تک Receive اور Induct نہیں کیا، یا اسے دوبارہ کرنے کی ضرورت ہے<br/><br/>اگر یہ اب بھی Purgatory کی خرابی دے رہا ہے، تو تمام مراحل دوبارہ دہرائیں &ndash; بعض اوقات کام کرنے تک آپ کو یہ چند بار کرنا پڑتا ہے</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">متبادل مراحل (جب اوپر والا طریقہ کام نہ کر رہا ہو)</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4; display: flex; flex-direction: column; gap: 14px;">
              <div>
                <div style="font-weight: bold; color: #ccff00;">1. Tasks میں: &ldquo;Not Damaged&rdquo; دبائیں</div>
                <div style="margin-top: 2px;">&ldquo;Stow Package&rdquo; دبائیں<br/>دیکھیں کہ آیا یہ آپ کو اسے اسٹو کرنے دیتا ہے یا سیدھا واپس Purgatory میں بھیج دیتا ہے</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(وضاحت: Purgatory ہمیشہ ایک ہی وجہ سے نہیں ہوتا۔ کبھی کبھار آپ پیکجز کو ایسے اسٹو مقامات میں پھنسا ہوا دیکھیں گے جن کا کوئی مطلب نہیں بنتا، جیسے RTS شفٹ کے دوران کلسٹرز میں کہیں اور تبدیل ہونے سے انکار کرنا، یا ایک پیکج جو ضدی پن سے کسی خاص سائیکل کو تفویض ہو جس کی ڈیلیوری ونڈو نکل گئی۔ کبھی یہ متبادل کام کرتا ہے اور کبھی نہیں۔)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">2. Tasks والا حصہ معیاری طریقے سے کریں</div>
                <div style="margin-top: 2px;">Overview والے حصے میں، &ldquo;Packaging/Item Damaged&rdquo; کے بجائے &ldquo;Damaged Label&rdquo; دبائیں<br/>نیا لیبل پرنٹ کریں<br/>Receive اور Induct کی طرف بڑھیں</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(وضاحت: ہمیں نہیں معلوم کہ یہ کبھی کبھار کیوں کام کرتا ہے، لیکن اس کی کامیابی کی شرح نے ہمیں ضدی Purgatory صورتحال کے لیے اسے ایک آپشن کے طور پر ذہن میں رکھنے کی ترغیب دی ہے۔ غالباً اس کی وجہ یہ ہے کہ سسٹم مطمئن ہو جاتا ہے کہ Tasks میں رپورٹ کیا گیا ممکنہ نقصان کسی ناقابلِ بچاؤ آئٹم سے متعلق نہیں تھا، بلکہ محض لیبل ری پرنٹ تھا، اور وہ پیکج کو اس ہولڈ سے آزاد کر دیتا ہے۔)</div>
              </div>
              <div>
                <div style="font-weight: bold; color: #ccff00;">3. بعض اوقات وہ بس پھنسے (STUCK) ہوتے ہیں اور کچھ بھی کام نہیں کرتا۔</div>
                <div style="margin-top: 2px;">پیکج کو تھوڑا وقت دینا مددگار ثابت ہو سکتا ہے۔</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); border: 1px dashed rgba(255, 107, 0, 0.2); padding: 10px; border-radius: 4px; font-size: 0.85rem; color: #aaaaaa; margin-top: 6px;">(وضاحت: پس پردہ کچھ اپ ڈیٹ ہو رہا ہوگا؛ وہی &ldquo;پھنسا ہوا&rdquo; پیکج چند گھنٹوں بعد اچانک انڈکٹ یا معیاری مراحل پر جواب دے سکتا ہے، یا اگلی شفٹ میں اچانک معمول کے مطابق کام کر سکتا ہے۔)</div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 5F: MISCELLANEOUS EDGE CASES -->
      <details class="ps-sub">
        <summary class="ps-sum">6. متفرق خصوصی معاملات (Miscellaneous Edge Cases)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #ffffff;">
          <div style="font-size: 1.15rem; font-weight: bold; color: #ccff00; letter-spacing: 0.5px; margin-bottom: 4px;">ڈرائیور نے اسے جس طرح مارک کیا اس نے ہمارے طرف معاملہ شروع (یا پھنسا) دیا</div>
          <div style="font-size: 0.85rem; font-weight: bold; color: #ff6b00; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 14px;">آسان اصلاحات</div>
          <div style="font-size: 0.9rem; line-height: 1.4; color: #aaaaaa; margin-bottom: 18px;">
            کچھ اصلاحات تیز اور آسان ہوتی ہیں، اور ان کے لیے صرف پیغامات کو پہچاننے اور کسی ڈرائیور یا سسٹم کے پہلے سے کیے گئے عمل کی بنیاد پر پرامپٹس پر عمل کرنے کی ضرورت ہوتی ہے۔ بہت سے لوگ ان چیزوں سے بری طرح ڈرے ہوئے لگتے ہیں، اور کسی سے پوچھنے کے بجائے انہیں چھپانے کے لیے بڑی کوشش کرتے ہیں، یا جھوٹ بولتے اور بحث کرتے ہیں کہ یہ ناقابلِ حل ہیں۔ تو یہاں سب سے عام مثالوں کی ایک مختصر تفصیل ہے:
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DELIVERED BUT FOUND AT STATION</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">ڈرائیور نے پیکج کو Delivered مارک کیا، اور پھر بھی یہ یہاں ہے!</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- آپ یہ اکثر دیکھیں گے، خاص طور پر خالی پیکجز پر (شاید ان کے پاس &ldquo;خالی&rdquo; کا آپشن نہیں ہے اور خراب مارک کرنے پر انہیں سزا ملتی ہے، یا شاید ان کی اسکرین پر آپشنز بہت قریب ہیں؛ یقین نہیں)<br/>
- اسکرین Replan کے لیے پرامپٹ دیتی ہے، لیکن وہ کام نہیں کرتا؛ نیچے وجہ میں &ldquo;Delivered but found at station&rdquo; لکھا ہوتا ہے<br/>
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_delivered_but_found.jpg" alt="Delivered But Found At Station" /></div>
- ایک طویل عرصے تک، اسے ٹھیک کرنے کا کوئی طریقہ نہیں تھا، اور ہمیں بس انہیں RTFC پیلیٹ میں پھینکنا پڑتا تھا اور امید کرنی پڑتی تھی کہ FC میں کوئی اس سے نمٹ رہا ہوگا<br/>
- Richard کا شکریہ کہ انہوں نے دریافت کیا کہ انہوں نے بالآخر اسے ٹھیک کر دیا ہے، تو یہاں سادہ سا حل ہے:
              <div style="margin-top: 6px; margin-bottom: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #ffffff;">
- Problem Solve سے باہر نکلیں اور Receive کھولیں۔<br/>
- &ldquo;Receive packages&rdquo; دبائیں۔<br/>
- پیکج کو اس عجیب &ldquo;پھنسی ہوئی&rdquo; حالت سے نکالنے اور واپس ہمارے پاس لانے کے لیے اسکین کریں۔<br/>
- اب Problem Solve میں واپس جائیں اور آپ معمول کے مطابق آگے بڑھ سکتے ہیں۔
              </div>
- یہ ڈرائیور کے کسی چیز کو مارک کرنے کے طریقے سے پیدا ہونے والے بیشتر دیگر عجیب چھوٹے مسائل پر بھی کام کرتا ہے &ndash; جب سڑک پر نئے ڈرائیور ہوں تو آپ کافی عجیب چیزیں دیکھیں گے، اس لیے گھبرانے سے پہلے یہ آزمائیں!
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">INVALID ROUTE</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">روٹ (route) میں کوئی گڑبڑ تھی، یا وہ ڈرائیور اب اسے کرنے کے لیے دستیاب نہیں ہے۔</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- جب آپ پیکج اسکین کرتے ہیں، تو آپ کو درکار پرامپٹ فوراً ظاہر ہو جائے گا۔<br/>
- اس پر کلک کریں اور اس صورت میں وہ جو کرنے کو کہے وہ کریں، اور بس کام ہو گیا!<br/>
- پیکج حسبِ ضرورت ڈیلے یا دوبارہ تفویض ہو جاتا ہے، اور سب کچھ پھر سے درست ہو جاتا ہے۔
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">DROPPED</div>
            <div style="font-size: 0.85rem; color: #ff6b00; font-style: italic; margin-bottom: 8px;">یہ AMZL کے طور پر انڈکٹ ہوتے ہیں اور Receive، Induct، یا کسی بھی Problem Solve کارروائی پر جواب دینے سے انکار کرتے ہیں۔</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- ڈرائیور کے راستے سے پیکج کو ان کی طرف سے متعدد وجوہات کی بنا پر ہٹا دیا گیا تھا (روٹ میں کمی/انضمام، وقت ختم ہونا، خراب/مسنگ، اوورلوڈ)۔<br/>
- اب یہ ہماری طرف پھنسا ہوا ہے (ایسے روٹ سے جڑا ہے جو صحیح طریقے سے بند نہیں ہوا، ایسے کنٹینر سے منسلک ہے جو بند ہے یا ابتدا میں کبھی وصول ہی نہیں ہوا تھا، یا UTR [Cycle 1] پر سختی سے لاک ہے جہاں سے یہ شروع ہوا تھا)۔<br/>
- ایک منیجر یا PA، Station Operations Dashboard میں جا کر، اس Route ID یا Container ID کو تلاش کر سکتا ہے جس سے اسے ڈراپ کیا گیا تھا اور پراسیسنگ کے لیے پیکج کو آزاد کرنے کی خاطر اسے زبردستی بند (force-close) کر سکتا ہے، لیکن بیشتر کو طریقہ معلوم نہیں ہوگا یا وہ زحمت نہیں کرنا چاہیں گے۔<br/>
- عام طور پر، ہم انہیں اگلی شفٹ کے لیے چھوڑ دیتے ہیں۔ وہ تب تک عام طور پر ری سیٹ ہو جاتے ہیں، اور UTR کا Problem Solve انہیں ڈیلیوری کے لیے دوبارہ باہر نکال پاتا ہے۔
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RETURN TO ORIGIN</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- پیکج کو منسوخ (cancelled) کے طور پر فلیگ کیا گیا تھا۔
              <div style="margin-top: 4px; margin-bottom: 4px; padding-left: 10px; color: #ffffff;">
- پیکج کو انڈکٹ کرتے وقت یا اسٹو کرنے کی کوشش کرتے وقت ہمیں لازماً یہ معلوم نہیں ہوتا۔ یہ صرف تب سامنے آ سکتا ہے جب یہ دیکھنے کے لیے Problem Solve میں اسکین کیا جائے کہ یہ عجیب برتاؤ کیوں کر رہا ہے، یا پہلے ہی کسی اور مسئلے کو حل کرنے کے دوران۔<br/>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_return_to_origin.jpg" alt="Return to Origin" /></div>
- یہ بہت سیدھا ہے۔ اسکرین پر ظاہر ہونے والے &ldquo;Return to origin&rdquo; پرامپٹ کو دبائیں اور RTFC لیبل پرنٹ کریں۔<br/>
- پیکج کو پیلیٹس پر اسٹو (Stow) کریں۔<br/>
- اگر اسٹو نہ ہو، تو اسے URL1 کے تحت انڈکٹ کرنے کی کوشش کریں اور پھر دوبارہ اسٹو کرنے کی کوشش کریں۔
              </div>
            </div>
          </div>

          <div style="background-color: #1a1a1a; border-left: 3px solid #ccff00; padding: 12px; border-radius: 4px; margin-bottom: 16px;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">RELABEL</div>
            <div style="font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
- پیکج کے ٹرانزٹ میں ہونے کے بعد سسٹم میں SLAM لیبل پر موجود معلومات یا منزل میں کچھ تبدیل کیا گیا تھا، اور اسے Problem Solve کے لیے فلیگ کیا گیا ہے تاکہ کسی بھی مزید اسکین یا نقل و حرکت سے پہلے اسے اپ ڈیٹ شدہ لیبل مل سکے۔
              <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_relabel.jpg" alt="Relabel" /></div>
              <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
- Problem Solve کھولیں اور پیکج اسکین کریں۔<br/>
- نیا لیبل پرنٹ کرنے کا آپشن اسکرین پر وہیں موجود ہوگا &ndash; اسے دبائیں۔<br/>
- نیچے وجہ کے طور پر &ldquo;Print reverse label&rdquo; لکھا ہوتا ہے، اور اگر ضرورت ہو تو اس پیکج کے ساتھ اصل میں کیا ہو رہا ہے اس کی مزید تفصیلات کے لیے آپ نیچے اسکرول کر سکتے ہیں۔<br/>
- پرانے SLAM لیبل کو نئے لیبل سے ڈھانپ دیں اور پیکج جانے کے لیے تیار ہے!
              </div>
            </div>
          </div>
          <!-- Section 6: ADDR -->
          <div style="background-color: #1a1a1a; border-left: 3px solid #ff6b00; padding: 12px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa;">
            <div style="font-size: 1rem; font-weight: bold; color: #ffffff; margin-bottom: 6px;">ADDR</div>
- Relabel کے جیسا یا اس سے ملتا جلتا۔
            <div style="margin-top: 4px; padding-left: 10px; color: #ffffff;">
- پیکج کے ٹرانزٹ میں ہونے کے دوران ایڈریس میں تبدیلی کے لیے خاص طور پر فلیگ کیا گیا۔<br/>
- Relabel کی طرح ہی، پیکج اسکین کریں اور اپ ڈیٹ شدہ لیبل پرنٹ کرنے کا پرامپٹ براہِ راست اسکرین پر ظاہر ہو جائے گا۔<br/>
- بس اتنا ہی درکار ہے۔ یہ اب تیار ہے!
            </div>
          </div>
        </div>
      </details>
    </div>
  </details>
</div>`
};