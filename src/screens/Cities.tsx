import { CITIES, CITY_IDS, type CityId } from '../data';
import { isDone, type State } from '../store';

const PARTS = ['journey', 'hotel', 'dinner', 'extras'] as const;

export function Cities({ state, onPick }: { state: State; onPick: (c: CityId) => void }) {
  return (
    <main className="cities">
      <h1 className="sr-only">London or Paris?</h1>
      {CITY_IDS.map((id) => {
        const c = CITIES[id];
        const done = PARTS.filter((p) => isDone(state.drafts[id], p)).length;
        const status =
          state.sent?.city === id
            ? 'Your pick'
            : done === PARTS.length
              ? 'Ready to send'
              : done > 0
                ? 'Keep going'
                : null;
        return (
          <button
            key={id}
            type="button"
            className={`poster poster--${id}`}
            onClick={() => onPick(id)}
          >
            <img src={`/art/${id}.svg`} alt="" />
            <span className="poster__band">
              <span className="poster__name">{c.name}</span>
              <span className="poster__line">{status ?? c.line}</span>
            </span>
          </button>
        );
      })}
    </main>
  );
}
