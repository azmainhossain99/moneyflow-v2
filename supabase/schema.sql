-- ============================================================
-- MoneyFlow v2 — Supabase Schema
-- Run this entire file in your Supabase SQL Editor
-- ============================================================

-- Profiles (extends auth.users)
create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text,
  avatar_url  text,
  currency    text not null default '৳',
  created_at  timestamptz not null default now()
);

-- Accounts
create table if not exists accounts (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users(id) on delete cascade,
  name             text not null,
  type             text not null, -- 'Cash' | 'Bank' | 'Mobile Banking' | 'Credit Card'
  color            text not null default '#6c63ff',
  opening_balance  numeric not null default 0,
  created_at       timestamptz not null default now()
);

-- Categories
create table if not exists categories (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  name        text not null,
  icon        text not null default '📦',
  type        text not null check (type in ('income', 'expense')),
  is_default  boolean not null default false,
  created_at  timestamptz not null default now()
);

-- Transactions
create table if not exists transactions (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references auth.users(id) on delete cascade,
  account_id     uuid not null references accounts(id) on delete cascade,
  to_account_id  uuid references accounts(id) on delete set null,
  type           text not null check (type in ('income', 'expense', 'transfer')),
  amount         numeric not null check (amount > 0),
  fee_amount     numeric not null default 0,
  category_id    uuid references categories(id) on delete set null,
  note           text,
  date           date not null,
  created_at     timestamptz not null default now()
);

-- Budgets
create table if not exists budgets (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  category_id  uuid not null references categories(id) on delete cascade,
  limit_amount numeric not null check (limit_amount > 0),
  period       text not null default 'monthly' check (period in ('monthly', 'weekly')),
  created_at   timestamptz not null default now(),
  unique (user_id, category_id)
);

-- Goals
create table if not exists goals (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  name            text not null,
  icon            text not null default '🎯',
  color           text not null default '#6c63ff',
  target_amount   numeric not null check (target_amount > 0),
  current_amount  numeric not null default 0,
  deadline        date,
  created_at      timestamptz not null default now()
);

-- Loans
create table if not exists loans (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references auth.users(id) on delete cascade,
  name           text not null,
  type           text not null check (type in ('given', 'taken')),
  amount         numeric not null check (amount > 0),
  interest_rate  numeric not null default 0,
  start_date     date not null,
  due_date       date,
  note           text,
  created_at     timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table profiles    enable row level security;
alter table accounts    enable row level security;
alter table categories  enable row level security;
alter table transactions enable row level security;
alter table budgets     enable row level security;
alter table goals       enable row level security;
alter table loans       enable row level security;

-- Profiles: users can only read/write their own row
create policy "profiles: own row" on profiles
  for all using (auth.uid() = id);

-- Accounts
create policy "accounts: own rows" on accounts
  for all using (auth.uid() = user_id);

-- Categories
create policy "categories: own rows" on categories
  for all using (auth.uid() = user_id);

-- Transactions
create policy "transactions: own rows" on transactions
  for all using (auth.uid() = user_id);

-- Budgets
create policy "budgets: own rows" on budgets
  for all using (auth.uid() = user_id);

-- Goals
create policy "goals: own rows" on goals
  for all using (auth.uid() = user_id);

-- Loans
create policy "loans: own rows" on loans
  for all using (auth.uid() = user_id);

-- ============================================================
-- Indexes for performance
-- ============================================================

create index if not exists idx_transactions_user_date
  on transactions (user_id, date desc);

create index if not exists idx_transactions_account
  on transactions (account_id);

create index if not exists idx_accounts_user
  on accounts (user_id);

create index if not exists idx_budgets_user
  on budgets (user_id);

-- ============================================================
-- Done! Your schema is ready.
-- ============================================================
