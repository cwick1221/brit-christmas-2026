import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  endRun,
  flush,
  isTestDevice,
  localRuns,
  setTestDevice,
  type Picks,
  type Run,
} from '../log';
import { forget } from '../store';

const KEY = 'escape:log-key';
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? '';
  } catch {
    return '';
  }
};

const day = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
const when = (iso: string) => `${day.format(new Date(iso))}, ${clock.format(new Date(iso))}`;
const title = (c: string) => (c === 'paris' ? 'Paris' : 'London');

const minutes = (r: Run) => {
  const m = Math.round((Date.parse(r.updatedAt) - Date.parse(r.startedAt)) / 60_000);
  return m < 1 ? 'under a minute' : `${m} min`;
};

const picksText = (p: Picks | undefined) => {
  if (!p) return [];
  return [
    ['Journey', p.journey ?? 'Not chosen'],
    ['Hotel', p.hotel ?? 'Not chosen'],
    ['Dinner', p.dinner ? `${p.dinner}${p.time ? `, ${p.time}` : ''}` : 'Not chosen'],
    ['Plans', p.extras.length ? p.extras.join('; ') : p.complete ? 'None' : 'Not chosen'],
  ];
};

interface Block {
  title: string;
  final: boolean;
  rows: string[][];
}

/** The answer as it was sent, then anything changed since, then the other city. */
const blocks = (r: Run): Block[] => {
  const out: Block[] = [];
  const s = r.sent;
  if (s) {
    const now = r.picks[s.city];
    const sent = s.picks ?? now;
    const rows = picksText(sent);
    if (s.note) rows.push(['Note', s.note]);
    out.push({ title: `Final answer: ${title(s.city)}`, final: true, rows });
    if (now && JSON.stringify(now) !== JSON.stringify(sent)) {
      out.push({
        title: `${title(s.city)}, changed after sending but not sent`,
        final: false,
        rows: picksText(now),
      });
    }
  }
  for (const c of ['london', 'paris'] as const) {
    if (r.picks[c] && s?.city !== c) {
      out.push({ title: title(c), final: false, rows: picksText(r.picks[c]) });
    }
  }
  if (r.note && r.note !== s?.note) {
    out.push({ title: 'Note, not sent', final: false, rows: [['Note', r.note]] });
  }
  return out;
};

const asText = (r: Run) =>
  [
    `${when(r.startedAt)} on ${r.device}${r.test ? ' (practice)' : ''}, ${minutes(r)}`,
    ...(r.sent ? [] : ['No final answer']),
    ...blocks(r).flatMap((b) => [b.title, ...b.rows.map(([k, v]) => `  ${k}: ${v}`)]),
  ].join('\n');

function RunCard({ run, waiting }: { run: Run; waiting: boolean }) {
  const shown = blocks(run);
  return (
    <article className={`run${run.test ? ' is-test' : ''}`}>
      <h2>{when(run.startedAt)}</h2>
      <p>
        {run.device}, {minutes(run)}
        {run.test && ', practice'}
        {waiting && ', only on this device so far'}
      </p>
      {shown.map((b) => (
        <div key={b.title} className={b.final ? 'run__answer' : undefined}>
          <h3>{b.title}</h3>
          <dl>
            {b.rows.map(([k, v]) => (
              <div key={k} style={{ display: 'contents' }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      {shown.length === 0 && <p>Looked, but picked nothing.</p>}
      <details>
        <summary>Every step</summary>
        <ol>
          {run.steps.map((s, i) => (
            <li key={i}>
              <span>{clock.format(new Date(s.at))}</span>
              <span>
                {s.did === 'city' ? 'opened' : s.did} {s.what ?? ''}
                {s.city ? ` (${title(s.city)})` : ''}
              </span>
            </li>
          ))}
        </ol>
      </details>
    </article>
  );
}

/** Christian's page: every run-through, newest first. */
export default function LogPage() {
  const [key, setKey] = useState(read);
  const [draft, setDraft] = useState('');
  const [remote, setRemote] = useState<Run[]>([]);
  const [problem, setProblem] = useState('');
  const [test, setTest] = useState(isTestDevice);
  const [done, setDone] = useState('');

  const load = useCallback(async (k: string) => {
    setProblem('Loading…');
    await flush();
    try {
      const res = await fetch('/api/runs', { headers: { authorization: `Bearer ${k}` } });
      const body = (await res.json()) as { runs?: Run[]; error?: string };
      if (body.runs) {
        setRemote(body.runs);
        setProblem('');
        return;
      }
      setProblem(body.error ?? 'The log didn’t answer.');
      if (res.status === 401) setKey('');
    } catch {
      setProblem('Couldn’t reach the log. Check the connection and refresh.');
    }
  }, []);

  useEffect(() => {
    if (key) void load(key);
  }, [key, load]);

  const enter = (e: FormEvent) => {
    e.preventDefault();
    const k = draft.trim();
    if (!k) return;
    try {
      localStorage.setItem(KEY, k);
    } catch {
      // It will ask again next time.
    }
    setKey(k);
  };

  // Runs on this device that the server does not have in full yet.
  const waiting = localRuns().filter((r) => r.savedRev < r.rev);
  const waitingIds = new Set(waiting.map((r) => r.id));
  const all = [...waiting, ...remote.filter((r) => !waitingIds.has(r.id))].sort(
    (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(all.map(asText).join('\n\n'));
      setDone('Copied.');
    } catch {
      setDone('This browser blocked copying.');
    }
  };

  return (
    <main className="log">
      <h1>Run-throughs</h1>
      {!key ? (
        <form className="log__key" onSubmit={enter}>
          <label htmlFor="log-key">Log key (the LOG_KEY value you set in Vercel)</label>
          <input
            id="log-key"
            type="password"
            autoComplete="off"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" className="btn">
            Show the log
          </button>
        </form>
      ) : (
        <div className="log__tools">
          <button type="button" className="btn" onClick={() => void load(key)}>
            Refresh
          </button>
          {all.length > 0 && (
            <button type="button" className="btn btn--plain" onClick={() => void copy()}>
              Copy everything
            </button>
          )}
        </div>
      )}
      <p className="log__note" role="status">
        {[problem, done].filter(Boolean).join(' ')}
      </p>
      {key && !problem && all.length === 0 && <p>Nobody has opened it yet.</p>}
      {all.map((r) => (
        <RunCard key={r.id} run={r} waiting={waitingIds.has(r.id)} />
      ))}

      <section className="log__device">
        <h2>This device</h2>
        <label>
          <input
            type="checkbox"
            checked={test}
            onChange={(e) => {
              setTest(e.target.checked);
              setTestDevice(e.target.checked);
            }}
          />
          Mark runs from here as practice
        </label>
        <div className="log__tools">
          <button
            type="button"
            className="btn"
            onClick={() => {
              setTestDevice(false);
              forget();
              endRun();
              try {
                localStorage.removeItem(KEY);
              } catch {
                // Nothing to forget.
              }
              window.location.assign('/');
            }}
          >
            Get this device ready for Brittany
          </button>
        </div>
        <p className="log__note">
          Clears the picks and the log key here, turns practice off, and goes back to the unopened
          gift. Saved run-throughs stay in the log. It cannot reach a Home Screen icon: if you have opened
          the icon, delete it, add it again from Safari, and leave it unopened.
        </p>
      </section>
    </main>
  );
}
