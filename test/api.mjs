/** Checks /api/log and /api/runs against a real Redis. Needs REDIS_PORT. */
import assert from 'node:assert/strict';
import { command, start } from './redis-http.mjs';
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

const server = start(6398);
await command(['DEL', 'escape:runs']);
Object.assign(process.env, {
  KV_REST_API_URL: 'http://127.0.0.1:6398',
  KV_REST_API_TOKEN: 'test-token',
  LOG_KEY: 'test-key',
});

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

process.env.KV_REST_API_TOKEN = 'wrong';
assert.deepEqual(await post(run(a, 8)), [502, false], 'storage refusal: not saved');

await command(['DEL', 'escape:runs']);
server.close();
console.log('api: all good');
process.exit(0);
