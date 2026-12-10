-- ============================================================================
-- MUTHAYAMMAL COLLEGE OF ARTS AND SCIENCE (AUTONOMOUS)
-- Supabase PostgreSQL Schema & Row-Level Security Policies
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. User Role Profiles (linked to Supabase Auth users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null check (role in ('admin', 'student', 'faculty')) default 'student',
  register_number text unique,
  department text,
  created_at timestamptz not null default now()
);

-- 2. Admissions Enquiries (Public Insert, Admin Read/Update/Delete)
create table if not exists public.admissions_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  city_district text not null,
  level text not null check (level in ('UG', 'PG', 'Diploma', 'Ph.D.')),
  department text not null,
  programme text not null,
  previous_qualification text not null,
  marks_percentage text not null,
  hostel_required boolean not null default false,
  remarks text,
  status text not null check (status in ('Pending', 'Under Review', 'Shortlisted', 'Contacted', 'Enrolled')) default 'Pending',
  created_at timestamptz not null default now()
);

-- 3. Contact Messages (Public Insert, Admin Read/Update/Delete)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  phone text,
  category text not null default 'General Enquiry',
  subject text not null,
  message text not null,
  status text not null check (status in ('Unread', 'Replied', 'Archived')) default 'Unread',
  created_at timestamptz not null default now()
);

-- 4. Faculty Directory (Public Read, Admin Write)
create table if not exists public.faculty_directory (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  designation text not null,
  department text not null,
  academy text not null,
  qualification text not null,
  specialization text not null,
  email text,
  is_hod boolean not null default false,
  is_dean boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. News & Events (Public Read, Admin Write)
create table if not exists public.news_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Academic', 'Placement', 'Achievement', 'Cultural', 'Research', 'Notice')),
  event_date date not null,
  venue text not null,
  summary text not null,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Student Academic Records (Student reads own record; Admin manages all)
create table if not exists public.student_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  register_number text not null unique,
  full_name text not null,
  programme text not null,
  department text not null,
  semester integer not null check (semester between 1 and 6),
  batch text not null,
  attendance_percent numeric(5,2) not null default 0,
  cgpa numeric(4,2) not null default 0,
  mentor_name text not null,
  fee_status text not null check (fee_status in ('Paid', 'Partial', 'Pending')) default 'Paid',
  subjects jsonb not null default '[]'::jsonb,
  notices jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.admissions_enquiries enable row level security;
alter table public.contact_messages enable row level security;
alter table public.faculty_directory enable row level security;
alter table public.news_events enable row level security;
alter table public.student_records enable row level security;

-- Helper function to check admin role
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Profiles
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

-- Admissions: anyone can submit enquiry, only admins can read/manage
create policy "Public can submit admission enquiry" on public.admissions_enquiries
  for insert with check (true);
create policy "Admins manage admission enquiries" on public.admissions_enquiries
  for all using (public.is_admin());

-- Contact messages: anyone can submit, only admins can read/manage
create policy "Public can submit contact message" on public.contact_messages
  for insert with check (true);
create policy "Admins manage contact messages" on public.contact_messages
  for all using (public.is_admin());

-- Faculty Directory: public read, admin write
create policy "Public read faculty" on public.faculty_directory
  for select using (true);
create policy "Admins manage faculty" on public.faculty_directory
  for all using (public.is_admin());

-- News & Events: public read, admin write
create policy "Public read news events" on public.news_events
  for select using (true);
create policy "Admins manage news events" on public.news_events
  for all using (public.is_admin());

-- Student Records: authenticated student reads own row, admin manages all
create policy "Students read own record" on public.student_records
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Admins manage student records" on public.student_records
  for all using (public.is_admin());
