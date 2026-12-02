-- Daily write limits for the tables anyone can add rows to (statistics, browser error reports, feedback).
-- The site itself sends little (one tab: at most 200 events and 5 error reports), but the insert is open to
-- anyone with the public key, so a script could fill the free 500 MB database. Past the daily limit new rows
-- are refused until the next day (UTC); the site ignores a refused statistics row, and the feedback form says
-- the message was not sent. Raise a limit in write_cap() below if real traffic grows past it.
-- Run in the Supabase SQL editor after analytics.sql and feedback.sql. Safe to re-run.

create table if not exists public.write_budget (
  tbl text not null,
  day date not null,
  n integer not null default 0,
  primary key (tbl, day)
);
alter table public.write_budget enable row level security;
revoke all on public.write_budget from anon, authenticated;

create or replace function public.write_cap(tbl text)
returns integer language sql immutable as $$
  select case tbl when 'events' then 30000 when 'client_errors' then 3000 when 'feedback' then 300 else 1000 end
$$;

create or replace function public.write_budget_guard()
returns trigger
language plpgsql security definer set search_path = public as $$
declare used integer;
begin
  insert into write_budget as b (tbl, day, n) values (tg_table_name, (now() at time zone 'UTC')::date, 1)
  on conflict (tbl, day) do update set n = b.n + 1
  returning n into used;
  if used > write_cap(tg_table_name) then
    raise exception 'daily limit reached for %', tg_table_name using errcode = '53400';
  end if;
  return new;
end $$;
revoke all on function public.write_budget_guard() from public, anon, authenticated;

do $$
declare t text;
begin
  foreach t in array array['events', 'client_errors', 'feedback'] loop
    if to_regclass('public.' || t) is not null then
      execute format('drop trigger if exists write_budget_guard on public.%I', t);
      execute format('create trigger write_budget_guard before insert on public.%I for each row execute function public.write_budget_guard()', t);
    end if;
  end loop;
end $$;

-- Old counters are not needed: keep a month for a look at daily volume.
delete from public.write_budget where day < (now() at time zone 'UTC')::date - 30;
-- Use: select * from public.write_budget order by day desc, tbl;
