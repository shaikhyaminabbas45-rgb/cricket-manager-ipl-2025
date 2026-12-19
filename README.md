# Cricket Manager v4.3 — Friends Franchise Setup

This update improves the room-to-auction handoff:
- Host and guest franchise selections are stored in their local game session.
- Host starts the auction from their own selected franchise/team.
- The auction player pool and auction state are initialized when the host starts the room.
- Human-selected franchises are excluded from normal AI bidding; only unoccupied franchises are AI-controlled.
- Guest devices retain their own selected franchise when loading host snapshots.
- Host is a participating manager and can bid for the host-selected franchise, while retaining host-only pause/next-player controls.

## Important
This is still a development integration build. It requires the v4.2 SQL migration to be installed. Cross-device room state, bid request handling, and reconnect must be tested with multiple browsers after the game is hosted. Do not claim complete real-time multiplayer until that validation is done.

Keep v4.2 and earlier versions. Extract this ZIP into a new folder.


## v4.4 — Match Desk
- Added a Match Desk for the user's next IPL 2025 fixture.
- The user can start the normal manual match or simulate their own next fixture with AI.
- Added local availability markers for the user's next fixture.
- AI-vs-AI round and season simulation controls remain available.
- Friend-vs-friend shared invitations/consent and cross-device match execution are not activated in this build; those require the next multiplayer sync layer.


## v4.5 — Host-controlled shared AI simulation
- In Friends Room, only the host gets controls to simulate AI-vs-AI fixtures by selected round or all remaining fixtures.
- Fixtures involving any human-selected franchise are excluded from host AI-vs-AI simulation.
- The host simulates each eligible fixture once, updates standings/records, and publishes the resulting full season snapshot to the shared room.
- Guests see the shared snapshot through the existing room-state subscription/refresh flow; they cannot run their own room AI simulation.
- This uses the existing cloud snapshot sync. Real-time delivery still depends on the room's Supabase subscription and should be verified after hosting.


## v4.6 — Friend Match Availability
- Added room-shared availability responses for a user's own upcoming fixture.
- In a Friends Room, each manager can mark their own franchise Available or Not Available.
- Responses are stored in Supabase, visible to room members, and refreshed through Realtime.
- Match Desk and fixture rows show both teams' responses where the opponent is another room member.
- Added `supabase/v4.6-friend-match-availability.sql`. Run this migration in Supabase SQL Editor before using the new multiplayer availability controls.
- This phase records availability only. Mutual-consent match start, live shared gameplay, and shared result settlement are the next development step.


## v4.7 Friend match coordination
For friend-vs-friend fixtures, each franchise manager can propose a manual match or agree to AI simulation. The Match Desk shows both choices and indicates mutual agreement only when both managers select the same option. Run `supabase/v4.7-friend-match-coordination.sql` after the v4.6 migration. Synchronized live gameplay and shared result settlement are not included in this phase.


## v4.8 Playoff progression
After all 70 league fixtures are complete, generate the top-four IPL playoff bracket. Qualifier 1 and Eliminator are resolved separately; Qualifier 2 unlocks after both, and the Final unlocks after Qualifier 2. Results are saved in the season state and, in a room, the host publishes AI-vs-AI playoff results. A playoff involving a human-controlled franchise is deliberately not auto-simulated in a room; synchronized friend-vs-friend manual playoff gameplay is still a later phase. No new SQL migration is required for v4.8.


## v4.9 Stability & hosting preparation
Adds a Hosting & Connection Check inside Save & Load Manager. It reports browser storage availability, local save size, occupied backup slots, Supabase configuration/authentication, active room membership/role, latest cloud snapshot revision, and Realtime channel state. This is a diagnostic aid, not proof of cross-device multiplayer. No new SQL migration is required. Before inviting friends, deploy the folder to an HTTPS static host and configure the Supabase URL and publishable key in `index.html`; never place a service-role key in frontend code.


# Cricket Manager v5.0 — Final Release

This final release strengthens the AI auction strategy while retaining the IPL 2025-only game scope. AI franchises now evaluate player-role fit, batting/bowling/fielding skill signals where available, squad gaps, wicketkeeper scarcity, overseas-slot pressure, player quality, and remaining purse health. They compete more assertively for elite/star/quality players, choose bidders using strategic fit rather than mostly random selection, and price AI-takeover purchases more competitively against the next-best bidder. Purse, 25-player squad, minimum-squad reserve, and maximum-eight-overseas constraints remain in force.

No new Supabase SQL migration is required for v5.0. This ZIP has passed JavaScript syntax, player JSON count, and ZIP integrity checks. Real browser auction balance and cross-device multiplayer still need live testing after hosting; these checks are not a substitute for gameplay testing.


## v5.0.1 hotfix
- Fixed `ReferenceError: isFriendsAuction is not defined` by adding the missing helper used by the auction renderer. Online friends-room auctions now correctly hide the single-player Hammer Down control.


## v5.1 Auction Pause & UI Refresh
- Auction now pauses when navigating away, when the browser tab is hidden, or when the window loses focus.
- Inactivity timeout reduced to 30 seconds; returning never auto-resumes.
- Auction Hall visual refresh: stronger player focus, live-bid hierarchy, compact purse/squad metrics, progress indicator, and responsive layout.
- Existing auction rules, AI bidding strategy, player data, squad rules, season and match systems are intentionally unchanged.
- Validation performed: JavaScript syntax, player JSON count, ZIP integrity. Full browser and multiplayer testing still required.


## v5.2 Mobile & Match Fix Pack
- Player search now filters without re-rendering the whole page on each keystroke, so the input keeps focus.
- Completed-match flow clears the previous match when opening Match again and provides a direct Next Match action.
- Batter aggression is stored by batter name, so settings follow the player when strike rotates. Link Aggression applies to the active batters.
- Added one-tap bowling presets (Yorker, Good Length, Bouncer, Wide Yorker) alongside custom line/length/angle controls.
- Added compact mobile auction layout and responsive match layouts; landscape phone layout uses a side-by-side scorecard and controls.
- Fixed ambiguous `room_code` reference in the Supabase `cm_join_room` RPC. Existing Supabase projects must run `supabase/v5.2-friend-room-join-fix.sql` once in SQL Editor.
- Existing auction AI strategy and player dataset are unchanged.
- Validation: JavaScript syntax check, player JSON parse/count, ZIP integrity. Browser/device and real multiplayer testing still required.

## v5.3 — mobile match desk and gameplay refinements
- Added a landscape-first compact match layout for mobile and a user-triggered landscape/fullscreen request button (device/browser support varies).
- Tightened live scorecard, bowler panel, commentary, quick delivery presets and match controls to reduce vertical scrolling.
- Player search now selects the first matching player and refreshes the profile/stats panel while preserving search focus.
- Franchise selection opens a dedicated squad detail view instead of stacking every team and the selected squad in one long page.
- Reduced automatic AI bid response frequency and capped consecutive AI response attempts, with role/squad-need influence retained.
- Added a host-start permission migration: `supabase/v5.3-host-start-permission-fix.sql`.

### v5.3 database step
After deploying the v5.3 files, run only `v5.3-host-start-permission-fix.sql` once in Supabase SQL Editor. Do not rerun the older setup or migrations.

Note: real-device browser and simultaneous multiplayer testing are still required. Landscape locking depends on browser support and user gesture; portrait layout remains usable if locking is unavailable.
