-- Server-owned monotonic update timestamp for compare-and-swap snapshot writes.
create or replace function public.workload_snapshots_touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end;
$$;
revoke all on function public.workload_snapshots_touch_updated_at() from public, anon, authenticated;
create trigger workload_snapshots_touch_updated_at
before update on public.workload_snapshots
for each row execute function public.workload_snapshots_touch_updated_at();
