import type { LangCode } from '../types/app';

export const triage: Record<LangCode, string> = {
  en: `
<div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">&#128230; PHYSICAL PACKAGE &amp; DAMAGE TRIAGE</summary>
    <div class="ps-body">

     <!-- 3A: EMPTY PACKAGE -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Empty Package</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0; color: #ffffff;">
            This is a quick, easy fix. There are two ways to go about an empty package, depending on its status or the Problem Solve screen you’re already in:
          </p>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>1.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Hit “Package Problem”</li>
                <li>Hit “Packaging/Items Damaged”</li>
                <li>Hit “Package Empty” or whatever version of that the list currently has</li>
                <li>It will ask for confirmation on the next screen, in case you hit it by mistake</li>
                <li>Confirm that this is what you mean to do (blue button)</li>
                <li>Throw the package away – all done!</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>2.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Within the Damage screens, it asks if the item(s) is/are missing</li>
                <li>Hit “Yes, it’s missing” or whatever version of that it currently offers</li>
                <li>Or select each item when prompted if there were multiple items expected, and confirm they are all missing</li>
                <li>Confirm and dispose as instructed by the screens – done!</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>3.</strong> To check what was inside the package, hit “Package Problem”, then “Packaging/Items Damaged” and it will show you the item list for that TBA – nothing will happen if you just back out of the screen without hitting any buttons
            </div>
          </div>

          <div style="background: rgba(255, 107, 0, 0.10); border: 1px solid #ff6b00; padding: 10px 12px; border-radius: 6px; color: #e5e5e5;">
            <div style="font-weight: 700; color: #ff6b00; margin-bottom: 6px;">Tips:</div>
            <p style="margin: 0 0 8px 0;">
              The system sometimes tells you to do odd things, like pack up and ship back something you just confirmed was empty. Use your discretion, but generally do what it wants and let the complaints pile up downstream if you ever want to see them fix their weird system.
            </p>
            <p style="margin: 0 0 8px 0;">
              Sometimes they get overzealous about enforcing that message that instructs you to scribble out the customer’s info before disposing of the package. It’s not a bad thing to do it, but we rarely have time and usually no one cares. Just go with whatever they’re saying lately, but it’s normally not that serious.
            </p>
            <p style="margin: 0 0 6px 0;">
              A common habit of less experienced Problem Solvers is to obsessively hoard every empty package, refusing to process them as empty. It’s partially because they don’t know how, and partially because they’re convinced the items will turn up and they won’t be able to reunite them with their package if it’s been disposed of (because they don’t know how to do Loose Items).
            </p>
            <ul style="margin: 0 0 0 16px; padding: 0;">
              <li style="margin-bottom: 4px;">This is generally not necessary unless the item inside is something you know is unlikely to have an ASIN, or you really think the item is around somewhere – but process it as empty for the time being anyway. This will not prevent you from sending it back out if you find the item.</li>
              <li>Empty packages do not go in the Loose Item bins, and leaving them lying around the tables and shelves creates confusion and duplicate processes when the next person comes along and doesn’t know if they were checked yet or not – just ‘Empty Package’ them and throw them out!</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- 3B: DAMAGES & MANAGER APPROVAL -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Damages &amp; Manager Approval</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">&#9889; Quick Reference: Damage Out a Package</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">Scan the Package and OPEN IT</div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">1. Package Problem &rarr; Packaging/Items Damaged</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; font-weight: bold; color: #ccff00;">2. Pay attention to what the screen is asking you!</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">3. Click on/scan ONLY the items that are damaged &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; font-style: italic; color: #aaaaaa;">*If the next screen asks about missing items, click &amp; confirm accordingly, or if nothing is missing then scroll down and hit Not Missing (gray button).*</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">4. Second Damage Screen: Select the damaged item(s) again &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">5. Item by item, select the reason/type of damage</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">6. Take the photo (may have to reposition, &ldquo;set the scene&rdquo;, and repeat until it accepts it)</div>
                <div style="background-color: #141414; border: 1px solid #333333; border-radius: 4px; padding: 10px; margin-top: 4px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="font-weight: bold; color: #ccff00;">You either get:</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ccff00;"><span style="color: #ffffff; font-weight: bold;">Dispose</span> &ndash; (scan to Transfer Cart, print label &amp; repack salvageable items or RTFC, bag &amp; label HAZMATs, dispose of anything gross/leaking)</div>
                  <div style="font-weight: bold; color: #ffffff;">or</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ff6b00;"><span style="color: #ff6b00; font-weight: bold;">Manager Approval</span> &ndash; (hit the blue Get Manager Approval button, NOT THE GRAY BUTTON which cancels everything you just did)</div>
                </div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ccff00; font-weight: 500;">7. Let the manager know &ndash; scan again for Dispose/repack/RTFC options after they approve it</div>
              </div>

              <div class="ps-qr-card">
                <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">SCAN FOR TRANSFER CART</div>
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796065162/aztec_23_transfer_cart_1.png" alt="TRANSFER_CART_1 QR Code" />
                <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">TRANSFER_CART_1</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Damaged Packages: The Reality (Repack vs. Damage Out)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #cccccc;">
              <div style="color: #ffffff; margin-bottom: 12px; font-weight: 500;">Packages go through a lot on their journey from pack to delivery. In a perfect world, they would all show up on the customers&rsquo; doorsteps looking brand new and beautiful. But with limited time and supplies, we do what we can.</div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 14px;">
                <strong>As a general rule, you should be repacking a lot more packages than you&rsquo;re damaging out.</strong>
                <span style="color: #ccff00; font-weight: bold;">The mission is to save everything we possibly can and get it back on its way.</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ff6b00;">Something spilled on the package does not automatically mean the item inside is ruined; the only way to know is to open it and find out. A stain on an otherwise good box can be covered with a water tape patch. A bottle that leaked a little when the box was thrown around is not necessarily unsalvageable. A box slightly damp from the rain will dry by the next shift.</div>
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ccff00;">Notoriously leaky items (like Swiffer pads) can still make it to their customers if wrapped well and packed thoughtfully. One destroyed item in a large order does not mean the customer doesn&rsquo;t deserve to get the rest of it on time. A lot of big boxes we don&rsquo;t have replacements for can be patched up with water tape and pieces of old boxes.</div>
                <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px;">&#9889; When the label is destroyed or unscannable, it&rsquo;s not always a lost cause; you can scan the SPOO if there is one, hand-type the TBA from the SAL (induct) label, or try Loose Item on the items themselves.</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">The Damaged Package Process (Full Walkthrough &amp; Disposal)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 14px;">When you have an unsalvageable damaged package, this is the way:</div>
              <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 18px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Scan the package in Problem Solve.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit &ldquo;Package problem&rdquo;.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Damaged - Package Problem" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit &ldquo;Packaging/item damaged&rdquo;.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Damaged - Package Damaged" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; You&rsquo;ll see a list of the package&rsquo;s contents. Select only the items that are leaking or damaged and hit Done (leave all other items alone here).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* If there are multiple identical items, sometimes it shows each individually or with a numbered list, and you can select exactly how many are damaged; sometimes it shows them all as one set, and saying one is damaged will unfortunately mean killing all of them.</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_first_page_item_selected.jpg" alt="Damaged - Select Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; The next screen might ask if any of the items are missing (this is why it&rsquo;s important to pay attention to what it&rsquo;s asking you, rather than just blindly click on things).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">&ndash; If nothing is missing, don&rsquo;t select anything. Just hit the &ldquo;not missing&rdquo; option (gray button).</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">&ndash; If anything is missing, select it here and confirm with the blue button (it will likely prompt you to leave the entire package in Loose Items while you wait for the missing pieces to turn up, which you don&rsquo;t want to do if something is leaking, so use your discretion here; you might want to say nothing is missing and finish the damage process, then scan it again afterwards to say an item is missing).</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Now it will ask again which items are leaking or damaged. Select the damaged items again and hit Done.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damaged_next_page.jpg" alt="Damaged - Second Screen" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; For each item you selected, you&rsquo;ll get a screen showing you a list of options. Pay attention to which item it is, choose the type of damage, and continue to the next.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_type_select.jpg" alt="Damaged - Damage Type" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Your device&rsquo;s camera will open, and you&rsquo;ll need to take a picture of the damaged item(s).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* The system will not accept a picture of the sealed box. You have to open it and show proof of the damaged item(s).</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* It&rsquo;s very picky about labels being in the photo, shadows or poor lighting, and reported leaking items that don&rsquo;t have an obvious puddle or wet packaging around them. You have to &ldquo;set the scene&rdquo; to satisfy the AI.</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* It&rsquo;s normal to have to retake the picture multiple times, or get kicked out of the damage process and have to do it again because it keeps crashing. The AI behind that system is a hot mess and can&rsquo;t recognize what you&rsquo;re trying to show it half the time (fun fact: that AI&rsquo;s actual name is Rekognition &#129322;). Keep trying. It will work eventually.</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; When the frustrating photo shoot is done, one of two things will happen:
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* You&rsquo;ll get the Dispose screen (and likely Repack if there were salvageable items in there). The system has accepted the picture, and the package is successfully processed as damaged.</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Damaged Success - Repack" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose.jpg" alt="Damaged - Dispose" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose_success.jpg " alt="Damaged Success - Transfer Cart" /></div>
                  <div style="margin-top: 10px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">
                    * Or&hellip; It will go to Manager Approval, claiming the items do not appear damaged.
                    <div style="margin-top: 6px; padding-left: 10px; display: flex; flex-direction: column; gap: 6px; color: #ffffff;">
                      <div>&#9888;&#65039; <span style="color: #ff6b00; font-weight: bold;">VERY IMPORTANT HERE:</span> Hit the BLUE BUTTON that says &ldquo;Get Manager Approval&rdquo;. Do not hit the gray button (that cancels the entire thing and makes it an active package again like nothing is wrong with it).</div>
                      <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_manager_approval.jpg" alt="Damaged - Manager Approval" /></div>
                      <div>&#128225; Radio to the manager that there&rsquo;s a package in Manager Approval, and set the package aside for now or put it on the Manager Approval rack. They will let you know when it&rsquo;s approved.</div>
                      <div>&#9989; After approval, scan the package one last time. Now you get the Dispose screen (and Repack if there were other items in there).</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style="font-size: 1.02rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Disposal Instructions:</div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ff6b00;">&#9888;&#65039; <strong style="color: #ffffff;">HAZMATS:</strong> Need to be sealed individually in a HAZMAT bag and labeled with the item&rsquo;s ASIN &ndash; they go on the HAZMAT cart in the back of Problem Solve. (Use Loose Item to get the ASIN if you didn&rsquo;t write it down when you had that screen up, but don&rsquo;t continue in the Loose Item screens. Just back out of it).</div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">&#128465;&#65039; <strong style="color: #ffffff;">General Damages:</strong> Either get bagged and labeled with the ASIN and go on the Transfer Cart (when it asks you to scan the QR code), or go in the garbage if it just tells you to dispose of it.</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border: 1px dashed #ff6b00;">&#9763;&#65039; <strong style="color: #ff6b00;">Leaking &amp; Gross Items:</strong> Anything leaking or excessively gross that is not a HAZMAT goes in the garbage, even if you scanned it to the Transfer Cart.</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Manager Approval: Explanation, Rules &amp; Rack Checks</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Manager Approval is meant to provide leadership oversight on what is being damaged out or returned to the FC, and human verification when the AI isn&rsquo;t sufficient. But contrary to popular belief, putting a package in that area doesn&rsquo;t automatically mark it as damaged or RTFC like some sort of magic; you have to scan the package and follow the steps to enter that information into the system first, or all you&rsquo;re doing is dumping unprocessed packages on a rack and leaving a problem for the next person.
              </div>
              <div style="background-color: #141414; padding: 12px; border-radius: 6px; border: 1px solid #333333; margin-bottom: 12px;">
                <div style="color: #aaaaaa;">&ndash; A package that is properly processed as damaged and awaiting Manager Approval will be very obvious when you scan it. The screen freezes you out of all options immediately, with a red banner stating the package is awaiting Manager Approval.</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* If you find packages on that rack and you&rsquo;re able to scan and manipulate them normally, THEY HAVE NOT BEEN PROCESSED.</div>
                <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* Bring them back over to the active work area before they become MISSING PACKAGES.</div>
              </div>
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; On the Problem Solve main screen, there is a Manager Approval view that you can expand if you need to confirm that what&rsquo;s waiting on the rack makes sense, or verify a specific one. It shows a real-time count and list of TBAs for packages currently awaiting approval, recently approved, and so on.
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* It is very common for apathetic or sneaky people to use that area as a dumping ground and hiding spot for any wet packages they felt they shouldn&rsquo;t have to touch, anything heavy or large they didn&rsquo;t want to bother with, and things they didn&rsquo;t know how to fix (Delivered but Found at Station, Purgatory, etc.), leaving it to get damaged from other leaking things, risking HAZMAT chemicals mixing, and creating a safety hazard with clutter, broken glass, and puddles, all while it goes unchecked for too long and turns into missing packages.</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 6px;">* There is no &ldquo;other person&rdquo; or mysterious other team who comes to handle what is left to rot in the Manager Approval area. Anyone who tells you that is lying. It is part of Problem Solve and Problem Solve&rsquo;s job to check and maintain.</div>
                <div style="padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">* What actually happens when it all &ldquo;goes away&rdquo; is that a more experienced Problem Solver finally had time to go through it all:</div>
                <div style="padding-left: 16px; color: #aaaaaa; font-size: 0.85rem; display: flex; flex-direction: column; gap: 4px;">
                  <div>&bull; Most of it probably got repacked and went out, because it wasn&rsquo;t even damaged (the outer box was wet but the contents were fine; it was big but it just needed some tape; it was a common error rather than damage and it just needed to be received; and so many other infuriating things that apparently inspired someone to dump it there and leave the customer waiting with no information or resolution).</div>
                  <div>&bull; The rest finally got processed as damaged, approved as needed, and disposed of accordingly.</div>
                  <div>&bull; Any loose items or HAZMATs left on the rack with zero communication rather than where they were supposed to go (AGAIN) got checked out and moved to the appropriate place according to someone&rsquo;s best guess with the information they did have.</div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* It is also common for people to get all the way to the Manager Approval screen and then hit the gray button, cancelling the whole thing. Based on a lot of weird bragging, there are two main reasons:</div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">
                  1. So they are never accountable for damaging something out that management might question, because they want to stay on their good side or are afraid to have to explain it.
                  <div style="margin-top: 4px; color: #aaaaaa; padding-left: 10px;">&bull; Or they genuinely can&rsquo;t tell if something is damaged or not; at least that&rsquo;s what they claim. So the prompt for Manager Approval scares them.</div>
                </div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">2. So the manager/shift scorecard shows fewer damaged packages than were actually encountered (people tend to be very proud of this, as if it&rsquo;s some kind of genius pro hack).</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ff6b00; font-size: 0.85rem; font-weight: bold;">&bull; Keep in mind that even after cancelling the process, the record remains in the system of your login scanning that package and what you were doing. A manager can find out very easily who it was if they want to.</div>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">* Falsifying metrics deliberately is not a thing you want your login tied to when audits happen, so if you don&rsquo;t care about the work or the customers, at least consider the consequences of getting caught hiding the damages. It doesn&rsquo;t matter who tells you it&rsquo;s not hurting anything, or that someone else will be blamed so it&rsquo;s fine, or that it&rsquo;s the right way to do it and the Problem Solve veterans are just mean. IT MATTERS AND IT&rsquo;S NOT THE RIGHT WAY.</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">* Everything should be accounted for in the system. What&rsquo;s up with each package should be logged as accurately as it allows us to, so issues are tracked and the right thing is happening on the customer&rsquo;s end, and your actions are always confidently explainable because you&rsquo;re making sure you&rsquo;re doing it by the book with good intentions and the right priorities. This is the one part of the warehouse where you have some autonomy. Use it well.</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">
                  * When a damaged package isn&rsquo;t processed, or is delayed because no one knew it wasn&rsquo;t done, the customer&rsquo;s account is stuck in a loop for days or weeks, insisting that it&rsquo;s still on its way. The delivery date keeps changing, but the package doesn&rsquo;t come, and it won&rsquo;t let them cancel, won&rsquo;t give them a refund, won&rsquo;t send the replacement out, and won&rsquo;t tell them what&rsquo;s going on.
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/amz_account_lost_pkg_loop.jpg " alt="Damaged - Customer Loop" /></div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; border-radius: 6px; padding: 12px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">DO YOU NEED TO GO THROUGH THE MANAGER APPROVAL RACK EVERY TIME?</div>
                <div style="font-size: 0.9rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">Not necessarily. The current repacks and RTFC are the priority before all else.</div>
                <div style="font-size: 0.85rem; color: #aaaaaa; margin-bottom: 10px;">But any packages that have been approved already may have leaking HAZMAT that shouldn&rsquo;t sit out longer than it has to, or salvageable items that need to be repacked ASAP, so it&rsquo;s worth a quick scan-through as a habit (before anything ends up where it shouldn&rsquo;t, gets lost, or gets hazardous, and just to keep up with it and make space for the next ones).</div>
                <div style="font-size: 0.85rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">You can tell even from a quick glance if something is really wrong with Manager Approval and make a point to get to it when possible, or ask for backup now that you&rsquo;ve discovered the previous person&rsquo;s/shift&rsquo;s damages hidden away and not worked on:</div>
                <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem; color: #aaaaaa;">
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; If the number currently awaiting approval does not make sense for how many packages are sitting on the rack, that&rsquo;s your first indication that you need to check them all today.</div>
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; If you see sealed packages, that&rsquo;s your other obvious clue. They couldn&rsquo;t possibly have been damaged out, because there&rsquo;s no way the person got past the picture part, let alone all the way to the end to confirm Manager Approval.</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; If there are more packages on the Manager Approval rack than on the Done cart, and/or they&rsquo;re piling up in bags on the floor rather than neatly on the rack (as if someone just dragged and dumped straight from a cart, not brought them one by one as they processed them), that&rsquo;s another blazing clue that those were not damaged out and the person over there is not doing the work.</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; If they&rsquo;re in odd places, like awkwardly on top of the rack, buried under empty bags, or stashed behind the area, that&rsquo;s another dead giveaway that they&rsquo;re not damaged out and waiting for approval; they&rsquo;re just hidden from view until someone&rsquo;s shift ends so they can claim they &ldquo;finished&rdquo; everything over there, and get out the door before the next person gets a good look at Problem Solve.</div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3C: LOOSE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Loose Items</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">Loose Items Explained (What Belongs in the White Bins)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 6px;">When you have the item, but the package or label is missing.</div>
              <div style="color: #aaaaaa; margin-bottom: 12px;">This is someone&rsquo;s package, like any other, and we need to figure out which one it is and repack it so it can be back on its way to them!</div>
              <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 16px;">Loose Items are held in the white bins and should be checked multiple times a day.</div>

              <div style="font-weight: bold; color: #ccff00; margin-bottom: 8px;">These are the ONLY things that belong in the white bins:</div>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Items found around the warehouse or in the vans with no package to go with them &ndash; they need a whole new package and label</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Items from inside a package where the label is missing or unscannable &ndash; a way to create a new label</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Only loose items that we are trying to match to their package so we can ship them out!</div>
              </div>

              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 8px;">What DOES NOT go in the white bins:</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 12px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Empty packages</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Packages you don&rsquo;t know how to fix</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Work you want to hide so Problem Solve &ldquo;looks clean&rdquo;</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Leftover items from packages that were already damaged out</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Checking Loose Items (Step-by-Step)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; On the Problem Solve main screen, hit Change on the upper right just above the search bar.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Loose Item - Change" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; In the dropdown menu, choose Loose Item.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_dropdown.jpg " alt="Loose Item - Dropdown" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_options.jpg" alt="Loose Item - Dropdown Choose Loose Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; You&rsquo;ll see a new search bar that has changed from TBA to ASIN.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Scan the UPC barcode or a similar barcode on the item (some will have several, but only one works &ndash; keep trying different ones until you get it).</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Hit Continue.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; It will ask if the item has been scanned before or not, and you&rsquo;ll get the options &ldquo;Item leaking or damaged&rdquo; and &ldquo;Continue&rdquo;.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* Generally, you&rsquo;re answering as if to say &ldquo;it was already in the bins from another shift&rdquo; or &ldquo;it&rsquo;s something new I just found&rdquo;, and you&rsquo;re getting a chance to mention if the item is also damaged before you continue.<br/><br/>* Tip: if something is not giving a match or if there are multiple identical items that you suspect were not all scanned before, putting them in as new can be helpful.</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_item.jpg" alt="Loose Item - First Screen" /></div>
              </div>

              <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">What Happens Next:</div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  If there is no match at the moment, it will tell you to put the item in the Loose Item bins.
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_no_match.jpg" alt="Loose Item - No Match" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  If there is a match, you will get a Print Label screen.
                  <div style="margin-top: 4px; color: #ffffff;">* Print the label and pack the item like any other repack.</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Loose Item - Print" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  If there were multiple items in that package and the others were already scanned at some point, you will see them pop up on the screen now.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed rgba(204, 255, 0, 0.4); color: #ffffff; font-size: 0.85rem;">* Find the items and click on them on the screen or scan them as they come up, and confirm at the end that you have everything as prompted, then print the label and pack everything.<br/><br/>* A lot of the time, when a few items that you know for sure were in a package together are not matching, it is because there is something else still missing or not scanned yet.</div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  If the item has expired or been cancelled, it will prompt you to pack it for RTFC (stow to the pallets) or move it to the Loose RTFC boxes (labeled RTFC Salvageable on the floor).
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label_rtfc.jpg" alt="Loose Item - RTFC" /></div>
                </div>
                <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; color: #aaaaaa;">
                  If the item is damaged, you have two options:
                  <div style="margin-top: 6px; padding-left: 8px; color: #ffffff;">
                    &ndash; Follow through with the process, and when you print the label, scan that label and damage the package out like any other.<br/>
                    &ndash; Mark the item as damaged right on the Loose Items screens.
                  </div>
                  <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.4); font-size: 0.85rem;">* It will go into a damaged loose items queue, but that is all we know so far.<br/><br/>* Leadership has been extremely unclear about what that means or what we are supposed to do with it afterwards, so creating the package and then damaging it out is still the only way we know for sure to account for what happened to that item.</div>
                </div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">
                &#9888;&#65039; <strong>Important:</strong> If there is no match, do NOT put a wet/leaking/dirty item in the bins! Put it aside with a note or throw it out.
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">&#128161; Loose Items: Some Things to Know</summary>
            <div class="ps-body" style="display: flex; flex-direction: column; gap: 10px; font-size: 0.88rem; line-height: 1.4; color: #aaaaaa;">
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; There is no way to enter quantities. The system does not know how many you have unless you scan them all. If you have multiple identical items and you only scan one, you won&rsquo;t get a match for the package (because it thinks some of what SHOULD be there is still missing).</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px solid rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; <strong style="color: #ff6b00;">Be careful when you get to the Print Label screen</strong> &ndash; if you lose that screen without printing the label, you lose the match, and the item will not come up if you try again (system bug they have never bothered to fix).</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; Loose items are weird &ndash; it may be the only thing from a sealed box, and it just isn&rsquo;t matching right now; or you get nothing now, but when the same items are checked later, they all match. Don&rsquo;t get discouraged; it&rsquo;s normal to check a lot of them and keep striking out, but it&rsquo;s worth it to keep trying whenever we have time.</div>
              <div style="background-color: #1e1e1e; padding: 10px; border-radius: 4px; border: 1px solid #333333;">&bull; The system is very buggy. Sometimes you get a match and a label on only one item for a package that contained multiple things, and you have no way to know that at the time. So you send it off, and later you have a multi-item match where it is insisting on that one last item being in the bins somewhere, but you can&rsquo;t find it. In those cases, use your discretion. For the sake of getting the rest of those items to the customer, you may want to confirm that you have it all in the hope that the other item is on its way separately. If it&rsquo;s not, the customer can take it up with Customer Service. It&rsquo;s far from ideal, but it&rsquo;s the choice between at least getting most of their package or waiting multiple days for it to time out before any resolution.</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Once checked for the first time, the items expire after three days of no match and become RTFC. The screen will tell you whether it wants it packed with a label and stowed to the pallet, or put in RTFC Salvageable as loose RTFC. If it has been sitting in the bins longer than that and still does not come up as dead, it probably was not part of an active package to begin with (salvageable item from a damaged-out package, etc), or it was just thrown in there without being checked in the first place.</div>
              <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 4px;">
                &bull; If the item has no ASIN or the ASIN is unscannable, go to Amazon.com like you&rsquo;re shopping and search for the item &ndash; open its details and description (each one is different) until you find various numbers &ndash; one is almost always an ASIN &ndash; you can type it into the search bar by hand.
                <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff; font-size: 0.85rem;">o If you don&rsquo;t get a match on the first try with this, write down that ASIN on a blank label and stick it to the item so it&rsquo;s ready for next time.</div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; The system labels everything and anything a loose item and tells you to put it in the bins. It thinks everything you scan is new and separate from whatever happened earlier. Scanning salvageable items from a dead and disposed package will generate the same message as any other random item that isn&rsquo;t matching right now. <strong style="color: #ffffff;">THAT IS NOT PROOF THAT IT COUNTS AS A LOOSE ITEM IN THIS CONTEXT</strong>, and leaving it in the bins wastes everyone&rsquo;s time checking something when you already know WE&rsquo;RE NOT LOOKING FOR ITS PACKAGE. <strong style="color: #ccff00;">Loose RTFC and Loose Items are NOT THE SAME THING, AND YES, IT MATTERS.</strong></div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; The Loose Item function is also used to get the ASIN for damaged HAZMATs when they&rsquo;re bagged for the HAZMAT cart, if that screen was closed too fast during the damage process. In that case, you don&rsquo;t continue through the screens (you&rsquo;re not trying to create a package); you only scan the item to see the number and then back out of it.</div>
              <div style="background-color: rgba(255, 107, 0, 0.1); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; The Loose Item bins are not hiding spots, garbage cans, or free stuff. They are gone through regularly, and there are cameras all over Problem Solve. Please don&rsquo;t be inconsiderate of customers&rsquo; packages or your coworkers&rsquo; time. If you don&rsquo;t know how to fix a package, can&rsquo;t remember where something goes, or don&rsquo;t have time to finish the work back there, ask for help or leave it right where the next person can see it and get to work on it. Leave a note if the next person might not know what it is; that is normal in Problem Solve. <strong style="color: #ffffff;">Do not try to hide it! And no, once an item is out of its package, it is not free to take!</strong></div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3D: SALVAGEABLE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Salvageable Items</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="font-weight: bold; color: #ffffff; margin-bottom: 4px;">When a package with a damaged item also contains some items that are fine, what happens to them?</div>
          <div style="font-style: italic; color: #ff6b00; margin-bottom: 14px;">The final screens of the damage process will tell you. Pay attention to what it&rsquo;s asking for.</div>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; color: #aaaaaa;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Sometimes it tells you to repack the salvageable items, print a fresh label, and send them out, then dispose of the damaged one(s). It will show you a list of what to pack, then what to dispose of and how after you&rsquo;re done with the label part.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Sometimes it tells you to pack certain items (or everything) and print a label for RTFC instead, followed by any dispose instructions.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Most of the time, it tells you to stage the damaged item(s) to the Transfer Cart, and if that involves a multi-pack, a case of drinks, etc., the rest of it will end up in Donations or RTFC Salvageable when Leadership is finished with it.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; If the system tells you to dispose of items that are fine without asking you to scan them to the Transfer Cart, then they can go in Donations if they&rsquo;re good things to donate, or in RTFC Salvageable otherwise (these are the two pallets with open boxes full of random items, just after the two stowable returns pallets).</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; If you have no instructions for the item(s) at all but you know they were from a package that is now dead, they go in RTFC Salvageable (returning loose to the FC to be inspected and resold).</div>
          </div>
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; color: #ffffff;">
            <strong>One thing is for sure:</strong> salvageable items from a damaged-out package do <span style="color: #ff6b00; font-weight: bold;">NOT</span> go into the Loose Items bins! You already know which package they came from, and that it&rsquo;s dead and gone. The next person to work in Problem Solve will not know that and will keep checking them for a match. <span style="color: #ccff00; font-weight: bold;">Please do not waste anyone&rsquo;s time or jam up the bins with things that don&rsquo;t belong there!</span>
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

es: `
<div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">&#128230; TRIAJE F&Iacute;SICO DE PAQUETES Y DA&Ntilde;OS</summary>
    <div class="ps-body">

     <!-- 3A: EMPTY PACKAGE -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Paquete Vac&iacute;o</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0; color: #ffffff;">
            Esta es una soluci&oacute;n r&aacute;pida y f&aacute;cil. Hay dos maneras de manejar un paquete vac&iacute;o, seg&uacute;n su estado o la pantalla de Problem Solve en la que ya te encuentres:
          </p>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>1.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Presiona &ldquo;Package Problem&rdquo;</li>
                <li>Presiona &ldquo;Packaging/Items Damaged&rdquo;</li>
                <li>Presiona &ldquo;Package Empty&rdquo; o cualquier versi&oacute;n de eso que tenga la lista actualmente</li>
                <li>Te pedir&aacute; confirmaci&oacute;n en la siguiente pantalla, por si lo presionaste por error</li>
                <li>Confirma que eso es lo que quieres hacer (bot&oacute;n azul)</li>
                <li>Tira el paquete a la basura &ndash; &iexcl;listo!</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>2.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Dentro de las pantallas de da&ntilde;os (Damage), pregunta si el/los art&iacute;culo(s) falta(n)</li>
                <li>Presiona &ldquo;Yes, it&rsquo;s missing&rdquo; o cualquier versi&oacute;n de eso que ofrezca actualmente</li>
                <li>O selecciona cada art&iacute;culo cuando te lo pida si se esperaban varios art&iacute;culos, y confirma que todos faltan</li>
                <li>Confirma y desecha seg&uacute;n las instrucciones de las pantallas &ndash; &iexcl;listo!</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>3.</strong> Para revisar qu&eacute; hab&iacute;a dentro del paquete, presiona &ldquo;Package Problem&rdquo; y luego &ldquo;Packaging/Items Damaged&rdquo; y te mostrar&aacute; la lista de art&iacute;culos para ese TBA &ndash; no pasar&aacute; nada si simplemente sales de la pantalla hacia atr&aacute;s sin presionar ning&uacute;n bot&oacute;n
            </div>
          </div>

          <div style="background: rgba(255, 107, 0, 0.10); border: 1px solid #ff6b00; padding: 10px 12px; border-radius: 6px; color: #e5e5e5;">
            <div style="font-weight: 700; color: #ff6b00; margin-bottom: 6px;">Consejos:</div>
            <p style="margin: 0 0 8px 0;">
              A veces el sistema te dice que hagas cosas raras, como empacar y enviar de vuelta algo que acabas de confirmar que estaba vac&iacute;o. Usa tu criterio, pero por lo general haz lo que pide y deja que las quejas se acumulen m&aacute;s adelante si alguna vez quieres ver que arreglen su sistema raro.
            </p>
            <p style="margin: 0 0 8px 0;">
              A veces se ponen demasiado estrictos con ese mensaje que te indica tachar la informaci&oacute;n del cliente antes de desechar el paquete. No es mala idea hacerlo, pero rara vez tenemos tiempo y por lo general a nadie le importa. Simplemente sigue lo que est&eacute;n diciendo &uacute;ltimamente, pero normalmente no es tan grave.
            </p>
            <p style="margin: 0 0 6px 0;">
              Un h&aacute;bito com&uacute;n de los Problem Solvers con menos experiencia es acumular obsesivamente cada paquete vac&iacute;o, neg&aacute;ndose a procesarlos como vac&iacute;os. En parte es porque no saben c&oacute;mo hacerlo, y en parte porque est&aacute;n convencidos de que los art&iacute;culos aparecer&aacute;n y no podr&aacute;n reunirlos con su paquete si ya fue desechado (porque no saben c&oacute;mo manejar Loose Items).
            </p>
            <ul style="margin: 0 0 0 16px; padding: 0;">
              <li style="margin-bottom: 4px;">Por lo general esto no es necesario, a menos que el art&iacute;culo de adentro sea algo que sepas que probablemente no tenga ASIN, o realmente creas que el art&iacute;culo est&aacute; por ah&iacute; cerca &ndash; pero proc&eacute;salo como vac&iacute;o por el momento de todos modos. Esto no te impedir&aacute; volver a enviarlo si encuentras el art&iacute;culo.</li>
              <li>Los paquetes vac&iacute;os no van en los contenedores de Loose Items, y dejarlos tirados por las mesas y estantes crea confusi&oacute;n y procesos duplicados cuando llega la siguiente persona y no sabe si ya fueron revisados o no &ndash; &iexcl;simplemente proc&eacute;salos como &lsquo;Empty Package&rsquo; y t&iacute;ralos!</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- 3B: DAMAGES & MANAGER APPROVAL -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Da&ntilde;os y aprobaci&oacute;n del gerente (Manager Approval)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">&#9889; Referencia r&aacute;pida: dar de baja un paquete por da&ntilde;o</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">Escanea el paquete y &Aacute;BRELO</div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">1. Package Problem &rarr; Packaging/Items Damaged</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; font-weight: bold; color: #ccff00;">2. &iexcl;Presta atenci&oacute;n a lo que te pide la pantalla!</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">3. Toca o escanea SOLO los art&iacute;culos que est&aacute;n da&ntilde;ados &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; font-style: italic; color: #aaaaaa;">*Si la siguiente pantalla pregunta por art&iacute;culos faltantes, selecciona y confirma seg&uacute;n corresponda; o si no falta nada, despl&aacute;zate hacia abajo y toca Not Missing (bot&oacute;n gris).*</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">4. Segunda pantalla de da&ntilde;os: selecciona nuevamente los art&iacute;culos da&ntilde;ados &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">5. Art&iacute;culo por art&iacute;culo, selecciona el motivo o tipo de da&ntilde;o</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">6. Toma la foto (puede que tengas que reacomodar, &ldquo;preparar la escena&rdquo; y repetir hasta que la acepte)</div>
                <div style="background-color: #141414; border: 1px solid #333333; border-radius: 4px; padding: 10px; margin-top: 4px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="font-weight: bold; color: #ccff00;">Obtendr&aacute;s una de estas opciones:</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ccff00;"><span style="color: #ffffff; font-weight: bold;">Dispose</span> &ndash; (escanea al Transfer Cart, imprime etiqueta y reempaca los art&iacute;culos recuperables o RTFC, embolsa y etiqueta HAZMAT, desecha cualquier cosa desagradable o con fugas)</div>
                  <div style="font-weight: bold; color: #ffffff;">o</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ff6b00;"><span style="color: #ff6b00; font-weight: bold;">Manager Approval</span> &ndash; (toca el bot&oacute;n azul Get Manager Approval, NO EL BOT&Oacute;N GRIS que cancela todo lo que acabas de hacer)</div>
                </div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ccff00; font-weight: 500;">7. Av&iacute;sale al gerente &ndash; escanea de nuevo para ver las opciones de Dispose, repack o RTFC despu&eacute;s de que lo apruebe</div>
              </div>

              <div class="ps-qr-card">
                <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">ESCANEAR PARA TRANSFER CART</div>
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796065162/aztec_23_transfer_cart_1.png" alt="TRANSFER_CART_1 QR Code" />
                <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">TRANSFER_CART_1</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Paquetes da&ntilde;ados: la realidad (Reempacar vs. Dar de baja por da&ntilde;o)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #cccccc;">
              <div style="color: #ffffff; margin-bottom: 12px; font-weight: 500;">Los paquetes pasan por mucho en su trayecto desde el empaque hasta la entrega. En un mundo perfecto, todos llegar&iacute;an a la puerta de los clientes luciendo nuevos y impecables. Pero con tiempo y suministros limitados, hacemos lo que podemos.</div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 14px;">
                <strong>Como regla general, deber&iacute;as reempacar muchos m&aacute;s paquetes de los que das de baja por da&ntilde;o.</strong>
                <span style="color: #ccff00; font-weight: bold;">La misi&oacute;n es salvar todo lo que sea posible y ponerlo de nuevo en camino.</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ff6b00;">Que algo se haya derramado sobre el paquete no significa autom&aacute;ticamente que el art&iacute;culo interior est&eacute; arruinado; la &uacute;nica forma de saberlo es abrirlo y comprobarlo. Una mancha en una caja por lo dem&aacute;s en buen estado puede cubrirse con un parche de cinta de agua. Una botella que tuvo una peque&ntilde;a fuga cuando lanzaron la caja no es necesariamente irrecuperable. Una caja ligeramente h&uacute;meda por la lluvia se secar&aacute; para el siguiente turno.</div>
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ccff00;">Los art&iacute;culos notoriamente propensos a fugas (como las almohadillas Swiffer) a&uacute;n pueden llegar a sus clientes si se envuelven bien y se empacan con cuidado. Un art&iacute;culo destruido en un pedido grande no significa que el cliente no merezca recibir el resto a tiempo. Muchas cajas grandes de las que no tenemos repuesto se pueden reparar con cinta de agua y trozos de cajas viejas.</div>
                <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px;">&#9889; Cuando la etiqueta est&aacute; destruida o no se puede escanear, no siempre es un caso perdido; puedes escanear el SPOO si tiene uno, escribir a mano el TBA de la etiqueta SAL (induct) o intentar Loose Item en los mismos art&iacute;culos.</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">El proceso de paquete da&ntilde;ado (Gu&iacute;a completa y desecho)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 14px;">Cuando tengas un paquete da&ntilde;ado irrecuperable, este es el camino:</div>
              <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 18px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Escanea el paquete en Problem Solve.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Toca &ldquo;Package problem&rdquo;.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Damaged - Package Problem" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Toca &ldquo;Packaging/item damaged&rdquo;.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Damaged - Package Damaged" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Ver&aacute;s una lista del contenido del paquete. Selecciona solo los art&iacute;culos que tienen fugas o est&aacute;n da&ntilde;ados y toca Done (deja los dem&aacute;s art&iacute;culos sin tocar aqu&iacute;).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* Si hay varios art&iacute;culos id&eacute;nticos, a veces los muestra individualmente o en una lista numerada, y puedes seleccionar exactamente cu&aacute;ntos est&aacute;n da&ntilde;ados; a veces los muestra todos como un solo conjunto, y decir que uno est&aacute; da&ntilde;ado lamentablemente significar&aacute; darlos todos de baja.</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_first_page_item_selected.jpg" alt="Damaged - Select Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; La siguiente pantalla podr&iacute;a preguntar si falta alguno de los art&iacute;culos (por eso es importante prestar atenci&oacute;n a lo que te pregunta, en lugar de tocar cosas a ciegas).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si no falta nada, no selecciones nada. Solo toca la opci&oacute;n &ldquo;not missing&rdquo; (bot&oacute;n gris).</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si falta algo, selecciónalo aquí y conf&iacute;rmalo con el bot&oacute;n azul (probablemente te pedir&aacute; que dejes todo el paquete en Loose Items mientras esperas a que aparezcan las piezas faltantes, lo cual no conviene hacer si algo tiene fugas, as&iacute; que usa tu criterio; podr&iacute;as indicar que no falta nada, terminar el proceso de da&ntilde;o y luego escanearlo de nuevo para reportar un art&iacute;culo faltante).</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Ahora preguntar&aacute; de nuevo qu&eacute; art&iacute;culos tienen fugas o est&aacute;n da&ntilde;ados. Selecciona los art&iacute;culos da&ntilde;ados otra vez y toca Done.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damaged_next_page.jpg" alt="Damaged - Second Screen" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Por cada art&iacute;culo que seleccionaste, ver&aacute;s una pantalla con una lista de opciones. Presta atenci&oacute;n a de qu&eacute; art&iacute;culo se trata, elige el tipo de da&ntilde;o y pasa al siguiente.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_type_select.jpg" alt="Damaged - Damage Type" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Se abrir&aacute; la c&aacute;mara de tu dispositivo y deber&aacute;s tomar una foto del art&iacute;culo o art&iacute;culos da&ntilde;ados.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* El sistema no aceptar&aacute; una foto de la caja cerrada. Tienes que abrirla y mostrar prueba de los art&iacute;culos da&ntilde;ados.</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Es muy exigente con que las etiquetas salgan en la foto, las sombras o la mala iluminaci&oacute;n, y los art&iacute;culos reportados con fugas que no tienen un charco evidente o empaque mojado a su alrededor. Tienes que &ldquo;preparar la escena&rdquo; para satisfacer a la IA.</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* Es normal tener que repetir la foto varias veces, o que te saque del proceso de da&ntilde;o y tengas que hacerlo de nuevo porque se bloquea. La IA detr&aacute;s de ese sistema es un desastre y la mitad de las veces no puede reconocer lo que intentas mostrarle (dato curioso: el nombre real de esa IA es Rekognition &#129322;). Sigue intent&aacute;ndolo. Al final funcionar&aacute;.</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Cuando termine la frustrante sesi&oacute;n de fotos, ocurrir&aacute; una de dos cosas:
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Ver&aacute;s la pantalla de Dispose (y probablemente Repack si hab&iacute;a art&iacute;culos recuperables adentro). El sistema acept&oacute; la foto y el paquete queda procesado correctamente como da&ntilde;ado.</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Damaged Success - Repack" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose.jpg" alt="Damaged - Dispose" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose_success.jpg " alt="Damaged Success - Transfer Cart" /></div>
                  <div style="margin-top: 10px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">
- O bien... Ir&aacute; a Manager Approval, alegando que los art&iacute;culos no parecen da&ntilde;ados.
                    <div style="margin-top: 6px; padding-left: 10px; display: flex; flex-direction: column; gap: 6px; color: #ffffff;">
                      <div>&#9888;&#65039; <span style="color: #ff6b00; font-weight: bold;">MUY IMPORTANTE AQU&Iacute;:</span> Toca el BOT&Oacute;N AZUL que dice &ldquo;Get Manager Approval&rdquo;. No toques el bot&oacute;n gris (eso cancela todo el proceso y vuelve a convertir el paquete en activo como si no tuviera nada malo).</div>
                      <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_manager_approval.jpg" alt="Damaged - Manager Approval" /></div>
                      <div>&#128225; Avisa por radio al gerente que hay un paquete en Manager Approval y aparta el paquete por ahora o ponlo en el estante de Manager Approval. Te avisar&aacute;n cuando est&eacute; aprobado.</div>
                      <div>&#9989; Despu&eacute;s de la aprobaci&oacute;n, escanea el paquete una &uacute;ltima vez. Ahora ver&aacute;s la pantalla de Dispose (y Repack si hab&iacute;a otros art&iacute;culos adentro).</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style="font-size: 1.02rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Instrucciones de desecho:</div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ff6b00;">&#9888;&#65039; <strong style="color: #ffffff;">HAZMATS:</strong> Deben sellarse individualmente en una bolsa HAZMAT y etiquetarse con el ASIN del art&iacute;culo &ndash; van al carrito HAZMAT en la parte trasera de Problem Solve. (Usa Loose Item para obtener el ASIN si no lo anotaste cuando ten&iacute;as esa pantalla abierta, pero no contin&uacute;es en las pantallas de Loose Item. Solo sal hacia atr&aacute;s).</div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">&#128465;&#65039; <strong style="color: #ffffff;">Da&ntilde;os generales:</strong> O bien se embolsan, se etiquetan con el ASIN y van al Transfer Cart (cuando te pida escanear el c&oacute;digo QR), o van a la basura si solo te indica desecharlos.</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border: 1px dashed #ff6b00;">&#9763;&#65039; <strong style="color: #ff6b00;">Art&iacute;culos con fugas y desagradables:</strong> Cualquier cosa con fugas o excesivamente desagradable que no sea HAZMAT va a la basura, incluso si lo escaneaste al Transfer Cart.</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Manager Approval: explicaci&oacute;n, reglas y revisi&oacute;n de estantes</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Manager Approval est&aacute; pensado para dar supervisi&oacute;n del liderazgo sobre lo que se da de baja por da&ntilde;o o se devuelve al FC, y verificaci&oacute;n humana cuando la IA no es suficiente. Pero contrario a la creencia popular, poner un paquete en esa &aacute;rea no lo marca autom&aacute;ticamente como da&ntilde;ado o RTFC por arte de magia; tienes que escanear el paquete y seguir los pasos para ingresar esa informaci&oacute;n en el sistema primero, o de lo contrario solo est&aacute;s amontonando paquetes sin procesar en un estante y dej&aacute;ndole un problema a la siguiente persona.
              </div>
              <div style="background-color: #141414; padding: 12px; border-radius: 6px; border: 1px solid #333333; margin-bottom: 12px;">
                <div style="color: #aaaaaa;">&ndash; Un paquete que est&aacute; bien procesado como da&ntilde;ado y en espera de Manager Approval ser&aacute; muy evidente al escanearlo. La pantalla bloquea todas las opciones de inmediato, con un banner rojo indicando que el paquete est&aacute; en espera de Manager Approval.</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* Si encuentras paquetes en ese estante y puedes escanearlos y manipularlos con normalidad, NO HAN SIDO PROCESADOS.</div>
                <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* Ll&eacute;valos de vuelta al &aacute;rea de trabajo activa antes de que se conviertan en MISSING PACKAGES.</div>
              </div>
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; En la pantalla principal de Problem Solve, hay una vista de Manager Approval que puedes expandir si necesitas confirmar que lo que espera en el estante tiene sentido o verificar uno en espec&iacute;fico. Muestra un conteo en tiempo real y una lista de TBAs de paquetes actualmente en espera de aprobaci&oacute;n, aprobados recientemente, etc.
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* Es muy com&uacute;n que personas ap&aacute;ticas o astutas usen esa &aacute;rea como vertedero y escondite para cualquier paquete mojado que sintieron que no deb&iacute;an tocar, algo pesado o grande con lo que no quer&iacute;an molestarse y cosas que no sab&iacute;an c&oacute;mo arreglar (Delivered but Found at Station, Purgatory, etc.), dej&aacute;ndolo para que se da&ntilde;e por otras cosas con fugas, arriesgando que se mezclen qu&iacute;micos HAZMAT y creando un peligro de seguridad con desorden, vidrios rotos y charcos, todo mientras pasa demasiado tiempo sin revisarse y se convierte en paquetes faltantes.</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 6px;">* No existe ninguna &ldquo;otra persona&rdquo; ni otro equipo misterioso que venga a encargarse de lo que se deja pudriendo en el &aacute;rea de Manager Approval. Quien te diga eso miente. Es parte de Problem Solve y del trabajo de Problem Solve revisar y mantener esa &aacute;rea.</div>
                <div style="padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">* Lo que realmente ocurre cuando todo &ldquo;desaparece&rdquo; es que un Problem Solver con m&aacute;s experiencia finalmente tuvo tiempo de revisarlo todo:</div>
                <div style="padding-left: 16px; color: #aaaaaa; font-size: 0.85rem; display: flex; flex-direction: column; gap: 4px;">
                  <div>&bull; Probablemente la mayor&iacute;a se reempac&oacute; y sali&oacute; a ruta, porque ni siquiera estaba da&ntilde;ado (la caja exterior estaba mojada pero el contenido estaba bien; era grande pero solo necesitaba un poco de cinta; era un error com&uacute;n en vez de da&ntilde;o y solo necesitaba recibirse; y tantas otras cosas exasperantes que al parecer inspiraron a alguien a tirarlo ah&iacute; y dejar al cliente esperando sin informaci&oacute;n ni soluci&oacute;n).</div>
                  <div>&bull; El resto finalmente se proces&oacute; como da&ntilde;ado, se aprob&oacute; seg&uacute;n correspond&iacute;a y se desech&oacute; adecuadamente.</div>
                  <div>&bull; Cualquier art&iacute;culo suelto o HAZMAT dejado en el estante sin ninguna comunicaci&oacute;n en lugar de ir donde deb&iacute;a (DE NUEVO) se registr&oacute; y se movi&oacute; al lugar apropiado seg&uacute;n la mejor estimaci&oacute;n de alguien con la informaci&oacute;n disponible.</div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* Tambi&eacute;n es com&uacute;n que la gente llegue hasta la pantalla de Manager Approval y luego toque el bot&oacute;n gris, cancelando todo el proceso. Seg&uacute;n bastantes alardes extra&ntilde;os, hay dos razones principales:</div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">
1. Para no rendir cuentas nunca por dar de baja algo que la gerencia pudiera cuestionar, porque quieren quedar bien o tienen miedo de tener que explicarlo.
                  <div style="margin-top: 4px; color: #aaaaaa; padding-left: 10px;">&bull; O realmente no saben distinguir si algo est&aacute; da&ntilde;ado o no; al menos eso afirman. As&iacute; que el aviso de Manager Approval los asusta.</div>
                </div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">2. Para que el marcador del gerente o del turno muestre menos paquetes da&ntilde;ados de los que realmente se encontraron (la gente suele estar muy orgullosa de esto, como si fuera un truco prodigioso).</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ff6b00; font-size: 0.85rem; font-weight: bold;">&bull; Ten en cuenta que incluso despu&eacute;s de cancelar el proceso, queda el registro en el sistema de tu usuario escaneando ese paquete y lo que estabas haciendo. Un gerente puede averiguar muy f&aacute;cilmente qui&eacute;n fue si lo desea.</div>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">* Falsificar m&eacute;tricas deliberadamente no es algo a lo que quieras que quede vinculado tu usuario cuando ocurran auditor&iacute;as, as&iacute; que si no te importa el trabajo o los clientes, al menos considera las consecuencias de que te descubran ocultando los da&ntilde;os. No importa qui&eacute;n te diga que no le hace da&ntilde;o a nadie, o que culpar&aacute;n a otro as&iacute; que no pasa nada, o que esa es la forma correcta de hacerlo y los veteranos de Problem Solve solo son antip&aacute;ticos. S&Iacute; IMPORTA Y NO ES LA FORMA CORRECTA.</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">* Todo debe quedar registrado en el sistema. Lo que ocurre con cada paquete debe anotarse con la mayor precisi&oacute;n que nos permita, para que los problemas se rastreen, ocurra lo correcto del lado del cliente y tus acciones siempre puedan explicarse con seguridad porque te aseguras de hacerlo al pie de la letra, con buenas intenciones y las prioridades correctas. Esta es la &uacute;nica parte del almac&eacute;n donde tienes algo de autonom&iacute;a. &Uacute;sala bien.</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">
- Cuando un paquete da&ntilde;ado no se procesa, o se retrasa porque nadie supo que no estaba terminado, la cuenta del cliente queda atrapada en un bucle durante d&iacute;as o semanas, insistiendo en que sigue en camino. La fecha de entrega sigue cambiando, pero el paquete no llega, y no les permite cancelar, no les da reembolso, no env&iacute;a el reemplazo ni les dice qu&eacute; est&aacute; pasando.
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/amz_account_lost_pkg_loop.jpg " alt="Damaged - Customer Loop" /></div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; border-radius: 6px; padding: 12px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">&iquest;NECESITAS REVISAR EL ESTANTE DE MANAGER APPROVAL CADA VEZ?</div>
                <div style="font-size: 0.9rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">No necesariamente. Los reempaques actuales y RTFC son la prioridad antes que nada.</div>
                <div style="font-size: 0.85rem; color: #aaaaaa; margin-bottom: 10px;">Pero los paquetes que ya fueron aprobados pueden tener fugas de HAZMAT que no deber&iacute;an quedarse m&aacute;s tiempo del necesario, o art&iacute;culos recuperables que deben reempacarse cuanto antes, as&iacute; que vale la pena echarles un vistazo r&aacute;pido como h&aacute;bito (antes de que algo termine donde no debe, se pierda o se vuelva peligroso, y simplemente para mantener el ritmo y hacer espacio para los siguientes).</div>
                <div style="font-size: 0.85rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Puedes darte cuenta incluso con una mirada r&aacute;pida si algo anda realmente mal en Manager Approval y proponerte atenderlo cuando sea posible, o pedir apoyo ahora que descubriste los da&ntilde;os ocultos y sin trabajar de la persona o el turno anterior:</div>
                <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem; color: #aaaaaa;">
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Si la cantidad que figura actualmente en espera de aprobaci&oacute;n no coincide con la cantidad de paquetes que hay en el estante, ese es tu primer indicio de que debes revisar todos hoy.</div>
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; Si ves paquetes cerrados, esa es tu otra pista evidente. No pudieron haberse dado de baja por da&ntilde;o, porque es imposible que la persona haya pasado la parte de la foto, mucho menos llegado hasta el final para confirmar Manager Approval.</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; Si hay m&aacute;s paquetes en el estante de Manager Approval que en el carrito de Done, y/o se est&aacute;n acumulando en bolsas en el piso en lugar de estar ordenados en el estante (como si alguien solo hubiera arrastrado y vaciado directo desde un carrito, sin traerlos uno por uno al procesarlos), esa es otra se&ntilde;al clar&iacute;sima de que no se dieron de baja por da&ntilde;o y quien est&aacute; ah&iacute; no est&aacute; haciendo el trabajo.</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; Si est&aacute;n en lugares raros, como inc&oacute;modamente encima del estante, enterrados bajo bolsas vac&iacute;as o escondidos detr&aacute;s del &aacute;rea, es otra prueba irrefutable de que no est&aacute;n dados de baja ni esperando aprobaci&oacute;n; solo est&aacute;n ocultos de la vista hasta que termina el turno de alguien para poder decir que &ldquo;terminaron&rdquo; todo por ah&iacute; y salir antes de que la siguiente persona revise bien Problem Solve.</div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3C: LOOSE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Art&iacute;culos sueltos (Loose Items)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">Loose Items explicados (Qu&eacute; va en los contenedores blancos)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 6px;">Cuando tienes el art&iacute;culo, pero falta el paquete o la etiqueta.</div>
              <div style="color: #aaaaaa; margin-bottom: 12px;">&iexcl;Este es el paquete de alguien, como cualquier otro, y tenemos que averiguar cu&aacute;l es y reempacarlo para que vuelva a estar en camino hacia esa persona!</div>
              <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 16px;">Los Loose Items se guardan en los contenedores blancos y deben revisarse varias veces al d&iacute;a.</div>

              <div style="font-weight: bold; color: #ccff00; margin-bottom: 8px;">Estas son las &Uacute;NICAS cosas que van en los contenedores blancos:</div>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Art&iacute;culos encontrados por el almac&eacute;n o en las camionetas sin un paquete que les corresponda &ndash; necesitan un paquete y una etiqueta completamente nuevos</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Art&iacute;culos de dentro de un paquete donde falta la etiqueta o no se puede escanear &ndash; una forma de crear una etiqueta nueva</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &Uacute;nicamente art&iacute;culos sueltos que estamos intentando emparejar con su paquete para poder enviarlos!</div>
              </div>

              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 8px;">Lo que NO va en los contenedores blancos:</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 12px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Paquetes vac&iacute;os</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Paquetes que no sabes c&oacute;mo arreglar</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Trabajo que quieres ocultar para que Problem Solve &ldquo;se vea limpio&rdquo;</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Art&iacute;culos sobrantes de paquetes que ya fueron dados de baja por da&ntilde;o</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Revisar Loose Items (Paso a paso)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; En la pantalla principal de Problem Solve, toca Change arriba a la derecha, justo encima de la barra de b&uacute;squeda.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Loose Item - Change" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; En el men&uacute; desplegable, elige Loose Item.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_dropdown.jpg " alt="Loose Item - Dropdown" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_options.jpg" alt="Loose Item - Dropdown Choose Loose Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Ver&aacute;s una nueva barra de b&uacute;squeda que cambi&oacute; de TBA a ASIN.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Escanea el c&oacute;digo de barras UPC o un c&oacute;digo de barras similar en el art&iacute;culo (algunos tendr&aacute;n varios, pero solo uno funciona &ndash; sigue probando distintos hasta conseguirlo).</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Toca Continue.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Preguntar&aacute; si el art&iacute;culo se ha escaneado antes o no, y ver&aacute;s las opciones &ldquo;Item leaking or damaged&rdquo; y &ldquo;Continue&rdquo;.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* Por lo general, respondes como diciendo &ldquo;ya estaba en los contenedores de otro turno&rdquo; o &ldquo;es algo nuevo que acabo de encontrar&rdquo;, y tienes la oportunidad de indicar si el art&iacute;culo tambi&eacute;n est&aacute; da&ntilde;ado antes de continuar.<br/><br/>* Consejo: si algo no da coincidencia o si hay varios art&iacute;culos id&eacute;nticos que sospechas que no se escanearon todos antes, ingresarlos como nuevos puede ser &uacute;til.</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_item.jpg" alt="Loose Item - First Screen" /></div>
              </div>

              <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Qu&eacute; ocurre despu&eacute;s:</div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  Si no hay coincidencia por el momento, te indicar&aacute; que pongas el art&iacute;culo en los contenedores de Loose Item.
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_no_match.jpg" alt="Loose Item - No Match" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  Si hay coincidencia, ver&aacute;s una pantalla de Print Label.
                  <div style="margin-top: 4px; color: #ffffff;">* Imprime la etiqueta y empaca el art&iacute;culo como cualquier otro repack.</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Loose Item - Print" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  Si hab&iacute;a varios art&iacute;culos en ese paquete y los dem&aacute;s ya se escanearon en alg&uacute;n momento, los ver&aacute;s aparecer en la pantalla ahora.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed rgba(204, 255, 0, 0.4); color: #ffffff; font-size: 0.85rem;">* Busca los art&iacute;culos y t&oacute;calos en la pantalla o escan&eacute;alos a medida que aparecen, confirma al final que tienes todo como se indica, y luego imprime la etiqueta y empaca todo.<br/><br/>* Muchas veces, cuando unos cuantos art&iacute;culos que sabes con seguridad que iban juntos en un paquete no coinciden, es porque falta algo m&aacute;s o a&uacute;n no se ha escaneado.</div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  Si el art&iacute;culo caduc&oacute; o se cancel&oacute;, te pedir&aacute; que lo empaques para RTFC o lo muevas a las cajas de Loose RTFC (etiquetadas como RTFC Salvageable en el piso).
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label_rtfc.jpg" alt="Loose Item - RTFC" /></div>
                </div>
                <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; color: #aaaaaa;">
                  Si el art&iacute;culo est&aacute; da&ntilde;ado, tienes dos opciones:
                  <div style="margin-top: 6px; padding-left: 8px; color: #ffffff;">
                    &ndash; Completa el proceso y, cuando imprimas la etiqueta, escanea esa etiqueta y da de baja el paquete por da&ntilde;o como cualquier otro.<br/>
                    &ndash; Marca el art&iacute;culo como da&ntilde;ado directamente en las pantallas de Loose Items.
                  </div>
                  <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.4); font-size: 0.85rem;">* Ir&aacute; a una cola de art&iacute;culos sueltos da&ntilde;ados, pero eso es todo lo que sabemos hasta ahora.<br/><br/>* El liderazgo no ha sido nada claro sobre lo que eso significa o lo que debemos hacer con ello despu&eacute;s, as&iacute; que crear el paquete y luego darle de baja por da&ntilde;o sigue siendo la &uacute;nica forma que conocemos con seguridad de dejar constancia de lo que ocurri&oacute; con ese art&iacute;culo.</div>
                </div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">
                &#9888;&#65039; <strong>Importante:</strong> Si no hay coincidencia, &iexcl;NO pongas un art&iacute;culo mojado, con fugas o sucio en los contenedores! Ap&aacute;rtalo con una nota o tir&aacute;lo a la basura.
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">&#128161; Loose Items: algunas cosas que debes saber</summary>
            <div class="ps-body" style="display: flex; flex-direction: column; gap: 10px; font-size: 0.88rem; line-height: 1.4; color: #aaaaaa;">
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; No hay forma de ingresar cantidades. El sistema no sabe cu&aacute;ntos tienes a menos que los escanees todos. Si tienes varios art&iacute;culos id&eacute;nticos y solo escaneas uno, no obtendr&aacute;s coincidencia para el paquete (porque cree que parte de lo que DEBER&Iacute;A estar ah&iacute; sigue faltando).</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px solid rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; <strong style="color: #ff6b00;">Ten cuidado al llegar a la pantalla Print Label</strong> &ndash; si pierdes esa pantalla sin imprimir la etiqueta, pierdes la coincidencia y el art&iacute;culo no volver&aacute; a aparecer si lo intentas de nuevo (un error del sistema que nunca se han molestado en corregir).</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; Los art&iacute;culos sueltos son raros &ndash; puede ser lo &uacute;nico de una caja cerrada y simplemente no coincide en este momento; o no obtienes nada ahora, pero cuando se revisan los mismos art&iacute;culos m&aacute;s tarde, todos coinciden. No te desanimes; es normal revisar muchos y no conseguir coincidencia, pero vale la pena seguir intent&aacute;ndolo siempre que tengamos tiempo.</div>
              <div style="background-color: #1e1e1e; padding: 10px; border-radius: 4px; border: 1px solid #333333;">&bull; El sistema tiene muchos errores. A veces obtienes coincidencia y etiqueta para un solo art&iacute;culo de un paquete que conten&iacute;a varias cosas, y no tienes forma de saberlo en ese momento. As&iacute; que lo env&iacute;as y m&aacute;s tarde tienes una coincidencia de varios art&iacute;culos donde insiste en que ese &uacute;ltimo art&iacute;culo est&aacute; en los contenedores en alguna parte, pero no lo encuentras. En esos casos, usa tu criterio. Para que al menos el resto de esos art&iacute;culos lleguen al cliente, tal vez quieras confirmar que lo tienes todo con la esperanza de que el otro art&iacute;culo venga en camino por separado. Si no es as&iacute;, el cliente puede tratarlo con Servicio al Cliente. Est&aacute; lejos de ser ideal, pero es elegir entre que reciba al menos la mayor&iacute;a de su paquete o esperar varios d&iacute;as a que venza el plazo antes de cualquier resoluci&oacute;n.</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Una vez revisados por primera vez, los art&iacute;culos caducan despu&eacute;s de tres d&iacute;as sin coincidencia y pasan a ser RTFC. La pantalla te indicar&aacute; si quiere que se empaquen con etiqueta y se estiben al pal&eacute;, o que se pongan en RTFC Salvageable como RTFC suelto. Si han estado en los contenedores m&aacute;s tiempo que eso y a&uacute;n no aparecen como inactivos, probablemente no formaban parte de un paquete activo para empezar (art&iacute;culo recuperable de un paquete dado de baja por da&ntilde;o, etc.), o simplemente los arrojaron ah&iacute; sin registrarlos en primer lugar.</div>
              <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 4px;">
                &bull; Si el art&iacute;culo no tiene ASIN o el ASIN no se puede escanear, ve a Amazon.com como si estuvieras comprando y busca el art&iacute;culo &ndash; abre sus detalles y descripci&oacute;n (cada uno es distinto) hasta encontrar varios n&uacute;meros &ndash; casi siempre uno es un ASIN &ndash; y puedes escribirlo a mano en la barra de b&uacute;squeda.
                <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff; font-size: 0.85rem;">o Si no obtienes coincidencia en el primer intento con esto, anota ese ASIN en una etiqueta en blanco y p&eacute;gala al art&iacute;culo para que est&eacute; listo la pr&oacute;xima vez.</div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; El sistema etiqueta cualquier cosa como art&iacute;culo suelto y te dice que la pongas en los contenedores. Cree que todo lo que escaneas es nuevo y separado de lo que ocurri&oacute; antes. Escanear art&iacute;culos recuperables de un paquete inactivo y desechado generar&aacute; el mismo mensaje que cualquier otro art&iacute;culo al azar que no coincide en este momento. <strong style="color: #ffffff;">ESO NO ES PRUEBA DE QUE CUENTE COMO LOOSE ITEM EN ESTE CONTEXTO</strong>, y dejarlo en los contenedores hace perder el tiempo a todos revisando algo cuando ya sabes que NO ESTAMOS BUSCANDO SU PAQUETE. <strong style="color: #ccff00;">Loose RTFC y Loose Items NO SON LO MISMO, Y S&Iacute;, IMPORTA.</strong></div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; La funci&oacute;n Loose Item tambi&eacute;n se usa para obtener el ASIN de HAZMATs da&ntilde;ados cuando se embolsan para el carrito HAZMAT, si esa pantalla se cerr&oacute; demasiado r&aacute;pido durante el proceso de da&ntilde;o. En ese caso, no contin&uacute;es por las pantallas (no intentas crear un paquete); solo escanea el art&iacute;culo para ver el n&uacute;mero y luego sal hacia atr&aacute;s.</div>
              <div style="background-color: rgba(255, 107, 0, 0.1); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; Los contenedores de Loose Item no son escondites, botes de basura ni cosas gratis. Se revisan con regularidad y hay c&aacute;maras por todo Problem Solve. Por favor, no seas desconsiderado con los paquetes de los clientes ni con el tiempo de tus compa&ntilde;eros. Si no sabes c&oacute;mo arreglar un paquete, no recuerdas d&oacute;nde va algo o no tienes tiempo de terminar el trabajo ah&iacute; atr&aacute;s, pide ayuda o d&eacute;jalo justo donde la siguiente persona pueda verlo y ponerse a trabajar en ello. Deja una nota si la siguiente persona podr&iacute;a no saber qu&eacute; es; eso es normal en Problem Solve. <strong style="color: #ffffff;">&iexcl;No intentes esconderlo! Y no, una vez que un art&iacute;culo est&aacute; fuera de su paquete, no es gratis para llev&aacute;rselo.</strong></div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3D: SALVAGEABLE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Art&iacute;culos recuperables (Salvageable Items)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="font-weight: bold; color: #ffffff; margin-bottom: 4px;">Cuando un paquete con un art&iacute;culo da&ntilde;ado tambi&eacute;n contiene algunos art&iacute;culos que est&aacute;n bien, &iquest;qu&eacute; pasa con ellos?</div>
          <div style="font-style: italic; color: #ff6b00; margin-bottom: 14px;">Las pantallas finales del proceso de da&ntilde;o te lo indicar&aacute;n. Presta atenci&oacute;n a lo que piden.</div>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; color: #aaaaaa;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; A veces te indica reempacar los art&iacute;culos recuperables, imprimir una etiqueta nueva y enviarlos, y luego desechar el o los da&ntilde;ados. Te mostrar&aacute; una lista de qu&eacute; empacar, y luego qu&eacute; desechar y c&oacute;mo una vez que termines con la parte de la etiqueta.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; A veces te indica empacar ciertos art&iacute;culos (o todo) e imprimir una etiqueta para RTFC en su lugar, seguido de las instrucciones de desecho que correspondan.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; La mayor&iacute;a de las veces, te indica hacer stage del o los art&iacute;culos da&ntilde;ados al Transfer Cart, y si eso involucra un paquete m&uacute;ltiple, una caja de bebidas, etc., el resto terminar&aacute; en Donations o en RTFC Salvageable cuando el liderazgo termine con ello.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Si el sistema te indica desechar art&iacute;culos que est&aacute;n bien sin pedirte escanearlos al Transfer Cart, entonces pueden ir a Donations si son buenos art&iacute;culos para donar, o a RTFC Salvageable en caso contrario (estos son los dos pal&eacute;s con cajas abiertas llenas de art&iacute;culos variados, justo despu&eacute;s de los dos pal&eacute;s de devoluciones estibables).</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Si no tienes ninguna instrucci&oacute;n para los art&iacute;culos pero sabes que ven&iacute;an de un paquete que ya est&aacute; dado de baja, van a RTFC Salvageable (regresando sueltos al FC para inspeccionarse y revenderse).</div>
          </div>
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; color: #ffffff;">
            <strong>Una cosa es segura:</strong> los art&iacute;culos recuperables de un paquete dado de baja por da&ntilde;o <span style="color: #ff6b00; font-weight: bold;">NO</span> van a los contenedores de Loose Items! Ya sabes de qu&eacute; paquete ven&iacute;an y que ese paquete ya est&aacute; inactivo y cerrado. La siguiente persona que trabaje en Problem Solve no lo sabr&aacute; y seguir&aacute; revis&aacute;ndolos buscando coincidencia. <span style="color: #ccff00; font-weight: bold;">&iexcl;Por favor no hagas perder el tiempo a nadie ni satures los contenedores con cosas que no pertenecen ah&iacute;!</span>
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

fr: `
<div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">&#128230; TRI PHYSIQUE DES COLIS ET DES DOMMAGES</summary>
    <div class="ps-body">

      <!-- 3A: EMPTY PACKAGE -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Colis Vide</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0; color: #ffffff;">
            C&rsquo;est une correction rapide et facile. Il y a deux fa&ccedil;ons de traiter un colis vide, selon son statut ou l&rsquo;&eacute;cran Problem Solve sur lequel vous &ecirc;tes d&eacute;j&agrave; :
          </p>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>1.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Appuyez sur &laquo; Package Problem &raquo;</li>
                <li>Appuyez sur &laquo; Packaging/Items Damaged &raquo;</li>
                <li>Appuyez sur &laquo; Package Empty &raquo; ou quelle que soit la formulation actuellement affich&eacute;e dans la liste</li>
                <li>Il vous demandera une confirmation sur l&rsquo;&eacute;cran suivant, au cas o&ugrave; vous auriez appuy&eacute; dessus par erreur</li>
                <li>Confirmez que c&rsquo;est bien ce que vous voulez faire (bouton bleu)</li>
                <li>Jetez le colis &ndash; c&rsquo;est termin&eacute; !</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>2.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Dans les &eacute;crans Dommages (Damage), il vous demande si le ou les articles sont manquants</li>
                <li>Appuyez sur &laquo; Yes, it&rsquo;s missing &raquo; ou quelle que soit la formulation propos&eacute;e actuellement</li>
                <li>Ou s&eacute;lectionnez chaque article lorsqu&rsquo;on vous le demande si plusieurs articles &eacute;taient attendus, et confirmez qu&rsquo;ils sont tous manquants</li>
                <li>Confirmez et jetez selon les instructions &agrave; l&rsquo;&eacute;cran &ndash; termin&eacute; !</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>3.</strong> Pour v&eacute;rifier ce qu&rsquo;il y avait dans le colis, appuyez sur &laquo; Package Problem &raquo;, puis sur &laquo; Packaging/Items Damaged &raquo; et cela vous affichera la liste des articles pour ce TBA &ndash; rien ne se passera si vous quittez simplement l&rsquo;&eacute;cran en revenant en arri&egrave;re sans appuyer sur aucun bouton
            </div>
          </div>

          <div style="background: rgba(255, 107, 0, 0.10); border: 1px solid #ff6b00; padding: 10px 12px; border-radius: 6px; color: #e5e5e5;">
            <div style="font-weight: 700; color: #ff6b00; margin-bottom: 6px;">Conseils :</div>
            <p style="margin: 0 0 8px 0;">
              Le syst&egrave;me vous dit parfois de faire des choses bizarres, comme remballer et r&eacute;exp&eacute;dier quelque chose que vous venez de confirmer comme &eacute;tant vide. Faites preuve de discernement, mais en g&eacute;n&eacute;ral faites ce qu&rsquo;il demande et laissez les r&eacute;clamations s&rsquo;accumuler en aval si vous voulez un jour les voir corriger leur syst&egrave;me bizarre.
            </p>
            <p style="margin: 0 0 8px 0;">
              Parfois, ils deviennent trop z&eacute;l&eacute;s pour faire appliquer ce message qui vous demande de gribouiller les infos du client avant de jeter le colis. Ce n&rsquo;est pas une mauvaise chose de le faire, mais nous avons rarement le temps et en g&eacute;n&eacute;ral personne ne s&rsquo;en soucie. Suivez simplement ce qu&rsquo;ils disent ces derniers temps, mais ce n&rsquo;est normalement pas si grave.
            </p>
            <p style="margin: 0 0 6px 0;">
              Une habitude courante des Problem Solvers moins exp&eacute;riment&eacute;s est d&rsquo;accumuler de mani&egrave;re obsessionnelle chaque colis vide, en refusant de les traiter comme vides. C&rsquo;est en partie parce qu&rsquo;ils ne savent pas comment faire, et en partie parce qu&rsquo;ils sont convaincus que les articles vont r&eacute;appara&icirc;tre et qu&rsquo;ils ne pourront pas les r&eacute;unir avec leur colis s&rsquo;il a &eacute;t&eacute; jet&eacute; (parce qu&rsquo;ils ne savent pas comment traiter les Loose Items).
            </p>
            <ul style="margin: 0 0 0 16px; padding: 0;">
              <li style="margin-bottom: 4px;">Ce n&rsquo;est g&eacute;n&eacute;ralement pas n&eacute;cessaire, &agrave; moins que l&rsquo;article &agrave; l&rsquo;int&eacute;rieur soit quelque chose dont vous savez qu&rsquo;il n&rsquo;a probablement pas d&rsquo;ASIN, ou que vous pensiez vraiment que l&rsquo;article se trouve quelque part dans les parages &ndash; mais traitez-le comme vide pour le moment quand m&ecirc;me. Cela ne vous emp&ecirc;chera pas de le renvoyer si vous retrouvez l&rsquo;article.</li>
              <li>Les colis vides ne vont pas dans les bacs Loose Items, et les laisser tra&icirc;ner sur les tables et les &eacute;tag&egrave;res cr&eacute;e de la confusion et des doublons lorsque la personne suivante arrive et ne sait pas s&rsquo;ils ont d&eacute;j&agrave; &eacute;t&eacute; v&eacute;rifi&eacute;s ou non &ndash; passez-les simplement en &laquo; Empty Package &raquo; et jetez-les !</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- 3B: DAMAGES & MANAGER APPROVAL -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Dommages et approbation du responsable (Manager Approval)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">&#9889; R&eacute;f&eacute;rence rapide : sortir un colis en dommage</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">Scannez le colis et OUVREZ-LE</div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">1. Package Problem &rarr; Packaging/Items Damaged</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; font-weight: bold; color: #ccff00;">2. Faites attention &agrave; ce que l&rsquo;&eacute;cran vous demande !</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">3. Cliquez ou scannez UNIQUEMENT les articles endommag&eacute;s &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; font-style: italic; color: #aaaaaa;">*Si l&rsquo;&eacute;cran suivant demande s&rsquo;il y a des articles manquants, cliquez et confirmez en cons&eacute;quence, ou si rien ne manque, faites d&eacute;filer vers le bas et appuyez sur Not Missing (bouton gris).*</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">4. Deuxi&egrave;me &eacute;cran de dommages : s&eacute;lectionnez &agrave; nouveau le ou les articles endommag&eacute;s &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">5. Article par article, s&eacute;lectionnez la raison ou le type de dommage</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">6. Prenez la photo (il faudra peut-&ecirc;tre repositionner, &laquo; pr&eacute;parer la sc&egrave;ne &raquo; et recommencer jusqu&rsquo;&agrave; ce qu&rsquo;elle soit accept&eacute;e)</div>
                <div style="background-color: #141414; border: 1px solid #333333; border-radius: 4px; padding: 10px; margin-top: 4px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="font-weight: bold; color: #ccff00;">Vous obtiendrez l&rsquo;un ou l&rsquo;autre :</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ccff00;"><span style="color: #ffffff; font-weight: bold;">Dispose</span> &ndash; (scannez vers le Transfer Cart, imprimez l&rsquo;&eacute;tiquette et reconditionnez les articles r&eacute;cup&eacute;rables ou RTFC, mettez en sac et &eacute;tiquetez les HAZMAT, jetez tout ce qui est sale ou qui fuit)</div>
                  <div style="font-weight: bold; color: #ffffff;">ou</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ff6b00;"><span style="color: #ff6b00; font-weight: bold;">Manager Approval</span> &ndash; (appuyez sur le bouton bleu Get Manager Approval, PAS SUR LE BOUTON GRIS qui annule tout ce que vous venez de faire)</div>
                </div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ccff00; font-weight: 500;">7. Pr&eacute;venez le responsable &ndash; scannez &agrave; nouveau pour les options Dispose, repack ou RTFC apr&egrave;s son approbation</div>
              </div>

              <div class="ps-qr-card">
                <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">SCANNER POUR TRANSFER CART</div>
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796065162/aztec_23_transfer_cart_1.png" alt="TRANSFER_CART_1 QR Code" />
                <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">TRANSFER_CART_1</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Colis endommag&eacute;s : la r&eacute;alit&eacute; (Reconditionner vs. Sortir en dommage)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #cccccc;">
              <div style="color: #ffffff; margin-bottom: 12px; font-weight: 500;">Les colis en voient de toutes les couleurs entre l&rsquo;emballage et la livraison. Dans un monde parfait, ils arriveraient tous sur le pas de la porte des clients comme neufs et impeccables. Mais avec un temps et des fournitures limit&eacute;s, nous faisons ce que nous pouvons.</div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 14px;">
                <strong>En r&egrave;gle g&eacute;n&eacute;rale, vous devriez reconditionner beaucoup plus de colis que vous n&rsquo;en sortez en dommage.</strong>
                <span style="color: #ccff00; font-weight: bold;">La mission est de sauver tout ce qui peut l&rsquo;&ecirc;tre et de le remettre en chemin.</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ff6b00;">Quelque chose qui a coul&eacute; sur le colis ne signifie pas automatiquement que l&rsquo;article &agrave; l&rsquo;int&eacute;rieur est ruin&eacute; ; la seule fa&ccedil;on de le savoir est de l&rsquo;ouvrir et de v&eacute;rifier. Une tache sur un carton par ailleurs en bon &eacute;tat peut &ecirc;tre recouverte d&rsquo;une rustine de ruban &agrave; l&rsquo;eau. Une bouteille qui a l&eacute;g&egrave;rement fui lorsque le carton a &eacute;t&eacute; secou&eacute; n&rsquo;est pas n&eacute;cessairement irr&eacute;cup&eacute;rable. Un carton l&eacute;g&egrave;rement humide &agrave; cause de la pluie sera sec au prochain quart.</div>
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ccff00;">Les articles tristement c&eacute;l&egrave;bres pour leurs fuites (comme les lingettes Swiffer) peuvent tout de m&ecirc;me parvenir &agrave; leurs clients s&rsquo;ils sont bien emball&eacute;s et conditionn&eacute;s avec soin. Un article d&eacute;truit dans une grosse commande ne signifie pas que le client ne m&eacute;rite pas de recevoir le reste &agrave; l&rsquo;heure. Beaucoup de grands cartons dont nous n&rsquo;avons pas de remplacement peuvent &ecirc;tre r&eacute;par&eacute;s avec du ruban &agrave; l&rsquo;eau et des morceaux d&rsquo;anciens cartons.</div>
                <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px;">&#9889; Lorsque l&rsquo;&eacute;tiquette est d&eacute;truite ou illisible, tout n&rsquo;est pas toujours perdu ; vous pouvez scanner le SPOO s&rsquo;il y en a un, saisir manuellement le TBA figurant sur l&rsquo;&eacute;tiquette SAL (induct), ou essayer Loose Item sur les articles eux-m&ecirc;mes.</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Le processus de colis endommag&eacute; (Guide complet et mise au rebut)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 14px;">Lorsque vous avez un colis endommag&eacute; irr&eacute;cup&eacute;rable, voici la marche &agrave; suivre :</div>
              <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 18px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Scannez le colis dans Problem Solve.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur &laquo; Package problem &raquo;.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Damaged - Package Problem" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur &laquo; Packaging/item damaged &raquo;.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Damaged - Package Damaged" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Vous verrez une liste du contenu du colis. S&eacute;lectionnez uniquement les articles qui fuient ou sont endommag&eacute;s et appuyez sur Done (ne touchez pas aux autres articles ici).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* S&rsquo;il y a plusieurs articles identiques, ils apparaissent parfois individuellement ou dans une liste num&eacute;rot&eacute;e, et vous pouvez s&eacute;lectionner exactement combien sont endommag&eacute;s ; parfois ils s&rsquo;affichent tous comme un seul ensemble, et indiquer qu&rsquo;un seul est endommag&eacute; signifiera malheureusement tous les &eacute;liminer.</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_first_page_item_selected.jpg" alt="Damaged - Select Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; L&rsquo;&eacute;cran suivant peut demander si des articles sont manquants (c&rsquo;est pourquoi il est important de pr&ecirc;ter attention &agrave; ce qu&rsquo;il vous demande, plut&ocirc;t que de cliquer &agrave; l&rsquo;aveuglette).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si rien ne manque, ne s&eacute;lectionnez rien. Appuyez simplement sur l&rsquo;option &laquo; not missing &raquo; (bouton gris).</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si quelque chose manque, s&eacute;lectionnez-le ici et confirmez avec le bouton bleu (il vous demandera probablement de laisser tout le colis dans Loose Items en attendant que les pi&egrave;ces manquantes apparaissent, ce que vous ne voulez pas faire si quelque chose fuit, alors faites preuve de jugement ; vous pouvez indiquer que rien ne manque et terminer le processus de dommage, puis le scanner &agrave; nouveau ensuite pour signaler un article manquant).</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Il vous demandera ensuite &agrave; nouveau quels articles fuient ou sont endommag&eacute;s. S&eacute;lectionnez &agrave; nouveau les articles endommag&eacute;s et appuyez sur Done.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damaged_next_page.jpg" alt="Damaged - Second Screen" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pour chaque article s&eacute;lectionn&eacute;, un &eacute;cran affichera une liste d&rsquo;options. Faites attention &agrave; l&rsquo;article concern&eacute;, choisissez le type de dommage et passez au suivant.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_type_select.jpg" alt="Damaged - Damage Type" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; L&rsquo;appareil photo de votre appareil s&rsquo;ouvrira et vous devrez prendre une photo du ou des articles endommag&eacute;s.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Le syst&egrave;me n&rsquo;acceptera pas une photo du carton ferm&eacute;. Vous devez l&rsquo;ouvrir et montrer la preuve du ou des articles endommag&eacute;s.</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Il est tr&egrave;s pointilleux sur la pr&eacute;sence des &eacute;tiquettes sur la photo, les ombres ou le mauvais &eacute;clairage, et les articles signal&eacute;s comme fuyants sans flaque &eacute;vidente ni emballage mouill&eacute; autour. Vous devez &laquo; pr&eacute;parer la sc&egrave;ne &raquo; pour satisfaire l&rsquo;IA.</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* Il est normal de devoir refaire la photo plusieurs fois, ou d&rsquo;&ecirc;tre expuls&eacute; du processus de dommage et de devoir recommencer parce qu&rsquo;il plante sans cesse. L&rsquo;IA derri&egrave;re ce syst&egrave;me est un vrai chaos et la moiti&eacute; du temps elle ne reconna&icirc;t pas ce que vous essayez de lui montrer (anecdote : le vrai nom de cette IA est Rekognition &#129322;). Continuez d&rsquo;essayer. Cela finira par fonctionner.</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Une fois la s&eacute;ance photo frustrante termin&eacute;e, l&rsquo;une des deux situations suivantes se produira :
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Vous obtiendrez l&rsquo;&eacute;cran Dispose (et probablement Repack s&rsquo;il y avait des articles r&eacute;cup&eacute;rables &agrave; l&rsquo;int&eacute;rieur). Le syst&egrave;me a accept&eacute; la photo et le colis est bien trait&eacute; comme endommag&eacute;.</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Damaged Success - Repack" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose.jpg" alt="Damaged - Dispose" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose_success.jpg " alt="Damaged Success - Transfer Cart" /></div>
                  <div style="margin-top: 10px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">
- Ou bien&hellip; Il passera en Manager Approval, affirmant que les articles ne semblent pas endommag&eacute;s.
                    <div style="margin-top: 6px; padding-left: 10px; display: flex; flex-direction: column; gap: 6px; color: #ffffff;">
                      <div>&#9888;&#65039; <span style="color: #ff6b00; font-weight: bold;">TR&Egrave;S IMPORTANT ICI :</span> Appuyez sur le BOUTON BLEU indiquant &laquo; Get Manager Approval &raquo;. N&rsquo;appuyez pas sur le bouton gris (cela annule tout le processus et remet le colis en &eacute;tat actif comme s&rsquo;il n&rsquo;avait aucun probl&egrave;me).</div>
                      <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_manager_approval.jpg" alt="Damaged - Manager Approval" /></div>
                      <div>&#128225; Signalez par radio au responsable qu&rsquo;un colis est en Manager Approval et mettez le colis de c&ocirc;t&eacute; pour l&rsquo;instant ou placez-le sur le rack Manager Approval. Il vous pr&eacute;viendra lorsqu&rsquo;il sera approuv&eacute;.</div>
                      <div>&#9989; Apr&egrave;s l&rsquo;approbation, scannez le colis une derni&egrave;re fois. Vous obtiendrez alors l&rsquo;&eacute;cran Dispose (et Repack s&rsquo;il y avait d&rsquo;autres articles &agrave; l&rsquo;int&eacute;rieur).</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style="font-size: 1.02rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Instructions de mise au rebut :</div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ff6b00;">&#9888;&#65039; <strong style="color: #ffffff;">HAZMATS :</strong> Doivent &ecirc;tre scell&eacute;s individuellement dans un sac HAZMAT et &eacute;tiquet&eacute;s avec l&rsquo;ASIN de l&rsquo;article &ndash; ils vont sur le chariot HAZMAT &agrave; l&rsquo;arri&egrave;re de Problem Solve. (Utilisez Loose Item pour obtenir l&rsquo;ASIN si vous ne l&rsquo;avez pas not&eacute; lorsque cet &eacute;cran &eacute;tait affich&eacute;, mais ne continuez pas dans les &eacute;crans de Loose Item. Revenez simplement en arri&egrave;re).</div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">&#128465;&#65039; <strong style="color: #ffffff;">Dommages g&eacute;n&eacute;raux :</strong> Soit mis en sac, &eacute;tiquet&eacute;s avec l&rsquo;ASIN et plac&eacute;s sur le Transfer Cart (lorsqu&rsquo;il vous demande de scanner le code QR), soit jet&eacute;s &agrave; la poubelle s&rsquo;il vous demande simplement de les mettre au rebut.</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border: 1px dashed #ff6b00;">&#9763;&#65039; <strong style="color: #ff6b00;">Articles fuyants et r&eacute;pugnants :</strong> Tout article qui fuit ou qui est excessivement r&eacute;pugnant et qui n&rsquo;est pas un HAZMAT va &agrave; la poubelle, m&ecirc;me si vous l&rsquo;avez scann&eacute; vers le Transfer Cart.</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Manager Approval : explication, r&egrave;gles et v&eacute;rification des racks</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Manager Approval est con&ccedil;u pour assurer la supervision de l&rsquo;encadrement sur ce qui est sorti en dommage ou renvoy&eacute; au FC, ainsi qu&rsquo;une v&eacute;rification humaine lorsque l&rsquo;IA ne suffit pas. Mais contrairement aux id&eacute;es re&ccedil;ues, placer un colis dans cette zone ne le marque pas automatiquement comme endommag&eacute; ou RTFC par magie ; vous devez d&rsquo;abord scanner le colis et suivre les &eacute;tapes pour saisir ces informations dans le syst&egrave;me, sinon vous ne faites qu&rsquo;entasser des colis non trait&eacute;s sur un rack et laisser un probl&egrave;me &agrave; la personne suivante.
              </div>
              <div style="background-color: #141414; padding: 12px; border-radius: 6px; border: 1px solid #333333; margin-bottom: 12px;">
                <div style="color: #aaaaaa;">&ndash; Un colis correctement trait&eacute; comme endommag&eacute; et en attente de Manager Approval sera tr&egrave;s visible lorsque vous le scannez. L&rsquo;&eacute;cran bloque imm&eacute;diatement toutes les options, avec une banni&egrave;re rouge indiquant que le colis est en attente de Manager Approval.</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* Si vous trouvez des colis sur ce rack et que vous pouvez les scanner et les manipuler normalement, ILS N&rsquo;ONT PAS &Eacute;T&Eacute; TRAIT&Eacute;S.</div>
                <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* Ramenez-les dans la zone de travail active avant qu&rsquo;ils ne deviennent des MISSING PACKAGES.</div>
              </div>
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Sur l&rsquo;&eacute;cran principal de Problem Solve, il existe une vue Manager Approval que vous pouvez d&eacute;velopper si vous devez confirmer que ce qui attend sur le rack est logique ou v&eacute;rifier un colis en particulier. Elle affiche un d&eacute;compte en temps r&eacute;el et une liste des TBA des colis actuellement en attente d&rsquo;approbation, r&eacute;cemment approuv&eacute;s, etc.
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* Il est tr&egrave;s courant que des personnes apathiques ou rus&eacute;es utilisent cette zone comme d&eacute;charge et cachette pour tout colis mouill&eacute; qu&rsquo;elles estimaient ne pas avoir &agrave; toucher, tout article lourd ou grand dont elles ne voulaient pas s&rsquo;occuper et les probl&egrave;mes qu&rsquo;elles ne savaient pas r&eacute;soudre (Delivered but Found at Station, Purgatory, etc.), en les laissant s&rsquo;ab&icirc;mer au contact d&rsquo;autres fuites, en risquant le m&eacute;lange de produits chimiques HAZMAT et en cr&eacute;ant un risque s&eacute;curitaire avec l&rsquo;encombrement, le verre bris&eacute; et les flaques, pendant que tout cela reste trop longtemps sans v&eacute;rification et devient des colis manquants.</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 6px;">* Il n&rsquo;y a aucune &laquo; autre personne &raquo; ni &eacute;quipe myst&eacute;rieuse qui viendrait s&rsquo;occuper de ce qu&rsquo;on laisse pourrir dans la zone Manager Approval. Quiconque vous dit cela ment. Cela fait partie de Problem Solve et du travail de Problem Solve de v&eacute;rifier et d&rsquo;entretenir cette zone.</div>
                <div style="padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">* Ce qui se passe r&eacute;ellement lorsque tout &laquo; dispara&icirc;t &raquo;, c&rsquo;est qu&rsquo;un Problem Solver plus exp&eacute;riment&eacute; a finalement eu le temps de tout passer en revue :</div>
                <div style="padding-left: 16px; color: #aaaaaa; font-size: 0.85rem; display: flex; flex-direction: column; gap: 4px;">
                  <div>&bull; La majeure partie a probablement &eacute;t&eacute; reconditionn&eacute;e et remise en circuit, parce que ce n&rsquo;&eacute;tait m&ecirc;me pas endommag&eacute; (le carton ext&eacute;rieur &eacute;tait mouill&eacute; mais le contenu allait bien ; c&rsquo;&eacute;tait grand mais il fallait juste un peu de ruban adh&eacute;sif ; c&rsquo;&eacute;tait une erreur courante plut&ocirc;t qu&rsquo;un dommage et il fallait juste le r&eacute;ceptionner ; et tant d&rsquo;autres choses exasp&eacute;rantes qui ont apparemment pouss&eacute; quelqu&rsquo;un &agrave; le jeter l&agrave; et &agrave; laisser le client attendre sans information ni r&eacute;solution).</div>
                  <div>&bull; Le reste a finalement &eacute;t&eacute; trait&eacute; comme endommag&eacute;, approuv&eacute; si n&eacute;cessaire et mis au rebut en cons&eacute;quence.</div>
                  <div>&bull; Tout article en vrac ou HAZMAT laiss&eacute; sur le rack sans aucune communication au lieu d&rsquo;aller &agrave; sa place (ENCORE UNE FOIS) a &eacute;t&eacute; v&eacute;rifi&eacute; et d&eacute;plac&eacute; au bon endroit selon la meilleure estimation d&rsquo;une personne avec les informations disponibles.</div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* Il est &eacute;galement courant que des personnes arrivent jusqu&rsquo;&agrave; l&rsquo;&eacute;cran Manager Approval puis appuient sur le bouton gris, annulant tout le processus. D&rsquo;apr&egrave;s pas mal de vantardises &eacute;tranges, il y a deux raisons principales :</div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">
1. Pour ne jamais avoir &agrave; rendre de comptes en sortant en dommage quelque chose que la direction pourrait remettre en question, parce qu&rsquo;elles veulent rester dans ses petits papiers ou ont peur de devoir s&rsquo;en expliquer.
                  <div style="margin-top: 4px; color: #aaaaaa; padding-left: 10px;">&bull; Ou bien elles n&rsquo;arrivent sinc&egrave;rement pas &agrave; dire si quelque chose est endommag&eacute; ou non ; du moins c&rsquo;est ce qu&rsquo;elles pr&eacute;tendent. Alors l&rsquo;invite Manager Approval leur fait peur.</div>
                </div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">2. Pour que le tableau de bord du responsable ou du quart affiche moins de colis endommag&eacute;s qu&rsquo;il n&rsquo;en a &eacute;t&eacute; rencontr&eacute; en r&eacute;alit&eacute; (les gens ont tendance &agrave; en &ecirc;tre tr&egrave;s fiers, comme si c&rsquo;&eacute;tait une sorte d&rsquo;astuce de g&eacute;nie).</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ff6b00; font-size: 0.85rem; font-weight: bold;">&bull; Gardez &agrave; l&rsquo;esprit que m&ecirc;me apr&egrave;s avoir annul&eacute; le processus, la trace de votre identifiant scannant ce colis et de ce que vous faisiez reste dans le syst&egrave;me. Un responsable peut tr&egrave;s facilement savoir qui c&rsquo;&eacute;tait s&rsquo;il le souhaite.</div>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">* Falsifier d&eacute;lib&eacute;r&eacute;ment des indicateurs n&rsquo;est pas quelque chose auquel vous voulez que votre identifiant soit associ&eacute; lors d&rsquo;audits ; donc si le travail ou les clients ne vous importent pas, r&eacute;fl&eacute;chissez au moins aux cons&eacute;quences d&rsquo;&ecirc;tre pris en train de cacher des dommages. Peu importe qui vous dit que cela ne fait de mal &agrave; personne, ou que quelqu&rsquo;un d&rsquo;autre sera bl&acirc;m&eacute; donc ce n&rsquo;est pas grave, ou que c&rsquo;est la bonne fa&ccedil;on de faire et que les v&eacute;t&eacute;rans de Problem Solve sont juste m&eacute;chants. CELA COMPTE ET CE N&rsquo;EST PAS LA BONNE FA&Ccedil;ON DE FAIRE.</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">* Tout doit &ecirc;tre pris en compte dans le syst&egrave;me. Ce qui concerne chaque colis doit &ecirc;tre enregistr&eacute; aussi pr&eacute;cis&eacute;ment que le syst&egrave;me le permet, afin que les probl&egrave;mes soient suivis, que ce qui doit se passer c&ocirc;t&eacute; client se produise et que vos actions soient toujours explicables en toute confiance parce que vous veillez &agrave; faire les choses dans les r&egrave;gles, avec de bonnes intentions et les bonnes priorit&eacute;s. C&rsquo;est le seul endroit de l&rsquo;entrep&ocirc;t o&ugrave; vous avez une certaine autonomie. Utilisez-la bien.</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">
- Lorsqu&rsquo;un colis endommag&eacute; n&rsquo;est pas trait&eacute;, ou qu&rsquo;il est retard&eacute; parce que personne ne savait qu&rsquo;il ne l&rsquo;&eacute;tait pas, le compte du client reste bloqu&eacute; dans une boucle pendant des jours ou des semaines, affirmant qu&rsquo;il est toujours en chemin. La date de livraison ne cesse de changer, mais le colis n&rsquo;arrive pas, et cela ne lui permet pas d&rsquo;annuler, ne lui donne pas de remboursement, n&rsquo;envoie pas le remplacement et ne lui dit pas ce qu&rsquo;il se passe.
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/amz_account_lost_pkg_loop.jpg " alt="Damaged - Customer Loop" /></div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; border-radius: 6px; padding: 12px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">DEVEZ-VOUS PASSER EN REVUE LE RACK MANAGER APPROVAL &Agrave; CHAQUE FOIS ?</div>
                <div style="font-size: 0.9rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">Pas n&eacute;cessairement. Les reconditionnements en cours et le RTFC passent avant tout le reste.</div>
                <div style="font-size: 0.85rem; color: #aaaaaa; margin-bottom: 10px;">Mais les colis d&eacute;j&agrave; approuv&eacute;s peuvent contenir des HAZMAT qui fuient et ne doivent pas rester l&agrave; plus longtemps que n&eacute;cessaire, ou des articles r&eacute;cup&eacute;rables &agrave; reconditionner au plus vite ; il est donc utile d&rsquo;y jeter un coup d&rsquo;&oelig;il rapide par habitude (avant que quoi que ce soit n&rsquo;atterrisse l&agrave; o&ugrave; il ne doit pas aller, ne se perde ou ne devienne dangereux, et simplement pour suivre le rythme et faire de la place pour les suivants).</div>
                <div style="font-size: 0.85rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Vous pouvez voir m&ecirc;me d&rsquo;un rapide coup d&rsquo;&oelig;il si quelque chose cloche vraiment avec Manager Approval et faire en sorte de vous en occuper lorsque c&rsquo;est possible, ou demander du renfort maintenant que vous avez d&eacute;couvert les dommages cach&eacute;s et non trait&eacute;s de la personne ou du quart pr&eacute;c&eacute;dent :</div>
                <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem; color: #aaaaaa;">
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Si le nombre actuellement en attente d&rsquo;approbation n&rsquo;a pas de sens par rapport au nombre de colis pos&eacute;s sur le rack, c&rsquo;est votre premier indice qu&rsquo;il faut tous les v&eacute;rifier aujourd&rsquo;hui.</div>
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; Si vous voyez des colis ferm&eacute;s, c&rsquo;est votre autre indice &eacute;vident. Ils n&rsquo;ont pas pu &ecirc;tre sortis en dommage, car il est impossible que la personne ait pass&eacute; l&rsquo;&eacute;tape de la photo, et encore moins soit all&eacute;e jusqu&rsquo;au bout pour confirmer Manager Approval.</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; S&rsquo;il y a plus de colis sur le rack Manager Approval que sur le chariot Done, et/ou qu&rsquo;ils s&rsquo;accumulent dans des sacs par terre plut&ocirc;t que d&rsquo;&ecirc;tre bien rang&eacute;s sur le rack (comme si quelqu&rsquo;un avait simplement tra&icirc;n&eacute; et vid&eacute; directement depuis un chariot, sans les apporter un par un au fur et &agrave; mesure du traitement), c&rsquo;est un autre indice flagrant qu&rsquo;ils n&rsquo;ont pas &eacute;t&eacute; sortis en dommage et que la personne sur place ne fait pas le travail.</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; S&rsquo;ils sont dans des endroits bizarres, comme pos&eacute;s maladroitement sur le dessus du rack, enterr&eacute;s sous des sacs vides ou cach&eacute;s derri&egrave;re la zone, c&rsquo;est une autre preuve manifeste qu&rsquo;ils ne sont pas sortis en dommage et en attente d&rsquo;approbation ; ils sont simplement cach&eacute;s de la vue jusqu&rsquo;&agrave; la fin du quart afin de pouvoir pr&eacute;tendre avoir &laquo; fini &raquo; tout ce qu&rsquo;il y avait l&agrave;-bas et filer avant que la personne suivante n&rsquo;observe attentivement Problem Solve.</div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3C: LOOSE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Articles en vrac (Loose Items)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">Loose Items expliqu&eacute;s (Ce qui va dans les bacs blancs)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 6px;">Lorsque vous avez l&rsquo;article, mais que le colis ou l&rsquo;&eacute;tiquette est manquant.</div>
              <div style="color: #aaaaaa; margin-bottom: 12px;">C&rsquo;est le colis de quelqu&rsquo;un, comme n&rsquo;importe quel autre, et nous devons d&eacute;terminer duquel il s&rsquo;agit et le reconditionner afin qu&rsquo;il puisse repartir vers son destinataire !</div>
              <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 16px;">Les Loose Items sont conserv&eacute;s dans les bacs blancs et doivent &ecirc;tre v&eacute;rifi&eacute;s plusieurs fois par jour.</div>

              <div style="font-weight: bold; color: #ccff00; margin-bottom: 8px;">Voici les SEULES choses qui vont dans les bacs blancs :</div>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Les articles trouv&eacute;s dans l&rsquo;entrep&ocirc;t ou dans les camionnettes sans colis correspondant &ndash; ils ont besoin d&rsquo;un tout nouvel emballage et d&rsquo;une nouvelle &eacute;tiquette</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Les articles provenant de l&rsquo;int&eacute;rieur d&rsquo;un colis dont l&rsquo;&eacute;tiquette est manquante ou illisible &ndash; un moyen de cr&eacute;er une nouvelle &eacute;tiquette</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Uniquement les articles en vrac que nous essayons d&rsquo;associer &agrave; leur colis afin de pouvoir les exp&eacute;dier !</div>
              </div>

              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 8px;">Ce qui NE VA PAS dans les bacs blancs :</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 12px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Les colis vides</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Les colis que vous ne savez pas comment r&eacute;parer</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Le travail que vous voulez cacher pour que Problem Solve &laquo; ait l&rsquo;air propre &raquo;</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Les articles restants provenant de colis d&eacute;j&agrave; sortis en dommage</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">V&eacute;rifier les Loose Items (&Eacute;tape par &eacute;tape)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Sur l&rsquo;&eacute;cran principal de Problem Solve, appuyez sur Change en haut &agrave; droite, juste au-dessus de la barre de recherche.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Loose Item - Change" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Dans le menu d&eacute;roulant, choisissez Loose Item.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_dropdown.jpg " alt="Loose Item - Dropdown" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_options.jpg" alt="Loose Item - Dropdown Choose Loose Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Vous verrez une nouvelle barre de recherche qui est pass&eacute;e de TBA &agrave; ASIN.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Scannez le code-barres UPC ou un code-barres similaire sur l&rsquo;article (certains en ont plusieurs, mais un seul fonctionne &ndash; continuez d&rsquo;essayer diff&eacute;rents codes jusqu&rsquo;&agrave; ce que cela fonctionne).</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Appuyez sur Continue.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Le syst&egrave;me demandera si l&rsquo;article a d&eacute;j&agrave; &eacute;t&eacute; scann&eacute; auparavant ou non, et vous verrez les options &laquo; Item leaking or damaged &raquo; et &laquo; Continue &raquo;.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* En g&eacute;n&eacute;ral, vous r&eacute;pondez comme pour dire &laquo; il &eacute;tait d&eacute;j&agrave; dans les bacs d&rsquo;un autre quart &raquo; ou &laquo; c&rsquo;est quelque chose de nouveau que je viens de trouver &raquo;, et vous avez la possibilit&eacute; de pr&eacute;ciser si l&rsquo;article est &eacute;galement endommag&eacute; avant de continuer.<br/><br/>* Conseil : si un article ne donne aucune correspondance ou s&rsquo;il y a plusieurs articles identiques dont vous soup&ccedil;onnez qu&rsquo;ils n&rsquo;ont pas tous &eacute;t&eacute; scann&eacute;s auparavant, les saisir comme nouveaux peut &ecirc;tre utile.</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_item.jpg" alt="Loose Item - First Screen" /></div>
              </div>

              <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Ce qui se passe ensuite :</div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  S&rsquo;il n&rsquo;y a pas de correspondance pour l&rsquo;instant, il vous demandera de placer l&rsquo;article dans les bacs Loose Item.
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_no_match.jpg" alt="Loose Item - No Match" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  S&rsquo;il y a une correspondance, vous obtiendrez un &eacute;cran Print Label.
                  <div style="margin-top: 4px; color: #ffffff;">* Imprimez l&rsquo;&eacute;tiquette et emballez l&rsquo;article comme n&rsquo;importe quel autre repack.</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Loose Item - Print" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  S&rsquo;il y avait plusieurs articles dans ce colis et que les autres ont d&eacute;j&agrave; &eacute;t&eacute; scann&eacute;s &agrave; un moment donn&eacute;, vous les verrez appara&icirc;tre &agrave; l&rsquo;&eacute;cran maintenant.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed rgba(204, 255, 0, 0.4); color: #ffffff; font-size: 0.85rem;">* Trouvez les articles et cliquez dessus &agrave; l&rsquo;&eacute;cran ou scannez-les au fur et &agrave; mesure qu&rsquo;ils apparaissent, confirmez &agrave; la fin que vous avez tout comme demand&eacute;, puis imprimez l&rsquo;&eacute;tiquette et emballez le tout.<br/><br/>* Souvent, lorsque quelques articles dont vous &ecirc;tes certain qu&rsquo;ils &eacute;taient ensemble dans un colis ne correspondent pas, c&rsquo;est parce qu&rsquo;il manque encore quelque chose ou que tout n&rsquo;a pas encore &eacute;t&eacute; scann&eacute;.</div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  Si l&rsquo;article a expir&eacute; ou a &eacute;t&eacute; annul&eacute;, il vous demandera de l&rsquo;emballer pour RTFC ou de le placer dans les cartons Loose RTFC (&eacute;tiquet&eacute;s RTFC Salvageable au sol).
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label_rtfc.jpg" alt="Loose Item - RTFC" /></div>
                </div>
                <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; color: #aaaaaa;">
                  Si l&rsquo;article est endommag&eacute;, vous avez deux options :
                  <div style="margin-top: 6px; padding-left: 8px; color: #ffffff;">
                    &ndash; Menez le processus jusqu&rsquo;au bout et, lorsque vous imprimez l&rsquo;&eacute;tiquette, scannez cette &eacute;tiquette et sortez le colis en dommage comme n&rsquo;importe quel autre.<br/>
                    &ndash; Marquez l&rsquo;article comme endommag&eacute; directement dans les &eacute;crans Loose Items.
                  </div>
                  <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.4); font-size: 0.85rem;">* Il ira dans une file d&rsquo;attente d&rsquo;articles en vrac endommag&eacute;s, mais c&rsquo;est tout ce que nous savons jusqu&rsquo;&agrave; pr&eacute;sent.<br/><br/>* L&rsquo;encadrement a &eacute;t&eacute; extr&ecirc;mement flou sur ce que cela signifie ou sur ce que nous sommes cens&eacute;s en faire ensuite ; cr&eacute;er le colis puis le sortir en dommage reste donc le seul moyen dont nous soyons s&ucirc;rs pour tracer ce qui est arriv&eacute; &agrave; cet article.</div>
                </div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">
                &#9888;&#65039; <strong>Important :</strong> S&rsquo;il n&rsquo;y a pas de correspondance, NE mettez PAS un article mouill&eacute;, qui fuit ou sale dans les bacs ! Mettez-le de c&ocirc;t&eacute; avec une note ou jetez-le.
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">&#128161; Loose Items : quelques points &agrave; conna&icirc;tre</summary>
            <div class="ps-body" style="display: flex; flex-direction: column; gap: 10px; font-size: 0.88rem; line-height: 1.4; color: #aaaaaa;">
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Il n&rsquo;y a aucun moyen de saisir des quantit&eacute;s. Le syst&egrave;me ne sait pas combien vous en avez &agrave; moins de tous les scanner. Si vous avez plusieurs articles identiques et que vous n&rsquo;en scannez qu&rsquo;un, vous n&rsquo;obtiendrez pas de correspondance pour le colis (car il pense qu&rsquo;une partie de ce qui DEVRAIT &ecirc;tre l&agrave; manque encore).</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px solid rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; <strong style="color: #ff6b00;">Soyez prudent lorsque vous arrivez sur l&rsquo;&eacute;cran Print Label</strong> &ndash; si vous perdez cet &eacute;cran sans imprimer l&rsquo;&eacute;tiquette, vous perdez la correspondance et l&rsquo;article ne ressortira pas si vous r&eacute;essayez (un bug syst&egrave;me qu&rsquo;ils ne se sont jamais donn&eacute; la peine de corriger).</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; Les articles en vrac sont d&eacute;routants &ndash; il peut s&rsquo;agir du seul article d&rsquo;un carton scell&eacute; et il ne correspond tout simplement pas pour l&rsquo;instant ; ou vous n&rsquo;obtenez rien maintenant, mais lorsque les m&ecirc;mes articles sont v&eacute;rifi&eacute;s plus tard, ils correspondent tous. Ne vous d&eacute;couragez pas ; il est normal d&rsquo;en v&eacute;rifier beaucoup et de faire chou blanc, mais cela vaut la peine de continuer d&rsquo;essayer d&egrave;s que nous avons du temps.</div>
              <div style="background-color: #1e1e1e; padding: 10px; border-radius: 4px; border: 1px solid #333333;">&bull; Le syst&egrave;me est tr&egrave;s bogu&eacute;. Parfois, vous obtenez une correspondance et une &eacute;tiquette pour un seul article d&rsquo;un colis qui en contenait plusieurs, et vous n&rsquo;avez aucun moyen de le savoir sur le moment. Vous l&rsquo;envoyez donc, et plus tard vous avez une correspondance multi-articles o&ugrave; le syst&egrave;me insiste sur le fait que ce dernier article se trouve quelque part dans les bacs, mais vous ne le trouvez pas. Dans ces cas-l&agrave;, faites preuve de jugement. Afin qu&rsquo;au moins le reste de ces articles parvienne au client, vous pouvez choisir de confirmer que vous avez tout en esp&eacute;rant que l&rsquo;autre article arrive s&eacute;par&eacute;ment. Si ce n&rsquo;est pas le cas, le client pourra voir cela avec le service client. C&rsquo;est loin d&rsquo;&ecirc;tre id&eacute;al, mais c&rsquo;est le choix entre faire parvenir au moins la majeure partie de son colis ou attendre plusieurs jours l&rsquo;expiration du d&eacute;lai avant toute r&eacute;solution.</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Une fois v&eacute;rifi&eacute;s pour la premi&egrave;re fois, les articles expirent au bout de trois jours sans correspondance et deviennent RTFC. L&rsquo;&eacute;cran vous indiquera s&rsquo;il faut les emballer avec une &eacute;tiquette et les ranger sur la palette, ou les mettre en RTFC Salvageable en tant que RTFC en vrac. S&rsquo;ils sont dans les bacs depuis plus longtemps et n&rsquo;apparaissent toujours pas comme morts, ils ne faisaient probablement pas partie d&rsquo;un colis actif au d&eacute;part (article r&eacute;cup&eacute;rable d&rsquo;un colis sorti en dommage, etc.), ou ils ont tout simplement &eacute;t&eacute; jet&eacute;s l&agrave; sans avoir &eacute;t&eacute; v&eacute;rifi&eacute;s au pr&eacute;alable.</div>
              <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 4px;">
                &bull; Si l&rsquo;article n&rsquo;a pas d&rsquo;ASIN ou si l&rsquo;ASIN est illisible, allez sur Amazon.com comme si vous faisiez vos achats et recherchez l&rsquo;article &ndash; ouvrez ses d&eacute;tails et sa description (chaque fiche est diff&eacute;rente) jusqu&rsquo;&agrave; trouver diff&eacute;rents num&eacute;ros &ndash; l&rsquo;un d&rsquo;eux est presque toujours un ASIN &ndash; et vous pouvez le saisir &agrave; la main dans la barre de recherche.
                <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff; font-size: 0.85rem;">o Si vous n&rsquo;obtenez pas de correspondance du premier coup avec cela, notez cet ASIN sur une &eacute;tiquette vierge et collez-la sur l&rsquo;article afin qu&rsquo;il soit pr&ecirc;t la prochaine fois.</div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; Le syst&egrave;me qualifie n&rsquo;importe quoi d&rsquo;article en vrac et vous dit de le mettre dans les bacs. Il croit que tout ce que vous scannez est nouveau et distinct de ce qui s&rsquo;est pass&eacute; plus t&ocirc;t. Scanner des articles r&eacute;cup&eacute;rables provenant d&rsquo;un colis mort et mis au rebut g&eacute;n&eacute;rera le m&ecirc;me message que n&rsquo;importe quel autre article au hasard qui ne correspond pas sur l&rsquo;instant. <strong style="color: #ffffff;">CE N&rsquo;EST PAS UNE PREUVE QUE CELA COMPTE COMME UN LOOSE ITEM DANS CE CONTEXTE</strong>, et le laisser dans les bacs fait perdre du temps &agrave; tout le monde en v&eacute;rifiant quelque chose alors que vous savez d&eacute;j&agrave; que NOUS NE CHERCHONS PAS SON COLIS. <strong style="color: #ccff00;">Loose RTFC et Loose Items NE SONT PAS LA M&Ecirc;ME CHOSE, ET OUI, CELA A DE L&rsquo;IMPORTANCE.</strong></div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; La fonction Loose Item est &eacute;galement utilis&eacute;e pour obtenir l&rsquo;ASIN des HAZMAT endommag&eacute;s lorsqu&rsquo;ils sont mis en sac pour le chariot HAZMAT, si cet &eacute;cran a &eacute;t&eacute; ferm&eacute; trop vite pendant le processus de dommage. Dans ce cas, ne continuez pas &agrave; travers les &eacute;crans (vous n&rsquo;essayez pas de cr&eacute;er un colis) ; scannez simplement l&rsquo;article pour voir le num&eacute;ro puis revenez en arri&egrave;re.</div>
              <div style="background-color: rgba(255, 107, 0, 0.1); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; Les bacs Loose Item ne sont ni des cachettes, ni des poubelles, ni des affaires gratuites. Ils sont pass&eacute;s en revue r&eacute;guli&egrave;rement et il y a des cam&eacute;ras partout dans Problem Solve. Merci de ne pas manquer d&rsquo;&eacute;gard envers les colis des clients ni envers le temps de vos coll&egrave;gues. Si vous ne savez pas comment r&eacute;parer un colis, ne vous souvenez plus o&ugrave; va un article ou n&rsquo;avez pas le temps de finir le travail l&agrave;-bas, demandez de l&rsquo;aide ou laissez-le l&agrave; o&ugrave; la personne suivante pourra le voir et s&rsquo;en occuper. Laissez une note si la personne suivante risque de ne pas savoir ce que c&rsquo;est ; c&rsquo;est normal dans Problem Solve. <strong style="color: #ffffff;">N&rsquo;essayez pas de le cacher ! Et non, une fois qu&rsquo;un article est hors de son colis, il n&rsquo;est pas gratuit &agrave; emporter.</strong></div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3D: SALVAGEABLE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Articles r&eacute;cup&eacute;rables (Salvageable Items)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="font-weight: bold; color: #ffffff; margin-bottom: 4px;">Lorsqu&rsquo;un colis contenant un article endommag&eacute; renferme &eacute;galement des articles qui sont en bon &eacute;tat, que deviennent-ils ?</div>
          <div style="font-style: italic; color: #ff6b00; margin-bottom: 14px;">Les derniers &eacute;crans du processus de dommage vous le diront. Faites attention &agrave; ce qui est demand&eacute;.</div>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; color: #aaaaaa;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Parfois, il vous demande de reconditionner les articles r&eacute;cup&eacute;rables, d&rsquo;imprimer une nouvelle &eacute;tiquette et de les exp&eacute;dier, puis de mettre au rebut le ou les articles endommag&eacute;s. Il affichera une liste de ce qu&rsquo;il faut emballer, puis de ce qu&rsquo;il faut jeter et comment une fois la partie &eacute;tiquette termin&eacute;e.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Parfois, il vous demande d&rsquo;emballer certains articles (ou tout) et d&rsquo;imprimer une &eacute;tiquette pour RTFC &agrave; la place, suivi des instructions de mise au rebut &eacute;ventuelles.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; La plupart du temps, il vous demande de faire le stage du ou des articles endommag&eacute;s vers le Transfer Cart, et si cela concerne un lot multiple, un pack de boissons, etc., le reste finira en Donations ou en RTFC Salvageable une fois que l&rsquo;encadrement aura termin&eacute;.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Si le syst&egrave;me vous demande de mettre au rebut des articles qui sont en bon &eacute;tat sans vous demander de les scanner vers le Transfer Cart, ils peuvent aller en Donations s&rsquo;il s&rsquo;agit d&rsquo;articles adapt&eacute;s au don, ou en RTFC Salvageable sinon (ce sont les deux palettes avec des cartons ouverts remplis d&rsquo;articles divers, juste apr&egrave;s les deux palettes de retours rangeables).</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Si vous n&rsquo;avez aucune instruction pour les articles mais que vous savez qu&rsquo;ils provenaient d&rsquo;un colis d&eacute;sormais mort, ils vont en RTFC Salvageable (retournant en vrac au FC pour &ecirc;tre inspect&eacute;s et revendus).</div>
          </div>
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; color: #ffffff;">
            <strong>Une chose est s&ucirc;re :</strong> les articles r&eacute;cup&eacute;rables provenant d&rsquo;un colis sorti en dommage <span style="color: #ff6b00; font-weight: bold;">NE</span> vont PAS dans les bacs Loose Items ! Vous savez d&eacute;j&agrave; de quel colis ils provenaient et que ce colis est inactif et termin&eacute;. La personne suivante qui travaillera dans Problem Solve ne le saura pas et continuera de les v&eacute;rifier pour trouver une correspondance. <span style="color: #ccff00; font-weight: bold;">Ne faites perdre de temps &agrave; personne et n&rsquo;encombrez pas les bacs avec des choses qui n&rsquo;y ont pas leur place !</span>
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

ht: `
<div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">&#128230; TRIYE FIZIK PAK&Egrave; AK DOMAJ</summary>
    <div class="ps-body">

      <!-- 3A: EMPTY PACKAGE -->
      <details class="ps-sub">
        <summary class="ps-sum">1. Pak&egrave; Vid</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0; color: #ffffff;">
            Sa a se yon solisyon rapid epi fasil. Gen de fason pou jere yon pak&egrave; vid, selon estati li oswa ekran Problem Solve kote ou deja ye a:
          </p>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>1.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Peze &ldquo;Package Problem&rdquo;</li>
                <li>Peze &ldquo;Packaging/Items Damaged&rdquo;</li>
                <li>Peze &ldquo;Package Empty&rdquo; oswa nenp&ograve;t v&egrave;syon sa a lis la genyen kounye a</li>
                <li>Li pral mande konfimasyon sou pwochen ekran an, nan ka ou te peze l pa er&egrave;</li>
                <li>Konfime ke se sa ou vle f&egrave; (bouton ble)</li>
                <li>Jete pak&egrave; a &ndash; tout fini!</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>2.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Anndan ekran Damage yo, li mande si atik la/yo manke</li>
                <li>Peze &ldquo;Yes, it&rsquo;s missing&rdquo; oswa nenp&ograve;t v&egrave;syon sa a li ofri kounye a</li>
                <li>Oswa chwazi chak atik l&egrave; yo mande w si te gen plizy&egrave; atik ki te atann, epi konfime yo tout manke</li>
                <li>Konfime epi jete jan ekran yo mande l &ndash; fini!</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>3.</strong> Pou tcheke sa ki te anndan pak&egrave; a, peze &ldquo;Package Problem&rdquo;, apre sa &ldquo;Packaging/Items Damaged&rdquo; epi l ap montre w lis atik pou TBA sa a &ndash; anyen p ap rive si ou jis soti nan ekran an san peze okenn bouton
            </div>
          </div>

          <div style="background: rgba(255, 107, 0, 0.10); border: 1px solid #ff6b00; padding: 10px 12px; border-radius: 6px; color: #e5e5e5;">
            <div style="font-weight: 700; color: #ff6b00; margin-bottom: 6px;">Kons&egrave;y:</div>
            <p style="margin: 0 0 8px 0;">
              Sist&egrave;m nan pafwa di w pou f&egrave; bagay dw&ograve;l, tankou anbale epi voye tounen yon bagay ou f&egrave;k konfime ki te vid. S&egrave;vi ak jijman w, men an jeneral f&egrave; sa li mande a epi kite plent yo anpile pi devan si w janm vle w&egrave; yo ranje sist&egrave;m dw&ograve;l yo a.
            </p>
            <p style="margin: 0 0 8px 0;">
              Pafwa yo vin tw&ograve; zele nan f&ograve;se mesaj sa a ki mande w pou raye enf&ograve;masyon kliyan an anvan ou jete pak&egrave; a. Se pa yon move bagay pou f&egrave; l, men nou raman gen tan epi an jeneral p&egrave;sonn pa okipe sa. Jis suiv sa y ap di d&egrave;ny&egrave;man, men n&ograve;malman sa pa grav konsa.
            </p>
            <p style="margin: 0 0 6px 0;">
              Yon abitid komen Problem Solver ki gen mwens eksperyans genyen se anpile chak pak&egrave; vid tankou trez&ograve;, refize trete yo k&ograve;m vid. Se an pati paske yo pa konn kijan, epi an pati paske yo konvenki atik yo pral par&egrave;t epi yo p ap ka reyini yo ak pak&egrave; yo si yo deja jete l (paske yo pa konn kijan pou f&egrave; Loose Items).
            </p>
            <ul style="margin: 0 0 0 16px; padding: 0;">
              <li style="margin-bottom: 4px;">Sa a jeneralman pa neses&egrave; amwens atik ki anndan an se yon bagay ou konnen ki gen ti chans pou gen yon ASIN, oswa ou vr&egrave;man panse atik la nan z&ograve;n nan yon kote &ndash; men trete l k&ograve;m vid pou kounye a kanmenm. Sa p ap anpeche w voye l soti ank&ograve; si ou jwenn atik la.</li>
              <li>Pak&egrave; vid pa ale nan bwat Loose Item yo, epi kite yo trennen sou tab yo ak etaj&egrave; yo kreye konfizyon ak doub pwosesis l&egrave; pwochen moun nan vini epi li pa konnen si yo te deja tcheke yo oswa non &ndash; jis mete yo k&ograve;m &lsquo;Empty Package&rsquo; epi jete yo!</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- 3B: DAMAGES & MANAGER APPROVAL -->
      <details class="ps-sub">
        <summary class="ps-sum">2. Domaj ak Apwobasyon Manadj&egrave; (Manager Approval)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">&#9889; Referans rapid: F&egrave; Damage Out sou yon pak&egrave;</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">Eskane pak&egrave; a epi OUVRI L</div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">1. Package Problem &rarr; Packaging/Items Damaged</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; font-weight: bold; color: #ccff00;">2. F&egrave; atansyon ak sa ekran an ap mande w!</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">3. Klike sou/eskane S&Egrave;LMAN atik ki domaje yo &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; font-style: italic; color: #aaaaaa;">*Si pwochen ekran an mande pou atik ki manke, klike epi konfime jan sa dwe ye, oswa si pa gen anyen ki manke, desann epi peze Not Missing (bouton gri).*</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">4. Dezy&egrave;m ekran domaj: Chwazi atik ki domaje yo ank&ograve; &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">5. Atik pa atik, chwazi rezon/kalite domaj la</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">6. Pran foto a (ou ka oblije repozisyone, &ldquo;prepare s&egrave;n nan&rdquo;, epi repete jiskaske l aksepte l)</div>
                <div style="background-color: #141414; border: 1px solid #333333; border-radius: 4px; padding: 10px; margin-top: 4px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="font-weight: bold; color: #ccff00;">W ap jwenn swa:</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ccff00;"><span style="color: #ffffff; font-weight: bold;">Dispose</span> &ndash; (eskane ale nan Transfer Cart, enprime etik&egrave;t epi re-anbale atik ki ka sove oswa RTFC, mete nan sache epi mete etik&egrave;t HAZMAT, jete nenp&ograve;t bagay ki sal oswa k ap koule)</div>
                  <div style="font-weight: bold; color: #ffffff;">oswa</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ff6b00;"><span style="color: #ff6b00; font-weight: bold;">Manager Approval</span> &ndash; (peze bouton ble Get Manager Approval la, PA BOUTON GRI A ki anile tout sa w sot f&egrave;)</div>
                </div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ccff00; font-weight: 500;">7. F&egrave; manadj&egrave; a konnen &ndash; eskane ank&ograve; pou opsyon Dispose/repack/RTFC apre l fin apwouve l</div>
              </div>

              <div class="ps-qr-card">
                <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">ESKANE POU TRANSFER CART</div>
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796065162/aztec_23_transfer_cart_1.png" alt="TRANSFER_CART_1 QR Code" />
                <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">TRANSFER_CART_1</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Pak&egrave; ki domaje: Reyalite a (Re-anbale vs. F&egrave; Damage Out)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #cccccc;">
              <div style="color: #ffffff; margin-bottom: 12px; font-weight: 500;">Pak&egrave; yo pase nan anpil bagay sou wout yo soti nan anbalaj rive nan livrezon. Nan yon mond paf&egrave;, yo tout t ap rive sou pap&ograve;t kliyan yo tankou bagay n&egrave;f epi b&egrave;l. Men ak tan ak founiti ki limite, nou f&egrave; sa nou kapab.</div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 14px;">
                <strong>K&ograve;m r&egrave;g jeneral, ou ta dwe re-anbale anpil plis pak&egrave; pase sa w ap f&egrave; damage out sou yo.</strong>
                <span style="color: #ccff00; font-weight: bold;">Misyon an se sove tout sa nou kapab epi remete yo sou wout.</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ff6b00;">Yon bagay ki koule sou pak&egrave; a pa otomatikman vle di atik ki anndan an gate; s&egrave;l fason pou w konnen se ouvri l epi gade. Yon tach sou yon bwat ki otreman bon ka kouvri ak yon moso tep dlo. Yon bout&egrave;y ki te koule yon ti kras l&egrave; yo te voye bwat la pa neses&egrave;man pa ka sove. Yon bwat ki yon ti jan mouye ak lapli ap seche pou pwochen chift la.</div>
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ccff00;">Atik ki byen koni pou koule (tankou pad Swiffer) ka toujou rive jwenn kliyan yo si yo byen vlope epi anbale ak swen. Yon s&egrave;l atik ki detwi nan yon gwo k&ograve;mand pa vle di kliyan an pa merite resevwa r&egrave;s la al&egrave;. Anpil gwo bwat nou pa gen ranplasman pou yo ka repare ak tep dlo ak moso ansyen bwat.</div>
                <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px;">&#9889; L&egrave; etik&egrave;t la detwi oswa l pa ka eskane, se pa toujou yon k&ograve;z p&egrave;di; ou ka eskane SPOO a si genyen youn, tape TBA a alamen ki sou etik&egrave;t SAL (induct) la, oswa eseye Loose Item sou atik yo menm.</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Pwosesis Pak&egrave; ki Domaje a (Gid Konpl&egrave; ak Jete l)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 14px;">L&egrave; w gen yon pak&egrave; ki domaje ki pa ka sove, men kijan pou w f&egrave; l:</div>
              <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 18px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Eskane pak&egrave; a nan Problem Solve.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze &ldquo;Package problem&rdquo;.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Damaged - Package Problem" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze &ldquo;Packaging/item damaged&rdquo;.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Damaged - Package Damaged" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; W ap w&egrave; yon lis sa ki nan pak&egrave; a. Chwazi s&egrave;lman atik ki koule oswa ki domaje epi peze Done (pa manyen l&ograve;t atik yo isit la).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* Si gen plizy&egrave; atik ki idantik, pafwa li montre chak youn separeman oswa av&egrave;k yon lis nimerote, epi ou ka chwazi egzakteman konbyen ki domaje; pafwa li montre yo tout k&ograve;m yon s&egrave;l ansanm, epi l&egrave; w di youn domaje sa ap malerezman vle di touye yo tout.</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_first_page_item_selected.jpg" alt="Damaged - Select Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Pwochen ekran an ka mande si nenp&ograve;t atik manke (se pout&egrave;t sa li enp&ograve;tan pou w f&egrave; atansyon ak sa l ap mande w, olye w klike sou bagay yo san reflechi).
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si anyen pa manke, pa chwazi anyen. Jis peze opsyon &ldquo;not missing&rdquo; an (bouton gri).</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">&ndash; Si nenp&ograve;t bagay manke, chwazi l isit la epi konfime ak bouton ble a (li genl&egrave; ap mande w pou w kite tout pak&egrave; a nan Loose Items pandan w ap tann moso ki manke yo par&egrave;t, sa w pa vle f&egrave; si yon bagay ap koule, donk s&egrave;vi ak bon sans ou isit la; ou ka deside di anyen pa manke epi fini pwosesis domaj la, apresa eskane l ank&ograve; apre sa pou w di yon atik manke).</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Kounye a l ap mande ank&ograve; ki atik k ap koule oswa ki domaje. Chwazi atik ki domaje yo ank&ograve; epi peze Done.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damaged_next_page.jpg" alt="Damaged - Second Screen" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pou chak atik ou chwazi a, w ap jwenn yon ekran ki montre w yon lis opsyon. F&egrave; atansyon ak ki atik li ye, chwazi kalite domaj la, epi kontinye nan pwochen an.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_type_select.jpg" alt="Damaged - Damage Type" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; Kamera apar&egrave;y ou an ap ouvri, epi w ap bezwen pran yon foto atik ki domaje a/yo.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Sist&egrave;m nan p ap aksepte yon foto bwat ki sele a. Ou dwe ouvri l epi montre pr&egrave;v atik ki domaje a/yo.</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* Li tr&egrave; strik sou etik&egrave;t ki nan foto a, lonbraj oswa move ekleraj, ak atik yo rap&ograve;te k ap koule ki pa gen yon flach dlo kl&egrave; oswa anbalaj mouye toutotou yo. Ou dwe &ldquo;prepare s&egrave;n nan&rdquo; pou satisf&egrave; IA a.</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* Li n&ograve;mal pou w oblije reprann foto a plizy&egrave; fwa, oswa pou l mete w dey&ograve; nan pwosesis domaj la epi pou w oblije ref&egrave; l paske l ap kraze san rete. IA ki d&egrave;y&egrave; sist&egrave;m sa a se yon gwo dez&ograve;d epi mwatye nan tan an li pa ka rekon&egrave;t sa w ap eseye montre l (b&egrave;l enf&ograve;masyon: vr&egrave; non IA sa a se Rekognition &#129322;). Kontinye eseye. L ap mache finalman.</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; L&egrave; sesyon foto ki bay k&egrave; sote a fini, youn nan de bagay sa yo ap rive:
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* W ap jwenn ekran Dispose la (epi genl&egrave; Repack si te gen atik ki ka sove ladan l). Sist&egrave;m nan aksepte foto a, epi pak&egrave; a trete av&egrave;k siks&egrave; k&ograve;m domaje.</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Damaged Success - Repack" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose.jpg" alt="Damaged - Dispose" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose_success.jpg " alt="Damaged Success - Transfer Cart" /></div>
                  <div style="margin-top: 10px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">
- Oswa&hellip; L ap ale nan Manager Approval, li pretann atik yo pa sanble domaje.
                    <div style="margin-top: 6px; padding-left: 10px; display: flex; flex-direction: column; gap: 6px; color: #ffffff;">
                      <div>&#9888;&#65039; <span style="color: #ff6b00; font-weight: bold;">TR&Egrave; ENP&Ograve;TAN ISIT LA:</span> Peze BOUTON BLE ki di &ldquo;Get Manager Approval&rdquo; la. Pa peze bouton gri a (sa anile tout bagay la epi l f&egrave; l tounen yon pak&egrave; aktif ank&ograve; k&ograve;msi anyen pa t rive l).</div>
                      <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_manager_approval.jpg" alt="Damaged - Manager Approval" /></div>
                      <div>&#128225; Pale nan radyo ak manadj&egrave; a pou di gen yon pak&egrave; nan Manager Approval, epi mete pak&egrave; a sou kote pou kounye a oswa mete l sou etaj&egrave; Manager Approval la. Y ap f&egrave; w konnen l&egrave; l apwouve.</div>
                      <div>&#9989; Apre apwobasyon an, eskane pak&egrave; a yon d&egrave;nye fwa. Kounye a ou jwenn ekran Dispose la (ak Repack si te gen l&ograve;t atik ladan l).</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style="font-size: 1.02rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Enstriksyon pou Jete:</div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ff6b00;">&#9888;&#65039; <strong style="color: #ffffff;">HAZMATS:</strong> Dwe sele chak youn apa nan yon sache HAZMAT epi mete etik&egrave;t ASIN atik la sou li &ndash; yo ale sou charyo HAZMAT ki nan d&egrave;y&egrave; Problem Solve la. (S&egrave;vi ak Loose Item pou jwenn ASIN nan si w pa t ekri l l&egrave; w te gen ekran sa a louvri, men pa kontinye nan ekran Loose Item yo. Jis soti ladan l).</div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">&#128465;&#65039; <strong style="color: #ffffff;">Domaj Jeneral:</strong> Swa yo mete nan sache epi mete etik&egrave;t ASIN lan epi yo ale sou Transfer Cart la (l&egrave; l mande w eskane k&ograve;d QR la), oswa yo ale nan fatra si l jis di w pou w jete yo.</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border: 1px dashed #ff6b00;">&#9763;&#65039; <strong style="color: #ff6b00;">Atik k ap koule ak bagay ki tw&ograve; sal:</strong> Nenp&ograve;t bagay k ap koule oswa ki tw&ograve; sal ki pa yon HAZMAT ale nan fatra, menm si w te eskane l nan Transfer Cart la.</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Manager Approval: Eksplikasyon, R&egrave;g ak Tcheke Etaj&egrave;</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Manager Approval f&egrave;t pou bay lid&egrave;chip la sip&egrave;vizyon sou sa k ap f&egrave; damage out oswa retounen nan FC a, ansanm ak verifikasyon moun l&egrave; IA a pa sifi. Men kontr&egrave;man ak sa anpil moun kw&egrave;, mete yon pak&egrave; nan z&ograve;n sa a pa otomatikman make l k&ograve;m domaje oswa RTFC pa maji; ou dwe eskane pak&egrave; a epi swiv etap yo pou antre enf&ograve;masyon sa a nan sist&egrave;m nan anvan, otreman tout sa w ap f&egrave; se depoze pak&egrave; ki pa trete sou yon etaj&egrave; epi kite yon pwobl&egrave;m pou pwochen moun nan.
              </div>
              <div style="background-color: #141414; padding: 12px; border-radius: 6px; border: 1px solid #333333; margin-bottom: 12px;">
                <div style="color: #aaaaaa;">&ndash; Yon pak&egrave; ki byen trete k&ograve;m domaje epi k ap tann Manager Approval ap tr&egrave; evidan l&egrave; w eskane l. Ekran an bloke tout opsyon imedyatman, av&egrave;k yon bany&egrave; wouj ki endike pak&egrave; a ap tann Manager Approval.</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* Si w jwenn pak&egrave; sou etaj&egrave; sa a epi ou kapab eskane epi manyen yo n&ograve;malman, YO PA TE TRETE.</div>
                <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* Retounen yo nan z&ograve;n travay aktif la anvan yo vin MISSING PACKAGES.</div>
              </div>
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Sou ekran prensipal Problem Solve la, gen yon vi Manager Approval ou ka agrandi si w bezwen konfime ke sa k ap tann sou etaj&egrave; a gen sans, oswa verifye youn espesifik. Li montre yon kontaj an tan rey&egrave;l ak yon lis TBA pou pak&egrave; ki akty&egrave;lman ap tann apwobasyon, ki sot apwouve, elatriye.
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* Li tr&egrave; komen pou moun ki endiferan oswa ki rize s&egrave;vi ak z&ograve;n sa a k&ograve;m kote pou jete ak kache nenp&ograve;t pak&egrave; mouye yo te santi yo pa t dwe manyen, nenp&ograve;t bagay ki lou oswa gwo yo pa t vle okipe, ak bagay yo pa t konnen kijan pou ranje (Delivered but Found at Station, Purgatory, elatriye), pandan y ap kite l domaje pout&egrave;t l&ograve;t bagay k ap koule, riske melanje pwodui chimik HAZMAT, epi kreye danje sekirite ak dez&ograve;d, v&egrave; kase, ak flach dlo, pandan tout tan sa a l ap rete san tcheke tw&ograve; lontan epi tounen pak&egrave; ki manke.</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 6px;">* Pa gen okenn &ldquo;l&ograve;t moun&rdquo; oswa l&ograve;t ekip mist&egrave;rye ki vin okipe sa yo kite pouri nan z&ograve;n Manager Approval la. Nenp&ograve;t moun ki di w sa ap bay manti. Se pati nan Problem Solve epi se travay Problem Solve pou tcheke epi antreteni l.</div>
                <div style="padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">* Sa ki vr&egrave;man rive l&egrave; tout bagay &ldquo;dispar&egrave;t&rdquo; se ke yon Problem Solver ki gen plis eksperyans finalman jwenn tan pou l pase nan tout bagay sa yo:</div>
                <div style="padding-left: 16px; color: #aaaaaa; font-size: 0.85rem; display: flex; flex-direction: column; gap: 4px;">
                  <div>&bull; Pif&ograve; ladan yo genl&egrave; te re-anbale epi soti, paske yo pa t menm domaje (bwat dey&ograve; a te mouye men sa ki anndan an te bon; li te gwo men li te s&egrave;lman bezwen yon ti tep; se te yon er&egrave; komen olye yon domaj epi li te s&egrave;lman bezwen resevwa; ak anpil l&ograve;t bagay ki f&egrave; k&ograve;l&egrave; ki sanble te pouse yon moun jete l la epi kite kliyan an ap tann san enf&ograve;masyon ni solisyon).</div>
                  <div>&bull; R&egrave;s la finalman te trete k&ograve;m domaje, apwouve jan sa dwe ye, epi jete k&ograve;m sa dwa.</div>
                  <div>&bull; Nenp&ograve;t atik ki lach oswa HAZMAT yo te kite sou etaj&egrave; a san okenn kominikasyon olye yo te ale kote yo te sipoze ale (ANK&Ograve;) te tcheke epi deplase nan kote ki apwopriye a selon pi bon estimasyon yon moun ak enf&ograve;masyon li te genyen.</div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* Li komen tou pou moun rive jis nan ekran Manager Approval la epi apre peze bouton gri a, sa ki anile tout pwosesis la. Baze sou anpil vantariz dw&ograve;l, gen de rezon prensipal:</div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">
1. Pou yo pa janm responsab l&egrave; yo f&egrave; damage out sou yon bagay jesyon an ka kesyone, paske yo vle rete byen ak yo oswa yo p&egrave; oblije eksplike l.
                  <div style="margin-top: 4px; color: #aaaaaa; padding-left: 10px;">&bull; Oswa yo sens&egrave;man pa ka di si yon bagay domaje oswa non; omwen se sa yo pretann. Donk envit pou Manager Approval la f&egrave; yo p&egrave;.</div>
                </div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">2. Pou tablo rezilta (scorecard) manadj&egrave; a/chift la montre mwens pak&egrave; ki domaje pase sa yo te vr&egrave;man rankontre (moun yo gen tandans tr&egrave; fy&egrave; de sa, k&ograve;msi se yon kalite gwo teknik d&egrave;ny&egrave; kri).</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ff6b00; font-size: 0.85rem; font-weight: bold;">&bull; Kenbe nan t&egrave;t ou ke menm apre w fin anile pwosesis la, dosye a rete nan sist&egrave;m nan ki montre login ou eskane pak&egrave; sa a ak sa w t ap f&egrave;. Yon manadj&egrave; ka jwenn tr&egrave; fasil ki moun sa te ye si l vle.</div>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">* F&egrave; fo rezilta espre se pa yon bagay ou vle login ou mare av&egrave; l l&egrave; odit yo f&egrave;t, donk si w pa gen sousi de travay la oswa kliyan yo, omwen konsidere konsekans l&egrave; yo pran w ap kache domaj yo. Sa pa gen enp&ograve;tans ki moun ki di w sa pa f&egrave; anyen mal, oswa y ap blame yon l&ograve;t moun donk sa pa grav, oswa se konsa pou f&egrave; l epi veteran Problem Solve yo jis mechan. SA GEN ENP&Ograve;TANS EPI SE PA KONS&Agrave; POU F&Egrave; L.</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">* Tout bagay ta dwe kontwole nan sist&egrave;m nan. Sa k ap pase ak chak pak&egrave; ta dwe anrejistre av&egrave;k otan presizyon ke l p&egrave;m&egrave;t nou, konsa pwobl&egrave;m yo swiv, bon bagay la rive sou kote kliyan an, epi aksyon ou yo toujou ka eksplike av&egrave;k asirans paske w ap asire w ou f&egrave; l dapre r&egrave;g yo ak bon entansyon ak bon priyorite. Se s&egrave;l pati nan depo a kote w gen yon ti otonomi. S&egrave;vi av&egrave; l byen.</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">
- L&egrave; yon pak&egrave; ki domaje pa trete, oswa li retade paske p&egrave;sonn pa t konnen li pa t f&egrave;t, kont kliyan an bloke nan yon bouk pandan plizy&egrave; jou oswa sem&egrave;n, ap ensiste li toujou sou wout. Dat livrezon an kontinye ap chanje, men pak&egrave; a pa vini, epi li p ap kite yo anile, p ap ba yo ranbousman, p ap voye ranplasman an dey&ograve;, epi p ap di yo sa k ap pase.
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/amz_account_lost_pkg_loop.jpg " alt="Damaged - Customer Loop" /></div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; border-radius: 6px; padding: 12px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">&Egrave;SKE OU BEZWEN PASE NAN ETAJ&Egrave; MANAGER APPROVAL LA CHAK FWA?</div>
                <div style="font-size: 0.9rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">Pa neses&egrave;man. Re-anbalaj ki ap f&egrave;t kounye a ak RTFC se priyorite anvan tout lòt bagay.</div>
                <div style="font-size: 0.85rem; color: #aaaaaa; margin-bottom: 10px;">Men nenp&ograve;t pak&egrave; ki deja apwouve ka gen HAZMAT k ap koule ki pa ta dwe rete dey&ograve; pi lontan pase sa neses&egrave;, oswa atik ki ka sove ki bezwen re-anbale pi vit posib, donk li vo lapenn f&egrave; yon ti tcheke rapid k&ograve;m abitid (anvan nenp&ograve;t bagay fini kote li pa dwe ye, p&egrave;di, oswa vin danjere, epi jis pou kenbe ritm lan epi f&egrave; plas pou pwochen yo).</div>
                <div style="font-size: 0.85rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Ou ka w&egrave; menm ak yon ti gade rapid si gen yon bagay ki vr&egrave;man pa mache ak Manager Approval epi f&egrave; yon ef&ograve; pou okipe l l&egrave; sa posib, oswa mande ranf&ograve; kounye a ke w dekouvri domaj ansyen moun nan/chift la te kache epi ki pa t travay:</div>
                <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem; color: #aaaaaa;">
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Si chif ki akty&egrave;lman ap tann apwobasyon an pa gen sans parap&ograve;t ak konbyen pak&egrave; ki chita sou etaj&egrave; a, se premye endikasyon ou ke ou bezwen tcheke yo tout jodi a.</div>
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; Si w w&egrave; pak&egrave; ki sele, se l&ograve;t endis evidan ou. Yo pa t ka f&egrave; damage out sou yo, paske li enposib pou moun nan pase pati foto a, alew&egrave; rive jis nan fen an pou konfime Manager Approval.</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; Si gen plis pak&egrave; sou etaj&egrave; Manager Approval la pase sou charyo Done an, epi/oswa y ap anpile nan sache at&egrave; a olye yo byen ranje sou etaj&egrave; a (k&ograve;msi yon moun te jis trennen epi vide dir&egrave;k soti nan yon charyo, pa pote yo youn pa youn pandan y ap trete yo), se yon l&ograve;t endis kl&egrave; p&egrave;t ki montre pak&egrave; sa yo pa t f&egrave; damage out epi moun ki la a pa ap f&egrave; travay la.</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; Si yo nan kote ki dw&ograve;l, tankou maladwat anl&egrave; etaj&egrave; a, antere anba sache vid, oswa kache d&egrave;y&egrave; z&ograve;n nan, se yon l&ograve;t pr&egrave;v kl&egrave; ke yo pa f&egrave; damage out epi k ap tann apwobasyon; yo jis kache pou moun pa w&egrave; yo jiskaske chift yon moun fini pou yo ka pretann yo &ldquo;fini&rdquo; tout bagay la, epi soti anvan pwochen moun nan byen gade Problem Solve.</div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3C: LOOSE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">3. Atik ki Lach (Loose Items)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">Eksplikasyon sou Loose Items (Sa ki dwe nan bwat blan yo)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 6px;">L&egrave; w gen atik la, men pak&egrave; a oswa etik&egrave;t la manke.</div>
              <div style="color: #aaaaaa; margin-bottom: 12px;">Sa se pak&egrave; yon moun, menm jan ak nenp&ograve;t l&ograve;t, epi nou bezwen chèche konnen kil&egrave;s li ye epi re-anbale l pou l ka tounen sou wout al jwenn li!</div>
              <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 16px;">Loose Items yo kenbe nan bwat blan yo epi yo ta dwe tcheke plizy&egrave; fwa pa jou.</div>

              <div style="font-weight: bold; color: #ccff00; margin-bottom: 8px;">Men S&Egrave;L bagay ki dwe nan bwat blan yo:</div>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Atik yo jwenn nan depo a oswa nan van yo ki pa gen pak&egrave; pou ale av&egrave;k yo &ndash; yo bezwen yon pak&egrave; ak yon etik&egrave;t konpl&egrave;tman n&egrave;f</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Atik ki soti anndan yon pak&egrave; kote etik&egrave;t la manke oswa li pa ka eskane &ndash; yon fason pou kreye yon nouvo etik&egrave;t</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; S&egrave;lman atik ki lach n ap eseye asosye ak pak&egrave; yo pou nou ka voye yo dey&ograve;!</div>
              </div>

              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 8px;">Sa ki PA ALE nan bwat blan yo:</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 12px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Pak&egrave; vid</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Pak&egrave; ou pa konnen kijan pou ranje</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Travay ou vle kache pou Problem Solve &ldquo;sanble pw&ograve;p&rdquo;</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; Atik ki rete soti nan pak&egrave; ki deja f&egrave; damage out</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Tcheke Loose Items (Etap pa etap)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Sou ekran prensipal Problem Solve la, peze Change anwo adwat, jis anwo ba rech&egrave;ch la.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Loose Item - Change" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Nan meni deroulan an, chwazi Loose Item.</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_dropdown.jpg " alt="Loose Item - Dropdown" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_options.jpg" alt="Loose Item - Dropdown Choose Loose Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; W ap w&egrave; yon nouvo ba rech&egrave;ch ki chanje soti nan TBA ale nan ASIN.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Eskane k&ograve;d-ba UPC oswa yon k&ograve;d-ba ki sanble sou atik la (genyen k ap gen plizy&egrave;, men se youn s&egrave;l ki mache &ndash; kontinye eseye diferan k&ograve;d jiskaske ou jwenn li).</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Peze Continue.</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; L ap mande si atik la te deja eskane anvan oswa non, epi w ap jwenn opsyon &ldquo;Item leaking or damaged&rdquo; ak &ldquo;Continue&rdquo;.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* An jeneral, ou ap reponn k&ograve;msi w ap di &ldquo;li te deja nan bwat yo depi yon l&ograve;t chift&rdquo; oswa &ldquo;se yon bagay n&egrave;f mwen sot jwenn&rdquo;, epi ou jwenn chans mansyone si atik la domaje tou anvan ou kontinye.<br/><br/>* Kons&egrave;y: si yon bagay pa bay korespondans oswa si gen plizy&egrave; atik idantik ou sisp&egrave;k yo pa t tout eskane anvan, antre yo k&ograve;m nouvo ka itil.</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_item.jpg" alt="Loose Item - First Screen" /></div>
              </div>

              <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">Sa ki Rive Apre sa:</div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  Si pa gen korespondans pou kounye a, l ap di w pou w mete atik la nan bwat Loose Item yo.
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_no_match.jpg" alt="Loose Item - No Match" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  Si gen korespondans, w ap jwenn yon ekran Print Label.
                  <div style="margin-top: 4px; color: #ffffff;">* Enprime etik&egrave;t la epi anbale atik la menm jan ak nenp&ograve;t l&ograve;t repack.</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Loose Item - Print" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  Si te gen plizy&egrave; atik nan pak&egrave; sa a epi l&ograve;t yo te deja eskane yon l&egrave;, w ap w&egrave; yo par&egrave;t sou ekran an kounye a.
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed rgba(204, 255, 0, 0.4); color: #ffffff; font-size: 0.85rem;">* Jwenn atik yo epi klike sou yo sou ekran an oswa eskane yo pandan y ap par&egrave;t, epi konfime nan fen an ke ou gen tout bagay jan yo mande a, apresa enprime etik&egrave;t la epi anbale tout bagay.<br/><br/>* Souvan, l&egrave; k&egrave;k atik ou sèten te nan yon pak&egrave; ansanm pa koresponn, se paske gen yon l&ograve;t bagay ki toujou manke oswa ki poko eskane.</div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  Si atik la ekspire oswa li anile, l ap mande w pou w anbale l pou RTFC oswa deplase l nan bwat Loose RTFC yo (ki make RTFC Salvageable at&egrave; a).
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label_rtfc.jpg" alt="Loose Item - RTFC" /></div>
                </div>
                <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; color: #aaaaaa;">
                  Si atik la domaje, ou gen de opsyon:
                  <div style="margin-top: 6px; padding-left: 8px; color: #ffffff;">
                    &ndash; F&egrave; pwosesis la jiska bout, epi l&egrave; w enprime etik&egrave;t la, eskane etik&egrave;t sa a epi f&egrave; damage out sou pak&egrave; a tankou nenp&ograve;t l&ograve;t.<br/>
                    &ndash; Make atik la k&ograve;m domaje dir&egrave;kteman sou ekran Loose Items yo.
                  </div>
                  <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.4); font-size: 0.85rem;">* L ap ale nan yon fil atant atik lach ki domaje, men se s&egrave;l sa nou konnen pou kounye a.<br/><br/>* Lid&egrave;chip la pa t kl&egrave; ditou sou sa sa vle di oswa sa nou sipoze f&egrave; av&egrave; l apre sa, donk kreye pak&egrave; a epi apre f&egrave; damage out sou li rete s&egrave;l fason nou konnen av&egrave;k s&egrave;titid pou rann kont de sa ki rive atik sa a.</div>
                </div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">
                &#9888;&#65039; <strong>Enp&ograve;tan:</strong> Si pa gen korespondans, PA mete yon atik ki mouye/k ap koule/sal nan bwat yo! Mete l sou kote ak yon n&ograve;t oswa jete l.
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">&#128161; Loose Items: K&egrave;k Bagay Pou Konnen</summary>
            <div class="ps-body" style="display: flex; flex-direction: column; gap: 10px; font-size: 0.88rem; line-height: 1.4; color: #aaaaaa;">
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Pa gen fason pou antre kantite. Sist&egrave;m nan pa konnen konbyen ou genyen sof si ou eskane yo tout. Si w gen plizy&egrave; atik ki idantik epi w eskane youn s&egrave;l, ou p ap jwenn korespondans pou pak&egrave; a (paske li panse pati nan sa ki TA DWE la a toujou manke).</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px solid rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; <strong style="color: #ff6b00;">F&egrave; atansyon l&egrave; w rive sou ekran Print Label la</strong> &ndash; si w p&egrave;di ekran sa a san w pa enprime etik&egrave;t la, ou p&egrave;di korespondans lan epi atik la p ap par&egrave;t si w eseye ank&ograve; (yon pinèz sist&egrave;m yo pa janm pran penn ranje).</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; Atik ki lach yo dw&ograve;l &ndash; li ka s&egrave;l bagay ki soti nan yon bwat sele, epi li jis pa koresponn kounye a; oswa ou pa jwenn anyen kounye a, men l&egrave; yo tcheke menm atik yo pita, yo tout koresponn. Pa dekouraje; li n&ograve;mal pou tcheke anpil ladan yo epi rate, men li vo lapenn kontinye eseye chak fwa nou gen tan.</div>
              <div style="background-color: #1e1e1e; padding: 10px; border-radius: 4px; border: 1px solid #333333;">&bull; Sist&egrave;m nan gen anpil pinèz. Pafwa ou jwenn korespondans ak yon etik&egrave;t sou yon s&egrave;l atik pou yon pak&egrave; ki te gen plizy&egrave; bagay, epi ou pa gen okenn fason pou konnen sa nan moman an. Donk ou voye l ale, epi pita ou gen yon korespondans plizy&egrave; atik kote l ap ensiste d&egrave;nye atik sa a nan bwat yo yon kote, men ou pa jwenn li. Nan ka sa yo, s&egrave;vi ak bon sans ou. Pou p&egrave;m&egrave;t omwen r&egrave;s atik sa yo rive jwenn kliyan an, ou ka chwazi konfime ou gen tout bagay ak espwa l&ograve;t atik la ap vini apa. Si l pa vini, kliyan an ka regle sa ak S&egrave;vis Kliyant&egrave;l. Se lwen pou l ideyal, men se chwa ant omwen f&egrave; l jwenn pif&ograve; nan pak&egrave; l la oswa tann plizy&egrave; jou pou tan an ekspire anvan nenp&ograve;t rezolisyon.</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; Yon fwa yo tcheke yo pou premye fwa, atik yo ekspire apre twa jou san korespondans epi yo vin RTFC. Ekran an ap di w si l vle l anbale ak yon etik&egrave;t epi estibe sou pal&egrave;t la, oswa mete nan RTFC Salvageable k&ograve;m RTFC lach. Si l te chita nan bwat yo pi lontan pase sa epi l toujou pa par&egrave;t k&ograve;m mouri, li genl&egrave; pa t f&egrave; pati nan yon pak&egrave; aktif depi okomansman (atik ki ka sove ki soti nan yon pak&egrave; ki f&egrave; damage out, elatriye), oswa yo jis jete l la san yo pa t tcheke l anvan.</div>
              <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 4px;">
                &bull; Si atik la pa gen ASIN oswa ASIN nan pa ka eskane, ale sou Amazon.com k&ograve;msi w ap f&egrave; acha epi chèche atik la &ndash; ouvri detay li ak deskripsyon li (chak youn diferan) jiskaske ou jwenn plizy&egrave; nimewo &ndash; youn se prèske toujou yon ASIN &ndash; ou ka tape l nan ba rech&egrave;ch la alamen.
                <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff; font-size: 0.85rem;">o Si w pa jwenn korespondans nan premye eseye a ak sa, ekri ASIN sa a sou yon etik&egrave;t vid epi kole l sou atik la pou l pare pou pwochen fwa.</div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; Sist&egrave;m nan make nenp&ograve;t bagay k&ograve;m atik lach epi li di w mete l nan bwat yo. Li panse tout sa w eskane nouvo epi separe de sa ki te rive pi bon&egrave;. Eskane atik ki ka sove ki soti nan yon pak&egrave; ki mouri epi ki jete ap bay menm mesaj ak nenp&ograve;t l&ograve;t atik aza ki pa koresponn kounye a. <strong style="color: #ffffff;">SA PA PR&Egrave;V KE LI KONTINYE K&Ograve;M YON LOOSE ITEM NAN KONTEKS SA A</strong>, epi kite l nan bwat yo f&egrave; tout moun p&egrave;di tan ap tcheke yon bagay l&egrave; ou deja konnen NOU PA AP CH&Egrave;CHE PAK&Egrave; LI. <strong style="color: #ccff00;">Loose RTFC ak Loose Items PA MENM BAGAY, EPI WI, SA GEN ENP&Ograve;TANS.</strong></div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; Fonksyon Loose Item nan s&egrave;vi tou pou jwenn ASIN pou HAZMAT ki domaje l&egrave; yo mete nan sache pou charyo HAZMAT la, si ekran sa a te f&egrave;men tw&ograve; vit pandan pwosesis domaj la. Nan ka sa a, ou pa kontinye nan ekran yo (ou pa ap eseye kreye yon pak&egrave;); ou s&egrave;lman eskane atik la pou w w&egrave; nimewo a epi apresa soti ladan l.</div>
              <div style="background-color: rgba(255, 107, 0, 0.1); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; Bwat Loose Item yo pa kach&egrave;t, panyen fatra, oswa bagay gratis. Yo pase ladan yo regily&egrave;man epi gen kamera toupatou nan Problem Solve. Tanpri pa manke konsiderasyon pou pak&egrave; kliyan yo oswa tan k&ograve;l&egrave;g ou yo. Si w pa konnen kijan pou ranje yon pak&egrave;, pa sonje kote yon bagay ale, oswa pa gen tan fini travay la d&egrave;y&egrave; a, mande &egrave;d oswa kite l kote pwochen moun nan ka w&egrave; l epi k&ograve;manse travay sou li. Kite yon n&ograve;t si pwochen moun nan ka pa konnen sa l ye; sa n&ograve;mal nan Problem Solve. <strong style="color: #ffffff;">Pa eseye kache l! Epi non, yon fwa yon atik soti nan pak&egrave; li, li pa gratis pou pran.</strong></div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3D: SALVAGEABLE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. Atik ki Ka Sove (Salvageable Items)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="font-weight: bold; color: #ffffff; margin-bottom: 4px;">L&egrave; yon pak&egrave; ki gen yon atik domaje genyen tou k&egrave;k atik ki byen, kisa k ap rive yo?</div>
          <div style="font-style: italic; color: #ff6b00; margin-bottom: 14px;">D&egrave;nye ekran pwosesis domaj la ap di w. F&egrave; atansyon ak sa l ap mande.</div>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; color: #aaaaaa;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pafwa li di w re-anbale atik ki ka sove yo, enprime yon nouvo etik&egrave;t epi voye yo dey&ograve;, apresa jete atik ki domaje a/yo. L ap montre w yon lis sa pou w anbale, apresa sa pou w jete ak kijan apre w fin ak pati etik&egrave;t la.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pafwa li di w anbale s&egrave;ten atik (oswa tout bagay) epi enprime yon etik&egrave;t pou RTFC pito, swivi pa nenp&ograve;t enstriksyon pou jete.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Pif&ograve; nan tan yo, li di w f&egrave; stage atik ki domaje a/yo sou Transfer Cart la, epi si sa enplike yon pak&egrave; miltip, yon k&egrave;s bwason, elatriye, r&egrave;s la ap fini nan Donations oswa RTFC Salvageable l&egrave; Lid&egrave;chip la fini av&egrave; l.</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Si sist&egrave;m nan di w pou w jete atik ki byen san l pa mande w eskane yo sou Transfer Cart la, al&ograve; yo ka ale nan Donations si se bon bagay pou bay, oswa nan RTFC Salvageable otreman (sa yo se de pal&egrave;t yo ki gen bwat ouvri plen ak div&egrave;s atik, jis apre de pal&egrave;t retou ki ka estibe yo).</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Si w pa gen okenn enstriksyon pou atik la/yo men ou konnen yo te soti nan yon pak&egrave; ki mouri kounye a, yo ale nan RTFC Salvageable (retounen an vrac nan FC a pou yo enspekte epi revann).</div>
          </div>
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; color: #ffffff;">
            <strong>Yon bagay s&egrave;ten:</strong> atik ki ka sove ki soti nan yon pak&egrave; ki f&egrave; damage out <span style="color: #ff6b00; font-weight: bold;">PA</span> ale nan bwat Loose Items yo! Ou deja konnen ki pak&egrave; yo soti ladan l, epi pak&egrave; sa a mouri e li fini. Pwochen moun ki pral travay nan Problem Solve la p ap konnen sa epi l ap kontinye tcheke yo pou jwenn korespondans. <span style="color: #ccff00; font-weight: bold;">Tanpri pa f&egrave; p&egrave;sonn p&egrave;di tan oswa bouche bwat yo ak bagay ki pa dwe la!</span>
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

