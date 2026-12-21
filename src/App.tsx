import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BedDouble, Clock } from 'lucide-react';
import { CITIES } from './data';
import type { CityData, CityId, ExperienceSlot } from './data';
import {
  CITY_CHAPTERS,
  EXPERIENCE_SLOTS,
  computeBudget,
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

const SLOT_META: Record<ExperienceSlot, { title: string; time: string; blurb: string }> = {
  'friday-afternoon': {
    title: 'Friday Afternoon',
    time: 'Fri · 14:30 – 18:30',
    blurb: 'Bags dropped, the city is yours until aperitif hour.',
  },
  'friday-nightcap': {
    title: 'Friday Nightcap',
    time: 'Fri · after dinner',
    blurb: 'One more round before the suite — nobody is waking you at 6am.',
  },
  'saturday-morning': {
    title: 'Saturday Morning',
    time: 'Sat · 09:30 – 13:00',
    blurb: 'A slow, delicious morning before the journey home.',
  },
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
/*  02 Suite                                                                  */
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
          lede={`Four boutique ${city.name} hotels with two-bed or connecting layouts for Brittany, Mal & Jenna — every one under the $700 one-night target, all in.`}
        />
        <div className="grid grid--2">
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
                priceLabel={`$${h.estimatedTotalUSD} / night`}
                isSelected={selected}
                wide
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
                    <span className="tag tag--sage tag--mono">≤ $700 · {h.priceRangeLabel}</span>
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
    () => [...city.dinners].sort((a, b) => Number(b.isBrittanyPick === true) - Number(a.isBrittanyPick === true)),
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
              ? `Five rooms worth dressing up for — starting with ${pick.name}, Brittany’s own pick. Stamp one, then choose your seating.`
              : 'Five rooms worth dressing up for, all open on a Friday night. Stamp one, then choose your seating.'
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
                  priceLabel={`~$${d.estimatedPP} pp`}
                  isSelected={selected}
                  isBrittanyPick={d.isBrittanyPick === true}
                  stampText="Booked"
                  meta={
                    <>
                      <p className="body-sm muted italic" style={{ flexBasis: '100%' }}>
                        {d.vibeTag}
                      </p>
                      <span className="tag tag--brass" style={{ whiteSpace: 'normal' }}>
                        {d.cuisine}
                      </span>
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
/*  04 Moments                                                                */
/* -------------------------------------------------------------------------- */

function MomentsChapter({
  city,
  draft,
  actions,
  onPeek,
  onSelectPin,
}: ChapterProps & { onSelectPin: (kind: MapPinKind, id: string) => void }) {
  const selectedIds = EXPERIENCE_SLOTS.map((s) => draft.experiences[s]).filter(
    (v): v is string => v !== null,
  );
  return (
    <section className="chapter" aria-labelledby="chapter-moments-title">
      <div className="container">
        <ChapterHead
          num="04"
          id="chapter-moments-title"
          eyebrow="Moments · Friday afternoon to Saturday lunch"
          title="Weave the thirty hours"
          lede="One highlight per slot — Friday afternoon, a Friday nightcap and a slow Saturday morning. Leave any slot open and the concierge fills it with a stroll."
        />

        {EXPERIENCE_SLOTS.map((slot) => {
          const options = city.experiences.filter((e) => e.slot === slot);
          if (options.length === 0) return null;
          const chosen = options.find((e) => e.id === draft.experiences[slot]);
          const meta = SLOT_META[slot];
          return (
            <section
              key={slot}
              className={`slot-group${chosen ? ' is-filled' : ''}`}
              aria-labelledby={`slot-${slot}`}
            >
              <header className="slot-group__head">
                <h2 id={`slot-${slot}`} className="slot-group__title">
                  {meta.title}
                  <span className="slot-group__time">{meta.time}</span>
                </h2>
                <p className="slot-group__hint">
                  {chosen ? `✓ ${chosen.name}` : `${meta.blurb} Pick one.`}
                </p>
              </header>
              <div className="venue-grid">
                {options.map((e) => {
                  const selected = draft.experiences[slot] === e.id;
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
                      priceLabel={e.estimatedPP > 0 ? `~$${e.estimatedPP} pp` : 'Free'}
                      isSelected={selected}
                      headingLevel={3}
                      meta={
                        <>
                          <span className="tag tag--brass">{e.slotLabel}</span>
                          <span className="tag tag--mono">
                            <Clock aria-hidden="true" /> {e.duration}
                          </span>
                        </>
                      }
                      onToggle={() => actions.toggleExperience(city.id, slot, e.id)}
                      onPeek={() => onPeek({ kind: 'experience', item: e })}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}

        <section className="map-preview" aria-labelledby="moments-map-title">
          <div className="map-preview__text">
            <p className="eyebrow">Live map</p>
            <h2 id="moments-map-title" className="display-sm">
              Watch the trip connect
            </h2>
            <p className="body-sm muted">
              Every stamp drops a pin; dashed routes trace the way from your suite. Tap any dot to peek
              inside.
            </p>
          </div>
          <CityMap
            cityId={city.id}
            hotels={city.hotels}
            dinners={city.dinners}
            experiences={city.experiences}
            selectedHotelId={draft.hotelId}
            selectedDinnerId={draft.dinnerId}
            selectedExperienceIds={selectedIds}
            onSelectPin={onSelectPin}
          />
        </section>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Chapter footer (prev / next)                                              */
/* -------------------------------------------------------------------------- */

function ChapterFoot({
  chapter,
  onGoTo,
  onGateway,
}: {
  chapter: CityChapter;
  onGoTo: (c: CityChapter) => void;
  onGateway: () => void;
}) {
  const idx = CITY_CHAPTERS.findIndex((c) => c.id === chapter);
  const prev = idx > 0 ? CITY_CHAPTERS[idx - 1] : null;
  const next = idx < CITY_CHAPTERS.length - 1 ? CITY_CHAPTERS[idx + 1] : null;
  if (!next) return null;
  return (
    <div className="container no-print">
      <nav className="chapter__foot" aria-label="Chapter navigation">
        {prev ? (
          <button type="button" className="btn btn--ghost" onClick={() => onGoTo(prev.id)}>
            <ArrowLeft aria-hidden="true" /> {prev.num} {prev.label}
          </button>
        ) : (
          <button type="button" className="btn btn--ghost" onClick={onGateway}>
            <ArrowLeft aria-hidden="true" /> Choose a city
          </button>
        )}
        <button type="button" className="btn btn--primary btn--lg" onClick={() => onGoTo(next.id)}>
          Next: {next.num} {next.label} <ArrowRight aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  App                                                                       */
/* -------------------------------------------------------------------------- */

export default function App() {
  const { state, actions } = useTripStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dossier, setDossier] = useState<DossierTarget | null>(null);

  const cityId = state.activeCity;
  const inCity = cityId !== null && state.chapter !== 'unseal' && state.chapter !== 'gateway';
  const city = cityId ? CITIES[cityId] : null;
  const draft = cityId ? state.drafts[cityId] : null;

  const resolved = useMemo(() => (city && draft ? resolveDraft(city, draft) : null), [city, draft]);
  const budget = useMemo(() => (resolved ? computeBudget(resolved) : null), [resolved]);

  // Theme hook on <html> too, so body/backdrop colours follow the active city.
  useEffect(() => {
    const root = document.documentElement;
    if (inCity && cityId) root.dataset.city = cityId;
    else delete root.dataset.city;
  }, [inCity, cityId]);

  // Fresh page for each chapter / city.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [state.chapter, cityId]);

  // Close overlays when leaving a city.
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
  if (!inCity || !city || !draft || !resolved || !budget || !cityId) {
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
          : draft.experiences[dossier.item.slot] === dossier.item.id;

  const toggleDossier = () => {
    if (!dossier) return;
    if (dossier.kind === 'hotel') {
      actions.selectHotel(cityId, dossierSelected ? null : dossier.item.id);
    } else if (dossier.kind === 'dinner') {
      if (dossierSelected) actions.selectDinner(cityId, null);
      else actions.selectDinner(cityId, dossier.item.id, defaultSeating(dossier.item.seatingTimes));
    } else {
      actions.toggleExperience(cityId, dossier.item.slot, dossier.item.id);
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

  return (
    <div className="app" data-city={cityId}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <ChapterNav
        city={cityId}
        chapter={chapter}
        draft={draft}
        budget={budget}
        drawerOpen={drawerOpen}
        onSwitchCity={(c) => actions.enterCity(c)}
        onGoTo={goChapter}
        onHome={toGateway}
        onToggleDrawer={() => setDrawerOpen((o) => !o)}
      />

      <main id="main" className="app__main" tabIndex={-1}>
        {chapter === 'journey' && (
          <TransitSelector
            city={city}
            selectedId={draft.transitId}
            onSelect={(id) => actions.selectTransit(cityId, id)}
          />
        )}
        {chapter === 'suite' && <SuiteChapter {...chapterProps} />}
        {chapter === 'dinner' && <DinnerChapter {...chapterProps} />}
        {chapter === 'moments' && <MomentsChapter {...chapterProps} onSelectPin={openPin} />}
        {chapter === 'finale' && (
          <BoardingPassFinale
            city={city}
            draft={draft}
            resolved={resolved}
            budget={budget}
            otherCityName={CITIES[OTHER_CITY[cityId]].name}
            onSeal={(sealed) => actions.setSealed(cityId, sealed)}
            onGoTo={goChapter}
            onExploreOther={() => actions.enterCity(OTHER_CITY[cityId], 'journey')}
            onSelectPin={openPin}
          />
        )}

        <ChapterFoot chapter={chapter} onGoTo={goChapter} onGateway={toGateway} />
      </main>

      <footer className="colophon no-print">
        <p className="colophon__mark">With love, from Amsterdam</p>
        <p style={{ marginInline: 'auto' }}>
          Brittany · Mal · Jenna — Fri 12 & Sat 13 March 2027. Both city drafts save automatically on
          this iPad.
        </p>
      </footer>

      <ItineraryDrawer
        open={drawerOpen}
        city={city}
        draft={draft}
        resolved={resolved}
        budget={budget}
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
        seatingTime={dossier?.kind === 'dinner' && draft.dinnerId === dossier.item.id ? draft.seatingTime : null}
        onToggleSelect={toggleDossier}
        onSeatingTime={dossierSeating}
        onClose={closeDossier}
      />
    </div>
  );
}
