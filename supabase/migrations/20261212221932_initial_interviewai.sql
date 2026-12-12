create extension if not exists "pgcrypto";
create schema if not exists "InterviewAi Codebase";

grant usage on schema "InterviewAi Codebase" to authenticated, service_role;
grant select, insert, update, delete on all tables in schema "InterviewAi Codebase" to authenticated;
grant all on all tables in schema "InterviewAi Codebase" to service_role;
alter default privileges in schema "InterviewAi Codebase"
  grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema "InterviewAi Codebase"
  grant all on tables to service_role;

create table if not exists "InterviewAi Codebase".profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  education text,
  graduation_year integer,
  experience_level text,
  target_role text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".interview_templates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null,
  topics jsonb not null default '[]'::jsonb,
  difficulty text,
  question_types jsonb not null default '[]'::jsonb,
  question_count integer check (question_count between 1 and 20),
  duration_minutes integer check (duration_minutes > 0),
  interview_mode text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".scheduled_interviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  template_id uuid references "InterviewAi Codebase".interview_templates(id) on delete set null,
  configuration_snapshot jsonb not null default '{}'::jsonb,
  scheduled_at timestamptz not null,
  timezone text,
  recurrence_rule text,
  status text not null default 'scheduled',
  created_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".interview_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  scheduled_interview_id uuid references "InterviewAi Codebase".scheduled_interviews(id) on delete set null,
  title text not null,
  category text,
  configuration_snapshot jsonb not null default '{}'::jsonb,
  current_question_index integer not null default 0,
  total_questions integer not null default 0,
  status text not null default 'draft',
  started_at timestamptz,
  expires_at timestamptz,
  completed_at timestamptz,
  duration_seconds integer,
  paused_duration_seconds integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".interview_questions (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references "InterviewAi Codebase".interview_sessions(id) on delete cascade,
  question_number integer not null,
  question_text text not null,
  question_type text,
  topic text,
  difficulty text,
  options jsonb not null default '[]'::jsonb,
  maximum_marks integer not null default 10,
  created_at timestamptz not null default now(),
  unique (session_id, question_number)
);

create table if not exists "InterviewAi Codebase".question_answer_keys (
  question_id uuid primary key references "InterviewAi Codebase".interview_questions(id) on delete cascade,
  expected_answer text,
  evaluation_rubric jsonb not null default '{}'::jsonb,
  explanation text,
  hints jsonb not null default '[]'::jsonb
);
alter table "InterviewAi Codebase".question_answer_keys enable row level security;

create table if not exists "InterviewAi Codebase".chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references "InterviewAi Codebase".interview_sessions(id) on delete cascade,
  sender_role text not null,
  message_type text not null default 'text',
  message_content text not null,
  question_id uuid references "InterviewAi Codebase".interview_questions(id) on delete set null,
  sequence_number integer,
  idempotency_key text,
  created_at timestamptz not null default now(),
  unique (session_id, idempotency_key)
);

create table if not exists "InterviewAi Codebase".user_answers (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references "InterviewAi Codebase".interview_sessions(id) on delete cascade,
  question_id uuid not null references "InterviewAi Codebase".interview_questions(id) on delete cascade,
  answer_text text,
  selected_option text,
  time_taken_seconds integer,
  submitted_at timestamptz not null default now(),
  unique (session_id, question_id)
);

