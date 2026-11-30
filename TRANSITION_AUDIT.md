# Extracted Figma transition audit

- Frames: 112
- Click actions: 1861
- Distinct frame-to-frame transitions: 903
- Broken destination IDs: 0
- Frames reachable from Home: 98
- Orphaned states: 14

## Orphaned Figma states

- 10:42 04 — Invite Members
- 10:211 17 — Manage Members
- 10:756 20 — Member Removed
- 54:2 25 — New Group Conversation
- 55:54 28 — Invite for Shared Product
- 79:51 31 — Invitation Sent
- 79:102 32 — Product Invitation Sent
- 79:148 33 — Confirm Remove Member
- 83:2 34 — Invite from Group Settings
- 83:32 35 — Settings Invitation Sent
- 89:68 41 — Invite from New Product Group
- 89:96 42 — New Group Invitation Sent
- 89:120 43 — New Group with Pending Invite
- 188:58 98 — Confirm Remove Mom

This checks the extracted Figma graph only. It does not prove that the HTML prototype implements or visually matches each transition. The app flow checks are in `verify_flows.mjs`; a browser walkthrough is still required.
