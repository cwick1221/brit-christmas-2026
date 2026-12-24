import { KEY, json, ready, redis } from './_store.js';

const MAX_BYTES = 60_000;
const MAX_RUNS = 500;

// Keeps the newest copy of a run even if two posts arrive out of order.
const SAVE = `
local old = redis.call('HGET', KEYS[1], ARGV[1])
if old then
  if cjson.decode(old).rev > tonumber(ARGV[2]) then return 0 end
elseif redis.call('HLEN', KEYS[1]) >= tonumber(ARGV[4]) then return -1 end
redis.call('HSET', KEYS[1], ARGV[1], ARGV[3])
return 1`;

const isRun = (r) =>
  r !== null &&
  typeof r === 'object' &&
  /^[0-9a-f-]{32,36}$/.test(r.id) &&
  Number.isInteger(r.rev) &&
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
    run = JSON.parse(text);
  } catch {
    return json(400, { saved: false, error: 'Not JSON' });
  }
  if (!isRun(run)) return json(400, { saved: false, error: 'Not a run' });
  try {
    const kept = await redis('EVAL', SAVE, '1', KEY, run.id, String(run.rev), text, String(MAX_RUNS));
    if (kept === -1) return json(507, { saved: false, error: 'Log is full' });
    // 0 means a newer copy is already there, so this one was not kept.
    return json(200, { saved: kept === 1 });
  } catch (err) {
    console.error(err);
    return json(502, { saved: false, error: 'Storage did not answer' });
  }
}
