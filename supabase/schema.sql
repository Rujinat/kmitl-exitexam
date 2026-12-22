-- ============================================================================
-- KMITL TOEIC Quest — Supabase Database Schema
-- ============================================================================
-- วิธีใช้งาน (How to use):
-- 1. เปิดโปรเจกต์ของคุณใน Supabase Dashboard (https://supabase.com/dashboard)
-- 2. ไปที่เมนู "SQL Editor" ทางด้านซ้าย แล้วกด "+ New query"
-- 3. คัดลอกโค้ดทั้งหมดในไฟล์นี้ไปวาง (Copy & Paste) แล้วกดปุ่ม "Run"
-- 4. ระบบจะสร้างทั้ง 5 ตาราง, ตั้งค่าความปลอดภัย (RLS), และ Trigger อัตโนมัติให้ทันที
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. ตาราง profiles: เก็บข้อมูลโปรไฟล์ผู้เรียน, XP, Streak และคะแนนคาดการณ์ TOEIC
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'KMITL Learner',
  avatar_url text,
  email text,
  target_score integer not null default 500,
  total_xp integer not null default 0,
  weekly_xp integer not null default 0,
  streak_days integer not null default 1,
  hearts integer not null default 5,
  estimated_toeic integer not null default 350,
  known_flashcards text[] not null default '{}',
  exam_date text,
  daily_goal_questions integer not null default 15,
  daily_questions_done integer not null default 0,
  daily_progress_date text not null default to_char(now(), 'YYYY-MM-DD'),
  onboarding_completed boolean not null default false,
  last_active_date text not null default to_char(now(), 'YYYY-MM-DD'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index ช่วยให้หน้า Leaderboard ดึงอันดับ Top 25 ได้รวดเร็ว
create index if not exists idx_profiles_weekly_xp on public.profiles (weekly_xp desc);
create index if not exists idx_profiles_total_xp on public.profiles (total_xp desc);

-- ----------------------------------------------------------------------------
-- 2. ตาราง lesson_progress: เก็บความก้าวหน้าและดาว (0-3) ของแต่ละบทเรียน
-- ----------------------------------------------------------------------------
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  best_score integer not null default 0 check (best_score >= 0 and best_score <= 100),
  stars integer not null default 0 check (stars >= 0 and stars <= 3),
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- ----------------------------------------------------------------------------
-- 3. ตาราง skill_stats: เก็บสถิติความแม่นยำแยก 6 ทักษะ (vocab, grammar, reading, listening, speaking, writing)
-- ----------------------------------------------------------------------------
create table if not exists public.skill_stats (
  user_id uuid not null references auth.users(id) on delete cascade,
  skill text not null check (skill in ('vocab', 'grammar', 'reading', 'listening', 'speaking', 'writing')),
  correct integer not null default 0 check (correct >= 0),
  total integer not null default 0 check (total >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, skill)
);

-- ----------------------------------------------------------------------------
-- 4. ตาราง mistakes: เก็บข้อที่ผู้เรียนตอบผิดเพื่อนำกลับมาทบทวนใน Mistake Bank
-- ----------------------------------------------------------------------------
create table if not exists public.mistakes (
  id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  wrong_index integer not null check (wrong_index >= 0 and wrong_index <= 3),
  resolved boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- ----------------------------------------------------------------------------
-- 5. ตาราง mock_attempts: เก็บประวัติการทำ Mini Mock Test พร้อมคะแนนคาดการณ์
-- ----------------------------------------------------------------------------
create table if not exists public.mock_attempts (
  id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  score integer not null default 0,
  total_questions integer not null default 10,
  estimated_toeic integer not null default 350,
  time_spent_sec integer not null default 0,
  skill_breakdown jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- ============================================================================
-- Row Level Security (RLS): กำหนดสิทธิ์การเข้าถึงข้อมูลอย่างปลอดภัย
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.skill_stats enable row level security;
alter table public.mistakes enable row level security;
alter table public.mock_attempts enable row level security;

-- ---- Policies สำหรับ profiles ----
-- ทุกคนสามารถอ่านข้อมูล Leaderboard (id, display_name, avatar_url, total_xp, weekly_xp, streak_days, estimated_toeic) ได้
drop policy if exists "Public leaderboard read on profiles" on public.profiles;
create policy "Public leaderboard read on profiles"
  on public.profiles
  for select
  using (true);

-- ผู้ใช้สร้าง/แก้ไข/ลบได้เฉพาะโปรไฟล์ของตัวเองเท่านั้น
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users can delete own profile" on public.profiles;
create policy "Users can delete own profile"
  on public.profiles
  for delete
  using (auth.uid() = id);

-- ---- Policies สำหรับ lesson_progress ----
drop policy if exists "Users manage own lesson_progress" on public.lesson_progress;
create policy "Users manage own lesson_progress"
  on public.lesson_progress
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---- Policies สำหรับ skill_stats ----
drop policy if exists "Users manage own skill_stats" on public.skill_stats;
create policy "Users manage own skill_stats"
  on public.skill_stats
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---- Policies สำหรับ mistakes ----
drop policy if exists "Users manage own mistakes" on public.mistakes;
create policy "Users manage own mistakes"
  on public.mistakes
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---- Policies สำหรับ mock_attempts ----
drop policy if exists "Users manage own mock_attempts" on public.mock_attempts;
create policy "Users manage own mock_attempts"
  on public.mock_attempts
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ============================================================================
-- Trigger: สร้างแถวในตาราง profiles อัตโนมัติทันทีที่มีผู้ใช้สมัครสมาชิกใหม่
-- ============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  default_name text;
begin
  -- ดึงชื่อจาก Google OAuth metadata หรือใช้ชื่อหน้า @ ของอีเมล
  default_name := coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    split_part(coalesce(new.email, 'KMITL Learner'), '@', 1)
  );

  insert into public.profiles (id, display_name, avatar_url, email)
  values (
    new.id,
    default_name,
    new.raw_user_meta_data ->> 'avatar_url',
    new.email
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

-- ผูก Trigger เข้ากับ auth.users เมื่อมีการ INSERT ผู้ใช้ใหม่
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ============================================================================
-- Migration v2 (สำหรับฐานข้อมูลที่สร้างตารางไปแล้ว — รันซ้ำได้ปลอดภัย 100%)
-- ============================================================================
alter table public.profiles add column if not exists exam_date text;
alter table public.profiles add column if not exists daily_goal_questions integer not null default 15;
alter table public.profiles add column if not exists daily_questions_done integer not null default 0;
alter table public.profiles add column if not exists daily_progress_date text not null default to_char(now(), 'YYYY-MM-DD');
alter table public.profiles add column if not exists onboarding_completed boolean not null default false;

-- ============================================================================
-- Migration v3 (ขยายระบบเป็น 6 ทักษะ: เพิ่ม speaking & writing — รันซ้ำได้ปลอดภัย 100%)
-- ============================================================================
alter table public.skill_stats drop constraint if exists skill_stats_skill_check;
alter table public.skill_stats add constraint skill_stats_skill_check
  check (skill in ('vocab', 'grammar', 'reading', 'listening', 'speaking', 'writing'));