create table if not exists "InterviewAi Codebase".answer_evaluations (
  id uuid primary key default gen_random_uuid(),
  answer_id uuid not null references "InterviewAi Codebase".user_answers(id) on delete cascade,
  score integer not null,
  maximum_marks integer not null,
  accuracy integer,
  clarity integer,
  technical_understanding integer,
  strengths jsonb not null default '[]'::jsonb,
  weaknesses jsonb not null default '[]'::jsonb,
  feedback text,
  model_answer text,
  created_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".interview_reports (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null unique references "InterviewAi Codebase".interview_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  overall_score integer,
  total_marks integer,
  percentage integer,
  questions_answered integer,
  questions_skipped integer,
  accuracy_score integer,
  communication_score integer,
  technical_score integer,
  strengths jsonb not null default '[]'::jsonb,
  weaknesses jsonb not null default '[]'::jsonb,
  recommendations jsonb not null default '[]'::jsonb,
  final_feedback text,
  created_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".question_bank (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  difficulty text not null,
  question_type text not null,
  question_text text not null,
  options jsonb not null default '[]'::jsonb,
  maximum_marks integer not null default 10,
  created_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".user_preferences (
  id uuid primary key references auth.users(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  theme text not null default 'light',
  preferred_difficulty text,
  preferred_topics jsonb not null default '[]'::jsonb,
  daily_practice_goal integer not null default 1,
  timezone text,
  notification_preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".ai_usage_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  session_id uuid references "InterviewAi Codebase".interview_sessions(id) on delete set null,
  operation text,
  model text,
  input_tokens integer,
  output_tokens integer,
  request_status text,
  latency_ms integer,
  created_at timestamptz not null default now()
);

create table if not exists "InterviewAi Codebase".activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  action text not null,
  entity_type text,
  entity_id uuid,
  created_at timestamptz not null default now()
);

alter table "InterviewAi Codebase".profiles enable row level security;
alter table "InterviewAi Codebase".interview_templates enable row level security;
alter table "InterviewAi Codebase".scheduled_interviews enable row level security;
alter table "InterviewAi Codebase".interview_sessions enable row level security;
alter table "InterviewAi Codebase".interview_questions enable row level security;
alter table "InterviewAi Codebase".chat_messages enable row level security;
alter table "InterviewAi Codebase".user_answers enable row level security;
alter table "InterviewAi Codebase".answer_evaluations enable row level security;
alter table "InterviewAi Codebase".interview_reports enable row level security;
alter table "InterviewAi Codebase".question_bank enable row level security;
alter table "InterviewAi Codebase".user_preferences enable row level security;
alter table "InterviewAi Codebase".ai_usage_logs enable row level security;
alter table "InterviewAi Codebase".activity_logs enable row level security;

create policy "users manage own profile" on "InterviewAi Codebase".profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "users manage own templates" on "InterviewAi Codebase".interview_templates for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own schedules" on "InterviewAi Codebase".scheduled_interviews for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own sessions" on "InterviewAi Codebase".interview_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users read own questions" on "InterviewAi Codebase".interview_questions for select using (exists (select 1 from "InterviewAi Codebase".interview_sessions s where s.id = session_id and s.user_id = auth.uid()));
create policy "users manage own messages" on "InterviewAi Codebase".chat_messages for all using (exists (select 1 from "InterviewAi Codebase".interview_sessions s where s.id = session_id and s.user_id = auth.uid())) with check (exists (select 1 from "InterviewAi Codebase".interview_sessions s where s.id = session_id and s.user_id = auth.uid()));
create policy "users manage own answers" on "InterviewAi Codebase".user_answers for all using (exists (select 1 from "InterviewAi Codebase".interview_sessions s where s.id = session_id and s.user_id = auth.uid())) with check (exists (select 1 from "InterviewAi Codebase".interview_sessions s where s.id = session_id and s.user_id = auth.uid()));
create policy "users read own evaluations" on "InterviewAi Codebase".answer_evaluations for select using (exists (select 1 from "InterviewAi Codebase".user_answers a join "InterviewAi Codebase".interview_sessions s on s.id = a.session_id where a.id = answer_id and s.user_id = auth.uid()));
create policy "users read own reports" on "InterviewAi Codebase".interview_reports for select using (auth.uid() = user_id);
create policy "question bank authenticated read" on "InterviewAi Codebase".question_bank for select to authenticated using (true);
create policy "users manage own preferences" on "InterviewAi Codebase".user_preferences for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users read own usage" on "InterviewAi Codebase".ai_usage_logs for select using (auth.uid() = user_id);
create policy "users read own activity" on "InterviewAi Codebase".activity_logs for select using (auth.uid() = user_id);

create index if not exists idx_interview_sessions_user on "InterviewAi Codebase".interview_sessions(user_id, created_at desc);
create index if not exists idx_chat_messages_session on "InterviewAi Codebase".chat_messages(session_id, sequence_number);
create index if not exists idx_user_answers_session on "InterviewAi Codebase".user_answers(session_id);
create index if not exists idx_question_bank_topic on "InterviewAi Codebase".question_bank(topic, difficulty);
