-- SubSnap 001: accounts, cloud sync, email reminders. Run once in Supabase > SQL Editor.
create table public.profiles(
 id uuid primary key references auth.users(id) on delete cascade,
 email text, currency text not null default 'USD',
 reminders_enabled boolean not null default true,
 reminder_days_before int not null default 3 check (reminder_days_before in (1,2,3,7)),
 plan text not null default 'free', created_at timestamptz not null default now());
create table public.subscriptions(
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 80), slug text,
 category text not null default 'Other',
 price numeric(10,2) not null check (price >= 0), currency text not null default 'USD',
 billing_cycle text not null default 'monthly' check (billing_cycle in ('monthly','yearly')),
 next_renewal_date date not null, is_free_trial boolean not null default false, trial_end_date date,
 is_rarely_used boolean not null default false,
 tag text not null default 'personal' check (tag in ('personal','work')),
 notes text check (char_length(notes) <= 200),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index subscriptions_user_idx on public.subscriptions(user_id);
create table public.reminder_logs(
 id uuid primary key default gen_random_uuid(),
 subscription_id uuid not null references public.subscriptions(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 reminder_type text not null check (reminder_type in ('trial_ending','renewal_upcoming')),
 target_date date not null, sent_at timestamptz not null default now(),
 unique (subscription_id, reminder_type, target_date));
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.reminder_logs enable row level security;
create policy "own profile read" on public.profiles for select using (id = auth.uid());
create policy "own profile update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- Users may only change these columns; they can never edit their own plan or email.
revoke update on public.profiles from authenticated, anon;
grant update (currency, reminders_enabled, reminder_days_before) on public.profiles to authenticated;
create policy "own subs read" on public.subscriptions for select using (user_id = auth.uid());
create policy "own subs insert" on public.subscriptions for insert with check (user_id = auth.uid());
create policy "own subs update" on public.subscriptions for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own subs delete" on public.subscriptions for delete using (user_id = auth.uid());
-- reminder_logs: users can read their own; only the server (service role) can write.
create policy "own logs read" on public.reminder_logs for select using (user_id = auth.uid());
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into public.profiles(id,email) values (new.id,new.email) on conflict (id) do nothing; return new; end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
create trigger subscriptions_touch before update on public.subscriptions for each row execute function public.touch_updated_at();
