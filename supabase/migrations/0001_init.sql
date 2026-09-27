-- House Construction Expense Management System
-- Initial schema: expenses table, constraints, indexes, and Row Level Security.

create extension if not exists "pgcrypto";

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  description text not null check (char_length(trim(description)) > 0),
  amount numeric(12, 2) not null check (amount > 0),
  status text not null default 'pending' check (status in ('pending', 'paid')),
  expense_date date not null,
  payment_date date,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Enforce the app's core invariant at the database level too:
  -- pending expenses must never carry a payment date, and paid
  -- expenses must always have one.
  constraint status_payment_date_consistency check (
    (status = 'pending' and payment_date is null)
    or (status = 'paid' and payment_date is not null)
  )
);

create index if not exists idx_expenses_expense_date on public.expenses (expense_date desc);
create index if not exists idx_expenses_status on public.expenses (status);
create index if not exists idx_expenses_created_by on public.expenses (created_by);

-- Keep updated_at current on every row change.
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_expenses_updated_at on public.expenses;
create trigger trg_expenses_updated_at
  before update on public.expenses
  for each row
  execute function public.set_updated_at();

-- Row Level Security: every signed-in family member can see and manage
-- all household expenses (this is a shared family ledger, not a private
-- per-user one). The backend still authenticates every request via
-- Supabase Auth before it ever reaches these policies.
alter table public.expenses enable row level security;

drop policy if exists "Authenticated users can view expenses" on public.expenses;
create policy "Authenticated users can view expenses"
  on public.expenses for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can insert expenses" on public.expenses;
create policy "Authenticated users can insert expenses"
  on public.expenses for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated users can update expenses" on public.expenses;
create policy "Authenticated users can update expenses"
  on public.expenses for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated users can delete expenses" on public.expenses;
create policy "Authenticated users can delete expenses"
  on public.expenses for delete
  to authenticated
  using (true);
