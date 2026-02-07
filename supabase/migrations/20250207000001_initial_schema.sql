-- ============================================================
-- DIFF — Core Database Schema
-- Migration: 001_initial_schema
-- ============================================================

-- Enable pgvector for embedding similarity
create extension if not exists vector;

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================================
-- ENUMS
-- ============================================================

create type context_type as enum (
  'summer_school', 'job', 'collaboration', 'conference', 'custom'
);

create type diff_session_status as enum (
  'draft', 'analyzing', 'active', 'completed'
);

create type gap_status as enum (
  'red', 'yellow', 'green'
);

create type artifact_type as enum (
  'blog_post', 'code_repo', 'notebook', 'paper_draft',
  'visualization', 'web_app', 'research_proposal', 'literature_review'
);

create type project_status as enum (
  'planned', 'in_progress', 'completed', 'skipped'
);

create type artifact_status as enum (
  'draft', 'published'
);

-- ============================================================
-- TABLES
-- ============================================================

-- Users (extends Supabase auth.users)
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text not null default '',
  github_url text,
  portfolio_url text,
  avatar_url text,
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Target Contexts
create table public.target_contexts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  source_url text,
  source_text text,
  context_type context_type not null default 'custom',
  deadline date,
  parsed_data jsonb,          -- Structured LLM output
  raw_content text,           -- Original fetched/uploaded content
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Competency Areas (extracted from target contexts)
create table public.competency_areas (
  id uuid primary key default uuid_generate_v4(),
  target_context_id uuid not null references public.target_contexts(id) on delete cascade,
  name text not null,
  description text not null default '',
  weight float not null default 0.5 check (weight >= 0 and weight <= 1),
  prerequisites text[] not null default '{}',
  evidence_signals text[] not null default '{}',
  embedding vector(1536),     -- For semantic similarity matching
  created_at timestamptz not null default now()
);

-- Diff Sessions (a user analyzing their gap against a target)
create table public.diff_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  target_context_id uuid not null references public.target_contexts(id) on delete cascade,
  status diff_session_status not null default 'draft',
  prep_start_date date,
  prep_end_date date,
  self_assessment jsonb,      -- User's manual self-assessment input
  github_data jsonb,          -- Parsed GitHub profile data
  resume_data jsonb,          -- Parsed resume/CV data
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Gap Scores (per competency area per diff session)
create table public.gap_scores (
  id uuid primary key default uuid_generate_v4(),
  diff_session_id uuid not null references public.diff_sessions(id) on delete cascade,
  competency_area_id uuid not null references public.competency_areas(id) on delete cascade,
  score float not null default 0 check (score >= 0 and score <= 1),
  status gap_status not null default 'red',
  evidence jsonb not null default '[]',
  ai_reasoning text,
  bridge_strategy text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Each competency scored once per session
  unique (diff_session_id, competency_area_id)
);

