-- v5.2: Fix ambiguous room_code in cm_join_room.
-- Run once in Supabase SQL Editor after deploying v5.2.
create or replace function public.cm_join_room(
  p_room_code text,
  p_display_name text,
  p_team_id text
)
returns table(room_id uuid, room_code text)
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_room public.cm_rooms%rowtype;
  v_count integer;
begin
  if auth.uid() is null then raise exception 'Please sign in before joining a room.'; end if;
  if p_display_name is null or char_length(trim(p_display_name)) not between 1 and 24 then
    raise exception 'Display name must be 1 to 24 characters.';
  end if;
  if p_team_id is null or p_team_id not in ('MI','CSK','RCB','KKR','SRH','RR','DC','PBKS','GT','LSG') then
    raise exception 'Choose a valid IPL franchise.';
  end if;

  select r.* into v_room
  from public.cm_rooms as r
  where r.room_code = upper(trim(p_room_code))
  for update;

  if not found then raise exception 'Room code not found.'; end if;
  if v_room.status <> 'waiting' then raise exception 'This room has already started.'; end if;
  if exists (select 1 from public.cm_room_players as p where p.room_id=v_room.id and p.user_id=auth.uid()) then
    raise exception 'You have already joined this room.';
  end if;
  if exists (select 1 from public.cm_room_players as p where p.room_id=v_room.id and p.team_id=p_team_id) then
    raise exception 'That franchise is already selected. Choose another team.';
  end if;
  select count(*) into v_count from public.cm_room_players as p where p.room_id=v_room.id;
  if v_count >= 10 then raise exception 'This room is full.'; end if;

  insert into public.cm_room_players(room_id,user_id,display_name,team_id,is_host)
  values(v_room.id,auth.uid(),trim(p_display_name),p_team_id,false);
  return query select v_room.id, v_room.room_code;
end;
$$;
revoke all on function public.cm_join_room(text,text,text) from public;
grant execute on function public.cm_join_room(text,text,text) to authenticated;
