# Product interfaces and hospitality demonstrations

## Translate the craft to frequent work

The Quiet Shift direction prioritizes fast recognition for a receptionist. The first screen should answer what needs attention now, where to act and how to tell the change was recorded. Use actual roles, real workflows and authorized data. Treat the following hospitality example as a starting point. Do not invent capabilities to fit it.

- Put the current task first. One clear check-in action and a secondary reservation action can sit beside the title. A summary line replaces large decorative counters when the room inventory is the actual workspace.
- Show arrivals, departures and cleaning as actionable rows with a quiet empty state. Distinguish an empty queue from unavailable data. A stale count should carry its last-known time. Reserve the row height while loading to avoid moving targets.
- Place search and filters next to the room grid. Group by the hotel's actual floor labels. Count active rooms from the same authorized source as the grid and account explicitly for unavailable or maintenance states. Never hardcode a room count from a screenshot.
- Show room number, a permitted guest label and status text. One possible palette uses white available, pale blue occupied, pale amber cleaning and pale purple reserved, with dark ink and explicit labels. Make selection distinct from room status. Use an icon only when it communicates something.
- On desktop keep a stable detail panel. Show guest name and outstanding amount prominently, then dates, rate, meal charges and actions that fit the status. On mobile use a sheet or full screen with a visible action area. Keep the focused field and commit controls above the keyboard and safe-area inset.
- For a modal, move focus inside, keep it there while open, restore it to the originating room and support Escape. A changed room or date must not disappear silently when the user closes with X, Back, Escape or swipe. Offer save, discard or continue editing in the same reachable region.
- Never let motion postpone a critical action. Use a short highlight, focus movement or a status update to explain a changed room. Preserve filters, scroll position and selection where possible. Avoid autoplay, trails, parallax and decorative sound on operational pages.

## Responsive type and density

For a light Naamoq pilot a useful starting scale was 24 px for a page title, 18 for key values, 14 for body and 12 for secondary labels. Start with a 4 px spacing rhythm, neutral grays, thin borders and one blue accent such as #1d4ed8. Verify contrast in actual states, especially secondary text and focus rings. Use generous touch areas even where the visible icon is small. Aiming near 44 CSS pixels for common touch controls is a design target.

Pair a Latin face such as Inter with Noto Sans Devanagari or a compatible family if available. Check English, Nepali and Roman Nepali at 375 px. Give labels room to wrap, reserve extra space above and below Devanagari marks, avoid shortening meaningful status text and use tabular figures where supported. Keep the numeric value, currency, date system and status comprehensible when the line wraps. Use the application's existing AD/BS conversion, local time zone and money format. Do not guess a calendar conversion or translate identifiers.

For a constrained navigation rail group the most used routes together and move infrequent settings to their real settings destination. Check the entire rail at 768 px height with long labels. Preserve keyboard access and allow overflow at large zoom rather than clipping destinations.

## Make evidence honest

For a synthetic hotel demo carry one reservation through arrival, check-in, food added, kitchen progress, advance, remaining payment, checkout and cleaning. Capture a cancellation separately. Do not mix contradictory states from disconnected screenshots. Use a reversible fictional property with no real guest names, identification, signatures, credentials or payment details. Demonstrate only actions the implementation actually supports.

Keep booked value, invoiced charges, money received, refunds, advance allocation and outstanding balance semantically separate. Use the existing financial source of truth. When money changes, show the itemized consequence and confirm destructive or final actions. A retry should show pending or confirmed state accurately. Interface work does not grant authority to change financial logic.

Distinguish local save, pending sync, server confirmation, conflict and failed retry. Test closing and reopening offline with a synthetic fixture if offline use is a selling point. Preserve an unsent change when the connection drops. Show a useful retry when safe. A reassuring green dot alone is insufficient evidence.

Check the same visibility rules in list, sheet, print, exports, screenshot and task switcher. Avoid revealing full ID, phone, address, signatures or private notes on a room tile. Keep practice content apart from real accounts. A mock view cannot validate server access controls. Bills should print as high-contrast, stable documents without navigation or motion.

For marketing, keep unverified pricing, customers, reviews, ratings, regulatory approval, tax filing and integration claims hidden or clearly marked for confirmation. Test the demo and contact links. Keep a static copy of the narrative readable when scripts fail. Never use a competitor's claims as evidence for the new product.
