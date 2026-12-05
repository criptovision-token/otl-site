-- OrionTrustLabs website submissions.
-- Apply in the Supabase SQL editor or with the Supabase CLI.
-- Prefer an EU region (for example eu-central-1) for a Switzerland-based company.
-- The service role key is the only credential that should write these tables.
-- Do not place that key in NEXT_PUBLIC_ variables or client code.

create extension if not exists pgcrypto;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 120),
  work_email text not null check (char_length(work_email) between 3 and 200),
  company_name text not null check (char_length(company_name) between 1 and 160),
  job_title text check (job_title is null or char_length(job_title) <= 120),
  company_website text check (company_website is null or char_length(company_website) <= 300),
  inquiry_category text not null check (
    inquiry_category in (
      'General Inquiry',
      'Technology Partnership',
      'Platform Inquiry',
      'Engineering Collaboration',
      'Business Development',
      'Careers'
    )
  ),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now()
);

create table if not exists public.partnership_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 120),
  work_email text not null check (char_length(work_email) between 3 and 200),
  organization text not null check (char_length(organization) between 1 and 160),
  role_title text check (role_title is null or char_length(role_title) <= 120),
  organization_website text check (organization_website is null or char_length(organization_website) <= 300),
  collaboration_area text not null check (
    collaboration_area in (
      'Smart contract engineering',
      'Blockchain infrastructure development',
      'Protocol integration',
      'Security intelligence',
      'Research and development',
      'Joint technical initiatives'
    )
  ),
  relevant_experience text check (relevant_experience is null or char_length(relevant_experience) <= 4000),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now()
);

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text check (phone is null or char_length(phone) <= 40),
  country text not null check (char_length(country) between 1 and 80),
  position_interest text not null check (
    position_interest in (
      'Senior Blockchain Engineer',
      'Smart Contract Engineer',
      'Blockchain Infrastructure Engineer',
      'Backend Engineer',
      'Security Research Engineer',
      'DevOps and Infrastructure Engineer',
      'Technical Architect',
      'General engineering interest'
    )
  ),
  linkedin_url text check (linkedin_url is null or char_length(linkedin_url) <= 300),
  github_url text check (github_url is null or char_length(github_url) <= 300),
  years_experience integer not null check (years_experience >= 0 and years_experience <= 60),
  cv_storage_path text not null check (char_length(cv_storage_path) between 1 and 300),
  cv_file_name text not null check (char_length(cv_file_name) between 1 and 120),
  cv_mime_type text not null,
  cv_size_bytes integer not null check (cv_size_bytes > 0 and cv_size_bytes <= 4194304),
  additional_information text check (additional_information is null or char_length(additional_information) <= 5000),
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);
create index if not exists partnership_inquiries_created_at_idx on public.partnership_inquiries (created_at desc);
create index if not exists job_applications_created_at_idx on public.job_applications (created_at desc);

alter table public.contact_messages enable row level security;
alter table public.partnership_inquiries enable row level security;
alter table public.job_applications enable row level security;

-- No policies are created for anon or authenticated.
-- With RLS enabled and no policies, those roles cannot read or write.
-- The service role bypasses RLS and is used only by server-side route handlers.
revoke all on table public.contact_messages from anon, authenticated;
revoke all on table public.partnership_inquiries from anon, authenticated;
revoke all on table public.job_applications from anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'career-documents',
  'career-documents',
  false,
  4194304,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update
set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Private bucket. Do not add a public read policy.
-- Uploads are performed with the service role from the careers route handler.
