-- Synthetic local database only. Invoked by scripts/test-subscriptions-db.sh.
do $$
declare
  u uuid := '00000000-0000-4000-8000-000000000011';
  other uuid := '00000000-0000-4000-8000-000000000012';
  guest uuid := '00000000-0000-4000-8000-000000000013';
  r jsonb;
  lease uuid;
  bought jsonb := jsonb_build_object('environment', 'PRODUCTION', 'providerUpdatedAt', now(), 'purchases',
    jsonb_build_array(jsonb_build_object('id', 'tx-pass', 'store', 'play_store', 'productId', 'german_a1_pass', 'purchasedAt', now() - interval '1 hour')));
  pack jsonb := jsonb_build_object('id', 'tx-pack', 'store', 'play_store', 'productId', 'call_minutes_30', 'purchasedAt', now());
begin
  insert into auth.users (id, is_anonymous) values (u, false), (other, false), (guest, true);
  if has_function_privilege('authenticated', 'public.voka_pass(text,uuid,jsonb,boolean)', 'EXECUTE')
    or has_function_privilege('authenticated', 'public.voka_pass_call(uuid,uuid)', 'EXECUTE')
    or has_table_privilege('authenticated', 'public.voka_purchases', 'SELECT')
    or has_table_privilege('anon', 'public.voka_pass_products', 'UPDATE') then
    raise exception 'Client can reach purchases';
  end if;

  -- Switched off: calls work as before and nothing is asked of the store.
  r := public.voka_pass('prepare', u);
  if (r->>'syncAllowed')::boolean or (r->'config'->>'enabled')::boolean then raise exception 'Pass on by default'; end if;
  insert into public.voka_voice_leases (user_id) values (u) returning id into lease;
  r := public.voka_pass_call(u, lease);
  if not (r->>'allowed')::boolean or (r->>'pass')::boolean then raise exception 'Calls changed while switched off'; end if;
  delete from public.voka_voice_leases;

  insert into public.voka_pass_products values ('play_store', 'german_a1_pass', 'pass', 3600), ('play_store', 'call_minutes_30', 'minutes', 1800);
  update public.voka_pass_config set enabled = true, sales_enabled = true;

  -- One free call. One that drops at once is given back; a real one is not.
  insert into public.voka_voice_leases (user_id) values (guest) returning id into lease;
  r := public.voka_pass_call(guest, lease);
  if not (r->>'allowed')::boolean then raise exception 'Free call refused'; end if;
  update public.voka_voice_leases set call_id = 'rtc_a', expires_at = now() + interval '5 minutes' where id = lease;
  if (select expires_at > now() + interval '240 seconds' from public.voka_voice_leases where id = lease) then raise exception 'Free call too long'; end if;
  delete from public.voka_voice_leases where id = lease;
  if (public.voka_pass('read', guest)->>'freeCallUsed')::boolean then raise exception 'Dropped call was counted'; end if;
  insert into public.voka_voice_leases (user_id) values (guest) returning id into lease;
  perform public.voka_pass_call(guest, lease);
  update public.voka_voice_leases set call_id = 'rtc_b' where id = lease;
  update public.voka_voice_leases set started_at = now() - interval '90 seconds' where id = lease;
  delete from public.voka_voice_leases where id = lease;
  insert into public.voka_voice_leases (user_id) values (guest) returning id into lease;
  r := public.voka_pass_call(guest, lease);
  if r->>'reason' <> 'free-call-used' then raise exception 'Second free call'; end if;
  delete from public.voka_voice_leases;
  if not (public.voka_pass('read', guest)->>'freeCallUsed')::boolean then raise exception 'A refused call gave the free call back'; end if;
  r := public.voka_pass('save', guest, bought);
  if (r->>'owned')::boolean then raise exception 'Guest got the pass'; end if;

  -- Buying, once. The same answer again changes nothing; an older one is ignored.
  r := public.voka_pass('prepare', u);
  if not (r->>'syncAllowed')::boolean then raise exception 'First check refused'; end if;
  r := public.voka_pass('prepare', u, null, true);
  if (r->>'syncAllowed')::boolean then raise exception 'Store asked twice at once'; end if;
  r := public.voka_pass('save', u, bought);
  if not (r->>'owned')::boolean or (r->>'secondsLeft')::integer <> 3600 then raise exception 'Pass not granted: %', r; end if;
  r := public.voka_pass('save', u, jsonb_build_object('environment', 'PRODUCTION', 'providerUpdatedAt', now() - interval '1 minute', 'purchases', '[]'::jsonb));
  if not (r->>'owned')::boolean then raise exception 'An older answer removed the pass'; end if;
  r := public.voka_pass('save', u, jsonb_set(bought, '{purchases}', (bought->'purchases') || pack));
  if (r->>'secondsLeft')::integer <> 5400 then raise exception 'Minutes not added'; end if;

  -- A call takes its own seconds, from the oldest purchase first, whoever ends it.
  insert into public.voka_voice_leases (user_id) values (u) returning id into lease;
  perform public.voka_pass_call(u, lease);
  update public.voka_voice_leases set call_id = 'rtc_c', expires_at = now() + interval '5 minutes' where id = lease;
  update public.voka_voice_leases set started_at = now() - interval '200 seconds' where id = lease;
  delete from public.voka_voice_leases where id = lease;
  if (select used_seconds from public.voka_purchases where id = 'tx-pass') <> 200 then raise exception 'Call charged wrongly'; end if;
  perform public.voka_pass('save', u, jsonb_set(bought, '{purchases}', (bought->'purchases') || pack));
  if (public.voka_pass('read', u)->>'secondsLeft')::integer <> 5200 then raise exception 'A repeat check refilled minutes'; end if;
  -- The last seconds of one purchase and the first of the next.
  update public.voka_purchases set used_seconds = 3550 where id = 'tx-pass';
  insert into public.voka_voice_leases (user_id, call_id, paid_with, started_at, expires_at) values (u, 'rtc_d', 'minutes', now() - interval '80 seconds', now() + interval '1 minute');
  delete from public.voka_voice_leases;
  if (select used_seconds from public.voka_purchases where id = 'tx-pack') <> 30 then raise exception 'Charge did not carry over'; end if;
  -- An app that vanished is charged to the end of its call and no further.
  insert into public.voka_voice_leases (user_id, call_id, paid_with, started_at, expires_at) values (u, 'rtc_e', 'minutes', now() - interval '10 minutes', now() - interval '9 minutes');
  delete from public.voka_voice_leases;
  if (select used_seconds from public.voka_purchases where id = 'tx-pack') <> 90 then raise exception 'Vanished call overcharged'; end if;

  -- Out of minutes: the pass stays, calls stop, and a call never runs past what is left.
  update public.voka_purchases set used_seconds = call_seconds - 70 where id = 'tx-pack';
  update public.voka_purchases set used_seconds = call_seconds where id = 'tx-pass';
  insert into public.voka_voice_leases (user_id) values (u) returning id into lease;
  perform public.voka_pass_call(u, lease);
  update public.voka_voice_leases set call_id = 'rtc_f', expires_at = now() + interval '5 minutes' where id = lease;
  if (select expires_at > now() + interval '70 seconds' from public.voka_voice_leases where id = lease) then raise exception 'Call longer than the minutes left'; end if;
  update public.voka_voice_leases set started_at = now() - interval '20 seconds' where id = lease;
  delete from public.voka_voice_leases where id = lease;
  insert into public.voka_voice_leases (user_id) values (u) returning id into lease;
  r := public.voka_pass_call(u, lease);
  if r->>'reason' <> 'no-minutes' then raise exception 'Call without minutes'; end if;
  delete from public.voka_voice_leases;
  if not (public.voka_pass('read', u)->>'owned')::boolean then raise exception 'Pass lost with its minutes'; end if;

  -- Moving the pass to another account brings what is left of it, not fresh minutes.
  update public.voka_purchases set used_seconds = 3000 where id = 'tx-pass';
  r := public.voka_pass('save', other, bought);
  if not (r->>'owned')::boolean or (r->>'secondsLeft')::integer <> 600 then raise exception 'Transfer refilled minutes: %', r; end if;
  if (public.voka_pass('read', u)->>'owned')::boolean then raise exception 'Pass owned twice'; end if;

  -- A refund takes it away; deleting the account keeps no link to the person.
  r := public.voka_pass('save', other, jsonb_build_object('environment', 'PRODUCTION', 'providerUpdatedAt', now() + interval '1 second', 'purchases', '[]'::jsonb));
  if (r->>'owned')::boolean or (r->>'secondsLeft')::integer <> 0 then raise exception 'Refund kept the pass'; end if;
  begin
    perform public.voka_pass('save', other, bought || jsonb_build_object('environment', 'SANDBOX'));
    raise exception 'Test purchase accepted';
  exception when others then
    if sqlerrm <> 'Wrong purchase environment' then raise; end if;
  end;
  delete from auth.users where id in (u, other, guest);
  if exists (select 1 from public.voka_purchases where user_id is not null) then raise exception 'Purchase still names a deleted account'; end if;
  if (select used_seconds from public.voka_purchases where id = 'tx-pass') <> 3000 then raise exception 'Deleting an account refilled the pass'; end if;
end;
$$;