hi: `
<div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">&#128230; भौतिक पैकेज और क्षति ट्राइएज (PHYSICAL PACKAGE &amp; DAMAGE TRIAGE)</summary>
    <div class="ps-body">

      <!-- 3A: EMPTY PACKAGE -->
      <details class="ps-sub">
        <summary class="ps-sum">1. खाली पैकेज (Empty Package)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0; color: #ffffff;">
            यह एक तेज़ और आसान समाधान है। खाली पैकेज को संभालने के दो तरीके हैं, जो इसके स्टेटस या आप पहले से किस Problem Solve स्क्रीन पर हैं, उस पर निर्भर करते हैं:
          </p>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>1.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>&ldquo;Package Problem&rdquo; पर दबाएं</li>
                <li>&ldquo;Packaging/Items Damaged&rdquo; पर दबाएं</li>
                <li>&ldquo;Package Empty&rdquo; या सूची में जो भी इसका मौजूदा विकल्प हो, उस पर दबाएं</li>
                <li>यह अगली स्क्रीन पर पुष्टि मांगेगा, ताकि अगर आपसे गलती से दब गया हो तो बचाव हो सके</li>
                <li>पुष्टि करें कि आप यही करना चाहते हैं (नीला बटन)</li>
                <li>पैकेज को फेंक दें &ndash; हो गया!</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>2.</strong>
              <ul style="margin: 4px 0 0 16px; padding: 0;">
                <li>Damage स्क्रीन के अंदर, यह पूछता है कि क्या आइटम गायब है/हैं</li>
                <li>&ldquo;Yes, it&rsquo;s missing&rdquo; या जो भी इसका मौजूदा विकल्प दिखा रहा हो, उस पर दबाएं</li>
                <li>या यदि एक से अधिक आइटम अपेक्षित थे, तो पूछे जाने पर प्रत्येक आइटम चुनें और पुष्टि करें कि वे सभी गायब हैं</li>
                <li>स्क्रीन के निर्देशानुसार पुष्टि करें और फेंक दें &ndash; हो गया!</li>
              </ul>
            </div>
            <div style="padding-left: 10px; border-left: 2px solid #ccff00;">
              <strong>3.</strong> पैकेज के अंदर क्या था यह जांचने के लिए, &ldquo;Package Problem&rdquo; और फिर &ldquo;Packaging/Items Damaged&rdquo; दबाएं, और यह आपको उस TBA के लिए आइटम की सूची दिखाएगा &ndash; यदि आप बिना कोई बटन दबाए स्क्रीन से बाहर आ जाते हैं तो कुछ नहीं होगा
            </div>
          </div>

          <div style="background: rgba(255, 107, 0, 0.10); border: 1px solid #ff6b00; padding: 10px 12px; border-radius: 6px; color: #e5e5e5;">
            <div style="font-weight: 700; color: #ff6b00; margin-bottom: 6px;">सुझाव (Tips):</div>
            <p style="margin: 0 0 8px 0;">
              सिस्टम कभी-कभी आपको अजीब काम करने के लिए कहता है, जैसे कि जिस चीज़ के खाली होने की आपने अभी पुष्टि की है उसे पैक करके वापस भेजना। अपने विवेक का उपयोग करें, लेकिन आम तौर पर वही करें जो वह चाहता है और शिकायतों को आगे जमा होने दें, अगर आप कभी चाहते हैं कि वे अपने अजीब सिस्टम को ठीक करें।
            </p>
            <p style="margin: 0 0 8px 0;">
              कभी-कभी वे उस संदेश को लागू करने के लिए ज़्यादा सख्त हो जाते हैं जो पैकेज फेंकने से पहले ग्राहक की जानकारी को काटने (scribble out) का निर्देश देता है। ऐसा करना कोई बुरी बात नहीं है, लेकिन हमारे पास शायद ही कभी समय होता है और आमतौर पर किसी को परवाह नहीं होती। हाल ही में वे जो भी कह रहे हैं बस उसके साथ चलें, लेकिन यह आमतौर पर इतना गंभीर नहीं होता है।
            </p>
            <p style="margin: 0 0 6px 0;">
              कम अनुभवी Problem Solvers की एक आम आदत हर खाली पैकेज को जुनूनी रूप से जमा करके रखना है, और उन्हें खाली के रूप में प्रोसेस करने से इनकार करना है। यह आंशिक रूप से इसलिए है क्योंकि वे नहीं जानते कि यह कैसे करना है, और आंशिक रूप से इसलिए क्योंकि उन्हें विश्वास होता है कि आइटम मिल जाएंगे और अगर पैकेज फेंक दिया गया तो वे उन्हें वापस पैकेज के साथ नहीं जोड़ पाएंगे (क्योंकि वे नहीं जानते कि Loose Items कैसे करते हैं)।
            </p>
            <ul style="margin: 0 0 0 16px; padding: 0;">
              <li style="margin-bottom: 4px;">यह आम तौर पर ज़रूरी नहीं है जब तक कि अंदर का आइटम कुछ ऐसा न हो जिसके बारे में आप जानते हों कि उसमें ASIN होने की संभावना कम है, या आपको सच में लगता है कि आइटम आसपास कहीं है &ndash; लेकिन फिलहाल इसे खाली के रूप में प्रोसेस कर ही दें। यदि आपको आइटम मिल जाता है तो यह आपको इसे वापस भेजने से नहीं रोकेगा।</li>
              <li>खाली पैकेज Loose Item डिब्बों में नहीं जाते हैं, और उन्हें टेबल और अलमारियों पर इधर-उधर पड़ा छोड़ने से भ्रम और दोहरी प्रक्रिया होती है जब अगला व्यक्ति आता है और उसे पता नहीं होता कि उनकी जांच हो चुकी है या नहीं &ndash; बस उन्हें &lsquo;Empty Package&rsquo; करें और फेंक दें!</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- 3B: DAMAGES & MANAGER APPROVAL -->
      <details class="ps-sub">
        <summary class="ps-sum">2. क्षति और मैनेजर अप्रूवल (Damages &amp; Manager Approval)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">&#9889; त्वरित संदर्भ: पैकेज को डैमेज आउट करना</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">पैकेज स्कैन करें और उसे खोलें (OPEN IT)</div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">1. Package Problem &rarr; Packaging/Items Damaged</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; font-weight: bold; color: #ccff00;">2. ध्यान दें कि स्क्रीन आपसे क्या पूछ रही है!</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">3. केवल उन्हीं आइटम पर क्लिक/स्कैन करें जो क्षतिग्रस्त हैं &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; font-style: italic; color: #aaaaaa;">*यदि अगली स्क्रीन मिसिंग आइटम के बारे में पूछती है, तो तदनुसार क्लिक करें और पुष्टि करें, या यदि कुछ भी मिसिंग नहीं है तो नीचे स्क्रॉल करें और Not Missing (ग्रे बटन) दबाएं।*</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">4. दूसरी डैमेज स्क्रीन: क्षतिग्रस्त आइटम को फिर से चुनें &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">5. आइटम दर आइटम, क्षति का कारण/प्रकार चुनें</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">6. फ़ोटो लें (उसे स्वीकार होने तक दोबारा व्यवस्थित करना, &ldquo;सीन सेट करना&rdquo; और दोहराना पड़ सकता है)</div>
                <div style="background-color: #141414; border: 1px solid #333333; border-radius: 4px; padding: 10px; margin-top: 4px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="font-weight: bold; color: #ccff00;">आपको इनमें से कोई एक मिलेगा:</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ccff00;"><span style="color: #ffffff; font-weight: bold;">Dispose</span> &ndash; (Transfer Cart पर स्कैन करें, लेबल प्रिंट करें और बचाने योग्य आइटम या RTFC को रीपैक करें, HAZMAT को बैग में रखें और लेबल करें, किसी भी गंदे या लीक हो रहे सामान का निपटान करें)</div>
                  <div style="font-weight: bold; color: #ffffff;">या</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ff6b00;"><span style="color: #ff6b00; font-weight: bold;">Manager Approval</span> &ndash; (नीला Get Manager Approval बटन दबाएं, ग्रे बटन न दबाएं जो आपके द्वारा अभी किया गया सब कुछ रद्द कर देता है)</div>
                </div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ccff00; font-weight: 500;">7. मैनेजर को सूचित करें &ndash; उनके अप्रूव करने के बाद Dispose, repack या RTFC विकल्पों के लिए फिर से स्कैन करें</div>
              </div>

              <div class="ps-qr-card">
                <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">TRANSFER CART के लिए स्कैन करें</div>
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796065162/aztec_23_transfer_cart_1.png" alt="TRANSFER_CART_1 QR Code" />
                <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">TRANSFER_CART_1</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">क्षतिग्रस्त पैकेज: हकीकत (रीपैक बनाम डैमेज आउट)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #cccccc;">
              <div style="color: #ffffff; margin-bottom: 12px; font-weight: 500;">पैक होने से लेकर डिलीवरी तक के सफ़र में पैकेजों को बहुत कुछ झेलना पड़ता है। एक आदर्श दुनिया में, वे सभी ग्राहकों के दरवाज़े पर बिल्कुल नए और सुंदर दिखते हुए पहुँचते। लेकिन सीमित समय और आपूर्ति के साथ, हम जो कर सकते हैं वही करते हैं।</div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 14px;">
                <strong>एक सामान्य नियम के रूप में, आपको डैमेज आउट करने की तुलना में बहुत अधिक पैकेजों को रीपैक करना चाहिए।</strong>
                <span style="color: #ccff00; font-weight: bold;">मिशन यह है कि हम जो कुछ भी बचा सकें उसे बचाएं और उसे वापस रास्ते पर भेजें।</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ff6b00;">पैकेज पर कुछ छलक जाने का स्वचालित रूप से यह मतलब नहीं है कि अंदर का आइटम बर्बाद हो गया है; इसे जानने का एकमात्र तरीका इसे खोलकर देखना है। अन्यथा अच्छे बॉक्स पर लगा दाग वॉटर टेप के टुकड़े से ढका जा सकता है। बॉक्स के इधर-उधर फेंके जाने पर थोड़ी लीक हुई बोतल ज़रूरी नहीं कि बचाने लायक न हो। बारिश से थोड़ा नम हुआ बॉक्स अगली शिफ्ट तक सूख जाएगा।</div>
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ccff00;">अक्सर लीक होने वाले आइटम (जैसे Swiffer पैड) भी यदि अच्छी तरह लपेटे जाएं और सोच-समझकर पैक किए जाएं तो ग्राहकों तक पहुँच सकते हैं। एक बड़े ऑर्डर में एक आइटम नष्ट होने का मतलब यह नहीं है कि ग्राहक को बाकी सामान समय पर पाने का अधिकार नहीं है। कई बड़े बॉक्स जिनके लिए हमारे पास रीप्लेसमेंट नहीं है, उन्हें वॉटर टेप और पुराने बॉक्स के टुकड़ों से ठीक किया जा सकता है।</div>
                <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px;">&#9889; जब लेबल नष्ट हो जाए या स्कैन न हो सके, तो यह हमेशा हार मानने वाली बात नहीं है; यदि SPOO है तो उसे स्कैन कर सकते हैं, SAL (induct) लेबल से TBA हाथ से टाइप कर सकते हैं, या आइटम पर ही Loose Item आज़मा सकते हैं।</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">क्षतिग्रस्त पैकेज प्रक्रिया (पूर्ण वॉकथ्रू और निपटान)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 14px;">जब आपके पास बचाने लायक न होने वाला क्षतिग्रस्त पैकेज हो, तो यह तरीका है:</div>
              <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 18px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Problem Solve में पैकेज स्कैन करें।</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Package problem&rdquo; दबाएं।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Damaged - Package Problem" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Packaging/item damaged&rdquo; दबाएं।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Damaged - Package Damaged" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; आपको पैकेज की सामग्री की सूची दिखाई देगी। केवल उन्हीं आइटम को चुनें जो लीक हो रहे हैं या क्षतिग्रस्त हैं और Done दबाएं (यहाँ बाकी सभी आइटम को न छुएं)।
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* यदि कई एक जैसे आइटम हैं, तो कभी-कभी वे प्रत्येक अलग-अलग या क्रमांकित सूची के साथ दिखते हैं, और आप चुन सकते हैं कि ठीक कितने क्षतिग्रस्त हैं; कभी-कभी वे सभी एक ही सेट के रूप में दिखते हैं, और एक को क्षतिग्रस्त कहने का दुर्भाग्य से मतलब होगा उन सभी को खत्म करना।</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_first_page_item_selected.jpg" alt="Damaged - Select Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; अगली स्क्रीन पूछ सकती है कि क्या कोई आइटम मिसिंग है (यही कारण है कि बिना सोचे-समझे क्लिक करने के बजाय इस बात पर ध्यान देना ज़रूरी है कि वह क्या पूछ रही है)।
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">&ndash; यदि कुछ भी मिसिंग नहीं है, तो कुछ न चुनें। बस &ldquo;not missing&rdquo; विकल्प (ग्रे बटन) दबाएं।</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">&ndash; यदि कुछ मिसिंग है, तो यहाँ चुनें और नीले बटन से पुष्टि करें (यह संभवतः आपको मिसिंग हिस्से मिलने का इंतज़ार करते हुए पूरे पैकेज को Loose Items में रखने के लिए कहेगा, जो यदि कुछ लीक हो रहा है तो आप नहीं करना चाहेंगे, इसलिए यहाँ अपने विवेक का उपयोग करें; आप कह सकते हैं कि कुछ मिसिंग नहीं है और क्षति प्रक्रिया पूरी करें, फिर बाद में किसी आइटम को मिसिंग कहने के लिए इसे फिर से स्कैन करें)।</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; अब यह फिर पूछेगा कि कौन से आइटम लीक हो रहे हैं या क्षतिग्रस्त हैं। क्षतिग्रस्त आइटम फिर से चुनें और Done दबाएं।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damaged_next_page.jpg" alt="Damaged - Second Screen" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; आपके द्वारा चुने गए प्रत्येक आइटम के लिए, आपको विकल्पों की सूची दिखाने वाली एक स्क्रीन मिलेगी। ध्यान दें कि वह कौन सा आइटम है, क्षति का प्रकार चुनें और अगले पर जाएं।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_type_select.jpg" alt="Damaged - Damage Type" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; आपके डिवाइस का कैमरा खुलेगा, और आपको क्षतिग्रस्त आइटम की तस्वीर लेनी होगी।
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* सिस्टम सीलबंद बॉक्स की तस्वीर स्वीकार नहीं करेगा। आपको इसे खोलना होगा और क्षतिग्रस्त आइटम का प्रमाण दिखाना होगा।</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* यह फ़ोटो में लेबल होने, परछाई या खराब रोशनी, और उन रिपोर्ट किए गए लीक आइटम को लेकर बहुत सख्त है जिनके आसपास स्पष्ट पानी/तरल या गीली पैकेजिंग नहीं दिखती। AI को संतुष्ट करने के लिए आपको &ldquo;सीन सेट करना&rdquo; होगा।</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* तस्वीर कई बार दोबारा लेना या क्षति प्रक्रिया से बाहर फेंके जाना और बार-बार क्रैश होने के कारण दोबारा करना सामान्य है। उस सिस्टम के पीछे का AI एक बड़ी गड़बड़ी है और आधी बार वह पहचान ही नहीं पाता कि आप उसे क्या दिखाने की कोशिश कर रहे हैं (रोचक तथ्य: उस AI का असली नाम Rekognition है &#129322;)। कोशिश करते रहें। आखिरकार यह काम कर जाएगा।</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; जब निराशाजनक फ़ोटोशूट पूरा हो जाए, तो दो में से एक चीज़ होगी:
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* आपको Dispose स्क्रीन मिलेगी (और यदि अंदर बचाने योग्य आइटम थे तो संभवतः Repack भी)। सिस्टम ने तस्वीर स्वीकार कर ली है, और पैकेज क्षतिग्रस्त के रूप में सफलतापूर्वक प्रोसेस हो गया है।</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Damaged Success - Repack" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose.jpg" alt="Damaged - Dispose" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose_success.jpg " alt="Damaged Success - Transfer Cart" /></div>
                  <div style="margin-top: 10px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">
- या फिर&hellip; यह Manager Approval में चला जाएगा, यह दावा करते हुए कि आइटम क्षतिग्रस्त नहीं दिखते।
                    <div style="margin-top: 6px; padding-left: 10px; display: flex; flex-direction: column; gap: 6px; color: #ffffff;">
                      <div>&#9888;&#65039; <span style="color: #ff6b00; font-weight: bold;">यहाँ बहुत महत्वपूर्ण बात:</span> &ldquo;Get Manager Approval&rdquo; लिखा हुआ नीला बटन दबाएं। ग्रे बटन न दबाएं (इससे पूरी प्रक्रिया रद्द हो जाती है और पैकेज फिर से सक्रिय पैकेज बन जाता है जैसे उसमें कोई खराबी ही न हो)।</div>
                      <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_manager_approval.jpg" alt="Damaged - Manager Approval" /></div>
                      <div>&#128225; रेडियो पर मैनेजर को बताएं कि एक पैकेज Manager Approval में है, और पैकेज को फिलहाल अलग रख दें या Manager Approval रैक पर रखें। अप्रूव होने पर वे आपको बता देंगे।</div>
                      <div>&#9989; अप्रूवल के बाद, पैकेज को आखिरी बार स्कैन करें। अब आपको Dispose स्क्रीन मिलेगी (और यदि अंदर अन्य आइटम थे तो Repack भी)।</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style="font-size: 1.02rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">निपटान निर्देश (Disposal Instructions):</div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ff6b00;">&#9888;&#65039; <strong style="color: #ffffff;">HAZMATS:</strong> इन्हें HAZMAT बैग में अलग-अलग सील करके आइटम के ASIN के साथ लेबल करना आवश्यक है &ndash; ये Problem Solve के पीछे मौजूद HAZMAT कार्ट पर जाते हैं। (यदि क्षति प्रक्रिया के दौरान वह स्क्रीन बहुत जल्दी बंद हो गई थी और आपने ASIN नहीं लिखा था, तो ASIN पाने के लिए Loose Item का उपयोग करें, लेकिन Loose Item स्क्रीन में आगे न बढ़ें। बस पीछे लौट आएं)।</div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">&#128465;&#65039; <strong style="color: #ffffff;">सामान्य क्षति:</strong> या तो बैग में रखकर ASIN लेबल करें और Transfer Cart पर रखें (जब QR कोड स्कैन करने के लिए कहे), या यदि केवल डिस्पोज़ करने को कहे तो कचरे में डाल दें।</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border: 1px dashed #ff6b00;">&#9763;&#65039; <strong style="color: #ff6b00;">लीक हो रहे और बेहद गंदे आइटम:</strong> जो चीज़ HAZMAT नहीं है और लीक हो रही है या अत्यधिक गंदी है, वह कचरे में जाती है, भले ही आपने उसे Transfer Cart पर स्कैन किया हो।</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Manager Approval: स्पष्टीकरण, नियम और रैक जाँच</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Manager Approval का उद्देश्य यह निगरानी रखना है कि क्या डैमेज आउट किया जा रहा है या FC वापस भेजा जा रहा है, और जहाँ AI पर्याप्त न हो वहाँ मानवीय सत्यापन प्रदान करना है। लेकिन लोकप्रिय धारणा के विपरीत, किसी पैकेज को उस क्षेत्र में रख देने से वह जादुई रूप से डैमेज या RTFC के रूप में मार्क नहीं हो जाता; आपको पहले पैकेज स्कैन करना होगा और वह जानकारी सिस्टम में दर्ज करने के चरणों का पालन करना होगा, अन्यथा आप केवल रैक पर बिना प्रोसेस किए पैकेज डाल रहे हैं और अगले व्यक्ति के लिए समस्या छोड़ रहे हैं।
              </div>
              <div style="background-color: #141414; padding: 12px; border-radius: 6px; border: 1px solid #333333; margin-bottom: 12px;">
                <div style="color: #aaaaaa;">&ndash; डैमेज के रूप में सही ढंग से प्रोसेस किया गया और Manager Approval की प्रतीक्षा कर रहा पैकेज स्कैन करने पर तुरंत स्पष्ट हो जाता है। स्क्रीन सभी विकल्पों को तुरंत लॉक कर देती है, और लाल बैनर दिखाता है कि पैकेज Manager Approval की प्रतीक्षा में है।</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* यदि आपको उस रैक पर ऐसे पैकेज मिलते हैं जिन्हें आप सामान्य रूप से स्कैन और प्रोसेस कर सकते हैं, तो वे प्रोसेस नहीं किए गए हैं।</div>
                <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* MISSING PACKAGES बनने से पहले उन्हें वापस सक्रिय कार्य क्षेत्र में ले जाएं।</div>
              </div>
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Problem Solve की मुख्य स्क्रीन पर एक Manager Approval व्यू होता है जिसे आप यह पुष्टि करने के लिए विस्तृत कर सकते हैं कि रैक पर प्रतीक्षा कर रहा सामान तर्कसंगत है या नहीं, या किसी विशेष पैकेज को सत्यापित करने के लिए। यह वर्तमान में अनुमोदन की प्रतीक्षा कर रहे, हाल ही में अनुमोदित पैकेजों आदि की रीयल-टाइम गिनती और TBA सूची दिखाता है।
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* उदासीन या चालाक लोगों के लिए यह बहुत आम है कि वे उस क्षेत्र को किसी भी गीले पैकेज जिसे उन्हें लगा छूना नहीं चाहिए, किसी भारी या बड़े सामान जिससे वे उलझना नहीं चाहते, और उन चीज़ों जिन्हें वे ठीक करना नहीं जानते (Delivered but Found at Station, Purgatory आदि) के लिए डंपिंग ग्राउंड और छिपाने की जगह के रूप में उपयोग करें, जिससे वे अन्य लीक चीज़ों से क्षतिग्रस्त होते हैं, HAZMAT रसायनों के मिलने का जोखिम पैदा होता है, और अव्यवस्था, टूटे काँच व तरल फैलाव से सुरक्षा खतरा बनता है, जबकि लंबे समय तक जाँच न होने के कारण वे मिसिंग पैकेज बन जाते हैं।</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 6px;">* Manager Approval क्षेत्र में सड़ने के लिए छोड़ी गई चीज़ों को संभालने के लिए कोई &ldquo;दूसरा व्यक्ति&rdquo; या रहस्यमयी अन्य टीम नहीं आती। जो भी आपसे यह कहता है वह झूठ बोल रहा है। यह Problem Solve का हिस्सा है और इसकी जाँच व रखरखाव करना Problem Solve का काम है।</div>
                <div style="padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">* जब सब कुछ &ldquo;गायब&rdquo; हो जाता है तो वास्तव में यह होता है कि एक अधिक अनुभवी Problem Solver को आखिरकार उस सब को देखने का समय मिल गया:</div>
                <div style="padding-left: 16px; color: #aaaaaa; font-size: 0.85rem; display: flex; flex-direction: column; gap: 4px;">
                  <div>&bull; संभवतः अधिकांश सामान रीपैक होकर निकल गया, क्योंकि वह क्षतिग्रस्त था ही नहीं (बाहरी बॉक्स गीला था लेकिन सामग्री ठीक थी; वह बड़ा था लेकिन बस थोड़े टेप की ज़रूरत थी; वह क्षति के बजाय एक सामान्य त्रुटि थी और बस रिसीव करने की ज़रूरत थी; और ऐसी कई अन्य खीझ पैदा करने वाली बातें जिन्होंने स्पष्ट रूप से किसी को वहाँ फेंकने और ग्राहक को बिना जानकारी या समाधान के इंतज़ार में छोड़ने के लिए प्रेरित किया)।</div>
                  <div>&bull; बाकी सामान अंततः क्षतिग्रस्त के रूप में प्रोसेस हुआ, आवश्यकतानुसार अप्रूव हुआ, और तदनुसार निपटाया गया।</div>
                  <div>&bull; रैक पर बिना किसी सूचना के छोड़े गए कोई भी लूज़ आइटम या HAZMAT, जहाँ उन्हें जाना चाहिए था वहाँ जाने के बजाय (फिर से), उपलब्ध जानकारी के आधार पर किसी के सर्वोत्तम अनुमान के अनुसार चेक आउट किए गए और उपयुक्त स्थान पर ले जाए गए।</div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* यह भी आम है कि लोग Manager Approval स्क्रीन तक पहुँचकर ग्रे बटन दबा दें, जिससे पूरी प्रक्रिया रद्द हो जाती है। कई अजीब डींगों के आधार पर, इसके दो मुख्य कारण हैं:</div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">
1. ताकि उन्हें कभी भी किसी ऐसी चीज़ को डैमेज आउट करने के लिए जवाबदेह न ठहराया जाए जिस पर प्रबंधन सवाल उठा सकता है, क्योंकि वे प्रबंधन की नज़रों में अच्छे बने रहना चाहते हैं या उन्हें स्पष्टीकरण देने से डर लगता है।
                  <div style="margin-top: 4px; color: #aaaaaa; padding-left: 10px;">&bull; या वे वास्तव में नहीं बता पाते कि कुछ क्षतिग्रस्त है या नहीं; कम से कम उनका यही दावा होता है। इसलिए Manager Approval का प्रॉम्प्ट उन्हें डराता है।</div>
                </div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">2. ताकि मैनेजर या शिफ्ट स्कोरकार्ड में वास्तव में मिले क्षतिग्रस्त पैकेजों की तुलना में कम संख्या दिखे (लोग अक्सर इस पर बहुत गर्व करते हैं, मानो यह कोई प्रतिभाशाली हैक हो)।</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ff6b00; font-size: 0.85rem; font-weight: bold;">&bull; ध्यान रखें कि प्रक्रिया रद्द करने के बाद भी, सिस्टम में आपकी लॉगिन द्वारा उस पैकेज को स्कैन करने और आपके द्वारा किए जा रहे कार्य का रिकॉर्ड रहता है। चाहें तो मैनेजर बहुत आसानी से पता लगा सकता है कि वह कौन था।</div>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">* जानबूझकर मेट्रिक्स में हेराफेरी करना ऐसी चीज़ नहीं है जिससे आप ऑडिट के समय अपनी लॉगिन को जोड़ना चाहें, इसलिए यदि आपको काम या ग्राहकों की परवाह नहीं है, तो कम से कम क्षति छिपाते हुए पकड़े जाने के परिणामों पर विचार करें। इससे कोई फ़र्क नहीं पड़ता कि कौन आपको बताता है कि इससे किसी का नुकसान नहीं हो रहा, या किसी और पर दोष आ जाएगा इसलिए ठीक है, या यही करने का सही तरीका है और Problem Solve के अनुभवी लोग बस बुरे हैं। यह मायने रखता है और यह सही तरीका नहीं है।</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">* हर चीज़ का सिस्टम में लेखा-जोखा होना चाहिए। प्रत्येक पैकेज के साथ क्या हो रहा है, उसे उतनी ही सटीकता से लॉग किया जाना चाहिए जितनी अनुमति हमें मिलती है, ताकि समस्याओं को ट्रैक किया जा सके, ग्राहक की ओर सही चीज़ हो, और आपकी कार्रवाइयाँ हमेशा आत्मविश्वास से समझाने योग्य हों क्योंकि आप सुनिश्चित कर रहे हैं कि आप इसे नियम के अनुसार, अच्छे इरादे और सही प्राथमिकताओं के साथ कर रहे हैं। वेयरहाउस का यह एक हिस्सा है जहाँ आपको कुछ स्वायत्तता मिलती है। इसका सही उपयोग करें।</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">
- जब क्षतिग्रस्त पैकेज प्रोसेस नहीं होता, या इसलिए देरी होती है कि किसी को पता ही नहीं था कि वह पूरा नहीं हुआ है, तो ग्राहक का खाता दिनों या हफ़्तों तक एक लूप में अटका रहता है, यह ज़ोर देते हुए कि वह अभी भी रास्ते में है। डिलीवरी की तारीख बदलती रहती है, लेकिन पैकेज नहीं आता, और वह उन्हें रद्द करने नहीं देता, रिफंड नहीं देता, रीप्लेसमेंट नहीं भेजता, और यह नहीं बताता कि क्या चल रहा है।
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/amz_account_lost_pkg_loop.jpg " alt="Damaged - Customer Loop" /></div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; border-radius: 6px; padding: 12px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">क्या आपको हर बार MANAGER APPROVAL रैक से गुजरने की ज़रूरत है?</div>
                <div style="font-size: 0.9rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">ज़रूरी नहीं। वर्तमान रीपैक और RTFC हर चीज़ से पहले प्राथमिकता हैं।</div>
                <div style="font-size: 0.85rem; color: #aaaaaa; margin-bottom: 10px;">लेकिन पहले से अप्रूव हो चुके किसी भी पैकेज में लीक हो रहा HAZMAT हो सकता है जिसे ज़रूरत से ज़्यादा समय बाहर नहीं रहना चाहिए, या बचाने योग्य आइटम हो सकते हैं जिन्हें ASAP रीपैक करने की ज़रूरत है, इसलिए आदत के तौर पर एक त्वरित नज़र डालना सार्थक है (इससे पहले कि कुछ गलत जगह जाए, खो जाए, या खतरनाक हो जाए, और बस गति बनाए रखने व अगले सामान के लिए जगह बनाने के लिए)।</div>
                <div style="font-size: 0.85rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">आप एक त्वरित नज़र से भी बता सकते हैं कि क्या Manager Approval में वास्तव में कुछ गड़बड़ है और संभव होने पर उसे निपटाने का लक्ष्य रखें, या बैकअप मांगें अब जब आपने पिछले व्यक्ति/शिफ्ट के छिपाए गए और अनछुए डैमेज खोज लिए हैं:</div>
                <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem; color: #aaaaaa;">
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; यदि वर्तमान में अप्रूवल की प्रतीक्षा कर रही संख्या रैक पर रखे पैकेजों की संख्या के हिसाब से मेल नहीं खाती, तो यह आपका पहला संकेत है कि आपको आज उन सभी की जाँच करनी है।</div>
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; यदि आप सीलबंद पैकेज देखते हैं, तो यह आपका दूसरा स्पष्ट संकेत है। वे डैमेज आउट नहीं हो सकते थे, क्योंकि यह संभव ही नहीं है कि वह व्यक्ति फ़ोटो वाले हिस्से से आगे बढ़ पाया हो, Manager Approval की पुष्टि करने के लिए अंत तक पहुँचने की तो बात ही छोड़ दें।</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; यदि Manager Approval रैक पर Done कार्ट की तुलना में अधिक पैकेज हैं, और/या वे रैक पर साफ-सुथरे रखे जाने के बजाय फ़र्श पर बैग में ढेर हो रहे हैं (मानो किसी ने सीधे कार्ट से खींचकर पलट दिया हो, प्रोसेस करते समय एक-एक करके न लाया हो), तो यह एक और स्पष्ट संकेत है कि वे डैमेज आउट नहीं हुए हैं और वहाँ मौजूद व्यक्ति काम नहीं कर रहा है।</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; यदि वे अजीब जगहों पर हैं, जैसे रैक के ऊपर अजीब तरह से, खाली बैग के नीचे दबे हुए, या क्षेत्र के पीछे छिपाए गए, तो यह इस बात का एक और पक्का सबूत है कि वे डैमेज आउट होकर अप्रूवल की प्रतीक्षा नहीं कर रहे हैं; वे बस नज़र से छिपाए गए हैं ताकि किसी की शिफ्ट खत्म होने तक वे दावा कर सकें कि उन्होंने वहाँ सब कुछ &ldquo;खत्म&rdquo; कर दिया, और अगले व्यक्ति द्वारा Problem Solve को अच्छी तरह देखने से पहले निकल जाएं।</div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3C: LOOSE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">3. लूज़ आइटम (Loose Items)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">Loose Items का स्पष्टीकरण (सफेद बिन में क्या जाता है)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 6px;">जब आपके पास आइटम है, लेकिन पैकेज या लेबल मिसिंग है।</div>
              <div style="color: #aaaaaa; margin-bottom: 12px;">यह किसी का पैकेज है, किसी अन्य की तरह, और हमें यह पता लगाना होगा कि यह कौन सा है और इसे रीपैक करना होगा ताकि यह वापस उनके रास्ते पर जा सके!</div>
              <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 16px;">Loose Items को सफेद बिन में रखा जाता है और दिन में कई बार इनकी जाँच की जानी चाहिए।</div>

              <div style="font-weight: bold; color: #ccff00; margin-bottom: 8px;">केवल यही चीज़ें सफेद बिन में जाती हैं:</div>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; वेयरहाउस के आसपास या वैन में मिले आइटम जिनके साथ कोई पैकेज नहीं है &ndash; उन्हें बिल्कुल नया पैकेज और लेबल चाहिए</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; किसी पैकेज के अंदर के आइटम जहाँ लेबल मिसिंग है या स्कैन नहीं हो पा रहा &ndash; नया लेबल बनाने का एक तरीका</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; केवल वे लूज़ आइटम जिन्हें हम उनके पैकेज से मिलाने की कोशिश कर रहे हैं ताकि हम उन्हें बाहर भेज सकें!</div>
              </div>

              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 8px;">सफेद बिन में क्या नहीं जाता है:</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 12px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; खाली पैकेज</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; वे पैकेज जिन्हें ठीक करना आपको नहीं आता</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; वह काम जिसे आप छिपाना चाहते हैं ताकि Problem Solve &ldquo;साफ़ दिखे&rdquo;</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; पहले से डैमेज आउट किए जा चुके पैकेजों के बचे हुए आइटम</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Loose Items की जाँच करना (चरण-दर-चरण)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Problem Solve की मुख्य स्क्रीन पर, ऊपरी दाएँ कोने में सर्च बार के ठीक ऊपर Change दबाएं।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Loose Item - Change" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ड्रॉपडाउन मेनू में, Loose Item चुनें।</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_dropdown.jpg " alt="Loose Item - Dropdown" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_options.jpg" alt="Loose Item - Dropdown Choose Loose Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; आपको एक नया सर्च बार दिखाई देगा जो TBA से बदलकर ASIN हो गया है।</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; आइटम पर मौजूद UPC बारकोड या समान बारकोड स्कैन करें (कुछ पर कई होते हैं, लेकिन केवल एक ही काम करता है &ndash; मिलने तक अलग-अलग आज़माते रहें)।</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Continue दबाएं।</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; यह पूछेगा कि आइटम पहले स्कैन किया गया है या नहीं, और आपको &ldquo;Item leaking or damaged&rdquo; और &ldquo;Continue&rdquo; विकल्प मिलेंगे।
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* सामान्यतः, आप ऐसे उत्तर देते हैं जैसे कह रहे हों &ldquo;यह किसी अन्य शिफ्ट से पहले से बिन में था&rdquo; या &ldquo;यह कुछ नया है जो मुझे अभी मिला है&rdquo;, और जारी रखने से पहले आपको यह बताने का मौका मिलता है कि क्या आइटम क्षतिग्रस्त भी है।<br/><br/>* सुझाव: यदि कुछ मैच नहीं दे रहा है या कई एक जैसे आइटम हैं जिनके बारे में आपको संदेह है कि वे सभी पहले स्कैन नहीं हुए थे, तो उन्हें नए के रूप में डालना मददगार हो सकता है।</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_item.jpg" alt="Loose Item - First Screen" /></div>
              </div>

              <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">इसके बाद क्या होता है:</div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  यदि फ़िलहाल कोई मैच नहीं है, तो यह आइटम को Loose Item बिन में रखने के लिए कहेगा।
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_no_match.jpg" alt="Loose Item - No Match" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  यदि कोई मैच मिलता है, तो आपको Print Label स्क्रीन मिलेगी।
                  <div style="margin-top: 4px; color: #ffffff;">* लेबल प्रिंट करें और किसी अन्य रीपैक की तरह आइटम पैक करें।</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Loose Item - Print" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  यदि उस पैकेज में कई आइटम थे और बाकी पहले कभी स्कैन किए गए थे, तो आप उन्हें अब स्क्रीन पर पॉप अप होते देखेंगे।
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed rgba(204, 255, 0, 0.4); color: #ffffff; font-size: 0.85rem;">* आइटम खोजें और स्क्रीन पर उन पर क्लिक करें या आते ही उन्हें स्कैन करें, और अंत में निर्देशानुसार पुष्टि करें कि आपके पास सब कुछ है, फिर लेबल प्रिंट करें और सब कुछ पैक करें।<br/><br/>* कई बार, जब कुछ आइटम जिनके बारे में आप पक्का जानते हैं कि वे एक पैकेज में साथ थे मैच नहीं करते, तो इसका कारण यह होता है कि कुछ और अभी भी मिसिंग है या अभी तक स्कैन नहीं हुआ है।</div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  यदि आइटम की समय-सीमा समाप्त हो गई है या रद्द हो गया है, तो यह इसे RTFC के लिए पैक करने या Loose RTFC बॉक्स (फ़र्श पर RTFC Salvageable लेबल वाले) में ले जाने के लिए कहेगा।
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label_rtfc.jpg" alt="Loose Item - RTFC" /></div>
                </div>
                <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; color: #aaaaaa;">
                  यदि आइटम क्षतिग्रस्त है, तो आपके पास दो विकल्प हैं:
                  <div style="margin-top: 6px; padding-left: 8px; color: #ffffff;">
                    &ndash; प्रक्रिया को पूरा करें, और जब आप लेबल प्रिंट करें, तो उस लेबल को स्कैन करें और किसी अन्य की तरह पैकेज को डैमेज आउट करें।<br/>
                    &ndash; Loose Items स्क्रीन पर ही आइटम को क्षतिग्रस्त के रूप में मार्क करें।
                  </div>
                  <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.4); font-size: 0.85rem;">* यह क्षतिग्रस्त लूज़ आइटम कतार (queue) में जाएगा, लेकिन अब तक हमें बस इतना ही पता है।<br/><br/>* लीडरशिप इस बारे में बेहद अस्पष्ट रही है कि इसका क्या मतलब है या बाद में हमें इसके साथ क्या करना है, इसलिए पैकेज बनाकर फिर उसे डैमेज आउट करना ही उस आइटम के साथ क्या हुआ इसका हिसाब रखने का एकमात्र तरीका है जिसे हम निश्चित रूप से जानते हैं।</div>
                </div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">
                &#9888;&#65039; <strong>महत्वपूर्ण:</strong> यदि कोई मैच नहीं है, तो गीले/लीक हो रहे/गंदे आइटम को बिन में न डालें! नोट के साथ अलग रखें या फेंक दें।
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">&#128161; Loose Items: जानने योग्य कुछ बातें</summary>
            <div class="ps-body" style="display: flex; flex-direction: column; gap: 10px; font-size: 0.88rem; line-height: 1.4; color: #aaaaaa;">
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; मात्रा दर्ज करने का कोई तरीका नहीं है। सिस्टम को तब तक नहीं पता चलता कि आपके पास कितने हैं जब तक आप उन सभी को स्कैन न कर लें। यदि आपके पास कई एक जैसे आइटम हैं और आप केवल एक स्कैन करते हैं, तो आपको पैकेज के लिए मैच नहीं मिलेगा (क्योंकि यह मानता है कि जो वहाँ होना चाहिए उसका कुछ हिस्सा अभी भी मिसिंग है)।</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px solid rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; <strong style="color: #ff6b00;">Print Label स्क्रीन पर पहुँचने पर सावधान रहें</strong> &ndash; यदि आप लेबल प्रिंट किए बिना वह स्क्रीन खो देते हैं, तो आप मैच खो देते हैं, और दोबारा कोशिश करने पर आइटम सामने नहीं आएगा (सिस्टम की एक खामी जिसे उन्होंने कभी ठीक करने की ज़हमत नहीं उठाई)।</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; लूज़ आइटम अजीब होते हैं &ndash; यह किसी सीलबंद बॉक्स की एकमात्र चीज़ हो सकती है और अभी बस मैच नहीं कर रही है; या आपको अभी कुछ नहीं मिलता, लेकिन जब बाद में उन्हीं आइटम की जाँच की जाती है, तो वे सभी मैच कर जाते हैं। निराश न हों; उनमें से बहुत सारे चेक करना और मैच न मिलना सामान्य है, लेकिन जब भी हमारे पास समय हो कोशिश करते रहना सार्थक है।</div>
              <div style="background-color: #1e1e1e; padding: 10px; border-radius: 4px; border: 1px solid #333333;">&bull; सिस्टम में बहुत खामियाँ हैं। कभी-कभी आपको कई चीज़ों वाले पैकेज के केवल एक आइटम पर मैच और लेबल मिलता है, और उस समय आपको यह जानने का कोई तरीका नहीं होता। इसलिए आप उसे भेज देते हैं, और बाद में आपके पास एक मल्टी-आइटम मैच आता है जहाँ वह इस बात पर ज़ोर देता है कि वह आखिरी आइटम बिन में कहीं है, लेकिन आपको वह नहीं मिलता। ऐसे मामलों में, अपने विवेक का उपयोग करें। कम से कम बाकी आइटम ग्राहक तक पहुँचाने के लिए, आप यह पुष्टि करना चाह सकते हैं कि आपके पास सब कुछ है इस उम्मीद में कि दूसरा आइटम अलग से रास्ते में है। यदि नहीं है, तो ग्राहक कस्टमर सर्विस से बात कर सकता है। यह आदर्श से बहुत दूर है, लेकिन यह कम से कम उनके पैकेज का ज़्यादातर हिस्सा पहुँचाने या किसी समाधान से पहले कई दिन टाइमआउट होने का इंतज़ार करने के बीच का चुनाव है।</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; पहली बार जाँच किए जाने के बाद, आइटम बिना मैच के तीन दिन बाद समाप्त हो जाते हैं और RTFC बन जाते हैं। स्क्रीन आपको बताएगी कि क्या वह इसे लेबल के साथ पैक करके पैलेट पर स्टो करना चाहता है, या लूज़ RTFC के रूप में RTFC Salvageable में रखना चाहता है। यदि यह उससे अधिक समय से बिन में पड़ा है और अभी भी डेड (dead) के रूप में नहीं आता, तो संभवतः यह शुरुआत से ही किसी सक्रिय पैकेज का हिस्सा नहीं था (डैमेज-आउट पैकेज का बचाने योग्य आइटम आदि), या इसे बिना पहले चेक इन किए ही वहाँ फेंक दिया गया था।</div>
              <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 4px;">
                &bull; यदि आइटम में ASIN नहीं है या ASIN स्कैन नहीं हो पा रहा है, तो Amazon.com पर ऐसे जाएं जैसे आप खरीदारी कर रहे हों और आइटम खोजें &ndash; उसका विवरण और वर्णन खोलें (प्रत्येक अलग होता है) जब तक आपको विभिन्न नंबर न मिलें &ndash; उनमें से लगभग हमेशा एक ASIN होता है &ndash; आप उसे हाथ से सर्च बार में टाइप कर सकते हैं।
                <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff; font-size: 0.85rem;">o यदि आपको इससे पहले प्रयास में मैच नहीं मिलता है, तो उस ASIN को एक खाली लेबल पर लिखें और आइटम पर चिपका दें ताकि वह अगली बार के लिए तैयार रहे।</div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; सिस्टम हर चीज़ को लूज़ आइटम का लेबल देता है और उसे बिन में डालने को कहता है। यह मानता है कि जो कुछ भी आप स्कैन करते हैं वह नया है और पहले जो हुआ उससे अलग है। डेड और डिस्पोज़ किए गए पैकेज से बचाने योग्य आइटम स्कैन करने पर वही संदेश आएगा जो किसी अन्य रैंडम आइटम पर आता है जो अभी मैच नहीं कर रहा है। <strong style="color: #ffffff;">यह इस बात का प्रमाण नहीं है कि यह इस संदर्भ में LOOSE ITEM के रूप में गिना जाता है</strong>, और इसे बिन में छोड़ने से सबका समय बर्बाद होता है जब आप पहले से जानते हैं कि हम इसके पैकेज की तलाश नहीं कर रहे हैं। <strong style="color: #ccff00;">Loose RTFC और Loose Items एक ही चीज़ नहीं हैं, और हाँ, यह मायने रखता है।</strong></div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; क्षतिग्रस्त HAZMAT के लिए ASIN पाने हेतु भी Loose Item फ़ंक्शन का उपयोग किया जाता है जब उन्हें HAZMAT कार्ट के लिए बैग में रखा जाता है, यदि क्षति प्रक्रिया के दौरान वह स्क्रीन बहुत जल्दी बंद हो गई थी। उस स्थिति में, आप स्क्रीन में आगे नहीं बढ़ते (आप पैकेज बनाने की कोशिश नहीं कर रहे हैं); आप केवल नंबर देखने के लिए आइटम स्कैन करते हैं और फिर पीछे हट जाते हैं।</div>
              <div style="background-color: rgba(255, 107, 0, 0.1); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; Loose Item बिन छिपाने की जगह, कचरे के डिब्बे या मुफ्त सामान नहीं हैं। इनकी नियमित रूप से जाँच की जाती है, और पूरे Problem Solve में कैमरे लगे हैं। कृपया ग्राहकों के पैकेजों या अपने सहकर्मियों के समय के प्रति लापरवाह न बनें। यदि आपको पैकेज ठीक करना नहीं आता, याद नहीं कि कुछ कहाँ जाता है, या पीछे का काम पूरा करने का समय नहीं है, तो मदद मांगें या इसे वहीं छोड़ दें जहाँ अगला व्यक्ति इसे देख सके और उस पर काम कर सके। यदि अगले व्यक्ति को यह न पता हो कि यह क्या है तो एक नोट छोड़ दें; Problem Solve में यह सामान्य है। <strong style="color: #ffffff;">इसे छिपाने की कोशिश न करें! और नहीं, एक बार आइटम अपने पैकेज से बाहर आ जाए, तो वह लेने के लिए मुफ्त नहीं है।</strong></div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3D: SALVAGEABLE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. बचाने योग्य आइटम (Salvageable Items)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="font-weight: bold; color: #ffffff; margin-bottom: 4px;">जब किसी क्षतिग्रस्त आइटम वाले पैकेज में कुछ ऐसे आइटम भी हों जो ठीक हैं, तो उनका क्या होता है?</div>
          <div style="font-style: italic; color: #ff6b00; margin-bottom: 14px;">क्षति प्रक्रिया की अंतिम स्क्रीन आपको बताएंगी। ध्यान दें कि वह क्या माँग रही है।</div>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; color: #aaaaaa;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; कभी-कभी यह बचाने योग्य आइटम को रीपैक करने, नया लेबल प्रिंट करने और उन्हें भेजने के लिए कहता है, और फिर क्षतिग्रस्त आइटम का निपटान करने के लिए कहता है। लेबल वाला हिस्सा पूरा होने के बाद यह आपको दिखाएगा कि क्या पैक करना है, और फिर क्या और कैसे डिस्पोज़ करना है।</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; कभी-कभी यह इसके बजाय कुछ आइटम (या सब कुछ) पैक करने और RTFC के लिए लेबल प्रिंट करने के लिए कहता है, जिसके बाद डिस्पोज़ निर्देश आते हैं।</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; अधिकांश समय, यह क्षतिग्रस्त आइटम को Transfer Cart पर स्टेज करने के लिए कहता है, और यदि इसमें मल्टी-पैक, ड्रिंक्स का केस आदि शामिल है, तो लीडरशिप द्वारा काम पूरा करने पर बाकी सामान Donations या RTFC Salvageable में जाएगा।</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; यदि सिस्टम आपको Transfer Cart पर स्कैन करने के लिए कहे बिना ठीक आइटम को डिस्पोज़ करने के लिए कहता है, तो वे दान करने लायक अच्छी चीज़ें होने पर Donations में जा सकते हैं, या अन्यथा RTFC Salvageable में जा सकते हैं (ये दो स्टोएबल रिटर्न पैलेट के ठीक बाद, विविध आइटम से भरे खुले बॉक्स वाले दो पैलेट हैं)।</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; यदि आपके पास आइटम के लिए बिल्कुल कोई निर्देश नहीं है लेकिन आप जानते हैं कि वे अब डेड हो चुके पैकेज से आए थे, तो वे RTFC Salvageable में जाते हैं (निरीक्षण और पुनः बिक्री के लिए लूज़ रूप में FC वापस जाते हैं)।</div>
          </div>
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; color: #ffffff;">
            <strong>एक बात पक्की है:</strong> डैमेज-आउट पैकेज के बचाने योग्य आइटम Loose Items बिन में <span style="color: #ff6b00; font-weight: bold;">नहीं</span> जाते! आप पहले से जानते हैं कि वे किस पैकेज से आए थे, और वह पैकेज डेड और खत्म हो चुका है। Problem Solve में काम करने वाले अगले व्यक्ति को यह नहीं पता होगा और वह मैच के लिए उनकी जाँच करता रहेगा। <span style="color: #ccff00; font-weight: bold;">कृपया किसी का समय बर्बाद न करें या बिन को उन चीज़ों से न भरें जो वहाँ नहीं जाती हैं!</span>
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`,

