-- A third request budget: one short transcription for each line a learner says in a story.
alter table public.voka_ai_budget_config drop constraint if exists voka_ai_budget_config_kind_check;
alter table public.voka_ai_budget_config add constraint voka_ai_budget_config_kind_check
  check (kind in ('voice', 'assessment', 'speech'));
alter table public.voka_ai_daily_usage drop constraint if exists voka_ai_daily_usage_kind_check;
alter table public.voka_ai_daily_usage add constraint voka_ai_daily_usage_kind_check
  check (kind in ('voice', 'assessment', 'speech'));

-- An episode has four to six lines, so a guest can play about five and an account fifteen.
insert into public.voka_ai_budget_config (kind, guest_daily, account_daily, global_daily, cooldown_seconds)
values ('speech', 30, 100, 3000, 1)
on conflict (kind) do nothing;
