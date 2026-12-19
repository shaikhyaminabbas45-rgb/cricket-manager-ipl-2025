-- v5.3: make room-start authorization resilient to the host membership row.
-- Run once in Supabase SQL Editor after uploading v5.3.
create or replace function public.cm_start_room(p_room_id uuid, p_initial_state jsonb default '{}'::jsonb)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_player_count integer;
  v_is_host boolean;
begin
  select exists (
    select 1 from public.cm_rooms r
    where r.id = p_room_id and r.host_user_id = auth.uid() and r.status = 'waiting'
  ) or exists (
    select 1 from public.cm_room_players p
    where p.room_id = p_room_id and p.user_id = auth.uid() and p.is_host = true
  ) into v_is_host;

  if not v_is_host then
    raise exception 'Only the room host can start this waiting room. Refresh the host room and try again.';
  end if;

  select count(*) into v_player_count
  from public.cm_room_players p where p.room_id = p_room_id;
  if v_player_count < 2 then
    raise exception 'At least 2 friends must join before the auction can start.';
  end if;

  update public.cm_rooms
  set status = 'auction', updated_at = now()
  where id = p_room_id and status = 'waiting';

  insert into public.cm_game_states(room_id, state, updated_by)
  values (p_room_id, coalesce(p_initial_state, '{}'::jsonb), auth.uid())
  on conflict (room_id) do update
    set state = excluded.state,
        revision = public.cm_game_states.revision + 1,
        updated_by = auth.uid(),
        updated_at = now();
end;
$$;
revoke all on function public.cm_start_room(uuid,jsonb) from public;
grant execute on function public.cm_start_room(uuid,jsonb) to authenticated;
