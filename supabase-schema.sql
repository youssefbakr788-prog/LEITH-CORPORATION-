-- LEITH CORPORATION V11 · run in your Supabase project SQL Editor
-- Secure per-user sync; a single JSON document contains all LEITH modules.
-- Warning: replacing an existing account document replaces all its content;
-- the client uses revision checks to protect against concurrent stale edits.
create table if not exists public.leith_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now(),
  constraint leith_state_payload_is_object check (jsonb_typeof(payload) = 'object')
);

alter table public.leith_state enable row level security;

-- Authentication is compulsory for all requests; no anon access is granted.
revoke all on public.leith_state from anon;
grant select, insert, update, delete on public.leith_state to authenticated;

drop policy if exists "leith_select_own" on public.leith_state;
create policy "leith_select_own" on public.leith_state
for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "leith_insert_own" on public.leith_state;
create policy "leith_insert_own" on public.leith_state
for insert to authenticated with check (user_id = (select auth.uid()));

drop policy if exists "leith_update_own" on public.leith_state;
create policy "leith_update_own" on public.leith_state
for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

drop policy if exists "leith_delete_own" on public.leith_state;
create policy "leith_delete_own" on public.leith_state
for delete to authenticated using (user_id = (select auth.uid()));

-- Atomic compare-and-swap: stops one device from silently overwriting
-- another device that already saved a more recent revision.
create or replace function public.leith_save(
  expected_revision bigint,
  new_payload jsonb
)
returns table(new_revision bigint, saved_at timestamptz)
language plpgsql
security invoker
set search_path = public
as $$
begin
  if jsonb_typeof(new_payload) is distinct from 'object' then
    raise exception 'Invalid payload';
  end if;
  update public.leith_state as doc
  set payload = new_payload,
      revision = doc.revision + 1,
      updated_at = now()
  where doc.user_id = (select auth.uid())
    and doc.revision = expected_revision
  returning doc.revision, doc.updated_at
  into new_revision, saved_at;
  if not found then
    raise exception 'SYNC_CONFLICT';
  end if;
  return next;
end;
$$;
revoke all on function public.leith_save(bigint,jsonb) from public, anon;
grant execute on function public.leith_save(bigint,jsonb) to authenticated;
