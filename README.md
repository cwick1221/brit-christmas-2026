# For Brittany

One gift, opened on an iPad: pick London or Paris, how to get there, a room, and Friday dinner. It ends
in a ticket with a few suggestions near the hotel. Every run-through is logged.

## Turn on the log (once, about five minutes)

Until this is done, run-throughs wait on the device that made them and go up later by themselves.

1. In a personal Supabase project, open **SQL Editor**, paste all of `supabase.sql`, and run it. It
   adds one table and one function, both starting with `escape_`, and touches nothing else. Use a
   project where **Integrations**, **Data API** is already on. Switching it on can expose the other
   tables in that project.
2. In Vercel, open this project, then **Settings**, **Environment Variables**, and add three for
   Production:
   - `SUPABASE_URL`: the project URL, like `https://abcdefgh.supabase.co`. The first
     part is the code after `/project/` in the address of the Supabase dashboard.
   - `SUPABASE_SECRET_KEY`: a secret key from the same project, in **Settings**, **API Keys**. It
     starts with `sb_secret_`; create one there if there is none. Mark it as sensitive.
   - `LOG_KEY`: a long password you make up
3. Merge to `main`, or if this version is already live, **Redeploy** it. Variables do nothing until then.
4. Check it: open `/log`, enter the `LOG_KEY` value, turn on **Mark runs from here as practice**, go
   through the gift once, then come back and press **Refresh**. The run should be there, without
   "only on this device so far". On the iPad, finish with **Get this device ready for Brittany**, which
   also turns practice off.

The secret key opens that whole Supabase project, so it goes in Vercel and nowhere else. The browser
never sees it. Supabase pauses free projects that go quiet, so use one that is in use.

## Read the log

Open `/log` on the site and enter the `LOG_KEY` value. Newest first, with the final answer in
yellow exactly as it was sent, the note, everything that was looked at, and every change of mind.
The same runs are rows in the `escape_runs` table in Supabase.

The same page has two switches for the device you are holding:

- **Mark runs from here as practice**: for trying it yourself.
- **Get this device ready for Brittany**: clears your picks in Safari and goes back to the
  unopened gift. Do this last, on the iPad.

A Home Screen icon keeps its own storage, which that button cannot reach. Do your trial runs in
Safari. If you have opened the icon, delete it, add it again from Safari, and leave it unopened.

## Change what is on offer

It is all in `src/data.ts`. This repository and the site are public, so prices stay out.

## Work on it

```bash
npm ci
npm run dev
npm run build
```

`test/api.mjs` and `test/flow.mjs` need a Postgres (the usual `PG*` variables), `psql`, PostgREST at
`POSTGREST` and, for the second, Playwright. GitHub runs both on every push and keeps the screenshots.
