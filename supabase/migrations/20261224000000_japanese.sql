-- Japanese joins the courses: usage counts and content reports accept it (reports also accept
-- Spanish, which was missing), and worst-case progress for every lesson now exceeds 256 KB, so
-- allow 512 KB. Clients still bound each lesson's history.
alter table public.voka_usage_days drop constraint if exists voka_usage_days_track_check;
alter table public.voka_usage_days
  add constraint voka_usage_days_track_check check (track in ('EN', 'DE', 'ES', 'JA'));

alter table public.ai_content_reports drop constraint if exists ai_content_reports_track_check;
alter table public.ai_content_reports
  add constraint ai_content_reports_track_check check (track in ('EN', 'DE', 'ES', 'JA'));

alter table public.user_learning_state drop constraint if exists foundations_bounded_object;
alter table public.user_learning_state
  add constraint foundations_bounded_object check (
    jsonb_typeof(foundations) = 'object' and octet_length(foundations::text) <= 524288
  );

create or replace function public.voka_record_usage(p_install_id uuid, p_day date, p_kind text, p_track text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_install_id is null or p_day is null
    or p_day not between current_date - 1 and current_date + 1
    or p_kind not in ('active_day', 'call_started', 'call_completed')
    or p_track not in ('EN', 'DE', 'ES', 'JA') then
    return;
  end if;
  insert into public.voka_usage_days (install_id, day, kind, track)
    values (p_install_id, p_day, p_kind, p_track)
    on conflict (install_id, day, kind, track)
    do update set count = least(public.voka_usage_days.count + 1, 100);
  delete from public.voka_usage_days
    where install_id = p_install_id and day < current_date - interval '13 months';
end;
$$;
