-- Cricket Manager v5.5: room-wide pause/resume requests and friend auction bid queue.
-- Run once in Supabase SQL Editor after v5.4 migrations.

create table if not exists public.cm_room_controls (
  room_id uuid primary key references public.cm_rooms(id) on delete cascade,
  is_paused boolean not null default false,
  paused_by uuid references auth.users(id),
  revision bigint not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.cm_room_resume_requests (
  request_id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.cm_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null,
  status text not null default 'pending' check(status in ('pending','accepted','rejected')),
  created_at timestamptz not null default now(),
  processed_at timestamptz
);
create unique index if not exists cm_one_pending_resume_request
  on public.cm_room_resume_requests(room_id,user_id) where status='pending';

create table if not exists public.cm_room_bid_requests (
 request_id uuid primary key default gen_random_uuid(),
 room_id uuid not null references public.cm_rooms(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 player_name text not null,
 amount numeric(8,2) not null check(amount>0),
 status text not null default 'pending' check(status in ('pending','accepted','rejected')),
 reason text,created_at timestamptz not null default now(),processed_at timestamptz
);
create index if not exists cm_room_bid_queue_idx on public.cm_room_bid_requests(room_id,status,created_at);

alter table public.cm_room_controls enable row level security;
alter table public.cm_room_resume_requests enable row level security;
alter table public.cm_room_bid_requests enable row level security;
revoke all on public.cm_room_controls,public.cm_room_resume_requests,public.cm_room_bid_requests from anon,authenticated;
grant select on public.cm_room_controls,public.cm_room_resume_requests to authenticated;
drop policy if exists cm_room_controls_member_read on public.cm_room_controls;
create policy cm_room_controls_member_read on public.cm_room_controls for select to authenticated using (public.cm_is_room_member(room_id));
drop policy if exists cm_room_resume_member_read on public.cm_room_resume_requests;
create policy cm_room_resume_member_read on public.cm_room_resume_requests for select to authenticated using (public.cm_is_room_member(room_id));

create or replace function public.cm_set_room_pause(p_room_id uuid,p_is_paused boolean)
returns bigint language plpgsql security definer set search_path=public,auth as $$
declare v_revision bigint;
begin
 if not exists(select 1 from public.cm_rooms where id=p_room_id and host_user_id=auth.uid() and status in ('auction','tournament')) then
  raise exception 'Only the room host can pause or resume the shared game.';
 end if;
 insert into public.cm_room_controls(room_id,is_paused,paused_by,revision,updated_at)
 values(p_room_id,p_is_paused,case when p_is_paused then auth.uid() else null end,1,now())
 on conflict(room_id) do update set is_paused=excluded.is_paused,paused_by=excluded.paused_by,
 revision=public.cm_room_controls.revision+1,updated_at=now()
 returning revision into v_revision;
 return v_revision;
end $$;

create or replace function public.cm_request_room_resume(p_room_id uuid)
returns uuid language plpgsql security definer set search_path=public,auth as $$
declare v_id uuid; v_name text;
begin
 if not exists(select 1 from public.cm_room_players where room_id=p_room_id and user_id=auth.uid() and is_host=false) then
  raise exception 'Only a friend player can request resume.';
 end if;
 if not exists(select 1 from public.cm_room_controls where room_id=p_room_id and is_paused=true) then
  raise exception 'Shared game is not paused.';
 end if;
 select display_name into v_name from public.cm_room_players where room_id=p_room_id and user_id=auth.uid();
 insert into public.cm_room_resume_requests(room_id,user_id,display_name)
 values(p_room_id,auth.uid(),v_name) returning request_id into v_id;
 return v_id;
exception when unique_violation then
 select request_id into v_id from public.cm_room_resume_requests where room_id=p_room_id and user_id=auth.uid() and status='pending' limit 1;
 return v_id;
end $$;

create or replace function public.cm_resolve_room_resume_request(p_room_id uuid,p_request_id uuid,p_accept boolean)
returns void language plpgsql security definer set search_path=public,auth as $$
begin
 if not exists(select 1 from public.cm_rooms where id=p_room_id and host_user_id=auth.uid()) then raise exception 'Only the host can process resume requests.'; end if;
 update public.cm_room_resume_requests set status=case when p_accept then 'accepted' else 'rejected' end,processed_at=now()
 where request_id=p_request_id and room_id=p_room_id and status='pending';
 if not found then raise exception 'Resume request is no longer pending.'; end if;
 if p_accept then perform public.cm_set_room_pause(p_room_id,false); end if;
end $$;

create or replace function public.cm_list_room_bid_requests(p_room_id uuid)
returns table(request_id uuid,user_id uuid,player_name text,amount numeric,display_name text,team_id text)
language plpgsql security definer set search_path=public,auth as $$
begin
 if not exists(select 1 from public.cm_rooms where id=p_room_id and host_user_id=auth.uid() and status='auction') then raise exception 'Only the host can view friend bid requests.'; end if;
 return query select q.request_id,q.user_id,q.player_name,q.amount,p.display_name,p.team_id
 from public.cm_room_bid_requests q join public.cm_room_players p on p.room_id=q.room_id and p.user_id=q.user_id
 where q.room_id=p_room_id and q.status='pending' order by q.created_at;
end $$;

-- Keep the existing v4.2 bid submission/finish RPCs but enforce one pending bid per friend.
create unique index if not exists cm_one_pending_bid_per_friend
 on public.cm_room_bid_requests(room_id,user_id) where status='pending';

revoke all on function public.cm_set_room_pause(uuid,boolean) from public;
revoke all on function public.cm_request_room_resume(uuid) from public;
revoke all on function public.cm_resolve_room_resume_request(uuid,uuid,boolean) from public;
revoke all on function public.cm_list_room_bid_requests(uuid) from public;
grant execute on function public.cm_set_room_pause(uuid,boolean) to authenticated;
grant execute on function public.cm_request_room_resume(uuid) to authenticated;
grant execute on function public.cm_resolve_room_resume_request(uuid,uuid,boolean) to authenticated;
grant execute on function public.cm_list_room_bid_requests(uuid) to authenticated;

do $$ begin
 if exists(select 1 from pg_publication where pubname='supabase_realtime') then
  begin alter publication supabase_realtime add table public.cm_room_controls; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.cm_room_resume_requests; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.cm_room_bid_requests; exception when duplicate_object then null; end;
 end if;
end $$;

create or replace function public.cm_room_available_teams(p_room_code text)
returns table(team_id text)
language plpgsql security definer set search_path=public,auth as $$
declare v_room_id uuid;
begin
 select id into v_room_id from public.cm_rooms where room_code=upper(trim(p_room_code)) and status='waiting';
 if v_room_id is null then raise exception 'Waiting room code not found.'; end if;
 return query select t.id from (values('MI'),('CSK'),('RCB'),('KKR'),('SRH'),('RR'),('DC'),('PBKS'),('GT'),('LSG')) as t(id)
 where not exists(select 1 from public.cm_room_players p where p.room_id=v_room_id and p.team_id=t.id) order by t.id;
end $$;
revoke all on function public.cm_room_available_teams(text) from public;
grant execute on function public.cm_room_available_teams(text) to authenticated;

create or replace function public.cm_submit_room_bid_request(p_room_id uuid,p_amount numeric,p_player_name text)
returns uuid language plpgsql security definer set search_path=public,auth as $$
declare v_id uuid;
begin
 if not exists(select 1 from public.cm_rooms where id=p_room_id and status='auction') then raise exception 'Room auction is not active.'; end if;
 if not exists(select 1 from public.cm_room_players where room_id=p_room_id and user_id=auth.uid() and is_host=false) then raise exception 'Only a joined friend can submit a bid request.'; end if;
 if p_player_name is null or length(trim(p_player_name)) not between 1 and 120 or p_amount<=0 then raise exception 'Invalid bid request.'; end if;
 insert into public.cm_room_bid_requests(room_id,user_id,player_name,amount) values(p_room_id,auth.uid(),trim(p_player_name),p_amount) returning request_id into v_id;
 return v_id;
exception when unique_violation then raise exception 'Your previous bid request is still pending. Wait for the host.';
end $$;

create or replace function public.cm_host_finish_bid_request(p_room_id uuid,p_request_id uuid,p_accepted boolean,p_reason text default null)
returns void language plpgsql security definer set search_path=public,auth as $$
begin
 if not exists(select 1 from public.cm_rooms where id=p_room_id and host_user_id=auth.uid() and status='auction') then raise exception 'Only the host can process bid requests.'; end if;
 update public.cm_room_bid_requests set status=case when p_accepted then 'accepted' else 'rejected' end,
 reason=left(coalesce(p_reason,''),160),processed_at=now()
 where request_id=p_request_id and room_id=p_room_id and status='pending';
 if not found then raise exception 'Bid request is no longer pending.'; end if;
end $$;
revoke all on function public.cm_submit_room_bid_request(uuid,numeric,text) from public;
revoke all on function public.cm_host_finish_bid_request(uuid,uuid,boolean,text) from public;
grant execute on function public.cm_submit_room_bid_request(uuid,numeric,text) to authenticated;
grant execute on function public.cm_host_finish_bid_request(uuid,uuid,boolean,text) to authenticated;

drop policy if exists cm_room_bid_requests_room_read on public.cm_room_bid_requests;
create policy cm_room_bid_requests_room_read on public.cm_room_bid_requests for select to authenticated
using (exists(select 1 from public.cm_rooms r where r.id=cm_room_bid_requests.room_id and r.host_user_id=auth.uid()) or user_id=auth.uid());
