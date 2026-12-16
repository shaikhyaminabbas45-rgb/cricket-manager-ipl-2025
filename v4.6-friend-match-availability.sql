-- Cricket Manager v4.6: shared friend-match availability responses.
-- Run this once in Supabase SQL Editor after the existing setup.sql and v4.2 migration.

create table if not exists public.cm_match_responses (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.cm_rooms(id) on delete cascade,
  fixture_id integer not null check (fixture_id between 1 and 70),
  team_id text not null check (team_id in ('MI','CSK','RCB','KKR','SRH','RR','DC','PBKS','GT','LSG')),
  user_id uuid not null references auth.users(id) on delete cascade,
  response text not null check (response in ('available','unavailable')),
  updated_at timestamptz not null default now(),
  unique (room_id, fixture_id, team_id)
);

create index if not exists cm_match_responses_room_fixture_idx
  on public.cm_match_responses(room_id, fixture_id);

alter table public.cm_match_responses enable row level security;
revoke all on public.cm_match_responses from anon, authenticated;
grant select on public.cm_match_responses to authenticated;

drop policy if exists "room members can read match responses" on public.cm_match_responses;
create policy "room members can read match responses"
on public.cm_match_responses
for select to authenticated
using (public.cm_is_room_member(cm_match_responses.room_id));

create or replace function public.cm_set_match_response(
  p_room_id uuid,
  p_fixture_id integer,
  p_response text
)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_team_id text;
begin
  if auth.uid() is null then raise exception 'Sign in before responding to a match.'; end if;
  if p_fixture_id is null or p_fixture_id not between 1 and 70 then
    raise exception 'Invalid IPL 2025 fixture.';
  end if;
  if p_response not in ('available','unavailable') then
    raise exception 'Choose available or unavailable.';
  end if;
  select p.team_id into v_team_id
  from public.cm_room_players p
  join public.cm_rooms r on r.id=p.room_id
  where p.room_id=p_room_id and p.user_id=auth.uid()
    and r.status in ('auction','tournament');
  if v_team_id is null then
    raise exception 'Only an active room member can respond for their own franchise.';
  end if;

  insert into public.cm_match_responses(room_id,fixture_id,team_id,user_id,response,updated_at)
  values(p_room_id,p_fixture_id,v_team_id,auth.uid(),p_response,now())
  on conflict (room_id,fixture_id,team_id)
  do update set user_id=excluded.user_id,response=excluded.response,updated_at=now();
end;
$$;

revoke all on function public.cm_set_match_response(uuid,integer,text) from public;
grant execute on function public.cm_set_match_response(uuid,integer,text) to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname='supabase_realtime' and schemaname='public' and tablename='cm_match_responses'
  ) then
    alter publication supabase_realtime add table public.cm_match_responses;
  end if;
end;
$$;
