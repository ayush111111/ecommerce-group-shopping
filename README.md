# Amazon Group Shopping prototype

Open `dist/index.html`. The entry point loads `data.js`, `real.js`, `real.css`, and `refinements.css`, and renders real HTML in a 393 × 852 phone frame. The old PNG renderer and exported screens remain as references but are not loaded by the page.

The first visual correction uses the Figma home, groups, and Family Laptop chat frames as references. It restores the Amazon-style orange service strip, search row, delivery bar, category row, five-icon bottom navigation, group cards, conversation controls, product activity, bubbles, and composer. Amazon Ember Regular/Bold and the matching navigation icons were fetched from `tejasbadone/flutterzon_bloc`. The actual Amazon India logos are available in `dist/brand`; the referenced Figma home frame has no logo in its visible header, so the invented text logo was removed.

Implemented routes: home, groups, create group, invite, conversation, product detail, share product, shortlist, comparison, final choice, cart, settings, members, account, and lists. Chat messages append as DOM bubbles. Group creation, invites, product sharing, voting, adding a link, removal, settings edits, and cart changes update one in-memory state object. State resets on reload.

Run `node verify_real.mjs` for a smoke check of navigation, chat, shortlist, voting, and comparison. This is not yet matched against all 112 Figma frames. The home promotion artwork and product renderings are still drawn approximations, and screenshot comparison and the full transition audit remain pending.

Product cards on the home feed now open details by clicking the image, title, or View details. The Dell Inspiron 15 and HP OmniBook 5 OLED are both covered by 
ode verify_real.mjs. The product detail page includes ratings, price, delivery, stock, specs, and working shortlist/share/cart actions. These are scripted prototype details, not live Amazon data.
