# Flow verification

Checked the component app using `node verify_real.mjs`, `node verify_flows.mjs`, and a focused local Chrome walkthrough. The source Figma graph contains 112 frames and 1,861 click actions; this implementation uses shared views and state and does not yet reproduce every frame state or transition.

| Flow | Result |
|---|---|
| Home → Dell/HP product detail | Pass in simulation; each whole product card opens its own detail view. |
| Product detail → Add to List → Group Shopping → Share product → group chat | Pass in simulation. |
| Type and send a message | Pass in simulation and Chrome; a new `You` bubble appears with the exact typed text and remains in state while navigating. |
| Vote with a reason | Pass in simulation and Chrome; reason is saved and appears visibly on the shared-products card. |
| Remove product, paste a product link | Pass in simulation. Chrome confirmed the pasted-link preview and Laptop D addition. |
| Invite, edit description, remove member | Pass for state changes. |
| Create group → invite → chat | Pass for basic navigation and group creation. |

## Incomplete paths and states

- Creating a new group from **Share product** carries the selected product into the new group. The new conversation and pending invitation states are now rendered, but not yet screenshot-compared for every variant.
- Vote counts combine seeded Figma content with user actions; the final-choice screen does not derive a group decision from all members' votes.
- The two non-group entries in **Add to List**, search, account shortcuts, and checkout-style actions are visual controls without full behavior.
- The 112-frame visual comparison and browser walkthrough of the 1,861 extracted click actions have not been completed.
