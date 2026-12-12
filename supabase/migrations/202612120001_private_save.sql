-- Draft migration: apply only to the dedicated owner-approved project after review.
-- No real credentials, account identifiers or save content are included.
begin;
create table public.companion_save (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null check (revision >= 1),
  snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object' and octet_length(snapshot::text) <= 2097152),
  updated_at timestamptz not null default now()
);
alter table public.companion_save enable row level security;
revoke all on public.companion_save from public, anon, authenticated;
grant select on public.companion_save to authenticated;
create policy companion_save_read_own on public.companion_save
  for select to authenticated using ((select auth.uid()) = user_id);

-- SECURITY DEFINER is required because direct client writes are revoked.
-- Explicit caller identity, fully qualified names and empty search path.
-- Expected revision 0 means insert only. No last-write-wins upsert.
create function public.write_companion_save(p_expected_revision bigint, p_snapshot jsonb)
returns table (revision bigint, updated_at timestamptz)
language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
begin
  if caller is null then raise exception 'Authentication required' using errcode = '42501'; end if;
  if p_expected_revision is null or p_expected_revision < 0 or p_snapshot is null
    or pg_catalog.jsonb_typeof(p_snapshot) <> 'object'
    or pg_catalog.octet_length(p_snapshot::text) > 2097152
    then raise exception 'Invalid snapshot or revision' using errcode = '22023'; end if;
  if p_expected_revision = 0 then
    return query
      insert into public.companion_save as s (user_id, revision, snapshot)
      values (caller, 1, p_snapshot)
      on conflict (user_id) do nothing
      returning s.revision, s.updated_at;
  else
    return query
      update public.companion_save as s
      set revision = s.revision + 1, snapshot = p_snapshot, updated_at = pg_catalog.now()
      where s.user_id = caller and s.revision = p_expected_revision
      returning s.revision, s.updated_at;
  end if;
  -- An empty result means a revision conflict; client must fetch and resolve.
end;
$$;
revoke all on function public.write_companion_save(bigint,jsonb) from public, anon, authenticated;
grant execute on function public.write_companion_save(bigint,jsonb) to authenticated;
commit;
