# GlowandGrow Store

## Supabase persistence

The API stores its application state in Supabase Postgres (one JSONB document in `public.app_state`). This keeps the existing API routes and data shape intact while making changes durable across Vercel serverless invocations. If the Supabase environment variables are absent or Supabase is unreachable, the server falls back to the existing local JSON/memory store. On Vercel, that fallback is temporary and should only be treated as a degraded mode.

### Setup

1. Create or open a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql).
3. Copy the project URL and a **secret** API key from **Project Settings → API Keys** (the legacy `service_role` key also works). Add these server-side environment variables to your local `.env` and to Vercel project settings:

   ```dotenv
   SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY
   ```

   Alternatively, use `SUPABASE_SERVICE_ROLE_KEY` for the legacy `service_role` key. Keep either key secret: do not prefix it with `VITE_`, expose it in the browser, or commit it.
4. Restart or redeploy the API. On its first read, it seeds the `main` row from an existing local `data/glowandgrow.json` file if present, otherwise from the built-in defaults. Once the row exists, Supabase becomes the source of truth. Existing local JSON data is not automatically merged into an already-seeded Supabase row.

The app uses `@supabase/supabase-js` only on the server. No API routes or response shapes need to change. You can verify setup by visiting `/api/bootstrap`; the API logs a Supabase persistence warning and falls back locally if the connection or table is unavailable. Admin deletions ask for confirmation and are removed from the persisted app state; if a configured Supabase write fails, the API reports an error instead of pretending the deletion was saved.

### Local development

```bash
npm install
npm run dev
```

Without the Supabase variables, local development continues to use `data/glowandgrow.json` (ignored by Git). Configure the two server-side variables above to exercise Supabase locally.
