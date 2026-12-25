/** Checks /api/log and /api/runs against a real Postgres and PostgREST. See supabase.mjs. */
import assert from 'node:assert/strict';
import { clear, install, LEGACY, PUBLISHABLE, rows, SECRET, sql, start } from './supabase.mjs';
import { POST } from '../api/log.js';
import { GET } from '../api/runs.js';

const post = async (body) => {
  const text = typeof body === 'string' ? body : JSON.stringify(body);
  const res = await POST(new Request('http://x/api/log', { method: 'POST', body: text }));
  return [res.status, (await res.json()).saved];
};
const get = async (key) => {
  const headers = key ? { authorization: `Bearer ${key}` } : {};
  const res = await GET(new Request('http://x/api/runs', { headers }));
  return [res.status, await res.json()];
};
const run = (id, rev, more = {}) => ({
  id,
  rev,
  startedAt: '2026-12-25T08:00:00Z',
  updatedAt: `2026-12-25T08:0${rev}:00Z`,
  steps: [],
  picks: {},
  ...more,
});
const a = crypto.randomUUID();
const b = crypto.randomUUID();
console.error = () => {};

assert.deepEqual(await post(run(a, 1)), [503, false], 'no storage: not saved');
assert.equal((await get('x'))[0], 503, 'no LOG_KEY: closed');

await start(6398, { empty: true });
Object.assign(process.env, {
  SUPABASE_URL: 'http://127.0.0.1:6398/',
  SUPABASE_SECRET_KEY: SECRET,
  LOG_KEY: 'test-key',
});

assert.deepEqual(await post(run(a, 1)), [502, false], 'no table yet: not saved');
assert.match((await get('test-key'))[1].error, /Run supabase\.sql/);
install();
install(); // Running it twice is fine.
// The API notices the new function a moment later.
for (let i = 0; i < 100 && !(await post(run(a, 1)))[1]; i++) await new Promise((done) => setTimeout(done, 100));

assert.deepEqual(await post(run(a, 3, { note: 'Noël ☃' })), [200, true]);
assert.deepEqual(await post(run(a, 2)), [200, false], 'a late older copy is not kept');
assert.deepEqual(await post(run(b, 5)), [200, true]);
for (const bad of ['nope', 'null', '[]', '{}', run('x', 1), run(a, 1.5), run(a, 9, { picks: null })]) {
  assert.deepEqual(await post(bad), [400, false]);
}
assert.deepEqual(await post(run(a, 9, { note: 'x'.repeat(61_000) })), [413, false]);
assert.equal((await get('wrong'))[0], 401);
assert.equal((await get())[0], 401);

const [status, { runs }] = await get('test-key');
assert.equal(status, 200);
assert.deepEqual(runs.map((r) => [r.id, r.rev]), [[b, 5], [a, 3]], 'newest first, newest copy kept');
assert.equal(runs[1].note, 'Noël ☃');

// A note cut off in the middle of an emoji still saves.
assert.deepEqual(await post(run(b, 6, { note: 'Yes \ud83d\0' })), [200, true]);
assert.equal(rows().find((r) => r.id === b).note, 'Yes \ufffd');

// Two saves at once leave the newer one, whichever lands last.
await Promise.all([7, 9, 8].map((rev) => post(run(b, rev))));
assert.equal(rows().find((r) => r.id === b).rev, 9);

// The older kind of secret key works too.
process.env.SUPABASE_SECRET_KEY = LEGACY;
assert.deepEqual(await post(run(a, 4)), [200, true]);
assert.equal((await get('test-key'))[1].runs.length, 2);

// The public key can neither read nor write, and the page says what is wrong.
process.env.SUPABASE_SECRET_KEY = PUBLISHABLE;
assert.deepEqual(await post(run(a, 8)), [502, false]);
assert.match((await get('test-key'))[1].error, /has to be the secret key/);
for (const role of ['anon', 'authenticated']) {
  for (const what of ['select * from public.escape_runs', "select public.escape_save_run('{}')"]) {
    assert.throws(() => sql(`set role ${role}; ${what}`), /permission denied/, `${role}: ${what}`);
  }
}

// A full log says so, and still takes changes to runs it has.
process.env.SUPABASE_SECRET_KEY = SECRET;
sql("insert into public.escape_runs (id, rev, run) select 'x' || n, 1, '{}' from generate_series(1, 498) n");
assert.deepEqual(await post(run(crypto.randomUUID(), 1)), [507, false]);
assert.deepEqual(await post(run(a, 5)), [200, true]);

process.env.SUPABASE_URL = 'http://127.0.0.1:6398/dashboard';
assert.match((await get('test-key'))[1].error, /Check that SUPABASE_URL/, 'a wrong address is not a missing table');
process.env.SUPABASE_URL = 'http://127.0.0.1:6398';
process.env.SUPABASE_SECRET_KEY = 'wrong';
assert.deepEqual(await post(run(a, 8)), [502, false], 'storage refusal: not saved');

clear();
console.log('api: all good');
process.exit(0);
