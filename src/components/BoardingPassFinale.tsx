import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Calendar,
  Check,
  Copy,
  Home,
  Navigation,
  Plane,
  Printer,
  Share2,
  ShoppingBag,
  Stamp,
  TrainFront,
} from 'lucide-react';
import type { CityData, CityId } from '../data';
import CityMap, { type MapPinKind } from './CityMap';
import TripFilmPlayer from './TripFilmPlayer';
import { buildItinerary } from '../utils/itineraryBuilder';
import {
  copyItineraryToClipboard,
  formatItineraryText,
  printKeepsake,
  shareItinerary,
  type ItineraryExportPayload,
} from '../utils/exportItinerary';
import {
  MAX_EXPERIENCES,
  type CityChapter,
  type CityDraft,
  type ResolvedDraft,
} from '../state/useTripStore';

export interface BoardingPassFinaleProps {
  city: CityData;
  draft: CityDraft;
  resolved: ResolvedDraft;
  otherCityName: string;
  onSeal: (sealed: boolean) => void;
  onGoTo: (chapter: CityChapter) => void;
  onExploreOther: () => void;
  onSelectPin?: (kind: MapPinKind, id: string) => void;
}

const DEST_CODE: Record<CityId, string> = { london: 'LON', paris: 'PAR' };

