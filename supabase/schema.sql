-- ============================================================================
-- Reshmi Begum Portfolio — Supabase PostgreSQL Schema
-- ============================================================================
-- Run this script in your Supabase Project -> SQL Editor.

create extension if not exists pgcrypto;

-- 1. Contact Form Submissions
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) >= 2),
  email text not null check (position('@' in email) > 1),
  subject text default 'Portfolio Inquiry',
  message text not null check (char_length(trim(message)) >= 5),
  source text not null default 'portfolio_web',
  created_at timestamptz not null default now()
);

-- 2. ReshmiAI Chatbot Telemetry Logs
create table if not exists public.chatbot_logs (
  id uuid primary key default gen_random_uuid(),
  session_id text not null default 'anonymous',
  user_message text not null,
  bot_reply text not null,
  provider text not null default 'fallback',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.contact_messages enable row level security;
alter table public.chatbot_logs enable row level security;

-- Drop existing policies if re-running script
drop policy if exists "Allow public insert on contact_messages" on public.contact_messages;
drop policy if exists "Allow public insert on chatbot_logs" on public.chatbot_logs;

-- Public Insert Policies (allows both Express backend and frontend Supabase client fallback)
create policy "Allow public insert on contact_messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

create policy "Allow public insert on chatbot_logs"
  on public.chatbot_logs
  for insert
  to anon, authenticated
  with check (true);

-- Optional indexes for dashboard filtering
create index if not exists idx_contact_messages_created_at
  on public.contact_messages (created_at desc);

create index if not exists idx_chatbot_logs_created_at
  on public.chatbot_logs (created_at desc);
