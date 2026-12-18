# Supabase setup for Cricket Manager friend rooms

This folder contains the first database foundation for online private rooms.

## Before running
1. In Supabase Dashboard, open **Authentication → Sign In / Providers** (or Auth Providers).
2. Enable **Anonymous Sign-Ins**. This lets players join with a display name without requiring Gmail at this stage.
3. Open **SQL Editor → New query**.
4. Open `setup.sql`, copy the entire file, paste it into the SQL editor, and click **Run** once.
5. Confirm the success message. If Supabase reports an error, stop and share the exact error text/screenshot; do not repeatedly run partial snippets.

## What this creates
- `cm_rooms`: room code, host and settings.
- `cm_room_players`: players and one-franchise-per-room selection.
- `cm_game_states`: shared game snapshot.
- RLS policies so only members can read their room.
- RPC functions for create/join/settings/start/save/status. Host-only operations are checked on the server.
- Realtime publication for room and game changes.

## Security notes
- Use only the project URL and **Publishable** key in browser code.
- Never put a Secret/service-role key or database password in the game.
- Anonymous auth provides a temporary user identity; it is not Gmail login and cross-device recovery is not guaranteed. Google sign-in and account-linked saves can be added later.
- This SQL is a starter backend foundation. It does not by itself add multiplayer UI or synchronize the current offline auction engine. That requires a separate app-code integration and testing phase.


## v4.0 snapshot sync
Uses the existing cm_game_states table and cm_save_game_state RPC. No new SQL migration is needed if setup.sql has already been run successfully. Enable Anonymous Sign-Ins.


## v4.7 Friend match coordination
Run `v4.7-friend-match-coordination.sql` once in Supabase SQL Editor after the v4.6 migration. Each manager can choose Manual match or AI simulation for their shared fixture. The two choices must match before the Match Desk shows mutual agreement. This is a consent/coordination layer only; it does not yet implement synchronized live ball-by-ball gameplay or automatic shared result settlement.


## v4.9 Hosting preparation
No SQL migration for v4.9. Use the in-game Save & Load Manager → Hosting & Connection Check to inspect local browser storage and current Supabase/room status. This does not verify remote players or a hosted production session. Deploy the static game over HTTPS and use only the Supabase publishable key in the frontend.


## v5.0 Final release
No new SQL migration. The final release adds a more competitive AI auction valuation and bidding strategy in the game client.
