import { useState } from 'react';
import { ArrowRight, Clock, Plane, Sparkles, Stamp, TrainFront } from 'lucide-react';
import { CITY_LIST, TRIP_META } from '../data';
import type { CityData, CityId } from '../data';
import { TOTAL_SELECTIONS, countSelections, type CityDraft } from '../state/useTripStore';

export interface CityGatewayProps {
  drafts: Record<CityId, CityDraft>;
  onEnter: (city: CityId) => void;
}

const shortZone = (city: CityData): string =>
  city.id === 'london' ? 'GMT · 1 hr behind AMS' : 'CET · Same as AMS';

const transitTeaser = (city: CityData) => {
  const train = city.transitOptions.find((t) => t.mode === 'train');
  const plane = city.transitOptions.find((t) => t.mode === 'plane');
  return { train, plane };
};

const durationShort = (d: string): string => d.replace(/\s*direct$/i, '');

export function CityGateway({ drafts, onEnter }: CityGatewayProps) {
  const [focused, setFocused] = useState<CityId | null>(null);

  return (
    <section className="gateway" aria-labelledby="gateway-title">
      <header className="gateway__header">
        <p className="eyebrow">
          {TRIP_META.durationLabel} · {TRIP_META.shortDatesLabel} · From Amsterdam
        </p>
        <h1 id="gateway-title" className="gateway__title">
          Where to, <em>Brittany</em>?
        </h1>
      </header>

      <div className="gateway__panels">
        {CITY_LIST.map((city) => {
          const { train, plane } = transitTeaser(city);
          const picked = countSelections(drafts[city.id]);
          const weekendLead = city.weekendHighlights[0];
          const stateClass =
            focused === null ? '' : focused === city.id ? ' is-expanded' : ' is-dimmed';
          return (
            <article
              key={city.id}
              className={`gateway-panel gateway-panel--${city.id}${stateClass}`}
              onClick={() => onEnter(city.id)}
              onMouseEnter={() => setFocused(city.id)}
              onMouseLeave={() => setFocused(null)}
              aria-labelledby={`gateway-${city.id}-title`}
            >
              <video
                className="gateway-panel__media"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={city.heroPoster}
                src={city.heroVideo}
                aria-hidden="true"
                tabIndex={-1}
              />
              <div className="gateway-panel__scrim" aria-hidden="true" />

              <div className="gateway-panel__content">
                <p className="gateway-panel__kicker">{city.editorialKicker}</p>
                <h2 id={`gateway-${city.id}-title`} className="gateway-panel__title">
                  {city.name}
                </h2>
                <p className="gateway-panel__desc">{city.heroHeadline}.</p>

                <ul className="gateway-panel__meta list-reset" aria-label={`${city.name} at a glance`}>
                  <li>
                    <Clock aria-hidden="true" />
                    {shortZone(city)}
                  </li>
                  {train && (
                    <li>
                      <TrainFront aria-hidden="true" />
                      {train.carrier} {durationShort(train.duration)}
                    </li>
                  )}
                  {plane && (
                    <li>
                      <Plane aria-hidden="true" />
                      Fly {durationShort(plane.duration)}
                    </li>
                  )}
                  {weekendLead && (
                    <li>
                      <Sparkles aria-hidden="true" />
                      Mar 12–13: {weekendLead.title}
                    </li>
                  )}
                  {picked > 0 && (
                    <li>
                      <Stamp aria-hidden="true" />
                      {picked}/{TOTAL_SELECTIONS} chosen
                    </li>
                  )}
                </ul>

                <button
                  type="button"
                  className="btn btn--outline-light gateway-panel__cta"
                  onFocus={() => setFocused(city.id)}
                  onBlur={() => setFocused(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnter(city.id);
                  }}
                >
                  {picked > 0 ? `Continue the ${city.name} draft` : `Enter ${city.name}`}
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
        <span className="gateway__divider" aria-hidden="true">
          or
        </span>
      </div>
    </section>
  );
}

export default CityGateway;
