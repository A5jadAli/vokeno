-- The German A1 Pass: one payment for the whole course with a stock of call minutes, and minute
-- packs on top. Everything starts switched off, so nothing changes until the owner configures it.

create table public.voka_pass_config (
  id boolean primary key default true check (id),
  enabled boolean not null default false,
  sales_enabled boolean not null default false,
  environment text not null default 'PRODUCTION' check (environment in ('PRODUCTION', 'SANDBOX')),
  -- The one call a learner without a purchase can make.
  free_call_seconds integer not null default 240 check (free_call_seconds between 60 and 300),
  check (not sales_enabled or enabled)
);
insert into public.voka_pass_config (id) values (true);

-- What the stores sell. A regional price with fewer minutes is its own product, offered only in
-- its countries. Rows with sales cannot be deleted: stop offering the product in the store instead.
create table public.voka_pass_products (
  store text not null check (store in ('play_store', 'app_store')),
  product_id text not null check (product_id <> ''),
  kind text not null check (kind in ('pass', 'minutes')),
  call_seconds integer not null check (call_seconds > 0),
  primary key (store, product_id)
);

-- One row per purchase, keyed by the provider's own id. The seconds used live on the purchase, not
-- on the account: a purchase that moves to another account brings what is left of it, and no more.
create table public.voka_purchases (
  id text primary key,
  user_id uuid references auth.users (id) on delete set null,
  store text not null,
  product_id text not null,
  environment text not null,
  call_seconds integer not null,
  used_seconds integer not null default 0 check (used_seconds between 0 and call_seconds),
  purchased_at timestamptz not null,
  revoked boolean not null default false,
  foreign key (store, product_id) references public.voka_pass_products (store, product_id)
);
create index voka_purchases_user on public.voka_purchases (user_id);

create table public.voka_pass_sync (
  user_id uuid primary key references auth.users (id) on delete cascade,
  provider_updated_at timestamptz,
  verified_at timestamptz,
  last_attempt_at timestamptz
);

alter table public.voka_pass_config enable row level security;
alter table public.voka_pass_products enable row level security;
alter table public.voka_purchases enable row level security;
alter table public.voka_pass_sync enable row level security;
revoke all on public.voka_pass_config, public.voka_pass_products, public.voka_purchases, public.voka_pass_sync from public, anon, authenticated;
grant all on public.voka_pass_config, public.voka_pass_products, public.voka_purchases, public.voka_pass_sync to service_role;

