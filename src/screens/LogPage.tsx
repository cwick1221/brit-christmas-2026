import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { endRun, flush, isTestDevice, localRuns, setTestDevice, type Run } from '../log';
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

const picksText = (r: Run, city: 'london' | 'paris') => {
  const p = r.picks[city];
  if (!p) return [];
  return [
    ['Journey', p.journey ?? 'Not chosen'],
    ['Hotel', p.hotel ?? 'Not chosen'],
    ['Dinner', p.dinner ? `${p.dinner}${p.time ? `, ${p.time}` : ''}` : 'Not chosen'],
    ['Plans', p.extras.length ? p.extras.join('; ') : p.complete ? 'None' : 'Not chosen'],
  ];
};

const asText = (r: Run) =>
  [
    `${when(r.startedAt)} on ${r.device}${r.test ? ' (practice)' : ''}, ${minutes(r)}`,
    ...(r.sent ? [`FINAL ANSWER: ${title(r.sent.city)}`] : ['No final answer']),
    ...(r.sent?.note ? [`Note: ${r.sent.note}`] : []),
    ...(['london', 'paris'] as const).flatMap((c) =>
      r.picks[c] ? [title(c), ...picksText(r, c).map(([k, v]) => `  ${k}: ${v}`)] : [],
    ),
  ].join('\n');

function RunCard({ run, waiting }: { run: Run; waiting: boolean }) {
  // The city that was sent comes first.
  const cities = (['london', 'paris'] as const)
    .filter((c) => run.picks[c])
    .sort((a, b) => Number(run.sent?.city === b) - Number(run.sent?.city === a));
  return (
    <article className={`run${run.test ? ' is-test' : ''}`}>
      <h2>{when(run.startedAt)}</h2>
      <p>
        {run.device}, {minutes(run)}
        {run.test && ', practice'}
        {waiting && ', only on this device so far'}
      </p>
      {cities.map((c) => {
        const final = run.sent?.city === c;
        return (
          <div key={c} className={final ? 'run__answer' : undefined}>
            <h3>{final ? `Final answer: ${title(c)}` : title(c)}</h3>
            <dl>
              {picksText(run, c).map(([k, v]) => (
                <div key={k} style={{ display: 'contents' }}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              {final && run.sent?.note && (
                <>
                  <dt>Note</dt>
                  <dd>{run.sent.note}</dd>
                </>
              )}
            </dl>
          </div>
        );
      })}
      {cities.length === 0 && <p>Looked, but picked nothing.</p>}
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
          gift. Saved run-throughs stay in the log.
        </p>
      </section>
    </main>
  );
}
