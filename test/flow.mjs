/**
 * Goes through the built app the way a person would, at every size it will be opened on.
 * Needs REDIS_PORT and a build in dist/ (or DIST). Screenshots go to SHOTS when it is set.
 */
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import { command, start } from './redis-http.mjs';
import { POST } from '../api/log.js';
import { GET } from '../api/runs.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const DIST = process.env.DIST || 'dist';
const SHOTS = process.env.SHOTS;
const URL_ = 'http://localhost:4300';
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

Object.assign(process.env, {
  KV_REST_API_URL: 'http://127.0.0.1:6397',
  KV_REST_API_TOKEN: 'test-token',
  LOG_KEY: 'test-key',
});
start(6397);

/* The same routing as Vercel: /api is code, files are files, anything else is the page. */
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4',
  '.webmanifest': 'application/manifest+json',
};
let apiDown = false;
const missing = [];
http
  .createServer(async (req, res) => {
    const { pathname } = new URL(req.url, URL_);
    if (pathname.startsWith('/api/')) {
      if (apiDown) return void res.writeHead(503).end('{"saved":false}');
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const body = req.method === 'POST' ? Buffer.concat(chunks) : undefined;
      const request = new Request(URL_ + pathname, { method: req.method, headers: req.headers, body });
      const out = await (pathname === '/api/log' ? POST : GET)(request);
      return void res.writeHead(out.status, Object.fromEntries(out.headers)).end(await out.text());
    }
    const found = [DIST, 'public']
      .map((d) => join(d, pathname))
      .find((f) => pathname !== '/' && existsSync(f) && statSync(f).isFile());
    if (!found && extname(pathname)) missing.push(pathname);
    const file = found || join(DIST, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  })
  .listen(4300);

const browser = await chromium.launch();
const errors = [];

async function open(name, width, height, more = {}) {
  const context = await browser.newContext({
    viewport: { width, height }, hasTouch: true, reducedMotion: 'reduce', serviceWorkers: 'block', ...more,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  let n = 0;
  const tap = async (label) => {
    await page.getByRole('button', { name: label }).first().click();
    // A new screen ignores taps for a moment, so a double tap cannot pick something unseen.
    await page.waitForTimeout(450);
  };
  const look = async (what) => {
    await page.waitForTimeout(80);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(wide <= 0, `${name} ${what}: page is ${wide}px too wide`);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('button, a')]
        .filter((el) => el.offsetParent && !el.disabled)
        .map((el) => [el.textContent.trim(), Math.round(el.getBoundingClientRect().height)])
        .filter(([, h]) => h < 44),
    );
    assert.deepEqual(small, [], `${name} ${what}: too small to tap`);
    // Words on an open photo must never be cut off by its edges.
    const cut = await page.evaluate(() =>
      [...document.querySelectorAll('.panel')]
        .filter((p) => p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1)
        .map((p) => p.querySelector('.panel__name').textContent),
    );
    assert.deepEqual(cut, [], `${name} ${what}: text is cut off`);
    if (SHOTS) {
      const full = /ticket|sent|log/.test(what);
      await page.screenshot({ path: `${SHOTS}/${name}-${String(n++).padStart(2, '0')}-${what}.png`, fullPage: full });
    }
  };
  const start_ = async (city) => {
    await page.goto(URL_);
    await tap('Open it');
    await tap('Where to?');
    await tap(city);
  };
  return { context, page, tap, look, start: start_ };
}
const logged = async () =>
  (await command(['HVALS', 'escape:runs'])).map(JSON.parse).sort((a, b) => (a.startedAt < b.startedAt ? 1 : -1));
// Closing a page can still deliver its last save, so let that land first.
const clear = async () => {
  await new Promise((done) => setTimeout(done, 1500));
  await command(['DEL', 'escape:runs']);
};

/* 1. Every option on every screen, both cities, all sizes. */
const SIZES = {
  'ipad-wide': [1180, 820], 'ipad-tall': [820, 1180], 'ipad-small': [1024, 768],
  'ipad-large': [1366, 1024], 'phone-wide': [932, 430], phone: [390, 844], 'phone-small': [360, 640], 'phone-side': [844, 390],
};
for (const [name, [w, h]] of Object.entries(SIZES)) {
  for (const city of ['London', 'Paris']) {
    const { context, page, tap, look } = await open(`${name}-${city}`, w, h);
    await page.goto(URL_);
    await look('envelope');
    await tap('Open it');
    await look('letter');
    await tap('Where to?');
    await look('cities');
    await tap(new RegExp(city));
    for (const [step, go] of [['journey', 'Go this way'], ['hotel', 'Stay here'], ['dinner', 'Eat here'], ['extras', 'Add it']]) {
      const heads = page.locator('.panel__head');
      const count = await heads.count();
      assert.ok(count >= 2, `${step} has options`);
      for (let i = 0; i < count; i++) {
        await heads.nth(i).click();
        await look(`${step}-${i}`);
      }
      await tap(go);
    }
    await look('extras-added');
    await tap('See my ticket');
    await look('ticket');
    await context.close();
  }
}
console.log('every option at every size: good');

/* 2. The real thing: pick, change, send, and find it in the log. */
await clear();
{
  const { context, page, tap, look, start } = await open('main', 1180, 820);
  await start(/London/);
  await tap('Go this way');
  await tap(/Hoxton/);
  await tap('Stay here');
  await page.reload();
  await page.getByRole('heading', { name: 'Friday dinner?' }).waitFor();
  await tap('20:30');
  await tap('Eat here');
  await tap('Add it');
  await tap(/Liberty/);
  await tap('Do this instead');
  await tap(/Portobello/);
  await tap('Add it');
  assert.equal(await page.locator('.is-chosen').count(), 2, 'one plan a day');
  await tap('See my ticket');
  await tap(/Change The Hoxton/);
  await tap(/Dorset/);
  await tap('Stay here');
  await page.getByRole('heading', { name: 'London', exact: true }).waitFor();
  // A new time counts even when leaving with Back, and Back from the ticket leads out.
  await tap(/Change Hoppers/);
  await tap('19:30');
  await tap('Back');
  assert.match(await page.locator('.ticket__rows').innerText(), /19:30\s+Hoppers/);
  await tap('Back');
  await page.getByRole('heading', { name: 'London or Paris?' }).waitFor();
  await tap(/London/);
  await page.getByLabel(/Anything Christian/).fill('Nuts for Jenna? No. Mountain as a backup.');
  await tap('Send it to Christian');
  await page.getByText('Christian’s on it').waitFor();
  await look('sent');
  const [r, ...rest] = await logged();
  assert.equal(rest.length, 0, `one visit, one run, even with a reload: ${JSON.stringify([r, ...rest])}`);
  assert.deepEqual(r.picks.london, {
    journey: 'Take the train', hotel: 'Dorset Square Hotel', dinner: 'Hoppers', time: '19:30',
    extras: ['Liberty, then a martini', 'Portobello Road'], complete: true,
  });
  assert.equal(r.sent.city, 'london');
  assert.equal(r.sent.note, 'Nuts for Jenna? No. Mountain as a backup.');
  assert.ok(r.steps.some((s) => s.did === 'looked at' && s.what === 'The Hoxton, Holborn'));

  // Changed after sending but never sent: the log keeps the answer that was.
  await tap('Change something');
  await tap(/Change Dorset/);
  await tap(/Zetter/);
  await tap('Stay here');
  await page.getByLabel(/Anything Christian/).fill('Or not.');
  await page.waitForTimeout(1600);
  const [r1] = await logged();
  assert.equal(r1.sent.picks.hotel, 'Dorset Square Hotel');
  assert.equal(r1.picks.london.hotel, 'The Zetter Marylebone');
  assert.equal(r1.note, 'Or not.', 'an unsent note is logged too');

  // A change of heart: Paris, nothing planned, sent instead.
  await tap('Look at Paris');
  await tap(/^Fly/);
  await tap('Go this way');
  await tap('Stay here');
  await tap(/Clamato/);
  await tap('Eat here');
  await tap('Nothing planned, thanks');
  await tap('Send Christian the change');
  await page.getByText('Christian’s on it').waitFor();
  const [r2] = await logged();
  assert.equal(r2.sent.city, 'paris');
  assert.equal(r2.picks.paris.time, '19:00');
  assert.ok(r2.picks.london, 'London is still on record');

  // The log page: wrong key, right key, then hand the device over.
  await page.goto(`${URL_}/log`);
  await page.getByLabel(/Log key/).fill('nope');
  await tap('Show the log');
  await page.getByText('Wrong key').waitFor();
  await page.getByLabel(/Log key/).fill('test-key');
  await tap('Show the log');
  await page.getByText('Final answer: Paris').waitFor();
  await look('log');
  await tap('Get this device ready');
  await page.getByRole('heading', { name: 'For Brittany' }).waitFor();
  await page.waitForTimeout(1600);
  assert.equal((await logged()).length, 1, 'lying ready is not a run');
  await tap('Open it');
  await page.waitForTimeout(1600);
  assert.equal((await logged()).length, 2, 'after a hand-over the next visit is its own run');
  await context.close();
}
console.log('send, change, log, hand-over: good');

/* 3. The log is down when it matters, then comes back. */
await clear();
{
  apiDown = true;
  const { context, page, tap, look, start } = await open('down', 390, 844);
  await start(/Paris/);
  for (const go of ['Go this way', 'Stay here', 'Eat here', 'Nothing planned, thanks', 'Send it to Christian']) await tap(go);
  await page.getByText('hasn’t reached Christian yet').waitFor();
  await look('sent-waiting');
  await page.reload();
  await page.getByText('hasn’t reached Christian yet').waitFor();
  apiDown = false;
  await page.reload();
  await page.getByText('Christian’s on it').waitFor();
  assert.equal((await logged())[0].sent.city, 'paris', 'delivered later');
  await context.close();
}
console.log('log down, then back: good');

/* 4. A double tap picks one thing; an answer leaves at once; an old tab cannot undo it. */
await clear();
{
  const { context, page, tap, start } = await open('hasty', 1180, 820);
  await start(/London/);
  const go = page.getByRole('button', { name: 'Go this way' }).first();
  const at = await go.boundingBox();
  await page.touchscreen.tap(at.x + 60, at.y + 20);
  await page.touchscreen.tap(at.x + 60, at.y + 20);
  await page.waitForTimeout(500);
  await page.getByRole('heading', { name: 'Where are you sleeping?' }).waitFor();
  const old = await context.newPage();
  await old.goto(URL_);
  await old.getByRole('heading', { name: 'Where are you sleeping?' }).waitFor();
  for (const t of ['Stay here', 'Eat here', 'Nothing planned, thanks', 'Send it to Christian']) await tap(t);
  await page.getByText('Christian’s on it').waitFor();
  await old.locator('.panel__head').nth(1).click();
  await page.waitForTimeout(1800);
  const all = await logged();
  assert.equal(all.length, 1, 'two tabs, one run');
  assert.equal(all[0].sent?.city, 'london', 'the answer survives an old tab');
  await context.close();
}
console.log('double tap, two tabs: good');

/* 5. Practice runs are marked. */
await clear();
{
  const { context, page, tap } = await open('practice', 1180, 820);
  await page.goto(`${URL_}/log`);
  await page.getByLabel(/practice/).check();
  await page.goto(URL_);
  await tap('Open it');
  await page.waitForTimeout(1600);
  assert.equal((await logged())[0].test, true);
  await context.close();
}

/* 6. Installed and offline: it still opens, and the log is never served from a cache. */
if (existsSync(join(DIST, 'sw.js'))) {
  const { context, page, tap } = await open('offline', 1180, 820, { serviceWorkers: 'allow' });
  await page.goto(URL_);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => 0));
  await page.reload();
  await page.waitForTimeout(500);
  await page.evaluate(() => fetch('/api/runs'));
  assert.equal(await page.evaluate(() => caches.match('/api/runs').then(Boolean)), false);
  await context.setOffline(true);
  await page.reload();
  await tap('Open it');
  await page.getByRole('heading', { name: 'Choose your own adventure' }).waitFor();
  await context.close();
  console.log('offline: good');
}

assert.deepEqual(errors, [], 'no errors in the page');
assert.deepEqual([...new Set(missing)], [], 'no missing files');
await clear();
await browser.close();
console.log('flow: all good');
process.exit(0);
