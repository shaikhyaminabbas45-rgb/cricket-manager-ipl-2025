-- Cricket Manager v4.2: host-controlled auction and friend bid request queue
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
alter table public.cm_room_bid_requests enable row level security;
revoke all on public.cm_room_bid_requests from anon,authenticated;
create or replace function public.cm_submit_room_bid_request(p_room_id uuid,p_amount numeric,p_player_name text)
returns uuid language plpgsql security definer set search_path=public,auth as $$
declare v_id uuid; v_room public.cm_rooms%rowtype;
begin
 select * into v_room from public.cm_rooms where id=p_room_id;
 if not found or v_room.status<>'auction' then raise exception 'Room auction is not active.'; end if;
 if not exists(select 1 from public.cm_room_players where room_id=p_room_id and user_id=auth.uid() and is_host=false) then raise exception 'Only a joined friend can submit a bid request.'; end if;
 if p_player_name is null or length(p_player_name)>120 or p_amount<=0 then raise exception 'Invalid bid request.'; end if;
 insert into public.cm_room_bid_requests(room_id,user_id,player_name,amount) values(p_room_id,auth.uid(),p_player_name,p_amount) returning request_id into v_id;
 return v_id;
end $$;
create or replace function public.cm_host_next_bid_request(p_room_id uuid)
returns table(request_id uuid,user_id uuid,player_name text,amount numeric)
language plpgsql security definer set search_path=public,auth as $$
begin
 if not exists(select 1 from public.cm_rooms where id=p_room_id and host_user_id=auth.uid() and status='auction') then raise exception 'Only the host can read bid requests.'; end if;
 return query with picked as (
  select q.request_id from public.cm_room_bid_requests q where q.room_id=p_room_id and q.status='pending' order by q.created_at for update skip locked limit 1
 ) update public.cm_room_bid_requests q set status='rejected',reason='Processing by host',processed_at=now()
 from picked where q.request_id=picked.request_id returning q.request_id,q.user_id,q.player_name,q.amount;
end $$;
create or replace function public.cm_host_finish_bid_request(p_room_id uuid,p_request_id uuid,p_accepted boolean,p_reason text default null)
returns void language plpgsql security definer set search_path=public,auth as $$
begin
 if not exists(select 1 from public.cm_rooms where id=p_room_id and host_user_id=auth.uid() and status='auction') then raise exception 'Only the host can process bid requests.'; end if;
 update public.cm_room_bid_requests set status=case when p_accepted then 'accepted' else 'rejected' end,reason=left(coalesce(p_reason,''),160),processed_at=now() where request_id=p_request_id and room_id=p_room_id;
end $$;
revoke all on function public.cm_submit_room_bid_request(uuid,numeric,text) from public;
revoke all on function public.cm_host_next_bid_request(uuid) from public;
revoke all on function public.cm_host_finish_bid_request(uuid,uuid,boolean,text) from public;
grant execute on function public.cm_submit_room_bid_request(uuid,numeric,text) to authenticated;
grant execute on function public.cm_host_next_bid_request(uuid) to authenticated;
grant execute on function public.cm_host_finish_bid_request(uuid,uuid,boolean,text) to authenticated;
