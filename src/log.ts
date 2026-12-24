/**
 * Run log. Every pass through the gift is one "run": what was looked at, picked, changed and sent.
 * Runs are kept on the device first and posted to /api/log, so nothing is lost when the
 * device is offline or the server has no storage yet; unsaved runs go up on a later visit.
 */
import { CITIES, type CityId, type Part } from './data';
import type { Draft, State } from './store';

export interface Step {
  at: string;
  did: 'opened' | 'came back' | 'city' | 'looked at' | 'picked' | 'removed' | 'sent';
  city?: CityId;
  part?: Part;
  what?: string;
}

export interface Picks {
  journey: string | null;
  hotel: string | null;
  dinner: string | null;
  time: string | null;
  extras: string[];
  complete: boolean;
}

export interface Run {
  id: string;
  rev: number;
  startedAt: string;
  updatedAt: string;
  device: string;
  /** Marked from /log, to keep practice runs apart from the real one. */
  test: boolean;
  steps: Step[];
  picks: Partial<Record<CityId, Picks>>;
  /** The note as it stands, sent or not. */
  note?: string;
  /** The answer exactly as sent. Later changes only show up in `picks`. */
  sent: { city: CityId; at: string; note: string; picks?: Picks } | null;
}

interface Kept extends Run {
  savedRev: number;
  /** The revision that carried the final answer. */
  sentRev?: number;
}

const RUNS = 'escape:runs';
const TEST = 'escape:test-device';
const ENDED = 'escape:run-ended';
const IDLE_MS = 30 * 60 * 1000;
const MAX_STEPS = 300;
const MAX_KEPT = 25;

const get = (k: string): string | null => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const put = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    // Storage unavailable: the in-memory copy below is still posted.
  }
};

const load = (): Kept[] => {
  try {
    const v: unknown = JSON.parse(get(RUNS) ?? '[]');
    return Array.isArray(v) ? (v as Kept[]).filter((r) => r && typeof r.id === 'string') : [];
  } catch {
    return [];
  }
};
let runs = load();
let current: Kept | null = null;

/** Takes in whatever another tab has saved since, so an old tab never undoes a newer answer. */
function sync() {
  for (const r of load()) {
    const own = runs.find((x) => x.id === r.id);
    if (!own) runs.push(r);
    else if (r.rev > own.rev) Object.assign(own, r);
    else if (r.rev === own.rev) own.savedRev = Math.max(own.savedRev, r.savedRev);
  }
  runs = runs
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .slice(0, MAX_KEPT);
}
function save() {
  sync();
  put(RUNS, JSON.stringify(runs));
}

const deviceName = (): string => {
  const ua = navigator.userAgent;
  if (/iPhone/.test(ua)) return 'iPhone';
  // iPadOS Safari calls itself a Mac; touch gives it away.
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iPad';
  if (/Android/.test(ua)) return 'Android';
  return /Macintosh/.test(ua) ? 'Mac' : 'Computer';
};

const newId = (): string =>
  typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
        b.toString(16).padStart(2, '0'),
      ).join('');

export const isTestDevice = () => get(TEST) === '1';
export function setTestDevice(on: boolean) {
  put(TEST, on ? '1' : '0');
  if (current) {
    sync();
    current.test = on;
    touch();
  } else endRun();
}

const nameOf = (city: CityId, part: Part, id: string | null) =>
  id ? CITIES[city][part].find((o) => o.id === id)?.name ?? id : null;

const describe = (city: CityId, d: Draft): Picks => ({
  journey: nameOf(city, 'journey', d.journey),
  hotel: nameOf(city, 'hotel', d.hotel),
  dinner: nameOf(city, 'dinner', d.dinner),
  time: d.time,
  extras: d.extras.map((x) => nameOf(city, 'extras', x) ?? x),
  complete: Boolean(d.journey && d.hotel && d.dinner && d.extrasDone),
});

const picksOf = (s: State): Run['picks'] => {
  const out: Run['picks'] = {};
  for (const c of ['london', 'paris'] as const) {
    const d = s.drafts[c];
    if (d.journey || d.hotel || d.dinner || d.extrasDone) out[c] = describe(c, d);
  }
  return out;
};

function begin(first: Step['did']) {
  const at = new Date().toISOString();
  current = {
    id: newId(),
    rev: 0,
    savedRev: 0,
    startedAt: at,
    updatedAt: at,
    device: deviceName(),
    test: isTestDevice(),
    steps: [{ at, did: first }],
    picks: {},
    sent: null,
  };
  runs = [current, ...runs].slice(0, MAX_KEPT);
}

