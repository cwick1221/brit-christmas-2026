import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  Clock,
  Navigation,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { CITIES } from './data';
import type { CityData, CityId } from './data';
import {
  CITY_CHAPTERS,
  MAX_EXPERIENCES,
  isChapterComplete,
  resolveDraft,
  useTripStore,
  type CityChapter,
  type CityDraft,
  type TripActions,
} from './state/useTripStore';
import GiftUnseal from './components/GiftUnseal';
import CityGateway from './components/CityGateway';
import ChapterNav from './components/ChapterNav';
import TransitSelector from './components/TransitSelector';
import VenueCard from './components/VenueCard';
import VenueDossierModal, { type DossierTarget } from './components/VenueDossierModal';
import ItineraryDrawer from './components/ItineraryDrawer';
import BoardingPassFinale from './components/BoardingPassFinale';
import CityMap, { type MapPinKind } from './components/CityMap';

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const OTHER_CITY: Record<CityId, CityId> = { london: 'paris', paris: 'london' };

const defaultSeating = (times: string[]): string | null => times[1] ?? times[0] ?? null;

const findTarget = (city: CityData, kind: MapPinKind, id: string): DossierTarget | null => {
  if (kind === 'hotel') {
    const item = city.hotels.find((h) => h.id === id);
    return item ? { kind, item } : null;
  }
  if (kind === 'dinner') {
    const item = city.dinners.find((d) => d.id === id);
    return item ? { kind, item } : null;
  }
  const item = city.experiences.find((e) => e.id === id);
  return item ? { kind: 'experience', item } : null;
};

/* -------------------------------------------------------------------------- */
/*  Chapter head                                                              */
/* -------------------------------------------------------------------------- */

