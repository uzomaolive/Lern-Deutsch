-- Lern Deutsch cloud progress table.
-- Run this in the Supabase SQL editor once per project.
-- The client uses only the public publishable/anon key; row level security
-- keeps every learner's progress private to their own account.

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default timezone('utc', now()),
  constraint user_progress_state_size check (pg_column_size(state) < 1048576)
);

alter table public.user_progress enable row level security;

revoke all on public.user_progress from anon;
grant select, insert, update, delete on public.user_progress to authenticated;

drop policy if exists "Users can view own progress" on public.user_progress;
create policy "Users can view own progress"
on public.user_progress
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can create own progress" on public.user_progress;
create policy "Users can create own progress"
on public.user_progress
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own progress" on public.user_progress;
create policy "Users can update own progress"
on public.user_progress
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own progress" on public.user_progress;
create policy "Users can delete own progress"
on public.user_progress
for delete
to authenticated
using ((select auth.uid()) = user_id);
