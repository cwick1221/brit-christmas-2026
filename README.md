# For Brittany

One gift, opened on an iPad: pick London or Paris, how to get there, a room, and Friday dinner. It ends
in a ticket with a few suggestions near the hotel. Every run-through is logged.

## Turn on the log (once, about five minutes)

Until this is done, run-throughs wait on the device that made them and go up later by themselves.

1. In Vercel, open this project, then **Storage**, **Create Database**, **Upstash for Redis**. The
   free plan is plenty. Connect it to this project, for Production.
2. In **Settings**, **Environment Variables**, add `LOG_KEY` with a long password you make up.
3. **Redeploy**, so both take effect.

## Read the log

Open `/log` on the site and enter the `LOG_KEY` value. Newest first, with the final answer in
yellow exactly as it was sent, the note, everything that was looked at, and every change of mind.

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

`test/api.mjs` and `test/flow.mjs` need a Redis on `REDIS_PORT` (6379 by default) and, for the
second, Playwright. GitHub runs both on every push and keeps the screenshots.
