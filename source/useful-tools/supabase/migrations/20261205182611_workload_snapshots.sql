-- Workload Manager + Mistake Bank cloud snapshot.
-- Dedicated table; does not alter existing Physics, Mathematics or Computer Science tables.
create table public.workload_snapshots (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{"version":1,"progress":{},"mistakes":[]}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint workload_snapshots_payload_object check (jsonb_typeof(payload) = 'object'),
  constraint workload_snapshots_payload_size check (octet_length(payload::text) <= 1000000)
);
alter table public.workload_snapshots enable row level security;
revoke all on public.workload_snapshots from anon;
grant select, insert, update, delete on public.workload_snapshots to authenticated;
create policy workload_snapshots_select_own on public.workload_snapshots
 for select to authenticated using ((select auth.uid()) = user_id);
create policy workload_snapshots_insert_own on public.workload_snapshots
 for insert to authenticated with check ((select auth.uid()) = user_id);
create policy workload_snapshots_update_own on public.workload_snapshots
 for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy workload_snapshots_delete_own on public.workload_snapshots
 for delete to authenticated using ((select auth.uid()) = user_id);
comment on table public.workload_snapshots is 'Per-user Workload Manager progress and Mistake Bank snapshot. Payload is validated by the client and protected by owner-scoped RLS.';