ur: `
<div class="ps-wrap">
  <details class="ps-acc">
    <summary class="ps-sum">&#128230; فزیکل پیکج اور نقصان کی درجہ بندی (PHYSICAL PACKAGE &amp; DAMAGE TRIAGE)</summary>
    <div class="ps-body">

      <!-- 3A: EMPTY PACKAGE -->
      <details class="ps-sub" dir="rtl">
        <summary class="ps-sum">1. خالی پیکج (Empty Package)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.45; color: #cccccc;">
          <p style="margin: 0 0 10px 0; color: #ffffff;">
            یہ ایک تیز اور آسان حل ہے۔ خالی پیکج کو سنبھالنے کے دو طریقے ہیں، اس کے اسٹیٹس یا آپ پہلے سے کس Problem Solve اسکرین پر ہیں، اس پر منحصر ہے:
          </p>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
            <div style="padding-right: 10px; border-right: 2px solid #ccff00;">
              <strong>1.</strong>
              <ul style="margin: 4px 16px 0 0; padding: 0;">
                <li>&ldquo;Package Problem&rdquo; دبائیں</li>
                <li>&ldquo;Packaging/Items Damaged&rdquo; دبائیں</li>
                <li>&ldquo;Package Empty&rdquo; یا فہرست میں اس کا جو بھی موجودہ ورژن ہو، وہ دبائیں</li>
                <li>یہ اگلی اسکرین پر تصدیق مانگے گا، اگر آپ سے غلطی سے دب گیا ہو</li>
                <li>تصدیق کریں کہ آپ واقعی یہی کرنا چاہتے ہیں (نیلا بٹن)</li>
                <li>پیکج کو پھینک دیں &ndash; سب مکمل!</li>
              </ul>
            </div>
            <div style="padding-right: 10px; border-right: 2px solid #ccff00;">
              <strong>2.</strong>
              <ul style="margin: 4px 16px 0 0; padding: 0;">
                <li>Damage اسکرینز کے اندر، یہ پوچھتا ہے کہ آیا آئٹم غائب ہے/ہیں</li>
                <li>&ldquo;Yes, it&rsquo;s missing&rdquo; یا اس وقت جو بھی اس کا ورژن پیش کیا جا رہا ہو، وہ دبائیں</li>
                <li>یا اگر ایک سے زیادہ آئٹمز متوقع تھے، تو پوچھے جانے پر ہر آئٹم منتخب کریں اور تصدیق کریں کہ وہ سب غائب ہیں</li>
                <li>اسکرین کی ہدایات کے مطابق تصدیق کریں اور تلف کر دیں &ndash; ہو گیا!</li>
              </ul>
            </div>
            <div style="padding-right: 10px; border-right: 2px solid #ccff00;">
              <strong>3.</strong> یہ چیک کرنے کے لیے کہ پیکج کے اندر کیا تھا، &ldquo;Package Problem&rdquo; اور پھر &ldquo;Packaging/Items Damaged&rdquo; دبائیں اور یہ آپ کو اس TBA کے لیے آئٹمز کی فہرست دکھائے گا &ndash; اگر آپ کوئی بٹن دبائے بغیر اسکرین سے واپس آ جائیں تو کچھ نہیں ہوگا
            </div>
          </div>

          <div style="background: rgba(255, 107, 0, 0.10); border: 1px solid #ff6b00; padding: 10px 12px; border-radius: 6px; color: #e5e5e5;">
            <div style="font-weight: 700; color: #ff6b00; margin-bottom: 6px;">مشورے (Tips):</div>
            <p style="margin: 0 0 8px 0;">
              سسٹم بعض اوقات آپ کو عجیب کام کرنے کو کہتا ہے، جیسے کسی ایسی چیز کو پیک کر کے واپس بھیجنا جس کے خالی ہونے کی آپ نے ابھی تصدیق کی ہے۔ اپنی صوابدید استعمال کریں، لیکن عام طور پر وہی کریں جو وہ چاہتا ہے اور شکایات کو آگے جمع ہونے دیں اگر آپ کبھی چاہتے ہیں کہ وہ اپنا عجیب سسٹم ٹھیک کریں۔
            </p>
            <p style="margin: 0 0 8px 0;">
              بعض اوقات وہ اس پیغام پر عمل درآمد کرانے میں حد سے زیادہ سخت ہو جاتے ہیں جو پیکج پھینکنے سے پہلے کسٹمر کی معلومات پر لکیر پھیرنے (scribble out) کی ہدایت کرتا ہے۔ ایسا کرنا بری بات نہیں ہے، لیکن ہمارے پاس شاذ و نادر ہی وقت ہوتا ہے اور عام طور پر کسی کو پرواہ نہیں ہوتی۔ بس حال ہی میں وہ جو بھی کہہ رہے ہیں اس کے ساتھ چلیں، لیکن یہ عام طور پر اتنا سنجیدہ نہیں ہوتا۔
            </p>
            <p style="margin: 0 0 6px 0;">
              کم تجربہ کار Problem Solvers کی ایک عام عادت یہ ہے کہ وہ ہر خالی پیکج کو جنونی انداز میں جمع کر کے رکھتے ہیں، اور انہیں خالی کے طور پر پروسیس کرنے سے انکار کرتے ہیں۔ یہ جزوی طور پر اس لیے ہے کیونکہ وہ نہیں جانتے کہ یہ کیسے کرنا ہے، اور جزوی طور پر اس لیے کیونکہ انہیں یقین ہوتا ہے کہ آئٹمز مل جائیں گے اور اگر پیکج پھینک دیا گیا تو وہ انہیں واپس پیکج کے ساتھ نہیں جوڑ سکیں گے (کیونکہ وہ نہیں جانتے کہ Loose Items کیسے کرتے ہیں)۔
            </p>
            <ul style="margin: 0 16px 0 0; padding: 0;">
              <li style="margin-bottom: 4px;">یہ عام طور پر ضروری نہیں ہے جب تک کہ اندر کا آئٹم کوئی ایسی چیز نہ ہو جس کے بارے میں آپ جانتے ہوں کہ اس میں ASIN ہونے کا امکان کم ہے، یا آپ واقعی سمجھتے ہوں کہ آئٹم آس پاس کہیں ہے &ndash; لیکن فی الحال اسے خالی کے طور پر پروسیس کر ہی دیں۔ اگر آپ کو آئٹم مل جاتا ہے تو یہ آپ کو اسے واپس بھیجنے سے نہیں روکے گا۔</li>
              <li>خالی پیکج Loose Item کے ڈبوں میں نہیں جاتے، اور انہیں میزوں اور شیلفوں پر ادھر ادھر پڑا چھوڑنے سے الجھن اور دہرا عمل پیدا ہوتا ہے جب اگلا شخص آتا ہے اور اسے معلوم نہیں ہوتا کہ انہیں پہلے چیک کیا جا چکا ہے یا نہیں &ndash; بس انہیں &lsquo;Empty Package&rsquo; کریں اور پھینک دیں!</li>
            </ul>
          </div>
        </div>
      </details>

      <!-- 3B: DAMAGES & MANAGER APPROVAL -->
      <details class="ps-sub">
        <summary class="ps-sum">2. نقصانات اور منیجر کی منظوری (Damages &amp; Manager Approval)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">&#9889; فوری حوالہ: پیکج کو ڈیمیج آؤٹ کرنا</summary>
            <div class="ps-body" style="font-size: 0.88rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 10px;">پیکج اسکین کریں اور اسے کھولیں (OPEN IT)</div>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00;">1. Package Problem &rarr; Packaging/Items Damaged</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; font-weight: bold; color: #ccff00;">2. اس بات پر توجہ دیں کہ اسکرین آپ سے کیا پوچھ رہی ہے!</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">3. صرف ان آئٹمز پر کلک/اسکین کریں جو خراب ہیں &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; font-style: italic; color: #aaaaaa;">*اگر اگلی اسکرین مسنگ آئٹمز کے بارے میں پوچھتی ہے، تو اس کے مطابق کلک اور تصدیق کریں، یا اگر کچھ بھی مسنگ نہیں ہے تو نیچے اسکرول کریں اور Not Missing (گرے بٹن) دبائیں۔*</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">4. دوسری ڈیمیج اسکرین: خراب آئٹمز کو دوبارہ منتخب کریں &rarr; Done</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">5. آئٹم بہ آئٹم، نقصان کی وجہ/قسم منتخب کریں</div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00;">6. تصویر لیں (قبول ہونے تک دوبارہ ترتیب دینے، &ldquo;سین سیٹ کرنے&rdquo; اور دہرانے کی ضرورت پڑ سکتی ہے)</div>
                <div style="background-color: #141414; border: 1px solid #333333; border-radius: 4px; padding: 10px; margin-top: 4px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="font-weight: bold; color: #ccff00;">آپ کو ان میں سے کوئی ایک ملے گا:</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ccff00;"><span style="color: #ffffff; font-weight: bold;">Dispose</span> &ndash; (Transfer Cart پر اسکین کریں، لیبل پرنٹ کریں اور بچانے کے قابل آئٹمز یا RTFC کو ری پیک کریں، HAZMAT کو بیگ میں رکھیں اور لیبل لگائیں، کسی بھی گندے یا لیک ہونے والے سامان کو ٹھکانے لگائیں)</div>
                  <div style="font-weight: bold; color: #ffffff;">یا</div>
                  <div style="padding-left: 8px; border-left: 2px solid #ff6b00;"><span style="color: #ff6b00; font-weight: bold;">Manager Approval</span> &ndash; (نیلا Get Manager Approval بٹن دبائیں، گرے بٹن نہ دبائیں جو آپ کے ابھی کیے ہوئے تمام کام کو منسوخ کر دیتا ہے)</div>
                </div>
                <div style="padding-left: 10px; border-left: 2px solid #ccff00; color: #ccff00; font-weight: 500;">7. منیجر کو مطلع کریں &ndash; ان کی منظوری کے بعد Dispose، repack یا RTFC کے اختیارات کے لیے دوبارہ اسکین کریں</div>
              </div>

              <div class="ps-qr-card">
                <div style="font-size: 0.85rem; font-weight: bold; color: #ccff00; margin-bottom: 8px;">TRANSFER CART کے لیے اسکین کریں</div>
                <img src="https://res.cloudinary.com/melthesql/image/upload/v1796065162/aztec_23_transfer_cart_1.png" alt="TRANSFER_CART_1 QR Code" />
                <div style="font-family: monospace; font-size: 0.85rem; color: #ffffff; font-weight: bold;">TRANSFER_CART_1</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">خراب پیکجز: حقیقت (ری پیک بمقابلہ ڈیمیج آؤٹ)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4; color: #cccccc;">
              <div style="color: #ffffff; margin-bottom: 12px; font-weight: 500;">پیک ہونے سے لے کر ڈیلیوری تک کے سفر میں پیکجز کو بہت کچھ سہنا پڑتا ہے۔ ایک مثالی دنیا میں، وہ سب کسٹمرز کے دروازوں پر بالکل نئے اور بے داغ نظر آتے ہوئے پہنچتے۔ لیکن محدود وقت اور سامان کے ساتھ، ہم جو کر سکتے ہیں وہی کرتے ہیں۔</div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 14px;">
                <strong>ایک عام اصول کے طور پر، آپ کو ڈیمیج آؤٹ کرنے کے مقابلے میں کہیں زیادہ پیکجز کو ری پیک کرنا چاہیے۔</strong>
                <span style="color: #ccff00; font-weight: bold;">مشن یہ ہے کہ ہم جو کچھ بچا سکیں اسے بچائیں اور واپس راستے پر بھیجیں۔</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ff6b00;">پیکج پر کسی چیز کے گرنے کا یہ مطلب نہیں کہ اندر کا آئٹم تباہ ہو گیا ہے؛ اسے جاننے کا واحد طریقہ اسے کھول کر دیکھنا ہے۔ دوسری صورت میں اچھے باکس پر لگا دھبہ واٹر ٹیپ کے ٹکڑے سے ڈھکا جا سکتا ہے۔ باکس کے ادھر ادھر پھینکے جانے پر تھوڑی سی لیک ہونے والی بوتل لازماً ناقابلِ استعمال نہیں ہوتی۔ بارش سے تھوڑا سا نم ہونے والا باکس اگلی شفٹ تک خشک ہو جائے گا۔</div>
                <div style="background-color: #141414; padding: 12px; border-radius: 4px; border-left: 3px solid #ccff00;">لیک ہونے کے لیے بدنام آئٹمز (جیسے Swiffer پیڈز) بھی اگر اچھی طرح لپیٹے جائیں اور سوچ سمجھ کر پیک کیے جائیں تو کسٹمرز تک پہنچ سکتے ہیں۔ ایک بڑے آرڈر میں ایک آئٹم تباہ ہونے کا یہ مطلب نہیں کہ کسٹمر باقی سامان وقت پر پانے کا حقدار نہیں ہے۔ بہت سے بڑے باکسز جن کے لیے ہمارے پاس ری پلیسمنٹ نہیں ہے، انہیں واٹر ٹیپ اور پرانے باکسز کے ٹکڑوں سے مرمت کیا جا سکتا ہے۔</div>
                <div style="background-color: #1e1e1e; border: 1px dashed #333333; padding: 12px; border-radius: 4px;">&#9889; جب لیبل تباہ ہو جائے یا اسکین نہ ہو سکے، تو یہ ہمیشہ ناکامی نہیں ہوتی؛ اگر SPOO موجود ہو تو اسے اسکین کر سکتے ہیں، SAL (induct) لیبل سے TBA ہاتھ سے ٹائپ کر سکتے ہیں، یا خود آئٹمز پر Loose Item آزما سکتے ہیں۔</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">خراب پیکج کا طریقہ کار (مکمل واک تھرو اور ڈسپوزل)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 14px;">جب آپ کے پاس ناقابلِ بچاؤ خراب پیکج ہو، تو طریقہ یہ ہے:</div>
              <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 18px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Problem Solve میں پیکج اسکین کریں۔</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Package problem&rdquo; دبائیں۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_normal_three_options.jpg" alt="Damaged - Package Problem" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; &ldquo;Packaging/item damaged&rdquo; دبائیں۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_package_problem_options.jpg" alt="Damaged - Package Damaged" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; آپ کو پیکج کے مواد کی فہرست نظر آئے گی۔ صرف ان آئٹمز کو منتخب کریں جو لیک ہو رہے ہیں یا خراب ہیں اور Done دبائیں (یہاں باقی کسی آئٹم کو نہ چھیڑیں)۔
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* اگر ایک جیسے متعدد آئٹمز ہوں، تو کبھی کبھی وہ ہر ایک الگ الگ یا نمبر والی فہرست کے ساتھ دکھائی دیتے ہیں، اور آپ منتخب کر سکتے ہیں کہ بالکل کتنے خراب ہیں؛ کبھی کبھی وہ سب ایک ہی سیٹ کے طور پر دکھائی دیتے ہیں، اور ایک کو خراب کہنے کا بدقسمتی سے مطلب ہوگا ان سب کو ختم کرنا۔</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_first_page_item_selected.jpg" alt="Damaged - Select Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; اگلی اسکرین پوچھ سکتی ہے کہ آیا کوئی آئٹم مسنگ ہے (اسی لیے بغیر سوچے سمجھے کلک کرنے کے بجائے اس بات پر توجہ دینا ضروری ہے کہ وہ کیا پوچھ رہی ہے)۔
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">&ndash; اگر کچھ بھی مسنگ نہیں ہے، تو کچھ منتخب نہ کریں۔ بس &ldquo;not missing&rdquo; آپشن (گرے بٹن) دبائیں۔</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">&ndash; اگر کچھ مسنگ ہے، تو یہاں منتخب کریں اور نیلے بٹن سے تصدیق کریں (یہ غالباً آپ سے کہے گا کہ مسنگ حصوں کے ظاہر ہونے کے انتظار میں پورا پیکج Loose Items میں رکھ دیں، جو اگر کچھ لیک ہو رہا ہے تو آپ نہیں کرنا چاہیں گے، اس لیے یہاں اپنی سمجھ بوجھ استعمال کریں؛ آپ کہہ سکتے ہیں کہ کچھ مسنگ نہیں ہے اور ڈیمیج کا عمل مکمل کریں، پھر بعد میں کسی آئٹم کو مسنگ کہنے کے لیے اسے دوبارہ اسکین کریں)۔</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; اب یہ دوبارہ پوچھے گا کہ کون سے آئٹمز لیک ہو رہے ہیں یا خراب ہیں۔ خراب آئٹمز کو دوبارہ منتخب کریں اور Done دبائیں۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damaged_next_page.jpg" alt="Damaged - Second Screen" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; آپ کے منتخب کردہ ہر آئٹم کے لیے، آپ کو اختیارات کی فہرست دکھانے والی اسکرین ملے گی۔ توجہ دیں کہ وہ کون سا آئٹم ہے، نقصان کی قسم منتخب کریں، اور اگلے پر جائیں۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_damage_type_select.jpg" alt="Damaged - Damage Type" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; آپ کے ڈیوائس کا کیمرہ کھلے گا، اور آپ کو خراب آئٹم/آئٹمز کی تصویر لینی ہوگی۔
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* سسٹم بند باکس کی تصویر قبول نہیں کرے گا۔ آپ کو اسے کھولنا ہوگا اور خراب آئٹم/آئٹمز کا ثبوت دکھانا ہوگا۔</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* یہ تصویر میں لیبلز کی موجودگی، سائے یا خراب روشنی، اور ان رپورٹ شدہ لیک آئٹمز کے حوالے سے بہت سخت ہے جن کے گرد واضح پانی/مائع یا گیلی پیکیجنگ نظر نہ آئے۔ AI کو مطمئن کرنے کے لیے آپ کو &ldquo;سین سیٹ کرنا&rdquo; ہوگا۔</div>
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* تصویر کئی بار دوبارہ لینا، یا ڈیمیج کے عمل سے باہر نکالے جانا اور بار بار کریش ہونے کی وجہ سے دوبارہ کرنا عام بات ہے۔ اس سسٹم کے پیچھے موجود AI ایک بڑی گڑبڑ ہے اور آدھے وقت وہ پہچان ہی نہیں پاتا کہ آپ اسے کیا دکھانے کی کوشش کر رہے ہیں (دلچسپ بات: اس AI کا اصل نام Rekognition ہے &#129322;)۔ کوشش کرتے رہیں۔ آخر کار یہ کام کر جائے گا۔</div>
                </div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; جب مایوس کن فوٹو شوٹ مکمل ہو جائے، تو دو میں سے ایک بات ہوگی:
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ccff00; color: #aaaaaa; font-size: 0.85rem;">* آپ کو Dispose اسکرین ملے گی (اور اگر اندر بچانے کے قابل آئٹمز تھے تو غالباً Repack بھی)۔ سسٹم نے تصویر قبول کر لی ہے، اور پیکج خراب کے طور پر کامیابی سے پراسیس ہو گیا ہے۔</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Damaged Success - Repack" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose.jpg" alt="Damaged - Dispose" /></div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_dispose_success.jpg " alt="Damaged Success - Transfer Cart" /></div>
                  <div style="margin-top: 10px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">
- یا پھر&hellip; یہ Manager Approval میں چلا جائے گا، یہ دعویٰ کرتے ہوئے کہ آئٹمز خراب نظر نہیں آتے۔
                    <div style="margin-top: 6px; padding-left: 10px; display: flex; flex-direction: column; gap: 6px; color: #ffffff;">
                      <div>&#9888;&#65039; <span style="color: #ff6b00; font-weight: bold;">یہاں انتہائی اہم بات:</span> &ldquo;Get Manager Approval&rdquo; لکھا ہوا نیلا بٹن دبائیں۔ گرے بٹن نہ دبائیں (اس سے پورا عمل منسوخ ہو جاتا ہے اور پیکج دوبارہ ایک فعال پیکج بن جاتا ہے جیسے اسے کوئی نقصان ہی نہ پہنچا ہو)۔</div>
                      <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_manager_approval.jpg" alt="Damaged - Manager Approval" /></div>
                      <div>&#128225; ریڈیو پر منیجر کو بتائیں کہ ایک پیکج Manager Approval میں ہے، اور پیکج کو فی الحال ایک طرف رکھ دیں یا Manager Approval ریک پر رکھیں۔ منظور ہونے پر وہ آپ کو مطلع کر دیں گے۔</div>
                      <div>&#9989; منظوری کے بعد، پیکج کو آخری بار اسکین کریں۔ اب آپ کو Dispose اسکرین ملے گی (اور اگر اندر دیگر آئٹمز تھے تو Repack بھی)۔</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style="font-size: 1.02rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">ڈسپوزل کی ہدایات (Disposal Instructions):</div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ff6b00;">&#9888;&#65039; <strong style="color: #ffffff;">HAZMATS:</strong> انہیں HAZMAT بیگ میں انفرادی طور پر سیل کر کے آئٹم کے ASIN کے ساتھ لیبل کرنا ضروری ہے &ndash; یہ Problem Solve کے پیچھے موجود HAZMAT کارٹ پر جاتے ہیں۔ (اگر ڈیمیج کے عمل کے دوران وہ اسکرین بہت جلدی بند ہو گئی تھی اور آپ نے ASIN نہیں لکھا تھا، تو ASIN حاصل کرنے کے لیے Loose Item استعمال کریں، لیکن Loose Item اسکرینز میں آگے نہ بڑھیں۔ بس واپس آ جائیں)۔</div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border-left: 3px solid #ccff00;">&#128465;&#65039; <strong style="color: #ffffff;">عام نقصانات:</strong> یا تو بیگ میں رکھ کر ASIN لیبل لگائیں اور Transfer Cart پر رکھیں (جب QR کوڈ اسکین کرنے کا کہے)، یا اگر صرف ڈسپوز کرنے کا کہے تو کچرے میں ڈال دیں۔</div>
                <div style="background-color: rgba(255, 107, 0, 0.04); padding: 10px; border-radius: 4px; font-size: 0.85rem; line-height: 1.4; color: #aaaaaa; border: 1px dashed #ff6b00;">&#9763;&#65039; <strong style="color: #ff6b00;">لیک ہونے والے اور انتہائی گندے آئٹمز:</strong> کوئی بھی چیز جو HAZMAT نہ ہو اور لیک ہو رہی ہو یا حد سے زیادہ گندی ہو، وہ کچرے میں جاتی ہے، چاہے آپ نے اسے Transfer Cart پر اسکین ہی کیوں نہ کیا ہو۔</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Manager Approval: وضاحت، قواعد اور ریک چیک</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Manager Approval اس لیے بنایا گیا ہے کہ قیادت کو اس بات کی نگرانی حاصل رہے کہ کیا ڈیمیج آؤٹ کیا جا رہا ہے یا FC واپس بھیجا جا رہا ہے، اور جہاں AI کافی نہ ہو وہاں انسانی تصدیق فراہم کی جائے۔ لیکن عام تاثر کے برعکس، کسی پیکج کو اس علاقے میں رکھ دینے سے وہ جادوئی طور پر ڈیمیج یا RTFC کے طور پر مارک نہیں ہو جاتا؛ آپ کو پہلے پیکج اسکین کرنا ہوگا اور وہ معلومات سسٹم میں درج کرنے کے مراحل پر عمل کرنا ہوگا، ورنہ آپ صرف ریک پر غیر پراسیس شدہ پیکجز کا ڈھیر لگا رہے ہیں اور اگلے شخص کے لیے مسئلہ چھوڑ رہے ہیں۔
              </div>
              <div style="background-color: #141414; padding: 12px; border-radius: 6px; border: 1px solid #333333; margin-bottom: 12px;">
                <div style="color: #aaaaaa;">&ndash; ڈیمیج کے طور پر صحیح طریقے سے پراسیس شدہ اور Manager Approval کے منتظر پیکج اسکین کرنے پر فوراً واضح ہو جاتا ہے۔ اسکرین تمام اختیارات کو فوراً لاک کر دیتی ہے، اور سرخ بینر دکھاتا ہے کہ پیکج Manager Approval کے انتظار میں ہے۔</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* اگر آپ کو اس ریک پر ایسے پیکجز ملیں جنہیں آپ عام طور پر اسکین اور پراسیس کر سکتے ہیں، تو وہ پراسیس نہیں کیے گئے ہیں۔</div>
                <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #ffffff; font-size: 0.85rem;">* MISSING PACKAGES بننے سے پہلے انہیں واپس فعال کام کے علاقے میں لے جائیں۔</div>
              </div>
              <div style="margin-bottom: 12px; color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">
                &ndash; Problem Solve کی مرکزی اسکرین پر ایک Manager Approval ویو ہوتا ہے جسے آپ یہ تصدیق کرنے کے لیے پھیلا سکتے ہیں کہ ریک پر انتظار کرنے والا سامان منطقی ہے یا کسی خاص پیکج کی تصدیق کے لیے۔ یہ فی الحال منظوری کے منتظر، حال ہی میں منظور شدہ پیکجز وغیرہ کی ریئل ٹائم گنتی اور TBA فہرست دکھاتا ہے۔
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border-left: 4px solid #ff6b00; padding: 12px; border-radius: 4px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* لاپروا یا چالاک لوگوں کے لیے یہ بہت عام ہے کہ وہ اس علاقے کو کسی بھی گیلے پیکج جسے انہیں لگا کہ چھونا نہیں چاہیے، کسی بھاری یا بڑے آئٹم جس سے وہ الجھنا نہیں چاہتے، اور ان چیزوں جنہیں وہ ٹھیک کرنا نہیں جانتے (Delivered but Found at Station، Purgatory وغیرہ) کے لیے ڈمپنگ گراؤنڈ اور چھپانے کی جگہ کے طور پر استعمال کریں، جس سے وہ دیگر لیک چیزوں سے خراب ہوتے ہیں، HAZMAT کیمیکلز کے ملنے کا خطرہ پیدا ہوتا ہے، اور بے ترتیبی، ٹوٹے شیشے اور مائع پھیلنے سے حفاظتی خطرہ بنتا ہے، جبکہ طویل عرصے تک چیک نہ ہونے کے باعث وہ مسنگ پیکجز بن جاتے ہیں۔</div>
                <div style="margin-top: 8px; padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 6px;">* Manager Approval کے علاقے میں سڑنے کے لیے چھوڑی گئی چیزوں کو سنبھالنے کے لیے کوئی &ldquo;دوسرا شخص&rdquo; یا پراسرار دوسری ٹیم نہیں آتی۔ جو بھی آپ سے یہ کہتا ہے وہ جھوٹ بول رہا ہے۔ یہ Problem Solve کا حصہ ہے اور اس کی جانچ پڑتال اور دیکھ بھال کرنا Problem Solve کا کام ہے۔</div>
                <div style="padding-left: 10px; border-left: 1px solid rgba(255, 107, 0, 0.3); color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">* جب سب کچھ &ldquo;غائب&rdquo; ہو جاتا ہے تو درحقیقت یہ ہوتا ہے کہ ایک زیادہ تجربہ کار Problem Solver کو بالآخر اس سب کا جائزہ لینے کا وقت مل گیا:</div>
                <div style="padding-left: 16px; color: #aaaaaa; font-size: 0.85rem; display: flex; flex-direction: column; gap: 4px;">
                  <div>&bull; زیادہ تر سامان غالباً ری پیک ہو کر نکل گیا، کیونکہ وہ خراب تھا ہی نہیں (بیرونی باکس گیلا تھا لیکن اندر کا سامان ٹھیک تھا؛ بڑا تھا لیکن بس تھوڑی سی ٹیپ کی ضرورت تھی؛ نقصان کے بجائے ایک عام غلطی تھی اور بس ریسیو کرنے کی ضرورت تھی؛ اور ایسی کئی دیگر چڑچڑا دینے والی باتیں جنہوں نے واضح طور پر کسی کو وہاں پھینکنے اور کسٹمر کو بغیر اطلاع یا حل کے انتظار میں چھوڑنے پر مجبور کیا)۔</div>
                  <div>&bull; باقی سامان بالآخر خراب کے طور پر پراسیس ہوا، ضرورت کے مطابق منظور ہوا، اور اسی حساب سے ڈسپوز کیا گیا۔</div>
                  <div>&bull; ریک پر بغیر کسی اطلاع کے چھوڑے گئے کوئی بھی لوز آئٹمز یا HAZMAT، جہاں انہیں جانا چاہیے تھا وہاں جانے کے بجائے (ایک بار پھر)، دستیاب معلومات کے ساتھ کسی کے بہترین اندازے کے مطابق چیک آؤٹ کیے گئے اور مناسب جگہ پر منتقل کیے گئے۔</div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; padding: 12px; border-radius: 6px; margin-bottom: 12px; color: #aaaaaa;">
                <div style="margin-bottom: 8px;">* یہ بھی عام ہے کہ لوگ Manager Approval اسکرین تک پہنچ کر گرے بٹن دبا دیں، جس سے پورا عمل منسوخ ہو جاتا ہے۔ کافی عجیب و غریب شیخی بگھارنے کی بنیاد پر، اس کی دو بنیادی وجوہات ہیں:</div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">
1. تاکہ انہیں کبھی کسی ایسی چیز کو ڈیمیج آؤٹ کرنے کا جوابدہ نہ ٹھہرایا جائے جس پر انتظامیہ سوال اٹھا سکتی ہے، کیونکہ وہ انتظامیہ کی نظروں میں اچھے بنے رہنا چاہتے ہیں یا وضاحت دینے سے ڈرتے ہیں۔
                  <div style="margin-top: 4px; color: #aaaaaa; padding-left: 10px;">&bull; یا وہ واقعی نہیں بتا پاتے کہ کوئی چیز خراب ہے یا نہیں؛ کم از کم ان کا یہی دعویٰ ہوتا ہے۔ اس لیے Manager Approval کا پرامپٹ انہیں ڈراتا ہے۔</div>
                </div>
                <div style="padding-left: 10px; color: #ffffff; font-size: 0.85rem; margin-bottom: 8px;">2. تاکہ منیجر یا شفٹ اسکور کارڈ میں حقیقت میں سامنے آنے والے خراب پیکجز کے مقابلے میں کم تعداد دکھائی دے (لوگ اکثر اس پر بہت فخر کرتے ہیں، گویا یہ کوئی زبردست ہیک ہو)۔</div>
                <div style="padding-left: 10px; border-left: 2px solid #ff6b00; color: #ff6b00; font-size: 0.85rem; font-weight: bold;">&bull; ذہن میں رکھیں کہ عمل منسوخ کرنے کے بعد بھی، سسٹم میں آپ کے لاگ ان کے اس پیکج کو اسکین کرنے اور آپ کے کیے جانے والے کام کا ریکارڈ موجود رہتا ہے۔ منیجر چاہے تو بہت آسانی سے جان سکتا ہے کہ وہ کون تھا۔</div>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="color: #aaaaaa; padding-left: 12px; border-left: 2px solid #ccff00;">* جان بوجھ کر میٹرکس میں ہیرا پھیری کرنا ایسی چیز نہیں ہے جس سے آپ آڈٹ کے وقت اپنا لاگ ان منسلک کرنا چاہیں، اس لیے اگر آپ کو کام یا کسٹمرز کی پروا نہیں ہے، تو کم از کم نقصانات چھپاتے ہوئے پکڑے جانے کے نتائج پر غور کریں۔ اس سے کوئی فرق نہیں پڑتا کہ کون آپ کو بتاتا ہے کہ اس سے کسی کا نقصان نہیں ہو رہا، یا کسی اور پر الزام آ جائے گا اس لیے ٹھیک ہے، یا یہی کرنے کا درست طریقہ ہے اور Problem Solve کے پرانے لوگ بس برے ہیں۔ یہ اہم ہے اور یہ کرنے کا صحیح طریقہ نہیں ہے۔</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">* ہر چیز کا سسٹم میں حساب ہونا چاہیے۔ ہر پیکج کے ساتھ جو کچھ ہو رہا ہے اسے اتنی ہی درستگی سے لاگ کیا جانا چاہیے جتنی ہمیں اجازت ملتی ہے، تاکہ مسائل ٹریک ہو سکیں، کسٹمر کی طرف صحیح کام ہو، اور آپ کے اقدامات ہمیشہ اعتماد کے ساتھ قابلِ وضاحت ہوں کیونکہ آپ یقینی بنا رہے ہیں کہ آپ اسے قاعدے کے مطابق، اچھی نیت اور درست ترجیحات کے ساتھ کر رہے ہیں۔ ویئر ہاؤس کا یہ وہ واحد حصہ ہے جہاں آپ کو کچھ خودمختاری ملتی ہے۔ اس کا اچھا استعمال کریں۔</div>
                <div style="color: #ffffff; font-weight: 500; padding-left: 12px; border-left: 2px solid #ccff00;">
- جب خراب پیکج پراسیس نہ ہو، یا اس وجہ سے تاخیر ہو کہ کسی کو معلوم ہی نہیں تھا کہ وہ مکمل نہیں ہوا، تو کسٹمر کا اکاؤنٹ دنوں یا ہفتوں تک ایک لوپ میں پھنسا رہتا ہے، یہ اصرار کرتے ہوئے کہ وہ ابھی بھی راستے میں ہے۔ ڈیلیوری کی تاریخ بدلتی رہتی ہے، لیکن پیکج نہیں آتا، اور وہ انہیں منسوخ نہیں کرنے دیتا، ری فنڈ نہیں دیتا، ری پلیسمنٹ نہیں بھیجتا، اور یہ نہیں بتاتا کہ کیا چل رہا ہے۔
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/amz_account_lost_pkg_loop.jpg " alt="Damaged - Customer Loop" /></div>
                </div>
              </div>
              <div style="background-color: #141414; border: 1px solid #333333; border-radius: 6px; padding: 12px;">
                <div style="font-size: 1rem; font-weight: bold; color: #ccff00; margin-bottom: 6px;">کیا آپ کو ہر بار MANAGER APPROVAL ریک سے گزرنے کی ضرورت ہے؟</div>
                <div style="font-size: 0.9rem; font-weight: bold; color: #ff6b00; margin-bottom: 6px;">ضروری نہیں۔ موجودہ ری پیک اور RTFC ہر چیز سے پہلے ترجیح ہیں۔</div>
                <div style="font-size: 0.85rem; color: #aaaaaa; margin-bottom: 10px;">لیکن پہلے سے منظور شدہ کسی بھی پیکج میں لیک ہوتا ہوا HAZMAT ہو سکتا ہے جسے ضرورت سے زیادہ دیر باہر نہیں رہنا چاہیے، یا بچانے کے قابل آئٹمز ہو سکتے ہیں جنہیں ASAP ری پیک کرنے کی ضرورت ہے، اس لیے عادت کے طور پر ایک سرسری نظر ڈالنا مفید ہے (اس سے پہلے کہ کوئی چیز غلط جگہ جائے، کھو جائے، یا خطرناک ہو جائے، اور بس رفتار برقرار رکھنے اور اگلی چیزوں کے لیے جگہ بنانے کے لیے)۔</div>
                <div style="font-size: 0.85rem; font-weight: bold; color: #ffffff; margin-bottom: 8px;">آپ ایک سرسری نظر سے بھی بتا سکتے ہیں کہ آیا Manager Approval میں واقعی کچھ گڑبڑ ہے اور ممکن ہونے پر اسے نمٹانے کا ہدف رکھیں، یا بیک اپ طلب کریں اب جب کہ آپ نے پچھلے شخص/شفٹ کے چھپائے ہوئے اور غیر پراسیس شدہ نقصانات دریافت کر لیے ہیں:</div>
                <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem; color: #aaaaaa;">
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; اگر فی الحال منظوری کے منتظر تعداد ریک پر رکھے پیکجز کی تعداد کے مطابق منطقی نہیں لگتی، تو یہ آپ کا پہلا اشارہ ہے کہ آپ کو آج ان سب کو چیک کرنا ہے۔</div>
                  <div style="background: #1c1c1c; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; اگر آپ مہر بند (sealed) پیکجز دیکھیں، تو یہ آپ کا دوسرا واضح اشارہ ہے۔ وہ ڈیمیج آؤٹ نہیں ہو سکتے تھے، کیونکہ یہ ممکن ہی نہیں کہ وہ شخص تصویر والے حصے سے آگے بڑھ پایا ہو، کجا یہ کہ Manager Approval کی تصدیق کے لیے آخر تک پہنچے۔</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; اگر Manager Approval ریک پر Done کارٹ کے مقابلے میں زیادہ پیکجز ہیں، اور/یا وہ ریک پر صاف ستھرے رکھے جانے کے بجائے فرش پر بیگز میں ڈھیر ہو رہے ہیں (گویا کسی نے سیدھا کارٹ سے کھینچ کر الٹ دیا ہو، پراسیس کرتے وقت ایک ایک کر کے نہ لایا ہو)، تو یہ ایک اور کھلا ثبوت ہے کہ وہ ڈیمیج آؤٹ نہیں ہوئے ہیں اور وہاں موجود شخص کام نہیں کر رہا۔</div>
                  <div style="background: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; اگر وہ عجیب جگہوں پر ہیں، جیسے ریک کے اوپر بھونڈے انداز میں، خالی بیگز کے نیچے دبے ہوئے، یا علاقے کے پیچھے چھپائے گئے، تو یہ اس بات کا ایک اور واضح ثبوت ہے کہ وہ ڈیمیج آؤٹ ہو کر منظوری کے منتظر نہیں ہیں؛ وہ بس نظروں سے چھپائے گئے ہیں تاکہ کسی کی شفٹ ختم ہونے تک وہ دعویٰ کر سکیں کہ انہوں نے وہاں سب کچھ &ldquo;ختم&rdquo; کر دیا، اور اگلے شخص کے Problem Solve کو اچھی طرح دیکھنے سے پہلے نکل جائیں۔</div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3C: LOOSE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">3. لوز آئٹمز (Loose Items)</summary>
        <div class="ps-body">

          <details class="ps-sub">
            <summary class="ps-sum">Loose Items کی وضاحت (سفید بِنز میں کیا جاتا ہے)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="font-weight: bold; color: #ffffff; margin-bottom: 6px;">جب آپ کے پاس آئٹم ہے، لیکن پیکج یا لیبل مسنگ ہے۔</div>
              <div style="color: #aaaaaa; margin-bottom: 12px;">یہ کسی کا پیکج ہے، کسی بھی دوسرے کی طرح، اور ہمیں یہ معلوم کرنا ہوگا کہ یہ کون سا ہے اور اسے ری پیک کرنا ہوگا تاکہ یہ واپس ان کے راستے پر جا سکے!</div>
              <div style="background-color: rgba(204, 255, 0, 0.1); border: 1px solid #ccff00; padding: 10px; border-radius: 4px; color: #ffffff; margin-bottom: 16px;">Loose Items کو سفید بِنز میں رکھا جاتا ہے اور دن میں کئی بار انہیں چیک کیا جانا چاہیے۔</div>

              <div style="font-weight: bold; color: #ccff00; margin-bottom: 8px;">صرف یہی چیزیں سفید بِنز میں جاتی ہیں:</div>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ویئر ہاؤس کے ارد گرد یا وینز میں ملنے والے آئٹمز جن کے ساتھ کوئی پیکج نہیں ہے &ndash; انہیں بالکل نیا پیکج اور لیبل چاہیے</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; کسی پیکج کے اندر موجود آئٹمز جہاں لیبل مسنگ ہے یا اسکین نہیں ہو پا رہا &ndash; نیا لیبل بنانے کا ایک طریقہ</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; صرف وہ لوز آئٹمز جنہیں ہم ان کے پیکج سے ملانے کی کوشش کر رہے ہیں تاکہ ہم انہیں باہر بھیج سکیں!</div>
              </div>

              <div style="font-weight: bold; color: #ff6b00; margin-bottom: 8px;">سفید بِنز میں کیا نہیں جاتا:</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px dashed rgba(255, 107, 0, 0.3); padding: 12px; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; color: #aaaaaa;">
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; خالی پیکجز</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; وہ پیکجز جنہیں ٹھیک کرنا آپ کو نہیں آتا</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; وہ کام جسے آپ چھپانا چاہتے ہیں تاکہ Problem Solve &ldquo;صاف نظر آئے&rdquo;</div>
                <div style="padding-left: 12px; border-left: 2px solid #ff6b00;">&bull; پہلے سے ڈیمیج آؤٹ کیے جا چکے پیکجز کے بچے ہوئے آئٹمز</div>
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">Loose Items چیک کرنا (مرحلہ وار)</summary>
            <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px;">
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Problem Solve کی مرکزی اسکرین پر، اوپری دائیں جانب سرچ بار کے بالکل اوپر Change دبائیں۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_overview.jpg" alt="Loose Item - Change" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; ڈراپ ڈاؤن مینو میں، Loose Item منتخب کریں۔</div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_dropdown.jpg " alt="Loose Item - Dropdown" /></div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_entity_options.jpg" alt="Loose Item - Dropdown Choose Loose Items" /></div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; آپ کو ایک نیا سرچ بار نظر آئے گا جو TBA سے بدل کر ASIN ہو گیا ہے۔</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; آئٹم پر موجود UPC بارکوڈ یا ملتا جلتا بارکوڈ اسکین کریں (کچھ پر متعدد ہوتے ہیں، لیکن صرف ایک ہی کام کرتا ہے &ndash; ملنے تک مختلف کوڈز آزماتے رہیں)۔</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; Continue دبائیں۔</div>
                <div style="padding-left: 12px; border-left: 2px solid #ccff00;">
                  &bull; یہ پوچھے گا کہ آیا آئٹم پہلے اسکین کیا گیا ہے یا نہیں، اور آپ کو &ldquo;Item leaking or damaged&rdquo; اور &ldquo;Continue&rdquo; کے اختیارات ملیں گے۔
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed #ff6b00; color: #aaaaaa; font-size: 0.85rem;">* عام طور پر، آپ ایسے جواب دیتے ہیں جیسے کہہ رہے ہوں &ldquo;یہ کسی دوسری شفٹ سے پہلے سے بِنز میں تھا&rdquo; یا &ldquo;یہ کوئی نئی چیز ہے جو مجھے ابھی ملی ہے&rdquo;، اور جاری رکھنے سے پہلے آپ کو یہ بتانے کا موقع ملتا ہے کہ آیا آئٹم خراب بھی ہے۔<br/><br/>* ٹپ: اگر کوئی چیز میچ نہیں دے رہی یا ایک جیسے متعدد آئٹمز ہیں جن کے بارے میں آپ کو شبہ ہے کہ وہ سب پہلے اسکین نہیں ہوئے تھے، تو انہیں نئے کے طور پر داخل کرنا مددگار ہو سکتا ہے۔</div>
                </div>
                <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_item.jpg" alt="Loose Item - First Screen" /></div>
              </div>

              <div style="font-size: 1rem; font-weight: bold; color: #ff6b00; margin-bottom: 10px; border-bottom: 1px solid #333333; padding-bottom: 4px;">اس کے بعد کیا ہوتا ہے:</div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px;">
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  اگر فی الحال کوئی میچ نہیں ہے، تو یہ آئٹم کو Loose Item بِنز میں رکھنے کا کہے گا۔
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_loose_no_match.jpg" alt="Loose Item - No Match" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  اگر کوئی میچ مل جائے، تو آپ کو Print Label اسکرین ملے گی۔
                  <div style="margin-top: 4px; color: #ffffff;">* لیبل پرنٹ کریں اور کسی بھی دوسرے ری پیک کی طرح آئٹم پیک کریں۔</div>
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label.jpg" alt="Loose Item - Print" /></div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00; color: #aaaaaa;">
                  اگر اس پیکج میں متعدد آئٹمز تھے اور باقی پہلے کبھی اسکین کیے گئے تھے، تو آپ انہیں اب اسکرین پر ظاہر ہوتے دیکھیں گے۔
                  <div style="margin-top: 6px; padding-left: 10px; border-left: 1px dashed rgba(204, 255, 0, 0.4); color: #ffffff; font-size: 0.85rem;">* آئٹمز تلاش کریں اور اسکرین پر ان پر کلک کریں یا آتے ہی انہیں اسکین کریں، اور آخر میں ہدایت کے مطابق تصدیق کریں کہ آپ کے پاس سب کچھ ہے، پھر لیبل پرنٹ کریں اور سب کچھ پیک کریں۔<br/><br/>* اکثر، جب چند ایسے آئٹمز جن کے بارے میں آپ کو یقین ہو کہ وہ ایک پیکج میں ساتھ تھے میچ نہیں کرتے، تو اس کی وجہ یہ ہوتی ہے کہ کوئی اور چیز ابھی تک مسنگ ہے یا ابھی تک اسکین نہیں ہوئی۔</div>
                </div>
                <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00; color: #aaaaaa;">
                  اگر آئٹم کی میعاد ختم ہو چکی ہے یا منسوخ ہو گیا ہے، تو یہ اسے RTFC کے لیے پیک کرنے یا Loose RTFC باکسز (فرش پر RTFC Salvageable لیبل والے) میں لے جانے کا کہے گا۔
                  <div class="ps-img-box"><img src="https://res.cloudinary.com/melthesql/image/upload/ps_screen_print_label_rtfc.jpg" alt="Loose Item - RTFC" /></div>
                </div>
                <div style="background-color: #1e1e1e; border: 1px solid #333333; padding: 10px; border-radius: 4px; color: #aaaaaa;">
                  اگر آئٹم خراب ہے، تو آپ کے پاس دو اختیارات ہیں:
                  <div style="margin-top: 6px; padding-left: 8px; color: #ffffff;">
                    &ndash; عمل کو آخر تک لے جائیں، اور جب آپ لیبل پرنٹ کریں، تو اس لیبل کو اسکین کریں اور کسی بھی دوسرے کی طرح پیکج کو ڈیمیج آؤٹ کریں۔<br/>
                    &ndash; Loose Items اسکرینز پر ہی آئٹم کو خراب کے طور پر مارک کریں۔
                  </div>
                  <div style="margin-top: 8px; padding-left: 10px; border-left: 1px dashed rgba(255, 107, 0, 0.4); font-size: 0.85rem;">* یہ خراب لوز آئٹمز کی قطار (queue) میں جائے گا، لیکن اب تک ہمیں بس اتنا ہی معلوم ہے۔<br/><br/>* قیادت اس حوالے سے انتہائی غیر واضح رہی ہے کہ اس کا کیا مطلب ہے یا بعد میں ہمیں اس کے ساتھ کیا کرنا ہے، اس لیے پیکج بنا کر پھر اسے ڈیمیج آؤٹ کرنا ہی اس آئٹم کے ساتھ جو کچھ ہوا اس کا حساب رکھنے کا واحد طریقہ ہے جس کا ہمیں یقین ہے۔</div>
                </div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">
                &#9888;&#65039; <strong>اہم:</strong> اگر کوئی میچ نہ ہو، تو گیلے/لیک ہونے والے/گندے آئٹمز کو بِنز میں نہ ڈالیں! نوٹ کے ساتھ الگ رکھیں یا پھینک دیں۔
              </div>
            </div>
          </details>

          <details class="ps-sub">
            <summary class="ps-sum">&#128161; Loose Items: جاننے کے قابل چند باتیں</summary>
            <div class="ps-body" style="display: flex; flex-direction: column; gap: 10px; font-size: 0.88rem; line-height: 1.4; color: #aaaaaa;">
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; مقدار درج کرنے کا کوئی طریقہ نہیں ہے۔ سسٹم کو اس وقت تک نہیں معلوم ہوتا کہ آپ کے پاس کتنے ہیں جب تک آپ ان سب کو اسکین نہ کر لیں۔ اگر آپ کے پاس ایک جیسے متعدد آئٹمز ہیں اور آپ صرف ایک اسکین کرتے ہیں، تو آپ کو پیکج کے لیے میچ نہیں ملے گا (کیونکہ یہ سمجھتا ہے کہ جو کچھ وہاں ہونا چاہیے اس کا کچھ حصہ ابھی تک مسنگ ہے)۔</div>
              <div style="background-color: rgba(255, 107, 0, 0.05); border: 1px solid rgba(255, 107, 0, 0.3); padding: 10px; border-radius: 4px;">&bull; <strong style="color: #ff6b00;">Print Label اسکرین پر پہنچنے پر محتاط رہیں</strong> &ndash; اگر آپ لیبل پرنٹ کیے بغیر وہ اسکرین کھو دیتے ہیں، تو آپ میچ کھو دیتے ہیں، اور دوبارہ کوشش کرنے پر آئٹم سامنے نہیں آئے گا (سسٹم کی ایک خرابی جسے انہوں نے کبھی ٹھیک کرنے کی زحمت نہیں کی)۔</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; لوز آئٹمز عجیب ہوتے ہیں &ndash; یہ کسی مہر بند باکس کی واحد چیز ہو سکتی ہے اور ابھی بس میچ نہیں کر رہی؛ یا آپ کو ابھی کچھ نہیں ملتا، لیکن جب بعد میں انہی آئٹمز کو چیک کیا جاتا ہے، تو وہ سب میچ کر جاتے ہیں۔ ہمت نہ ہاریں؛ ان میں سے بہت سے چیک کرنا اور خالی ہاتھ رہنا عام بات ہے، لیکن جب بھی ہمارے پاس وقت ہو کوشش کرتے رہنا مفید ہے۔</div>
              <div style="background-color: #1e1e1e; padding: 10px; border-radius: 4px; border: 1px solid #333333;">&bull; سسٹم میں بہت سی خرابیاں ہیں۔ کبھی کبھار آپ کو متعدد چیزوں والے پیکج کے صرف ایک آئٹم پر میچ اور لیبل ملتا ہے، اور اس وقت آپ کو یہ جاننے کا کوئی طریقہ نہیں ہوتا۔ اس لیے آپ اسے بھیج دیتے ہیں، اور بعد میں آپ کے پاس ایک ملٹی آئٹم میچ آتا ہے جہاں وہ اصرار کرتا ہے کہ وہ آخری آئٹم بِنز میں کہیں ہے، لیکن آپ کو وہ نہیں ملتا۔ ایسے معاملات میں، اپنی سمجھ بوجھ استعمال کریں۔ کم از کم باقی آئٹمز کسٹمر تک پہنچانے کے لیے، آپ یہ تصدیق کرنا چاہ سکتے ہیں کہ آپ کے پاس سب کچھ ہے اس امید میں کہ دوسرا آئٹم الگ سے راستے میں ہے۔ اگر نہ ہو، تو کسٹمر کسٹمر سروس سے بات کر سکتا ہے۔ یہ مثالی سے بہت دور ہے، لیکن یہ کم از کم انہیں ان کے پیکج کا زیادہ تر حصہ پہنچانے یا کسی حل سے پہلے کئی دن ٹائم آؤٹ ہونے کا انتظار کرنے کے درمیان انتخاب ہے۔</div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ff6b00;">&bull; پہلی بار چیک کیے جانے کے بعد، آئٹمز بغیر میچ کے تین دن بعد ختم ہو جاتے ہیں اور RTFC بن جاتے ہیں۔ اسکرین آپ کو بتائے گی کہ آیا وہ اسے لیبل کے ساتھ پیک کر کے پیلیٹ پر اسٹو کرنا چاہتا ہے، یا لوز RTFC کے طور پر RTFC Salvageable میں رکھنا چاہتا ہے۔ اگر یہ اس سے زیادہ عرصے سے بِنز میں پڑا ہے اور اب بھی dead کے طور پر ظاہر نہیں ہوتا، تو غالباً یہ شروع سے ہی کسی فعال پیکج کا حصہ نہیں تھا (ڈیمیج آؤٹ پیکج کا بچانے کے قابل آئٹم وغیرہ)، یا اسے بغیر پہلے چیک ان کیے ہی وہاں پھینک دیا گیا تھا۔</div>
              <div style="background-color: rgba(204, 255, 0, 0.04); border: 1px dashed rgba(204, 255, 0, 0.3); padding: 10px; border-radius: 4px;">
                &bull; اگر آئٹم میں ASIN نہیں ہے یا ASIN اسکین نہیں ہو پا رہا، تو Amazon.com پر ایسے جائیں جیسے آپ خریداری کر رہے ہوں اور آئٹم تلاش کریں &ndash; اس کی تفصیلات اور وضاحت کھولیں (ہر ایک مختلف ہوتی ہے) جب تک آپ کو مختلف نمبرز نہ مل جائیں &ndash; ان میں سے تقریباً ہمیشہ ایک ASIN ہوتا ہے &ndash; آپ اسے ہاتھ سے سرچ بار میں ٹائپ کر سکتے ہیں۔
                <div style="margin-top: 6px; padding-left: 10px; border-left: 2px solid #ccff00; color: #ffffff; font-size: 0.85rem;">o اگر آپ کو اس سے پہلی کوشش میں میچ نہیں ملتا، تو اس ASIN کو ایک خالی لیبل پر لکھیں اور آئٹم پر چپکا دیں تاکہ وہ اگلی بار کے لیے تیار رہے۔</div>
              </div>
              <div style="background-color: rgba(255, 107, 0, 0.04); border-left: 4px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; سسٹم ہر چیز کو لوز آئٹم کا لیبل دیتا ہے اور اسے بِنز میں ڈالنے کا کہتا ہے۔ یہ سمجھتا ہے کہ جو کچھ بھی آپ اسکین کرتے ہیں وہ نیا ہے اور پہلے جو ہوا اس سے الگ ہے۔ ڈیڈ اور ڈسپوز کیے گئے پیکج سے بچانے کے قابل آئٹمز اسکین کرنے پر وہی پیغام آئے گا جو کسی بھی دوسرے بے ترتیب آئٹم پر آتا ہے جو ابھی میچ نہیں کر رہا۔ <strong style="color: #ffffff;">یہ اس بات کا ثبوت نہیں ہے کہ یہ اس تناظر میں LOOSE ITEM کے طور پر شمار ہوتا ہے</strong>، اور اسے بِنز میں چھوڑنے سے سب کا وقت ضائع ہوتا ہے جب آپ پہلے سے جانتے ہیں کہ ہم اس کے پیکج کی تلاش نہیں کر رہے۔ <strong style="color: #ccff00;">Loose RTFC اور Loose Items ایک ہی چیز نہیں ہیں، اور ہاں، اس سے فرق پڑتا ہے۔</strong></div>
              <div style="background-color: #141414; padding: 10px; border-radius: 4px; border-left: 3px solid #ccff00;">&bull; خراب HAZMAT کے لیے ASIN حاصل کرنے کے لیے بھی Loose Item فنکشن استعمال کیا جاتا ہے جب انہیں HAZMAT کارٹ کے لیے بیگ میں رکھا جاتا ہے، اگر ڈیمیج کے عمل کے دوران وہ اسکرین بہت جلدی بند ہو گئی تھی۔ اس صورت میں، آپ اسکرینز میں آگے نہیں بڑھتے (آپ پیکج بنانے کی کوشش نہیں کر رہے)؛ آپ صرف نمبر دیکھنے کے لیے آئٹم اسکین کرتے ہیں اور پھر پیچھے ہٹ جاتے ہیں۔</div>
              <div style="background-color: rgba(255, 107, 0, 0.1); border: 1px solid #ff6b00; padding: 10px; border-radius: 4px;">&bull; Loose Item بِنز چھپانے کی جگہ، کوڑے دان، یا مفت سامان نہیں ہیں۔ ان کا باقاعدہ جائزہ لیا جاتا ہے، اور پورے Problem Solve میں کیمرے لگے ہیں۔ براہ کرم کسٹمرز کے پیکجز یا اپنے ساتھیوں کے وقت سے لاپرواہی نہ برتیں۔ اگر آپ کو پیکج ٹھیک کرنا نہیں آتا، یاد نہیں کہ کوئی چیز کہاں جاتی ہے، یا پیچھے کا کام مکمل کرنے کا وقت نہیں ہے، تو مدد مانگیں یا اسے وہیں چھوڑ دیں جہاں اگلا شخص اسے دیکھ سکے اور اس پر کام کر سکے۔ اگر اگلے شخص کو یہ نہ پتہ ہو کہ یہ کیا ہے تو ایک نوٹ چھوڑ دیں؛ Problem Solve میں یہ عام بات ہے۔ <strong style="color: #ffffff;">اسے چھپانے کی کوشش نہ کریں! اور نہیں، ایک بار آئٹم اپنے پیکج سے باہر آ جائے، تو وہ اٹھانے کے لیے مفت نہیں ہے۔</strong></div>
            </div>
          </details>
        </div>
      </details>

      <!-- 3D: SALVAGEABLE ITEMS -->
      <details class="ps-sub">
        <summary class="ps-sum">4. بچانے کے قابل آئٹمز (Salvageable Items)</summary>
        <div class="ps-body" style="font-size: 0.9rem; line-height: 1.4;">
          <div style="font-weight: bold; color: #ffffff; margin-bottom: 4px;">جب کسی خراب آئٹم والے پیکج میں کچھ ایسے آئٹمز بھی ہوں جو ٹھیک ہیں، تو ان کا کیا ہوتا ہے؟</div>
          <div style="font-style: italic; color: #ff6b00; margin-bottom: 14px;">ڈیمیج کے عمل کی آخری اسکرینز آپ کو بتائیں گی۔ توجہ دیں کہ وہ کیا مانگ رہی ہے۔</div>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; color: #aaaaaa;">
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; کبھی کبھی یہ بچانے کے قابل آئٹمز کو ری پیک کرنے، نیا لیبل پرنٹ کرنے اور انہیں بھیجنے کا کہتا ہے، اور پھر خراب آئٹم/آئٹمز کو ڈسپوز کرنے کا کہتا ہے۔ لیبل والا حصہ مکمل ہونے کے بعد یہ آپ کو دکھائے گا کہ کیا پیک کرنا ہے، اور پھر کیا اور کیسے ڈسپوز کرنا ہے۔</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; کبھی کبھی یہ اس کے بجائے کچھ آئٹمز (یا سب کچھ) پیک کرنے اور RTFC کے لیے لیبل پرنٹ کرنے کا کہتا ہے، جس کے بعد ڈسپوز کی ہدایات آتی ہیں۔</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; زیادہ تر اوقات، یہ خراب آئٹم/آئٹمز کو Transfer Cart پر اسٹیج کرنے کا کہتا ہے، اور اگر اس میں ملٹی پیک، ڈرنکس کا کیس وغیرہ شامل ہو، تو قیادت کے کام مکمل کرنے پر باقی سامان Donations یا RTFC Salvageable میں جائے گا۔</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; اگر سسٹم آپ کو Transfer Cart پر اسکین کرنے کا کہے بغیر ٹھیک آئٹمز کو ڈسپوز کرنے کا کہتا ہے، تو وہ عطیہ کرنے کے لائق اچھی چیزیں ہونے پر Donations میں جا سکتے ہیں، یا بصورت دیگر RTFC Salvageable میں جا سکتے ہیں (یہ دو اسٹو ایبل ریٹرن پیلیٹس کے بالکل بعد، متفرق آئٹمز سے بھرے کھلے باکسز والے دو پیلیٹس ہیں)۔</div>
            <div style="padding-left: 12px; border-left: 2px solid #ccff00;">&bull; اگر آپ کے پاس آئٹم/آئٹمز کے لیے کوئی ہدایت نہیں ہے لیکن آپ جانتے ہیں کہ وہ اب ڈیڈ ہو چکے پیکج سے آئے تھے، تو وہ RTFC Salvageable میں جاتے ہیں (معائنے اور دوبارہ فروخت کے لیے لوز حالت میں FC واپس جاتے ہیں)۔</div>
          </div>
          <div style="background: rgba(255, 107, 0, 0.12); border: 1px solid #ff6b00; padding: 12px; border-radius: 4px; color: #ffffff;">
            <strong>ایک بات یقینی ہے:</strong> ڈیمیج آؤٹ پیکج کے بچانے کے قابل آئٹمز Loose Items بِنز میں <span style="color: #ff6b00; font-weight: bold;">نہیں</span> جاتے! آپ پہلے سے جانتے ہیں کہ وہ کس پیکج سے آئے تھے، اور وہ پیکج ڈیڈ اور ختم ہو چکا ہے۔ Problem Solve میں کام کرنے والے اگلے شخص کو یہ معلوم نہیں ہوگا اور وہ میچ کے لیے انہیں چیک کرتا رہے گا۔ <span style="color: #ccff00; font-weight: bold;">براہ کرم کسی کا وقت ضائع نہ کریں یا بِنز کو ان چیزوں سے نہ بھریں جو وہاں نہیں جاتیں!</span>
          </div>
        </div>
      </details>

    </div>
  </details>
</div>`
};