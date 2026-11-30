# Figma fidelity audit

Compared the visible exported Figma PNGs with the current component markup and styles. This is a source/reference audit, not a pixel-diff measurement: local headless Chrome could not start, so rendered 2× screenshots are still needed.

| Reference | Previous deviation | Correction in this pass | Remaining difference |
|---|---|---|---|
| 10-81 Product detail | Invented “Add to group shortlist” and “Share with group” buttons; price and image appeared before the Figma title/rating; extra stock/tax/review copy | Restored title, rating, image, dots, price, delivery, specs order. Below scroll: Add to Cart, Buy Now, Add to List | Laptop art is a crisp SVG approximation, not the exact Figma vector; vertical positions need screenshot comparison. Dell variant is adapted from HP frame because the Figma source only has HP PDP. |
| 71-47 Add to List | Missing view; direct share skipped the list picker | Added list picker with Group Shopping → Share product | The other two lists are visual only, as in the extracted transition map. |
| 10-94 Share product | Group choice immediately shared; missing selected row and bottom CTA | Added selected group and “Share to Family Laptop” action | Layout spacing needs rendered check. |
| 10-107 Shared products | Generic shortlist cards, extra Compare button, wrong heading | Added Figma cards, Vote/Remove/Add to Cart, bottom Add product link | Vote counts/reasons are seeded display copy; full vote state fidelity pending. |
| 10-120 Compare products | Extra vote row and “View final choice” CTA; missing warranty and “Go back to chat” | Restored visible comparison rows, sticky features column, bottom chat action | Product column shades and widths need rendered check. |
| 10-172 Final choice | Generic product card and “Review comparison” CTA | Restored selected-product panel and original actions | Approval text is seeded, not computed. |
| 10-185 Cart | Generic empty/cart card view | Added visible cart tabs, total, progress, product summary | Lower scroll content is incomplete. |
| 10-198 Settings | Generic navigation list, extra settings rows | Restored group details, description, and inline member cards | Icon and description sheets still need state-by-state comparison. |
| 10-211 Members | Generic avatar list and Invite action | Restored member list wording and card layout | Removal transitions require browser walkthrough. |
| 10-42 Invite | Different text and layout | Restored helper copy, member rows, and CTA labels | Input and sent states need screenshot comparison. |
| 18-2 Account / 18-3 Lists | Generic text links | Restored visible section/card structure | Icons, images, and lower content remain approximate. |
| 10-3 Home | Invented text logo and storefront hero | Removed text logo; restored service strip and promo layout | Promotional art is still approximate. |
| 10-55 Chat | Generic conversation controls and bubbles | Restored group title, product/compare pills, activity card, and composer; Chrome confirmed a typed message becomes a visible bubble | Exact bubble heights and spacing need rendered comparison. |

Do not claim all 112 frames are visually matched. The remaining Figma states, overlay variants, and transition map still require a complete audit.
