create extension if not exists pgcrypto;

create table if not exists public.macro_empire_scores (
  id uuid primary key default gen_random_uuid(),
  player_name text not null
    check (char_length(trim(player_name)) between 2 and 60),
  score integer not null
    check (score between 0 and 1000),
  total_gdp_growth numeric not null,
  inflation numeric not null,
  unemployment numeric not null,
  debt_to_gdp numeric not null,
  approval numeric not null
    check (approval between 0 and 100),
  world_rank integer not null
    check (world_rank >= 1),
  created_at timestamptz not null default now()
);

alter table public.macro_empire_scores
enable row level security;

drop policy if exists
  "Public can read Macro Empire leaderboard"
on public.macro_empire_scores;

create policy
  "Public can read Macro Empire leaderboard"
on public.macro_empire_scores
for select
to anon
using (true);

drop policy if exists
  "Public can submit Macro Empire scores"
on public.macro_empire_scores;

create policy
  "Public can submit Macro Empire scores"
on public.macro_empire_scores
for insert
to anon
with check (
  char_length(trim(player_name)) between 2 and 60
  and score between 0 and 1000
  and approval between 0 and 100
  and world_rank >= 1
);

create index if not exists
  macro_empire_scores_score_idx
on public.macro_empire_scores
  (score desc, created_at asc);