-- Build Projects (generated action items)
create table public.build_projects (
  id uuid primary key default uuid_generate_v4(),
  diff_session_id uuid not null references public.diff_sessions(id) on delete cascade,
  title text not null,
  description text not null default '',
  week_number int not null,
  estimated_hours float not null default 4,
  artifact_type artifact_type not null,
  target_gaps uuid[] not null default '{}',    -- References gap_scores.id
  key_activities text[] not null default '{}',
  resources text[] not null default '{}',
  publish_channel text,
  status project_status not null default 'planned',
  sequence_order int not null default 0,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

-- Artifacts (published outputs from build projects)
create table public.artifacts (
  id uuid primary key default uuid_generate_v4(),
  build_project_id uuid references public.build_projects(id) on delete set null,
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  type artifact_type not null,
  url text not null,
  description text not null default '',
  published_at timestamptz,
  status artifact_status not null default 'draft',
  created_at timestamptz not null default now()
);

-- Gap Score History (track progression over time)
create table public.gap_score_history (
  id uuid primary key default uuid_generate_v4(),
  gap_score_id uuid not null references public.gap_scores(id) on delete cascade,
  score float not null,
  status gap_status not null,
  recorded_at timestamptz not null default now()
);

-- ============================================================
-- INDEXES
-- ============================================================

create index idx_target_contexts_user on public.target_contexts(user_id);
create index idx_competency_areas_target on public.competency_areas(target_context_id);
create index idx_diff_sessions_user on public.diff_sessions(user_id);
create index idx_diff_sessions_target on public.diff_sessions(target_context_id);
create index idx_gap_scores_session on public.gap_scores(diff_session_id);
create index idx_gap_scores_competency on public.gap_scores(competency_area_id);
create index idx_build_projects_session on public.build_projects(diff_session_id);
create index idx_build_projects_status on public.build_projects(status);
create index idx_artifacts_user on public.artifacts(user_id);
create index idx_artifacts_project on public.artifacts(build_project_id);
create index idx_gap_score_history_gap on public.gap_score_history(gap_score_id);

-- Vector similarity index for competency matching
create index idx_competency_embedding on public.competency_areas
  using ivfflat (embedding vector_cosine_ops) with (lists = 100);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.users enable row level security;
alter table public.target_contexts enable row level security;
alter table public.competency_areas enable row level security;
alter table public.diff_sessions enable row level security;
alter table public.gap_scores enable row level security;
alter table public.build_projects enable row level security;
alter table public.artifacts enable row level security;
alter table public.gap_score_history enable row level security;

-- Users can only see/edit their own data
create policy "Users can view own profile"
  on public.users for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.users for update using (auth.uid() = id);

-- Target contexts: users see their own
create policy "Users can CRUD own targets"
  on public.target_contexts for all using (auth.uid() = user_id);

-- Competency areas: visible if user owns the target context
create policy "Users can view own competencies"
  on public.competency_areas for select
  using (target_context_id in (
    select id from public.target_contexts where user_id = auth.uid()
  ));

-- Diff sessions: users see their own
create policy "Users can CRUD own diffs"
  on public.diff_sessions for all using (auth.uid() = user_id);

-- Gap scores: visible if user owns the diff session
create policy "Users can view own gap scores"
  on public.gap_scores for all
  using (diff_session_id in (
    select id from public.diff_sessions where user_id = auth.uid()
  ));

-- Build projects: visible if user owns the diff session
create policy "Users can CRUD own projects"
  on public.build_projects for all
  using (diff_session_id in (
    select id from public.diff_sessions where user_id = auth.uid()
  ));

-- Artifacts: users see their own + public portfolios
create policy "Users can CRUD own artifacts"
  on public.artifacts for all using (auth.uid() = user_id);
create policy "Published artifacts are public"
  on public.artifacts for select using (status = 'published');

-- Gap score history: follows gap_scores access
create policy "Users can view own gap history"
  on public.gap_score_history for select
  using (gap_score_id in (
    select gs.id from public.gap_scores gs
    join public.diff_sessions ds on gs.diff_session_id = ds.id
    where ds.user_id = auth.uid()
  ));

-- ============================================================
-- FUNCTIONS
-- ============================================================

-- Auto-update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at_users
  before update on public.users
  for each row execute function public.handle_updated_at();

create trigger set_updated_at_target_contexts
  before update on public.target_contexts
  for each row execute function public.handle_updated_at();

create trigger set_updated_at_diff_sessions
  before update on public.diff_sessions
  for each row execute function public.handle_updated_at();

create trigger set_updated_at_gap_scores
  before update on public.gap_scores
  for each row execute function public.handle_updated_at();

-- Auto-create user profile on auth signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Record gap score history on update
create or replace function public.record_gap_history()
returns trigger as $$
begin
  if old.score is distinct from new.score then
    insert into public.gap_score_history (gap_score_id, score, status)
    values (new.id, new.score, new.status);
  end if;
  return new;
end;
$$ language plpgsql;

create trigger on_gap_score_changed
  after update on public.gap_scores
  for each row execute function public.record_gap_history();

-- Compute overall readiness for a diff session
create or replace function public.get_readiness_score(session_id uuid)
returns float as $$
  select coalesce(
    sum(gs.score * ca.weight) / nullif(sum(ca.weight), 0),
    0
  )
  from public.gap_scores gs
  join public.competency_areas ca on gs.competency_area_id = ca.id
  where gs.diff_session_id = session_id;
$$ language sql stable;
