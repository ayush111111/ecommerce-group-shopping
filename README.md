# Amazon Group Shopping prototype

Open `dist/index.html` in a browser. The prototype works from a local file; no server or build step is required.

The visible screens use the 393 × 852 PNG exports from the supplied Figma file. `build_graph.mjs` reads the V2 page's native click interactions and packages all 112 frames and 1,861 actions. HTML buttons sit over the original clickable layers. Scrollable regions use the PNG for their initial viewport and render the continuation from Figma layer data. Editable group details, invites, chat drafts, vote reasons, and product links use HTML fields with local prototype state.

Run `node build_graph.mjs` only if the supplied design or PNG exports change. The page uses `dist/graph.js` so it works over `file://` without `fetch`. Run `node test_flow.mjs` to check the primary Figma path, a vote with a reason, product-link submission, settings invitation, scrolling controls, and graph integrity.

The Figma source has 14 frames that are not reachable from its Home starting point. The web prototype adds task-consistent routes to those screens (for example, Create Group → Invite Members and Settings → Invite), making all 112 frames reachable. These repairs should be reviewed against the intended evaluation tasks before publication.