const PASSENGERS = [
  { name: 'Brittany', seat: 'Seat 01A · Guest of honour' },
  { name: 'Mal', seat: 'Seat 01B · Co-conspirator' },
  { name: 'Jenna', seat: 'Seat 01C · Co-conspirator' },
];

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function BoardingPassFinale({
  city,
  draft,
  resolved,
  otherCityName,
  onSeal,
  onGoTo,
  onExploreOther,
  onSelectPin,
}: BoardingPassFinaleProps) {
  const { transit, hotel, dinner, seatingTime, experiences } = resolved;
  const [toast, setToast] = useState<string | null>(null);
  const [sealing, setSealing] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);
  const sealTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
      window.clearTimeout(sealTimer.current);
    },
    [],
  );

  const days = useMemo(
    () =>
      buildItinerary(city, transit, hotel, dinner, seatingTime, experiences, draft.skipActivities),
    [city, transit, hotel, dinner, seatingTime, experiences, draft.skipActivities],
  );

  const payload: ItineraryExportPayload = {
    cityData: city,
    transit,
    hotel,
    dinner,
    seatingTime,
    experiences,
    skipActivities: draft.skipActivities,
    days,
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  };

  const seal = () => {
    if (draft.sealed || sealing) return;
    setSealing(true);
    sealTimer.current = window.setTimeout(
      () => {
        onSeal(true);
        setSealing(false);
        showToast(`Passport sealed — ${city.name}, here we come.`);
      },
      prefersReducedMotion() ? 0 : 380,
    );
  };

  const onShare = async () => {
    const result = await shareItinerary(payload);
    if (result === 'shared') showToast('Shared — Mal & Jenna are in the loop.');
    else if (result === 'copied') showToast('Summary copied to clipboard.');
    else showToast('Sharing was cancelled — try Copy instead.');
  };

  const onCopy = async () => {
    const ok = await copyItineraryToClipboard(formatItineraryText(payload));
    showToast(ok ? 'Summary copied to clipboard.' : 'Couldn’t copy — please try again.');
  };

  const missing: { label: string; chapter: CityChapter }[] = [];
  if (!transit) missing.push({ label: 'journey', chapter: 'journey' });
  if (!hotel) missing.push({ label: 'suite', chapter: 'suite' });
  if (!dinner) missing.push({ label: 'Friday dinner', chapter: 'dinner' });

  const resolvedSeating = dinner ? seatingTime ?? dinner.seatingTimes[1] ?? dinner.seatingTimes[0] : null;
  const ModeIcon = transit?.mode === 'train' ? TrainFront : Plane;

  return (
    <section className="chapter" aria-labelledby="finale-title">
      <div className="container">
        <div className="finale">
          <header className="finale__header">
            <p className="eyebrow">05 · Your Film &amp; Boarding Pass · {city.editorialKicker}</p>
            <h1 id="finale-title" className="finale__title">
              {draft.sealed ? (
                <>
                  Sealed for <em>{city.name}</em>
                </>
              ) : (
                <>
                  Your escape to <em>{city.name}</em>
                </>
              )}
            </h1>
            <p className="finale__lede">
              {draft.sealed
                ? 'Thirty unhurried hours, three passengers, and zero alarms. Christian has the boys.'
                : 'Watch your bespoke weekend reel, review the itinerary, then press the wax to seal it.'}
            </p>
            {missing.length > 0 && (
              <p className="body-sm muted no-print">
                Still open:{' '}
                {missing.map((m, i) => (
                  <span key={m.chapter}>
                    {i > 0 && ', '}
                    <button
                      type="button"
                      className="btn btn--link btn--sm"
                      onClick={() => onGoTo(m.chapter)}
                    >
                      {m.label}
                    </button>
                  </span>
                ))}{' '}
                — or preview the concierge suggestions below.
              </p>
            )}
            {!draft.sealed && (
              <button
                type="button"
                className="btn btn--seal btn--lg btn--caps no-print"
                onClick={seal}
                disabled={sealing}
                aria-label="Seal my passport"
              >
                <Stamp aria-hidden="true" />
                {sealing ? 'Pressing the wax…' : 'Seal My Passport'}
              </button>
            )}
          </header>

          {/* ------------------------------------------------- Bespoke Film */}
          <TripFilmPlayer
            city={city}
            transit={transit}
            hotel={hotel}
            dinner={dinner}
            seatingTime={seatingTime}
            experiences={experiences}
            skipActivities={draft.skipActivities}
          />

          {/* --------------------------------------------------------- Pass */}
          <article
            className={`boarding-pass${draft.sealed ? ' is-sealed' : ''}`}
            aria-label={`Boarding pass: Brittany, Mal and Jenna, Amsterdam to ${city.name}`}
          >
            <div className="boarding-pass__band">
              <span className="boarding-pass__brand">
                <span className="boarding-pass__brand-mark" aria-hidden="true">
                  B
                </span>
                Brittany’s Escape
              </span>
              <span className="boarding-pass__class">First Class · Party of 3</span>
            </div>

            <div className="boarding-pass__main">
              <div className="boarding-pass__route">
                <div className="bp-airport">
                  <span className="bp-code">AMS</span>
                  <span className="bp-city">Amsterdam</span>
                </div>
                <div className="boarding-pass__path" aria-hidden="true">
                  <span className="boarding-pass__plane">
                    <ModeIcon />
                  </span>
                </div>
                <div className="bp-airport bp-airport--dest">
                  <span className="bp-code">{DEST_CODE[city.id]}</span>
                  <span className="bp-city">{city.name}</span>
                </div>
              </div>

              <dl className="boarding-pass__fields">
                <div className="bp-field" style={{ gridColumn: 'span 2' }}>
                  <dt className="bp-field__label">Dates</dt>
                  <dd className="bp-field__value">Fri Mar 12 – Sat Mar 13, 2027</dd>
                </div>
                <div className="bp-field">
                  <dt className="bp-field__label">Depart</dt>
                  <dd className="bp-field__value">{transit?.outboundDepart ?? 'TBC'}</dd>
                </div>
                <div className="bp-field">
                  <dt className="bp-field__label">Return</dt>
                  <dd className="bp-field__value">
                    {transit ? `Sat ${transit.returnDepart}` : 'Sat PM'}
                  </dd>
                </div>
                <div className="bp-field">
                  <dt className="bp-field__label">Carrier</dt>
                  <dd className="bp-field__value">{transit?.carrier ?? 'Your pick'}</dd>
                </div>
                <div className="bp-field">
                  <dt className="bp-field__label">Suite</dt>
                  <dd className="bp-field__value bp-field__value--serif" title={hotel?.name}>
                    {hotel?.name ?? 'To be chosen'}
                  </dd>
                </div>
                <div className="bp-field">
                  <dt className="bp-field__label">Friday dinner</dt>
                  <dd className="bp-field__value bp-field__value--serif" title={dinner?.name}>
                    {dinner?.name ?? 'To be chosen'}
                  </dd>
                </div>
                <div className="bp-field">
                  <dt className="bp-field__label">Seating</dt>
                  <dd className="bp-field__value">{resolvedSeating ?? '—'}</dd>
                </div>
                <div className="bp-field" style={{ gridColumn: 'span 2' }}>
                  <dt className="bp-field__label">Home base</dt>
                  <dd className="bp-field__value bp-field__value--serif">
                    Christian + Oliver, Luca &amp; Finn
                  </dd>
                </div>
              </dl>

              <ul className="boarding-pass__passengers" aria-label="Passengers">
                {PASSENGERS.map((p) => (
                  <li key={p.name} className="bp-passenger">
                    <span className="bp-passenger__name">{p.name}</span>
                    <span className="bp-passenger__seat">{p.seat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="boarding-pass__perf" aria-hidden="true" />

            <div className="boarding-pass__stub">
              <div className="bp-airport">
                <span className="bp-code">{DEST_CODE[city.id]}</span>
                <span className="bp-city">From Amsterdam · Party of 3</span>
              </div>
              <dl className="stack stack--sm">
                <div className="bp-field">
                  <dt className="bp-field__label">Boarding</dt>
                  <dd className="bp-field__value">Fri 12 Mar · {transit?.outboundDepart ?? 'AM'}</dd>
                </div>
                <div className="bp-field">
                  <dt className="bp-field__label">Schedule</dt>
                  <dd className="bp-field__value">
                    {draft.skipActivities
                      ? 'Wide open (skipped)'
                      : experiences.length === 0
                        ? 'Open to wander'
                        : `${experiences.length} of ${MAX_EXPERIENCES} chosen`}
                  </dd>
                </div>
              </dl>
              <div className="boarding-pass__barcode" aria-hidden="true" />
              <p className="boarding-pass__barcode-text" aria-hidden="true">
                BRT·MAL·JEN·120327
              </p>
            </div>

            <span className="wax-seal wax-seal--sm boarding-pass__seal" aria-hidden="true">
              <span className="wax-seal__letter">B</span>
            </span>
            {draft.sealed && (
              <span className="boarding-pass__stamp" aria-hidden="true">
                <span className="stamp stamp--emerald">
                  <span className="stamp__inner">
                    <span className="stamp__top">Approved</span>
                    <span className="stamp__text">{city.name}</span>
                    <span className="stamp__date">12·03·2027</span>
                  </span>
                </span>
              </span>
            )}
            {draft.sealed && <p className="sr-only">Passport sealed.</p>}
          </article>

          <aside className="home-base" aria-label="Home base">
            <span className="home-base__icon" aria-hidden="true">
              <Home />
            </span>
            <div>
              <p className="home-base__title">Home Base · Amsterdam</p>
              <p className="home-base__names">
                Christian on full boy duty with <em>Oliver, Luca &amp; Finn</em> — snacks stocked,
                bedtimes negotiated, no group-chat emergencies.
              </p>
            </div>
          </aside>

          {/* ------------------------------------------------- Full-width Map */}
          <section className="finale__map" aria-labelledby="finale-map-title">
            <h2 id="finale-map-title" className="sr-only">
              Map of your {city.name} picks
            </h2>
            <CityMap
              cityId={city.id}
              hotels={city.hotels}
              dinners={city.dinners}
              experiences={city.experiences}
              selectedHotelId={draft.hotelId}
              selectedDinnerId={draft.dinnerId}
              selectedExperienceIds={experiences.map((e) => e.id)}
              onSelectPin={onSelectPin}
            />
          </section>

          {/* ------------------------------------ Shopping & Weekend Strip */}
          <section className="shopping-strip" aria-labelledby="finale-shopping-title">
            <div className="shopping-strip__head">
              <p id="finale-shopping-title" className="shopping-strip__label">
                <ShoppingBag aria-hidden="true" />
                Favourite streets to wander &amp; shop
              </p>
              <p className="shopping-strip__note">Unhurried open hours baked into both days</p>
            </div>
            <ul className="shopping-strip__list">
              {city.shoppingStreets.map((street) => (
                <li key={street} className="shopping-pill">
                  {street}
                </li>
              ))}
            </ul>
          </section>

          <section className="weekend-strip" aria-labelledby="finale-weekend-title">
            <div className="weekend-strip__head">
              <p className="eyebrow">
                <Calendar
                  aria-hidden="true"
                  size={12}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                />
                March 12–13, 2027 · What’s on that weekend
              </p>
              <h2 id="finale-weekend-title" className="weekend-strip__title">
                Happening in {city.name} while you’re in town
              </h2>
              <p className="weekend-strip__lede">
                Real exhibitions, blooms, and concerts timed to your exact weekend — drop in if the
                mood strikes.
              </p>
            </div>
            <div className="weekend-grid">
              {city.weekendHighlights.map((ev) => (
                <article key={ev.id} className="weekend-card">
                  <span className="weekend-card__timing">{ev.timing}</span>
                  <h3 className="weekend-card__title">{ev.title}</h3>
                  <p className="weekend-card__venue">{ev.venue}</p>
                  <p className="weekend-card__note">{ev.note}</p>
                  {ev.googleMapsUrl && (
                    <a
                      className="weekend-card__link"
                      href={ev.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation aria-hidden="true" size={13} />
                      Open in Google Maps
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* ------------------------------------------------------- Timeline */}
          <section aria-labelledby="timeline-title" className="stack stack--lg">
            <header className="section-intro">
              <p className="eyebrow">Unhurried rhythm</p>
              <h2 id="timeline-title" className="display-sm">
                Your thirty hours in {city.name}
              </h2>
            </header>
            <div className="timeline">
              {days.map((day) => (
                <div key={day.id} className="timeline__day">
                  <div className="timeline__day-head">
                    <h3 className="timeline__day-title">{day.dayLabel}</h3>
                    <span className="timeline__day-date">{day.dateLabel}</span>
                  </div>
                  <p className="body-sm muted">{day.subtitle}</p>
                  <ol className="timeline__list">
                    {day.items.map((item, i) => (
                      <li
                        key={item.id}
                        className={`timeline__item timeline__item--${item.category}${
                          item.isHighlight ? ' timeline__item--highlight' : ''
                        }`}
                        style={{ ['--i' as string]: String(i) }}
                      >
                        <span className="timeline__time">
                          {item.time}
                          <span className="timeline__tz">{item.timeZone}</span>
                        </span>
                        <span className="timeline__content">
                          <span className="timeline__title">
                            {item.title}
                            {item.googleMapsUrl && (
                              <a
                                className="timeline__map-link"
                                href={item.googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${item.title} in Google Maps`}
                              >
                                Map ↗
                              </a>
                            )}
                          </span>
                          {item.subtitle && <span className="timeline__note">{item.subtitle}</span>}
                          <span className="timeline__note">{item.note}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          <div className="finale__actions no-print">
            <button type="button" className="btn btn--primary" onClick={onShare}>
              <Share2 aria-hidden="true" /> Share Summary
            </button>
            <button type="button" className="btn btn--ghost" onClick={onCopy}>
              <Copy aria-hidden="true" /> Copy Summary
            </button>
            <button type="button" className="btn btn--ghost" onClick={printKeepsake}>
              <Printer aria-hidden="true" /> Print Keepsake Card
            </button>
            <button type="button" className="btn btn--brass" onClick={onExploreOther}>
              <ArrowLeftRight aria-hidden="true" /> Explore {otherCityName} too
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Check aria-hidden="true" />
          {toast}
        </div>
      )}
    </section>
  );
}

export default BoardingPassFinale;
