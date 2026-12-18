-- Cricket Manager: secure starter schema for private friend rooms.
-- Run once in Supabase SQL Editor while signed in as project owner.
-- Guests must sign in through Supabase Anonymous Auth before calling these RPCs.

create extension if not exists pgcrypto;

create table if not exists public.cm_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique,
  host_user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'waiting' check (status in ('waiting','auction','tournament','finished')),
  settings jsonb not null default '{"roomType":"mixed","aiMode":"full","format":"full"}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cm_room_players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.cm_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 24),
  team_id text not null check (team_id in ('MI','CSK','RCB','KKR','SRH','RR','DC','PBKS','GT','LSG')),
  is_host boolean not null default false,
  joined_at timestamptz not null default now(),
  unique (room_id, user_id),
  unique (room_id, team_id)
);

create table if not exists public.cm_game_states (
  room_id uuid primary key references public.cm_rooms(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  revision bigint not null default 0,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

create index if not exists cm_room_players_user_idx on public.cm_room_players(user_id);
create index if not exists cm_rooms_code_status_idx on public.cm_rooms(room_code, status);

alter table public.cm_rooms enable row level security;
alter table public.cm_room_players enable row level security;
alter table public.cm_game_states enable row level security;

-- Security-definer helper avoids recursive RLS checks when policies inspect the membership table.
create or replace function public.cm_is_room_member(p_room_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (select 1 from public.cm_room_players p where p.room_id=p_room_id and p.user_id=auth.uid());
$$;
revoke all on function public.cm_is_room_member(uuid) from public;
grant execute on function public.cm_is_room_member(uuid) to authenticated;

-- Members can only read rooms they belong to.
drop policy if exists "room members can read their rooms" on public.cm_rooms;
create policy "room members can read their rooms" on public.cm_rooms
for select to authenticated
using (public.cm_is_room_member(cm_rooms.id));

-- Members can see the roster of their own room only.
drop policy if exists "members can read own room roster" on public.cm_room_players;
create policy "members can read own room roster" on public.cm_room_players
for select to authenticated
using (public.cm_is_room_member(cm_room_players.room_id));

-- Members can read the shared game state of their room; writes go through host-only RPC.
drop policy if exists "members can read own room game state" on public.cm_game_states;
create policy "members can read own room game state" on public.cm_game_states
for select to authenticated
using (public.cm_is_room_member(cm_game_states.room_id));

revoke all on public.cm_rooms from anon, authenticated;
revoke all on public.cm_room_players from anon, authenticated;
revoke all on public.cm_game_states from anon, authenticated;
grant select on public.cm_rooms, public.cm_room_players, public.cm_game_states to authenticated;

-- Create a room and register its host in one transaction.
create or replace function public.cm_create_room(
  p_display_name text,
  p_team_id text,
  p_settings jsonb default '{"roomType":"mixed","aiMode":"full","format":"full"}'::jsonb
)
returns table(room_id uuid, room_code text)
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_room_id uuid;
  v_code text;
  v_settings jsonb;
begin
  if auth.uid() is null then raise exception 'Please sign in before creating a room.'; end if;
  if p_display_name is null or char_length(trim(p_display_name)) not between 1 and 24 then
    raise exception 'Display name must be 1 to 24 characters.';
  end if;
  if p_team_id is null or p_team_id not in ('MI','CSK','RCB','KKR','SRH','RR','DC','PBKS','GT','LSG') then
    raise exception 'Choose a valid IPL franchise.';
  end if;

  v_settings := coalesce(p_settings, '{}'::jsonb);
  if jsonb_typeof(v_settings) <> 'object' then raise exception 'Room settings must be an object.'; end if;
  if coalesce(v_settings->>'roomType','') not in ('friends','mixed','private') then raise exception 'Invalid room type.'; end if;
  if coalesce(v_settings->>'aiMode','') not in ('none','auction','full') then raise exception 'Invalid AI mode.'; end if;
  if coalesce(v_settings->>'format','') not in ('short','full','custom') then raise exception 'Invalid tournament format.'; end if;

  loop
    v_code := upper(encode(gen_random_bytes(4), 'hex'));
    exit when not exists (select 1 from public.cm_rooms r where r.room_code = v_code);
  end loop;

  insert into public.cm_rooms(room_code, host_user_id, settings)
  values (v_code, auth.uid(), v_settings)
  returning id into v_room_id;

  insert into public.cm_room_players(room_id, user_id, display_name, team_id, is_host)
  values (v_room_id, auth.uid(), trim(p_display_name), p_team_id, true);

  return query select v_room_id, v_code;
end;
$$;

-- Join an existing waiting room using its invite code.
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

  select r.* into v_room from public.cm_rooms as r
  where r.room_code = upper(trim(p_room_code)) for update;
  if not found then raise exception 'Room code not found.'; end if;
  if v_room.status <> 'waiting' then raise exception 'This room has already started.'; end if;
  if exists (select 1 from public.cm_room_players p where p.room_id=v_room.id and p.user_id=auth.uid()) then
    raise exception 'You have already joined this room.';
  end if;
  if exists (select 1 from public.cm_room_players p where p.room_id=v_room.id and p.team_id=p_team_id) then
    raise exception 'That franchise is already selected. Choose another team.';
  end if;
  select count(*) into v_count from public.cm_room_players p where p.room_id=v_room.id;
  if v_count >= 10 then raise exception 'This room is full.'; end if;

  insert into public.cm_room_players(room_id,user_id,display_name,team_id,is_host)
  values(v_room.id,auth.uid(),trim(p_display_name),p_team_id,false);
  return query select v_room.id, v_room.room_code;
end;
$$;

-- Only the host can change settings while the room is waiting.
create or replace function public.cm_update_room_settings(p_room_id uuid, p_settings jsonb)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not exists (select 1 from public.cm_rooms r where r.id=p_room_id and r.host_user_id=auth.uid() and r.status='waiting') then
    raise exception 'Only the host can change settings before the room starts.';
  end if;
  if jsonb_typeof(p_settings) <> 'object'
    or coalesce(p_settings->>'roomType','') not in ('friends','mixed','private')
    or coalesce(p_settings->>'aiMode','') not in ('none','auction','full')
    or coalesce(p_settings->>'format','') not in ('short','full','custom') then
    raise exception 'Invalid room settings.';
  end if;
  update public.cm_rooms set settings=p_settings, updated_at=now() where id=p_room_id;
end;
$$;

-- Host starts the room; initial shared state is created atomically.
create or replace function public.cm_start_room(p_room_id uuid, p_initial_state jsonb default '{}'::jsonb)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_player_count integer;
begin
  if not exists (select 1 from public.cm_rooms r where r.id=p_room_id and r.host_user_id=auth.uid() and r.status='waiting') then
    raise exception 'Only the host can start this waiting room.';
  end if;
  select count(*) into v_player_count from public.cm_room_players where room_id=p_room_id;
  if v_player_count < 2 then raise exception 'At least 2 friends must join before the auction can start.'; end if;
  update public.cm_rooms set status='auction', updated_at=now() where id=p_room_id;
  insert into public.cm_game_states(room_id,state,updated_by)
  values(p_room_id,coalesce(p_initial_state,'{}'::jsonb),auth.uid())
  on conflict (room_id) do update set state=excluded.state, revision=public.cm_game_states.revision+1,
    updated_by=auth.uid(), updated_at=now();
end;
$$;

-- Host publishes the authoritative shared game state (auction/tournament snapshot).
create or replace function public.cm_save_game_state(p_room_id uuid, p_state jsonb)
returns bigint
language plpgsql
security definer
set search_path = public, auth
as $$
declare v_revision bigint;
begin
  if not exists (select 1 from public.cm_rooms r where r.id=p_room_id and r.host_user_id=auth.uid() and r.status in ('auction','tournament')) then
    raise exception 'Only the host can save an active room game.';
  end if;
  if jsonb_typeof(p_state) <> 'object' then raise exception 'Game state must be a JSON object.'; end if;
  insert into public.cm_game_states(room_id,state,revision,updated_by,updated_at)
  values(p_room_id,p_state,1,auth.uid(),now())
  on conflict (room_id) do update set state=excluded.state,
    revision=public.cm_game_states.revision+1, updated_by=auth.uid(), updated_at=now()
  returning revision into v_revision;
  return v_revision;
end;
$$;

-- Host can move the room to tournament or finish it.
create or replace function public.cm_set_room_status(p_room_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if p_status not in ('tournament','finished') then raise exception 'Invalid next status.'; end if;
  if not exists (select 1 from public.cm_rooms r where r.id=p_room_id and r.host_user_id=auth.uid() and r.status in ('auction','tournament')) then
    raise exception 'Only the host can update an active room.';
  end if;
  update public.cm_rooms set status=p_status, updated_at=now() where id=p_room_id;
end;
$$;

revoke all on function public.cm_create_room(text,text,jsonb) from public;
revoke all on function public.cm_join_room(text,text,text) from public;
revoke all on function public.cm_update_room_settings(uuid,jsonb) from public;
revoke all on function public.cm_start_room(uuid,jsonb) from public;
revoke all on function public.cm_save_game_state(uuid,jsonb) from public;
revoke all on function public.cm_set_room_status(uuid,text) from public;
grant execute on function public.cm_create_room(text,text,jsonb) to authenticated;
grant execute on function public.cm_join_room(text,text,text) to authenticated;
grant execute on function public.cm_update_room_settings(uuid,jsonb) to authenticated;
grant execute on function public.cm_start_room(uuid,jsonb) to authenticated;
grant execute on function public.cm_save_game_state(uuid,jsonb) to authenticated;
grant execute on function public.cm_set_room_status(uuid,text) to authenticated;

-- Enable realtime notifications for room lobby and game state changes.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname='supabase_realtime' and schemaname='public' and tablename='cm_rooms'
  ) then alter publication supabase_realtime add table public.cm_rooms; end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname='supabase_realtime' and schemaname='public' and tablename='cm_room_players'
  ) then alter publication supabase_realtime add table public.cm_room_players; end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname='supabase_realtime' and schemaname='public' and tablename='cm_game_states'
  ) then alter publication supabase_realtime add table public.cm_game_states; end if;
end;
$$;

-- IMPORTANT: Enable Anonymous Sign-Ins in Supabase Dashboard > Authentication > Sign In / Providers.
-- The browser app must call supabase.auth.signInAnonymously() before room RPCs.
