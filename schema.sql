-- LEITH V2.6 Cloud schema (execute in Supabase SQL Editor)
-- User data is private using Supabase Auth and RLS.
create table if not exists public.leith_state (
 user_id uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null,
 revision bigint not null default 1 check (revision >= 1),
 updated_at timestamptz not null default now()
);
alter table public.leith_state enable row level security;
revoke all on public.leith_state from anon;
grant select, insert, update on public.leith_state to authenticated;
drop policy if exists "select own leith_state" on public.leith_state;
create policy "select own leith_state" on public.leith_state for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "insert own leith_state" on public.leith_state;
create policy "insert own leith_state" on public.leith_state for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "update own leith_state" on public.leith_state;
create policy "update own leith_state" on public.leith_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- Atomic optimistic locking: if another device saved first, do not overwrite it.
create or replace function public.leith_save_if_revision(p_expected bigint, p_payload jsonb)
returns bigint language plpgsql security invoker set search_path = '' as $$
declare v_revision bigint;
begin
 update public.leith_state
 set payload=p_payload, revision=revision+1, updated_at=now()
 where user_id=(select auth.uid()) and revision=p_expected
 returning revision into v_revision;
 return v_revision; -- null on conflict
end $$;
revoke all on function public.leith_save_if_revision(bigint,jsonb) from public;
grant execute on function public.leith_save_if_revision(bigint,jsonb) to authenticated;

-- Additional safety for shared environments: revoke default schema privileges from anon.
revoke all on function public.leith_save_if_revision(bigint, jsonb) from anon;
-- Supabase Auth must be configured: add your GitHub Pages URL under URL Configuration > Redirect URLs.