-- What a learner owns. 'prepare' says whether the store may be asked now, 'save' stores its answer.
create function public.voka_pass(p_action text, p_user_id uuid, p_snapshot jsonb default null, p_force boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  c public.voka_pass_config;
  s public.voka_pass_sync;
  known_user boolean;
  sync_allowed boolean := false;
  owned boolean;
  seconds_left integer;
begin
  if p_action not in ('read', 'prepare', 'save') then raise exception 'Invalid pass action'; end if;
  select * into strict c from public.voka_pass_config where id;
  select exists (select 1 from auth.users where id = p_user_id and not coalesce(is_anonymous, false)) into known_user;
  if known_user and p_action <> 'read' then
    perform pg_advisory_xact_lock(hashtextextended('voka-pass-' || p_user_id::text, 0));
    insert into public.voka_pass_sync (user_id) values (p_user_id) on conflict do nothing;
    select * into s from public.voka_pass_sync where user_id = p_user_id;
    if p_action = 'prepare' then
      if c.enabled and (p_force or s.verified_at is null or s.verified_at < now() - interval '1 day')
        and (s.last_attempt_at is null or s.last_attempt_at < now() - interval '10 seconds') then
        update public.voka_pass_sync set last_attempt_at = now() where user_id = p_user_id;
        sync_allowed := true;
      end if;
    else
      if p_snapshot->>'environment' is distinct from c.environment then raise exception 'Wrong purchase environment'; end if;
      -- The provider's own clock decides which answer is newer, not the order they arrive in.
      if s.provider_updated_at is null or (p_snapshot->>'providerUpdatedAt')::timestamptz >= s.provider_updated_at then
        insert into public.voka_purchases (id, user_id, store, product_id, environment, call_seconds, purchased_at)
          select x.id, p_user_id, p.store, p.product_id, c.environment, p.call_seconds, x."purchasedAt"
          from jsonb_to_recordset(p_snapshot->'purchases') as x (id text, store text, "productId" text, "purchasedAt" timestamptz)
          join public.voka_pass_products p on p.store = x.store and p.product_id = x."productId"
          on conflict (id) do update set user_id = excluded.user_id, revoked = false;
        -- What the store no longer lists was refunded or moved to another account.
        update public.voka_purchases set revoked = true
          where user_id = p_user_id and environment = c.environment and not revoked
            and id not in (select x.id from jsonb_to_recordset(p_snapshot->'purchases') as x (id text));
        update public.voka_pass_sync set verified_at = now(),
          provider_updated_at = (p_snapshot->>'providerUpdatedAt')::timestamptz where user_id = p_user_id;
      end if;
    end if;
  end if;
  select coalesce(bool_or(p.kind = 'pass'), false), coalesce(sum(b.call_seconds - b.used_seconds), 0)
    into owned, seconds_left
    from public.voka_purchases b join public.voka_pass_products p using (store, product_id)
    where b.user_id = p_user_id and b.environment = c.environment and not b.revoked;
  return jsonb_build_object(
    'config', jsonb_build_object('enabled', c.enabled,
      'salesEnabled', c.sales_enabled and exists (select 1 from public.voka_pass_products where kind = 'pass'),
      'environment', c.environment,
      'products', (select coalesce(jsonb_agg(jsonb_build_object('store', store, 'id', product_id, 'kind', kind, 'callSeconds', call_seconds)), '[]'::jsonb) from public.voka_pass_products)),
    'knownUser', known_user, 'syncAllowed', sync_allowed,
    'owned', c.enabled and owned, 'secondsLeft', seconds_left,
    'freeCallUsed', exists (select 1 from public.voka_unit_calls where user_id = p_user_id and call_id = 'free-call'));
end;
$$;
revoke all on function public.voka_pass(text, uuid, jsonb, boolean) from public, anon, authenticated;
grant execute on function public.voka_pass(text, uuid, jsonb, boolean) to service_role;

-- How a call is paid for. Set on the lease once, before the call starts.
alter table public.voka_voice_leases
  add column paid_with text check (paid_with in ('free', 'minutes')),
  add column max_seconds integer,
  add column started_at timestamptz;

create function public.voka_pass_call(p_user_id uuid, p_lease_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  c public.voka_pass_config;
  bought boolean;
  seconds_left integer;
begin
  select * into strict c from public.voka_pass_config where id;
  if not c.enabled then return jsonb_build_object('allowed', true, 'pass', false); end if;
  select count(*) > 0, coalesce(sum(call_seconds - used_seconds), 0) into bought, seconds_left
    from public.voka_purchases where user_id = p_user_id and environment = c.environment and not revoked;
  if bought then
    -- Less than a minute is not a conversation.
    if seconds_left < 60 then return jsonb_build_object('allowed', false, 'reason', 'no-minutes'); end if;
    update public.voka_voice_leases set paid_with = 'minutes', max_seconds = seconds_left
      where id = p_lease_id and user_id = p_user_id;
  else
    insert into public.voka_unit_calls (user_id, call_id) values (p_user_id, 'free-call') on conflict do nothing;
    if not found then return jsonb_build_object('allowed', false, 'reason', 'free-call-used'); end if;
    update public.voka_voice_leases set paid_with = 'free', max_seconds = c.free_call_seconds
      where id = p_lease_id and user_id = p_user_id;
  end if;
  return jsonb_build_object('allowed', true, 'pass', true);
end;
$$;
revoke all on function public.voka_pass_call(uuid, uuid) from public, anon, authenticated;
grant execute on function public.voka_pass_call(uuid, uuid) to service_role;

-- The clock starts when the call connects, and the call ends by the last second paid for.
create function public.voka_call_started() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.started_at := now();
  new.expires_at := least(new.expires_at, now() + make_interval(secs => coalesce(new.max_seconds, 300)));
  return new;
end;
$$;
create trigger voka_call_started before update of call_id on public.voka_voice_leases
  for each row when (old.call_id is null and new.call_id is not null) execute function public.voka_call_started();

-- Every way a call ends removes its lease, so this is the one place a call is charged.
create function public.voka_call_ended() returns trigger language plpgsql security definer set search_path = '' as $$
declare
  owed integer := coalesce(ceil(extract(epoch from least(now(), old.expires_at) - old.started_at)), 0)::integer;
  item record;
  part integer;
begin
  if old.paid_with = 'free' then
    -- A call that never connected, or dropped at once, was not the free call.
    if owed < 30 then delete from public.voka_unit_calls where user_id = old.user_id and call_id = 'free-call'; end if;
  elsif old.paid_with = 'minutes' then
    for item in select id, call_seconds - used_seconds as remaining from public.voka_purchases
      where user_id = old.user_id and not revoked and used_seconds < call_seconds
      order by purchased_at, id for update
    loop
      exit when owed <= 0;
      part := least(owed, item.remaining);
      update public.voka_purchases set used_seconds = used_seconds + part where id = item.id;
      owed := owed - part;
    end loop;
  end if;
  return old;
end;
$$;
create trigger voka_call_ended before delete on public.voka_voice_leases
  for each row execute function public.voka_call_ended();
revoke all on function public.voka_call_started(), public.voka_call_ended() from public, anon, authenticated;
