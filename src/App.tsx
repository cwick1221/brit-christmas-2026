import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CITIES, PARTS, type Part } from './data';
import { dayOf, isDone, useStore, type Screen } from './store';
import { flush, record, sendFinal, startRun, syncPicks, watchConnection } from './log';
import { Envelope, Letter } from './screens/Opening';
import { Cities } from './screens/Cities';
import { Picker } from './screens/Picker';
import { Ticket } from './screens/Ticket';

const ASK: Record<Part, { title: string; verb: string }> = {
  journey: { title: 'Train or plane?', verb: 'Go this way' },
  hotel: { title: 'Where are you sleeping?', verb: 'Stay here' },
  dinner: { title: 'Friday dinner?', verb: 'Eat here' },
  extras: { title: 'Any plans?', verb: 'Add it' },
};

const isPart = (s: Screen): s is Part => (PARTS as readonly string[]).includes(s);

/** A second tap this soon after a screen change was meant for the screen before. */
const SETTLE_MS = 400;

let started = false;

export default function App() {
  const [state, dispatch] = useStore();
  const { screen, city } = state;

  useEffect(() => {
    // Strict mode mounts twice in development; one visit is still one run.
    // The envelope starts its run when it is opened, not when it is left lying ready.
    if (!started) {
      if (screen === 'open') void flush();
      else startRun(state);
    }
    started = true;
    return watchConnection();
    // Runs once per visit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    syncPicks(state);
  }, [state]);

  const changedAt = useRef(-Infinity);
  const shown = useRef(false);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (shown.current) changedAt.current = performance.now();
    shown.current = true;
  }, [screen, city]);
  useEffect(() => {
    const guard = (e: MouseEvent) => {
      if (performance.now() - changedAt.current > SETTLE_MS) return;
      e.stopPropagation();
      e.preventDefault();
    };
    window.addEventListener('click', guard, true);
    return () => window.removeEventListener('click', guard, true);
  }, []);

  if (screen === 'open') {
    const open = () => {
      startRun(state);
      dispatch({ type: 'go', screen: 'letter' });
    };
    return <Envelope onOpen={open} />;
  }
  if (screen === 'letter') return <Letter onNext={() => dispatch({ type: 'go', screen: 'cities' })} />;

  const pickCity = (id: 'london' | 'paris') => {
    record({ did: 'city', city: id });
    dispatch({ type: 'city', city: id });
  };
  if (screen === 'cities' || !city) return <Cities state={state} onPick={pickCity} />;

  const c = CITIES[city];
  const d = state.drafts[city];
  const complete = PARTS.every((p) => isDone(d, p));

  const goBack = () => {
    const i = isPart(screen) ? PARTS.indexOf(screen) : 0;
    const before = i > 0 ? PARTS[i - 1] : 'cities';
    dispatch({ type: 'go', screen: complete && isPart(screen) ? 'trip' : before });
  };

  return (
    <div className={`step step--${city}`}>
      <header className="bar">
        <button type="button" className="bar__back" onClick={goBack}>
          <ArrowLeft aria-hidden="true" />
          <span className="sr-only">Back</span>
        </button>
        {isPart(screen) ? (
          <h1 className="bar__title">{ASK[screen].title}</h1>
        ) : (
          <p className="bar__title">Your trip</p>
        )}
        <nav className="bar__steps" aria-label="Steps">
          {PARTS.map((p) => (
            <button
              key={p}
              type="button"
              className={isDone(d, p) ? 'is-done' : ''}
              aria-current={p === screen ? 'step' : undefined}
              // A step opens once everything before it is answered.
              disabled={PARTS.slice(0, PARTS.indexOf(p)).some((q) => !isDone(d, q))}
              onClick={() => dispatch({ type: 'go', screen: p })}
            >
              <span className="sr-only">{ASK[p].title}</span>
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="bar__city"
          onClick={() => dispatch({ type: 'go', screen: 'cities' })}
        >
          {c.name}
        </button>
      </header>

      {isPart(screen) ? (
        <main className="step__main">
          <Picker
            key={`${city}-${screen}`}
            title={ASK[screen].title}
            verb={ASK[screen].verb}
            options={c[screen]}
            chosen={screen === 'extras' ? d.extras : [d[screen] ?? '']}
            time={screen === 'dinner' ? d.time : undefined}
            multi={screen === 'extras'}
            swaps={(o) =>
              screen === 'extras' && d.extras.some((x) => x !== o.id && dayOf(city, x) === o.day)
            }
            onLook={(o) => record({ did: 'looked at', city, part: screen, what: o.name })}
            onTime={(o, time) => {
              record({ did: 'picked', city, part: screen, what: `${o.name}, ${time}` });
              dispatch({ type: 'time', time });
            }}
            onChoose={(o, time) => {
              const removing = screen === 'extras' && d.extras.includes(o.id);
              record({
                did: removing ? 'removed' : 'picked',
                city,
                part: screen,
                what: time ? `${o.name}, ${time}` : o.name,
              });
              if (screen === 'extras') dispatch({ type: 'toggleExtra', id: o.id });
              else dispatch({ type: 'pick', part: screen, id: o.id, time });
            }}
          />
          {screen === 'extras' && (
            <div className="finish">
              <button
                type="button"
                className={`btn btn--big ${d.extras.length ? 'btn--yellow' : 'btn--white'}`}
                onClick={() => {
                  if (!d.extras.length) {
                    record({ did: 'picked', city, part: 'extras', what: 'Nothing planned' });
                  }
                  dispatch({ type: 'finishExtras', none: d.extras.length === 0 });
                }}
              >
                {d.extras.length ? 'See my ticket' : 'Nothing planned, thanks'}
              </button>
            </div>
          )}
        </main>
      ) : (
        <Ticket
          key={city}
          state={state}
          city={city}
          onChange={(part) => dispatch({ type: 'go', screen: part })}
          onNote={(note) => dispatch({ type: 'note', note })}
          onSend={async () => {
            // Marked first, while the state is still exactly what was sent.
            dispatch({ type: 'sent', at: new Date().toISOString() });
            await sendFinal(state);
          }}
          onCity={pickCity}
        />
      )}
    </div>
  );
}
