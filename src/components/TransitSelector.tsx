import type { MouseEvent } from 'react';
import { Check, Plane, TrainFront, UtensilsCrossed, MapPin, Sparkles } from 'lucide-react';
import type { CityData, TransitOption } from '../data';
import { BUDGET } from '../state/useTripStore';

export interface TransitSelectorProps {
  city: CityData;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

/** Split "10:40 CET" → { time: '10:40', tz: 'CET' }. */
const splitClock = (label: string): { time: string; tz: string } => {
  const m = label.match(/(\d{1,2}:\d{2})\s*([A-Z]{2,4})?/);
  return { time: m?.[1] ?? label, tz: m?.[2] ?? '' };
};

const KNOWN_CODES: [RegExp, string][] = [
  [/centraal/i, 'AMS-C'],
  [/st\.?\s*pancras/i, 'STP'],
  [/gare du nord/i, 'GDN'],
];

const stationCode = (terminal: string): string => {
  const paren = terminal.match(/\(([A-Z]{3})\)/);
  if (paren) return paren[1];
  const known = KNOWN_CODES.find(([re]) => re.test(terminal));
  return known ? known[1] : terminal.slice(0, 3).toUpperCase();
};

/** "Amsterdam Centraal (UK Terminal)" → "Amsterdam Centraal". */
const placeName = (terminal: string): string => terminal.replace(/\s*\([^)]*\)\s*/g, ' ').trim();

/** Ignore clicks that started on a nested interactive control. */
const fromNestedControl = (e: MouseEvent<HTMLElement>): boolean => {
  const target = e.target as HTMLElement;
  const control = target.closest('button, a, input, select, label');
  return control !== null && control !== e.currentTarget;
};

interface LegProps {
  label: string;
  fromTerminal: string;
  toTerminal: string;
  depart: string;
  arrive: string;
  duration: string;
  mode: TransitOption['mode'];
}

function TimetableLeg({ label, fromTerminal, toTerminal, depart, arrive, duration, mode }: LegProps) {
  const d = splitClock(depart);
  const a = splitClock(arrive);
  const Icon = mode === 'plane' ? Plane : TrainFront;
  return (
    <div className="timetable" role="group" aria-label={`${label}: ${depart} to ${arrive}`}>
      <div className="timetable__stop">
        <span className="timetable__code">{stationCode(fromTerminal)}</span>
        <span className="timetable__time">{d.time}</span>
        <span className="timetable__tz">{d.tz}</span>
        <span className="timetable__place">{placeName(fromTerminal)}</span>
      </div>
      <div className="timetable__line" aria-hidden="true">
        <span className="timetable__track">
          <span className="timetable__icon">
            <Icon />
          </span>
        </span>
        <span className="timetable__duration">
          {label} · {duration}
        </span>
      </div>
      <div className="timetable__stop timetable__stop--end">
        <span className="timetable__code">{stationCode(toTerminal)}</span>
        <span className="timetable__time">{a.time}</span>
        <span className="timetable__tz">{a.tz}</span>
        <span className="timetable__place">{placeName(toTerminal)}</span>
      </div>
    </div>
  );
}

export function TransitSelector({ city, selectedId, onSelect }: TransitSelectorProps) {
  return (
    <section className="chapter" aria-labelledby="chapter-journey-title">
      <div className="container">
        <header className="chapter__head">
          <span className="chapter__num" aria-hidden="true">
            01
          </span>
          <p className="chapter__eyebrow eyebrow">The Journey · Friday 12 March, from Amsterdam</p>
          <h1 id="chapter-journey-title" className="chapter__title">
            Rails or wings to {city.name}?
          </h1>
          <p className="chapter__lede">
            Both leave mid-morning and both land well under the ${BUDGET.transitPP} pp round-trip
            target. The train is a four-hour salon on rails; the flight buys you a lazy Friday lunch in
            town. {city.timeZoneNote}.
          </p>
        </header>

        <div className="transit">
          <div className="transit__grid">
            {city.transitOptions.map((t) => {
              const selected = t.id === selectedId;
              const over = t.estimatedPricePP > BUDGET.transitPP;
              const ModeIcon = t.mode === 'plane' ? Plane : TrainFront;
              return (
                <article
                  key={t.id}
                  className={`transit-card${selected ? ' is-selected' : ''}`}
                  onClick={(e) => {
                    if (!fromNestedControl(e)) onSelect(t.id);
                  }}
                  aria-labelledby={`transit-${t.id}-title`}
                >
                  <div className="transit-card__head">
                    <div>
                      <p className="transit-card__mode">
                        <ModeIcon aria-hidden="true" />
                        {t.mode === 'plane' ? 'Direct flight' : 'High-speed rail'} · {t.carrier}
                      </p>
                      <h2 id={`transit-${t.id}-title`} className="transit-card__title">
                        {t.title}
                      </h2>
                      <p className="transit-card__subtitle">{t.subtitle}</p>
                    </div>
                    {!selected && (
                      <div className={`transit-card__badge${over ? ' is-over' : ''}`}>
                        <span className="transit-card__badge-value">${t.estimatedPricePP}</span>
                        <span className="transit-card__badge-label">
                          pp RT · {over ? 'over' : '≤'} ${BUDGET.transitPP}
                        </span>
                      </div>
                    )}
                  </div>

                  {selected && (
                    <span className="stamp stamp--emerald stamp--sm" aria-hidden="true">
                      <span className="stamp__inner">
                        <span className="stamp__top">{t.mode === 'plane' ? 'Fly' : 'Rail'}</span>
                        <span className="stamp__text">Booked</span>
                        <span className="stamp__date">12·03·27</span>
                      </span>
                    </span>
                  )}

                  <TimetableLeg
                    label="Fri · Out"
                    fromTerminal={t.departureTerminal}
                    toTerminal={t.arrivalTerminal}
                    depart={t.outboundDepart}
                    arrive={t.outboundArrive}
                    duration={t.duration}
                    mode={t.mode}
                  />
                  <TimetableLeg
                    label="Sat · Home"
                    fromTerminal={t.arrivalTerminal}
                    toTerminal={t.departureTerminal}
                    depart={t.returnDepart}
                    arrive={t.returnArrive}
                    duration={t.duration}
                    mode={t.mode}
                  />

                  {t.earlyFridayLunch && (
                    <p className="perk">
                      <UtensilsCrossed aria-hidden="true" />
                      Lands before noon — a long Friday lunch in town is on the cards
                    </p>
                  )}

                  <ul className="transit-card__notes">
                    <li className="transit-card__note">
                      <MapPin aria-hidden="true" />
                      <span>{t.arrivalAdvantage}</span>
                    </li>
                    {t.highlights.map((h) => (
                      <li key={h} className="transit-card__note">
                        <Sparkles aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <blockquote className="concierge-note">
                    <p>{t.conciergeNote}</p>
                    <cite>Concierge note</cite>
                  </blockquote>

                  <div className="transit-card__footer">
                    <div className="transit-card__price">
                      <span className="transit-card__price-value">${t.estimatedPricePP} pp</span>
                      <span className="transit-card__price-label">
                        {t.priceRangeLabel} · ${t.estimatedPricePP * BUDGET.party} for 3
                      </span>
                    </div>
                    <button
                      type="button"
                      className={`btn ${selected ? 'btn--seal' : 'btn--primary'}`}
                      aria-pressed={selected}
                      onClick={() => onSelect(selected ? null : t.id)}
                    >
                      {selected ? (
                        <>
                          <Check aria-hidden="true" /> Stamped
                        </>
                      ) : (
                        'Stamp this route'
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TransitSelector;
