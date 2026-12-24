import { createHash, timingSafeEqual } from 'node:crypto';
import { KEY, json, ready, redis } from './_store.js';

const digest = (s) => createHash('sha256').update(s).digest();

/** Everything logged so far. Needs the LOG_KEY set in Vercel, because this repository is public. */
export async function GET(request) {
  const key = process.env.LOG_KEY;
  if (!key) return json(503, { error: 'LOG_KEY is not set in Vercel' });
  const given = (request.headers.get('authorization') || '').replace(/^Bearer /, '');
  if (!timingSafeEqual(digest(given), digest(key))) return json(401, { error: 'Wrong key' });
  if (!ready()) return json(503, { error: 'No storage connected yet' });
  try {
    const values = await redis('HVALS', KEY);
    const runs = values.map((v) => JSON.parse(v));
    runs.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
    return json(200, { runs });
  } catch (err) {
    console.error(err);
    return json(502, { error: 'Storage did not answer' });
  }
}
