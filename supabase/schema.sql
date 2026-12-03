-- GlowandGrow app-state storage. The server uses a Supabase secret/server key;
-- never expose that key in browser code or commit it to the repository.
create table if not exists public.app_state (
  id text primary key check (id = 'main'),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Keep app state inaccessible to browser-facing roles. The server-side service
-- role bypasses RLS and is the only role used by the API.
alter table public.app_state enable row level security;
revoke all on table public.app_state from anon, authenticated;
grant all on table public.app_state to service_role;