function ChapterHead({
  num,
  id,
  eyebrow,
  title,
  lede,
}: {
  num: string;
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="chapter__head">
      <span className="chapter__num" aria-hidden="true">
        {num}
      </span>
      <p className="chapter__eyebrow eyebrow">{eyebrow}</p>
      <h1 id={id} className="chapter__title">
        {title}
      </h1>
      <p className="chapter__lede">{lede}</p>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  02 Suite (3 hotels side-by-side in .hotel-grid-3)                         */
/* -------------------------------------------------------------------------- */

interface ChapterProps {
  city: CityData;
  draft: CityDraft;
  actions: TripActions;
  onPeek: (t: DossierTarget) => void;
}

function SuiteChapter({ city, draft, actions, onPeek }: ChapterProps) {
  return (
    <section className="chapter" aria-labelledby="chapter-suite-title">
      <div className="container">
        <ChapterHead
          num="02"
          id="chapter-suite-title"
          eyebrow="The Suite · Friday night for three"
          title="Where the three of you wake up"
          lede={`Three boutique ${city.name} stays hand-picked for Brittany, Mal & Jenna — proper beds, generous getting-ready space, and walkable streets outside the front door.`}
        />
        <div className="hotel-grid-3">
          {city.hotels.map((h) => {
            const selected = draft.hotelId === h.id;
            return (
              <VenueCard
                key={h.id}
                kind="hotel"
                id={h.id}
                name={h.name}
                neighborhood={h.neighborhood}
                tagline={h.tagline}
                description={h.description}
                gallery={h.gallery}
                rating={h.rating}
                reviewCount={h.reviewCount}
                isSelected={selected}
                stampText="Checked in"
                meta={
                  <>
                    <p className="body-sm" style={{ flexBasis: '100%' }}>
                      <BedDouble
                        aria-hidden="true"
                        size={14}
                        style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }}
                      />
                      <strong>{h.suiteConfigName}</strong> — {h.bedSetup}
                    </p>
                    <span className="tag tag--brass">{h.brandVibe}</span>
                  </>
                }
                onToggle={() => actions.selectHotel(city.id, selected ? null : h.id)}
                onPeek={() => onPeek({ kind: 'hotel', item: h })}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  03 Dinner                                                                 */
/* -------------------------------------------------------------------------- */

function DinnerChapter({ city, draft, actions, onPeek }: ChapterProps) {
  const dinners = useMemo(
    () =>
      [...city.dinners].sort(
        (a, b) => Number(b.isBrittanyPick === true) - Number(a.isBrittanyPick === true),
      ),
    [city.dinners],
  );
  const pick = dinners.find((d) => d.isBrittanyPick);

  return (
    <section className="chapter" aria-labelledby="chapter-dinner-title">
      <div className="container">
        <ChapterHead
          num="03"
          id="chapter-dinner-title"
          eyebrow="Friday Dinner · Table for three"
          title="The Friday night table"
          lede={
            pick
              ? `Five rooms worth dressing up for — starting with ${pick.name}, Brittany’s own pick. Choose one, then tap your preferred seating.`
              : 'Five rooms worth dressing up for, all open on a Friday night. Choose one, then tap your preferred seating.'
          }
        />
        <div className="venue-grid">
          {dinners.map((d) => {
            const selected = draft.dinnerId === d.id;
            return (
              <VenueCard
                key={d.id}
                kind="dinner"
                id={d.id}
                name={d.name}
                neighborhood={d.neighborhood}
                tagline={d.tagline}
                description={d.description}
                gallery={d.gallery}
                rating={d.rating}
                reviewCount={d.reviewCount}
                isSelected={selected}
                isBrittanyPick={d.isBrittanyPick === true}
                stampText="Booked"
                meta={
                  <>
                    <p className="body-sm muted italic" style={{ flexBasis: '100%' }}>
                      {d.vibeTag}
                    </p>
                    <span className="tag tag--brass">{d.cuisine}</span>
                    {!selected && (
                      <span className="tag tag--mono">
                        <Clock aria-hidden="true" /> {d.seatingTimes.join(' · ')}
                      </span>
                    )}
                  </>
                }
                onToggle={() =>
                  selected
                    ? actions.selectDinner(city.id, null)
                    : actions.selectDinner(city.id, d.id, defaultSeating(d.seatingTimes))
                }
                onPeek={() => onPeek({ kind: 'dinner', item: d })}
              >
                {selected && (
                  <div className="venue-card__seating">
                    <span className="venue-card__seating-label" id={`seat-${d.id}`}>
                      Friday seating · {draft.seatingTime ?? 'choose a time'}
                    </span>
                    <div className="chip-group" role="group" aria-labelledby={`seat-${d.id}`}>
                      {d.seatingTimes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          className={`chip chip--sm${draft.seatingTime === t ? ' is-active' : ''}`}
                          aria-pressed={draft.seatingTime === t}
                          onClick={() => actions.setSeatingTime(city.id, t)}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </VenueCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  04 Moments — Skip-activities option + 4 relaxed highlights + Shopping     */
/* -------------------------------------------------------------------------- */

function MomentsChapter({
  city,
  draft,
  onPeek,
  onToggleExperience,
  onToggleSkip,
  onSelectPin,
}: Omit<ChapterProps, 'actions'> & {
  onToggleExperience: (id: string) => void;
  onToggleSkip: () => void;
  onSelectPin: (kind: MapPinKind, id: string) => void;
}) {
  const chosenCount = draft.experienceIds.length;
  return (
    <section className="chapter" aria-labelledby="chapter-moments-title">
      <div className="container">
        <ChapterHead
          num="04"
          id="chapter-moments-title"
          eyebrow={
            draft.skipActivities
              ? 'Schedule · Skipped (wide open)'
              : `Relaxed Moments · ${chosenCount} of ${MAX_EXPERIENCES} chosen`
          }
          title="Pick 1 or 2 — or skip activities altogether"
          lede="Thirty hours off duty works best when half the clock stays unscheduled. Add one or two stops, or skip activities and stick to travel, hotel, and Friday dinner."
        />

        <div className="chapter__body">
          <button
            type="button"
            className={`skip-activities-card${draft.skipActivities ? ' is-selected' : ''}`}
            aria-pressed={draft.skipActivities}
            onClick={onToggleSkip}
          >
            <span className="skip-activities-card__content">
              <span className="skip-activities-card__eyebrow">Zero-agenda option</span>
              <span className="skip-activities-card__title">
                Skip Activities — Travel, Hotel &amp; Dinner Only
              </span>
              <span className="skip-activities-card__desc">
                Keep both days wide open to sleep in, shop, grab coffee, and do nothing on a clock.
              </span>
            </span>
            <span className="skip-activities-card__action">
              <span className="skip-activities-card__status">
                {draft.skipActivities ? 'Activities skipped' : 'Keep days wide open'}
              </span>
              <span className="skip-activities-card__check" aria-hidden="true">
                <Check size={16} />
              </span>
            </span>
          </button>

          <p className="moments-divider">Or pick 1–2 optional stops</p>

          <div
            className={`grid grid--2 moments-grid${
              draft.skipActivities ? ' moments-grid--skipped' : ''
            }`}
          >
            {city.experiences.map((e) => {
              const selected = draft.experienceIds.includes(e.id);
              return (
                <VenueCard
                  key={e.id}
                  kind="experience"
                  id={e.id}
                  name={e.name}
                  neighborhood={e.neighborhood}
                  tagline={e.tagline}
                  description={e.description}
                  gallery={e.gallery}
                  rating={e.rating}
                  reviewCount={e.reviewCount}
                  isSelected={selected}
                  isWeekendSpecial={e.isWeekendSpecial === true}
                  headingLevel={2}
                  stampText="Chosen"
                  meta={
                    <>
                      <span className="tag tag--brass">{e.slotLabel}</span>
                      <span className="tag tag--mono">
                        <Clock aria-hidden="true" /> {e.duration}
                      </span>
                    </>
                  }
                  onToggle={() => onToggleExperience(e.id)}
                  onPeek={() => onPeek({ kind: 'experience', item: e })}
                />
              );
            })}
          </div>

          <section className="shopping-strip" aria-labelledby="moments-shopping-title">
            <div className="shopping-strip__head">
              <p id="moments-shopping-title" className="shopping-strip__label">
                <ShoppingBag aria-hidden="true" />
                Baked-in boutique wandering streets
              </p>
              <p className="shopping-strip__note">
                Automatically woven into Friday afternoon &amp; Saturday morning
              </p>
            </div>
            <ul className="shopping-strip__list">
              {city.shoppingStreets.map((street) => (
                <li key={street} className="shopping-pill">
                  {street}
                </li>
              ))}
            </ul>
          </section>

          <section className="weekend-strip" aria-labelledby="moments-weekend-title">
            <div className="weekend-strip__head">
              <p className="eyebrow">
                <Calendar
                  aria-hidden="true"
                  size={12}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                />
                March 12–13, 2027 · Special to your exact weekend
              </p>
              <h2 id="moments-weekend-title" className="weekend-strip__title">
                What’s happening in {city.name}
              </h2>
              <p className="weekend-strip__lede">
                Opening-weekend exhibitions, seasonal blooms, and live shows on your exact dates.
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

          <section className="map-preview" aria-labelledby="moments-map-title">
            <div className="map-preview__text">
              <p className="eyebrow">Live map</p>
              <h2 id="moments-map-title" className="display-sm">
                Watch the trip connect
              </h2>
              <p className="body-sm muted">
                Every pick drops a pin; dashed routes trace the easy stroll from your suite. Tap any
                marker to peek inside.
              </p>
            </div>
            <CityMap
              cityId={city.id}
              hotels={city.hotels}
              dinners={city.dinners}
              experiences={city.experiences}
              selectedHotelId={draft.hotelId}
              selectedDinnerId={draft.dinnerId}
              selectedExperienceIds={draft.experienceIds}
              onSelectPin={onSelectPin}
            />
          </section>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Guided Bottom Touch Dock                                                  */
/* -------------------------------------------------------------------------- */

function GuidedDock({
  city,
  chapter,
  draft,
  otherCityName,
  onBack,
  onNext,
  onSkipAndFinish,
  onSeal,
  onExploreOther,
}: {
  city: CityData;
  chapter: CityChapter;
  draft: CityDraft;
  otherCityName: string;
  onBack: () => void;
  onNext: (next: CityChapter) => void;
  onSkipAndFinish: () => void;
  onSeal: () => void;
  onExploreOther: () => void;
}) {
  const idx = CITY_CHAPTERS.findIndex((c) => c.id === chapter);
  const prev = idx > 0 ? CITY_CHAPTERS[idx - 1] : null;
  const next = idx < CITY_CHAPTERS.length - 1 ? CITY_CHAPTERS[idx + 1] : null;
  const ready = isChapterComplete(chapter, draft);
  const momentsUnpicked =
    chapter === 'moments' && draft.experienceIds.length === 0 && !draft.skipActivities;

  const hint = (() => {
    switch (chapter) {
      case 'journey':
        return draft.transitId ? 'Route chosen — ready for suites' : 'Tap Eurostar or the direct flight';
      case 'suite':
        return draft.hotelId ? 'Suite chosen — ready for dinner' : 'Tap your favourite townhouse stay';
      case 'dinner':
        return draft.dinnerId ? 'Table chosen — ready for moments' : 'Choose Friday’s dinner table';
      case 'moments':
        if (draft.skipActivities) return 'Activities skipped — wide open';
        if (draft.experienceIds.length === 0) return 'Pick 1–2 or skip activities';
        return `${draft.experienceIds.length} of ${MAX_EXPERIENCES} chosen — ready for your film`;
      case 'finale':
        return draft.sealed
          ? `${city.name} passport sealed`
          : 'Watch your film, then press the wax to seal';
      default:
        return '';
    }
  })();

  let nextLong: string;
  let nextShort: string;
  if (chapter === 'moments') {
    if (momentsUnpicked) {
      nextLong = 'Skip & View Trip';
      nextShort = 'Skip → Trip';
    } else {
      nextLong = 'Watch Film & Pass';
      nextShort = 'Film & Pass';
    }
  } else if (next) {
    nextLong = `Continue: ${next.label}`;
    nextShort = next.label;
  } else if (draft.sealed) {
    nextLong = `Explore ${otherCityName}`;
    nextShort = otherCityName;
  } else {
    nextLong = 'Seal My Passport';
    nextShort = 'Seal Pass';
  }

  const onPrimary = () => {
    if (momentsUnpicked) onSkipAndFinish();
    else if (next) onNext(next.id);
    else if (draft.sealed) onExploreOther();
    else onSeal();
  };

  return (
    <nav className="guided-dock no-print" aria-label="Guided step controls">
      <div className="guided-dock__inner">
        <button type="button" className="btn btn--ghost guided-dock__back" onClick={onBack}>
          <ArrowLeft aria-hidden="true" />
          {prev ? prev.label : 'Cities'}
        </button>

        <div className="guided-dock__meta">
          <span className="guided-dock__step">
            <span className="guided-dock__step-word">Step </span>
            {idx + 1} of {CITY_CHAPTERS.length}
          </span>
          <span className="guided-dock__dots" aria-hidden="true">
            {CITY_CHAPTERS.map((c, i) => {
              const active = i === idx;
              const complete = isChapterComplete(c.id, draft);
              return (
                <span
                  key={c.id}
                  className={`guided-dock__dot${active ? ' is-active' : ''}${
                    complete ? ' is-complete' : ''
                  }`}
                />
              );
            })}
          </span>
          <span className="guided-dock__hint">{hint}</span>
        </div>

        <button
          type="button"
          className={`btn ${chapter === 'finale' && !draft.sealed ? 'btn--seal' : 'btn--primary'} guided-dock__next${
            ready || chapter === 'moments' ? ' is-ready' : ''
          }`}
          onClick={onPrimary}
        >
          <span className="guided-dock__next-long">{nextLong}</span>
          <span className="guided-dock__next-short">{nextShort}</span>
          {chapter === 'finale' && !draft.sealed ? (
            <Sparkles aria-hidden="true" />
          ) : (
            <ArrowRight aria-hidden="true" />
          )}
        </button>
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  App                                                                       */
/* -------------------------------------------------------------------------- */

export default function App() {
  const { state, actions } = useTripStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dossier, setDossier] = useState<DossierTarget | null>(null);
  const [appToast, setAppToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const cityId = state.activeCity;
  const inCity = cityId !== null && state.chapter !== 'unseal' && state.chapter !== 'gateway';
  const city = cityId ? CITIES[cityId] : null;
  const draft = cityId ? state.drafts[cityId] : null;

  const resolved = useMemo(() => (city && draft ? resolveDraft(city, draft) : null), [city, draft]);

  const showToast = useCallback((msg: string) => {
    setAppToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setAppToast(null), 3200);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    const root = document.documentElement;
    if (inCity && cityId) root.dataset.city = cityId;
    else delete root.dataset.city;
  }, [inCity, cityId]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [state.chapter, cityId]);

  useEffect(() => {
    if (!inCity) {
      setDrawerOpen(false);
      setDossier(null);
    }
  }, [inCity]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const closeDossier = useCallback(() => setDossier(null), []);

  const openPin = useCallback(
    (kind: MapPinKind, id: string) => {
      if (!city) return;
      const t = findTarget(city, kind, id);
      if (t) {
        setDrawerOpen(false);
        setDossier(t);
      }
    },
    [city],
  );

  const handleToggleExperience = useCallback(
    (id: string) => {
      if (!cityId || !draft) return;
      const already = draft.experienceIds.includes(id);
      if (!already && draft.experienceIds.length >= MAX_EXPERIENCES) {
        showToast('Two highlights keeps the weekend unhurried — tap a chosen moment to swap.');
        return;
      }
      actions.toggleExperience(cityId, id);
    },
    [cityId, draft, actions, showToast],
  );

  /* ---------------------------------------------------------------- Unseal */
  if (state.chapter === 'unseal') {
    return (
      <GiftUnseal
        alreadyOpened={state.letterOpened}
        onOpen={actions.openLetter}
        onContinue={() => {
          actions.openLetter();
          actions.goTo('gateway');
        }}
      />
    );
  }

  /* --------------------------------------------------------------- Gateway */
  if (!inCity || !city || !draft || !resolved || !cityId) {
    return <CityGateway drafts={state.drafts} onEnter={(c) => actions.enterCity(c)} />;
  }

  const chapter = state.chapter as CityChapter;

  /* ------------------------------------------------------- Dossier wiring */
  const dossierSelected =
    dossier === null
      ? false
      : dossier.kind === 'hotel'
        ? draft.hotelId === dossier.item.id
        : dossier.kind === 'dinner'
          ? draft.dinnerId === dossier.item.id
          : draft.experienceIds.includes(dossier.item.id);

  const toggleDossier = () => {
    if (!dossier) return;
    if (dossier.kind === 'hotel') {
      actions.selectHotel(cityId, dossierSelected ? null : dossier.item.id);
    } else if (dossier.kind === 'dinner') {
      if (dossierSelected) actions.selectDinner(cityId, null);
      else actions.selectDinner(cityId, dossier.item.id, defaultSeating(dossier.item.seatingTimes));
    } else {
      handleToggleExperience(dossier.item.id);
    }
  };

  const dossierSeating = (time: string) => {
    if (!dossier || dossier.kind !== 'dinner') return;
    if (draft.dinnerId === dossier.item.id) actions.setSeatingTime(cityId, time);
    else actions.selectDinner(cityId, dossier.item.id, time);
  };

  const chapterProps: ChapterProps = { city, draft, actions, onPeek: setDossier };
  const goChapter = (c: CityChapter) => actions.goTo(c);
  const toGateway = () => actions.goTo('gateway');
  const otherCity = CITIES[OTHER_CITY[cityId]];

  const stepIdx = CITY_CHAPTERS.findIndex((c) => c.id === chapter);
  const onDockBack = () => {
    if (stepIdx > 0) goChapter(CITY_CHAPTERS[stepIdx - 1].id);
    else toGateway();
  };

  return (
    <div className="app has-guided-dock" data-city={cityId}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <ChapterNav
        city={cityId}
        chapter={chapter}
        draft={draft}
        drawerOpen={drawerOpen}
        onSwitchCity={(c) => actions.enterCity(c)}
        onGoTo={goChapter}
        onHome={toGateway}
        onToggleDrawer={() => setDrawerOpen((o) => !o)}
      />

      <main id="main" className="app__main" tabIndex={-1}>
        <div key={`${cityId}-${chapter}`} className="chapter-stage">
          {chapter === 'journey' && (
            <TransitSelector
              city={city}
              selectedId={draft.transitId}
              onSelect={(id) => actions.selectTransit(cityId, id)}
            />
          )}
          {chapter === 'suite' && <SuiteChapter {...chapterProps} />}
          {chapter === 'dinner' && <DinnerChapter {...chapterProps} />}
          {chapter === 'moments' && (
            <MomentsChapter
              city={city}
              draft={draft}
              onPeek={setDossier}
              onToggleExperience={handleToggleExperience}
              onToggleSkip={() => actions.setSkipActivities(cityId, !draft.skipActivities)}
              onSelectPin={openPin}
            />
          )}
          {chapter === 'finale' && (
            <BoardingPassFinale
              city={city}
              draft={draft}
              resolved={resolved}
              otherCityName={otherCity.name}
              onSeal={(sealed) => actions.setSealed(cityId, sealed)}
              onGoTo={goChapter}
              onExploreOther={() => actions.enterCity(OTHER_CITY[cityId], 'journey')}
              onSelectPin={openPin}
            />
          )}
        </div>
      </main>

      <footer className="colophon no-print">
        <p className="colophon__mark">Thirty hours off duty — Christian</p>
        <p style={{ marginInline: 'auto' }}>
          Brittany · Mal · Jenna — Fri 12 &amp; Sat 13 March 2027. Both London &amp; Paris drafts
          save automatically on this device.
        </p>
      </footer>

      <GuidedDock
        city={city}
        chapter={chapter}
        draft={draft}
        otherCityName={otherCity.name}
        onBack={onDockBack}
        onNext={goChapter}
        onSkipAndFinish={() => {
          actions.setSkipActivities(cityId, true);
          goChapter('finale');
        }}
        onSeal={() => {
          actions.setSealed(cityId, true);
          showToast(`Passport sealed — ${city.name}, here we come.`);
        }}
        onExploreOther={() => actions.enterCity(OTHER_CITY[cityId], 'journey')}
      />

      <ItineraryDrawer
        open={drawerOpen}
        city={city}
        draft={draft}
        resolved={resolved}
        onClose={closeDrawer}
        onGoTo={goChapter}
        onReset={() => actions.resetCity(cityId)}
        onPreview={() => {
          setDrawerOpen(false);
          actions.goTo('finale');
        }}
        onSelectPin={openPin}
      />

      <VenueDossierModal
        key={dossier ? `${dossier.kind}-${dossier.item.id}` : 'none'}
        target={dossier}
        isSelected={dossierSelected}
        seatingTime={
          dossier?.kind === 'dinner' && draft.dinnerId === dossier.item.id
            ? draft.seatingTime
            : null
        }
        onToggleSelect={toggleDossier}
        onSeatingTime={dossierSeating}
        onClose={closeDossier}
      />

      {appToast && (
        <div className="toast" role="status" aria-live="polite">
          <Check aria-hidden="true" />
          {appToast}
        </div>
      )}
    </div>
  );
}
