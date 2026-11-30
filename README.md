# Amazon Group Shopping prototype

Open `dist/index.html`. The entry point loads `data.js`, `real.js`, `real.css`, and `refinements.css` and renders HTML in a 393 × 852 phone frame. The old PNG renderer and exported screens remain as reference files but are not loaded by the page.

Amazon Ember Regular/Bold and bottom navigation icons came from `tejasbadone/flutterzon_bloc`. The supplied Figma PNGs are the interface specification. Product cards are clickable as whole cards; both Dell Inspiron 15 and HP OmniBook 5 OLED open a product detail view. The intended Figma path is Product detail → Add to List → Group Shopping → Share product. Chat sending appends a DOM bubble. Prototype state resets on reload.

Run `node verify_real.mjs` for smoke checks. Read `FIDELITY_AUDIT.md` for screen-by-screen corrections and remaining differences. The current app has not been visually matched against all 112 Figma states, and the full browser transition audit is still pending.
