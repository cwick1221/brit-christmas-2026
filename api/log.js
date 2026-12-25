import { json, ready, saveRun } from './_store.js';

const MAX_BYTES = 60_000;

// Postgres refuses NULs and halves of an emoji, which a note cut off at its limit can end in.
const clean = (_key, v) => (typeof v === 'string' ? v.toWellFormed().replaceAll('\0', '') : v);

const isRun = (r) =>
  r !== null &&
  typeof r === 'object' &&
  /^[0-9a-f-]{32,36}$/.test(r.id) &&
  Number.isSafeInteger(r.rev) &&
  !Number.isNaN(Date.parse(r.startedAt)) &&
  !Number.isNaN(Date.parse(r.updatedAt)) &&
  Array.isArray(r.steps) &&
  r.picks !== null &&
  typeof r.picks === 'object';

export async function POST(request) {
  if (!ready()) return json(503, { saved: false, error: 'No storage connected yet' });
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BYTES) return json(413, { saved: false, error: 'Too large' });
  let run;
  try {
    run = JSON.parse(text, clean);
  } catch {
    return json(400, { saved: false, error: 'Not JSON' });
  }
  if (!isRun(run)) return json(400, { saved: false, error: 'Not a run' });
  try {
    const kept = await saveRun(run);
    if (kept === -1) return json(507, { saved: false, error: 'Log is full' });
    // 0 means a newer copy is already there, so this one was not kept.
    return json(200, { saved: kept === 1 });
  } catch (err) {
    console.error(err);
    return json(502, { saved: false, error: 'Storage did not answer' });
  }
}
