-- Run once in the Supabase SQL Editor. Safe to run again: it never deletes anything.
-- Only the secret key can read or write this. The public keys get nothing.

create table if not exists public.escape_runs (
  id text primary key,
  rev bigint not null,
  run jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.escape_runs enable row level security;
revoke all on public.escape_runs from public, anon, authenticated;
grant select, insert, update on public.escape_runs to service_role;

-- Keeps the newest copy of a run even if two saves arrive out of order.
-- Returns 1 when kept, 0 when a newer copy is already there, -1 when the log is full.
create or replace function public.escape_save_run(data jsonb)
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if not exists (select 1 from public.escape_runs where id = data ->> 'id')
    and (select count(*) from public.escape_runs) >= 500 then
    return -1;
  end if;
  insert into public.escape_runs as kept (id, rev, run)
  values (data ->> 'id', (data ->> 'rev')::bigint, data)
  on conflict (id) do update
    set rev = excluded.rev, run = excluded.run, updated_at = now()
    where kept.rev <= excluded.rev;
  return case when found then 1 else 0 end;
end;
$$;

revoke all on function public.escape_save_run(jsonb) from public, anon, authenticated;
grant execute on function public.escape_save_run(jsonb) to service_role;

notify pgrst, 'reload schema';