function touch() {
  if (!current) return;
  current.rev += 1;
  current.updatedAt = new Date().toISOString();
  save();
  schedule();
}

const recent = (r: Kept) => Date.now() - Date.parse(r.updatedAt) < IDLE_MS;

/**
 * Continues the last run, or starts a new one after half an hour away. Safe to call from
 * anywhere: a screen can report what it shows before the app itself has finished starting.
 */
function resume(first: Step['did']) {
  sync();
  if (current && recent(current)) return;
  const last = current ?? runs[0];
  const ended = get(ENDED) === '1';
  put(ENDED, '0');
  if (last && !ended && recent(last)) {
    current = last;
    return;
  }
  const picks = current?.picks ?? {};
  begin(first);
  current!.picks = picks;
}

export function startRun(s: State) {
  resume(s.screen === 'open' ? 'opened' : 'came back');
  current!.picks = picksOf(s);
  current!.note = s.note.trim();
  touch();
  void flush();
}

export function record(step: Omit<Step, 'at'>) {
  resume('came back');
  const run = current!;
  const prev = run.steps[run.steps.length - 1];
  const repeat =
    step.did === 'looked at' && prev?.did === 'looked at' && prev.what === step.what;
  if (repeat) return;
  if (run.steps.length < MAX_STEPS || step.did === 'sent') {
    run.steps.push({ at: new Date().toISOString(), ...step });
  }
  touch();
}

export function syncPicks(s: State) {
  if (!current) return;
  sync();
  const next = picksOf(s);
  const note = s.note.trim();
  if (JSON.stringify(next) === JSON.stringify(current.picks) && note === (current.note ?? '')) return;
  current.picks = next;
  current.note = note;
  touch();
}

/** Makes the next visit a new run, however soon it comes. */
export const endRun = () => put(ENDED, '1');

/** Records the final answer and posts it at once, ahead of anything still waiting. */
export async function sendFinal(s: State): Promise<void> {
  if (!s.city) return;
  record({ did: 'sent', city: s.city });
  const run = current!;
  run.picks = picksOf(s);
  run.note = s.note.trim();
  run.sent = {
    city: s.city,
    at: new Date().toISOString(),
    note: run.note,
    picks: describe(s.city, s.drafts[s.city]),
  };
  run.sentRev = run.rev + 1;
  touch();
  // Overlapping posts are safe: the server keeps the highest revision.
  if (!(await post(run))) schedule(5_000);
  save();
}

/** Whether the latest final answer is known to have reached the server. */
export const answerSaved = (): boolean => {
  const run = runs.find((r) => r.sentRev !== undefined);
  return run !== undefined && run.savedRev >= run.sentRev!;
};

const listeners = new Set<() => void>();
export const onSaved = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};

export const localRuns = (): readonly (Run & { savedRev: number })[] => runs;

/* ------------------------------------------------------------------ posting */

let timer: number | undefined;
let queue: Promise<void> = Promise.resolve();

function schedule(ms = 1200) {
  window.clearTimeout(timer);
  timer = window.setTimeout(() => void flush(), ms);
}

async function post(run: Kept): Promise<boolean> {
  const { savedRev: _saved, sentRev: _sent, ...body } = run;
  const rev = run.rev;
  const abort = new AbortController();
  const stop = window.setTimeout(() => abort.abort(), 10_000);
  try {
    const res = await fetch('/api/log', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      // Lets the last change leave the device while the page is closing.
      keepalive: true,
      signal: abort.signal,
    });
    // A static host answers unknown paths with a page and a 200; only our JSON counts.
    const ok =
      res.ok && ((await res.json().catch(() => null)) as { saved?: boolean } | null)?.saved === true;
    if (ok) {
      run.savedRev = Math.max(run.savedRev, rev);
      listeners.forEach((cb) => cb());
    }
    return ok;
  } catch {
    return false;
  } finally {
    window.clearTimeout(stop);
  }
}

/** Posts every unsaved run, one at a time and newest first, so an old copy never lands last. */
export function flush(): Promise<void> {
  queue = queue.then(async () => {
    for (const run of [...runs]) {
      if (run.savedRev >= run.rev) continue;
      if (!(await post(run))) {
        schedule(30_000);
        break;
      }
    }
    save();
  });
  return queue;
}

export function watchConnection() {
  const now = () => void flush();
  const seen = () => {
    if (document.visibilityState !== 'hidden') return now();
    // Leaving: there may be no time left to wait in line.
    if (current && current.savedRev < current.rev) void post(current).then(save);
  };
  window.addEventListener('online', now);
  document.addEventListener('visibilitychange', seen);
  return () => {
    window.removeEventListener('online', now);
    document.removeEventListener('visibilitychange', seen);
  };
}
