-- SubSnap 002: a subscription may have no renewal date yet (Scan no longer invents one), and prices have an upper limit.
-- Run once in Supabase > SQL Editor after 001_init.sql.
alter table public.subscriptions alter column next_renewal_date drop not null;
alter table public.subscriptions drop constraint if exists subscriptions_price_check;
alter table public.subscriptions add constraint subscriptions_price_check check (price >= 0 and price <= 100000);
