# Flow verification

Checked the committed component app using `node verify_real.mjs` and `node verify_flows.mjs`. These are DOM/state simulations, not a browser walkthrough. The source Figma graph contains 112 frames and 1,861 click actions; this implementation has 16 coded views and does not yet reproduce every frame state or transition.

| Flow | Result |
|---|---|
| Home → Dell/HP product detail | Pass in simulation; each whole product card opens its own detail view. |
| Product detail → Add to List → Group Shopping → Share product → group chat | Pass in simulation. |
| Type and send a message | Pass; a new `You` bubble appears with the exact typed text and remains in state while navigating. |
| Vote with a reason | Pass; reason is saved and now appears visibly on the shared-products card. |
| Remove product, paste a product link | Pass for state changes; pasted URLs create generic fake product data. |
| Invite, edit description, remove member | Pass for state changes. |
| Create group → invite → chat | Pass for basic navigation and group creation. |

## Incomplete paths and states

- Creating a new group from **Share product** carries the selected product into the new group, but the Figma invitation and confirmation states are not fully reproduced.
- Invitation sent and pending-invite screens are not reproduced as separate visual states.
- Vote counts and approval copy are partly seeded prototype content; the final-choice screen does not derive a group decision from all members' votes.
- The two non-group entries in **Add to List**, search, account shortcuts, and checkout-style actions are visual controls without full behavior.
- The 112-frame visual comparison and browser walkthrough of the 1,861 extracted click actions have not been completed.
