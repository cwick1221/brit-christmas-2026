import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  BedDouble,
  Check,
  Plane,
  RotateCcw,
  Sparkles,
  TrainFront,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import type { CityData } from '../data';
import CityMap, { type MapPinKind } from './CityMap';
import {
  MAX_EXPERIENCES,
  TOTAL_SELECTIONS,
  countSelections,
  type CityChapter,
  type CityDraft,
  type ResolvedDraft,
} from '../state/useTripStore';

export interface ItineraryDrawerProps {
  open: boolean;
  city: CityData;
  draft: CityDraft;
  resolved: ResolvedDraft;
  onClose: () => void;
  onGoTo: (chapter: CityChapter) => void;
  onReset: () => void;
  onPreview: () => void;
  onSelectPin?: (kind: MapPinKind, id: string) => void;
}

interface RowProps {
  kind: string;
  name: string | null;
  emptyPrompt: string;
  detail?: string;
  badge?: string;
  thumb?: string;
  icon: ReactNode;
  onChoose: () => void;
}

function SelectionRow({ kind, name, emptyPrompt, detail, badge, thumb, icon, onChoose }: RowProps) {
  const empty = name === null;
  return (
    <li className={`selection-list__item${empty ? ' is-empty' : ''}`}>
      {thumb && !empty ? (
        <img className="selection-list__thumb" src={thumb} alt="" decoding="async" />
      ) : (
        <span className="selection-list__thumb" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="selection-list__text">
        <span className="selection-list__kind">{kind}</span>
        <span className="selection-list__name">{name ?? emptyPrompt}</span>
        {detail && !empty && <span className="selection-list__detail">{detail}</span>}
      </span>
      {empty ? (
        <button type="button" className="btn btn--link btn--sm" onClick={onChoose}>
          Choose
        </button>
      ) : (
        <span className="selection-list__price">
          {badge ?? <Check aria-hidden="true" size={16} />}
        </span>
      )}
    </li>
  );
}

export function ItineraryDrawer({
  open,
  city,
  draft,
  resolved,
  onClose,
  onGoTo,
  onReset,
  onPreview,
  onSelectPin,
}: ItineraryDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const picked = countSelections(draft);
  const { transit, hotel, dinner, seatingTime, experiences } = resolved;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  const missing: string[] = [];
  if (!transit) missing.push('journey');
  if (!hotel) missing.push('suite');
  if (!dinner) missing.push('Friday dinner');

  const choose = (chapter: CityChapter) => {
    onGoTo(chapter);
    onClose();
  };

  const TransitIcon = transit?.mode === 'plane' ? Plane : TrainFront;

  return (
    <>
      <div
        className={`drawer-backdrop${open ? ' is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="itinerary-drawer"
        className={`drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal={open}
        aria-labelledby="drawer-title"
        aria-hidden={!open}
      >
        <header className="drawer__header">
          <div>
            <h2 id="drawer-title" className="drawer__title">
              Your Passport
            </h2>
            <p className="drawer__subtitle">
              {city.name} draft · {picked} of {TOTAL_SELECTIONS} chosen
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close passport drawer"
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <div className="drawer__body">
          <blockquote className="concierge-note">
            <p>
              Everything is booked and handled by Christian. Pick what sounds best for you, Mal
              &amp; Jenna — or leave the schedule wide open.
            </p>
            <cite>Christmas 2026 · March 12–13, 2027</cite>
          </blockquote>

          <div className="drawer__map">
            <CityMap
              cityId={city.id}
              hotels={city.hotels}
              dinners={city.dinners}
              experiences={city.experiences}
              selectedHotelId={draft.hotelId}
              selectedDinnerId={draft.dinnerId}
              selectedExperienceIds={experiences.map((e) => e.id)}
              compact
              onSelectPin={onSelectPin}
            />
          </div>

          <section className="drawer__section" aria-labelledby="drawer-selections">
            <h3 id="drawer-selections" className="drawer__section-title">
              Your selections
            </h3>
            <ul className="selection-list">
              <SelectionRow
                kind="01 · Journey"
                name={transit ? `${transit.carrier} · ${transit.mode === 'plane' ? 'Flight' : 'Rail'}` : null}
                emptyPrompt="Choose train or plane"
                detail={transit ? `${transit.outboundDepart} → ${transit.outboundArrive}` : undefined}
                badge={transit?.duration.replace(/\s*direct$/i, '')}
                thumb={transit?.image.src}
                icon={<TransitIcon />}
                onChoose={() => choose('journey')}
              />
              <SelectionRow
                kind="02 · Suite"
                name={hotel?.name ?? null}
                emptyPrompt="Choose your suite"
                detail={hotel?.suiteConfigName}
                badge={hotel?.neighborhood}
                thumb={hotel?.gallery[0]?.src}
                icon={<BedDouble />}
                onChoose={() => choose('suite')}
              />
              <SelectionRow
                kind="03 · Friday Dinner"
                name={dinner?.name ?? null}
                emptyPrompt="Book Friday’s table"
                detail={dinner ? `${seatingTime ?? 'Time TBC'} · ${dinner.neighborhood}` : undefined}
                badge={seatingTime ?? undefined}
                thumb={dinner?.gallery[0]?.src}
                icon={<UtensilsCrossed />}
                onChoose={() => choose('dinner')}
              />
              {draft.skipActivities ? (
                <SelectionRow
                  kind="04 · Schedule"
                  name="Travel, Hotel & Dinner only"
                  emptyPrompt=""
                  detail="Activities skipped — wide open to shop & wander"
                  badge="Open"
                  icon={<Sparkles />}
                  onChoose={() => choose('moments')}
                />
              ) : (
                <>
                  {experiences.map((exp, idx) => (
                    <SelectionRow
                      key={exp.id}
                      kind={`04 · Highlight ${idx + 1}`}
                      name={exp.name}
                      emptyPrompt="Open — add a moment"
                      detail={`${exp.slotLabel} · ${exp.neighborhood}`}
                      badge={exp.duration}
                      thumb={exp.gallery[0]?.src}
                      icon={<Sparkles />}
                      onChoose={() => choose('moments')}
                    />
                  ))}
                  {experiences.length < MAX_EXPERIENCES && (
                    <SelectionRow
                      kind={`04 · Highlight ${experiences.length + 1} (optional)`}
                      name={null}
                      emptyPrompt={
                        experiences.length === 0
                          ? 'Add 1 or 2 moments — or skip activities'
                          : 'Add a 2nd moment — or keep open to shop'
                      }
                      icon={<Sparkles />}
                      onChoose={() => choose('moments')}
                    />
                  )}
                </>
              )}
            </ul>
            {missing.length > 0 && (
              <p className="selection-list__empty">Still to choose: {missing.join(', ')}.</p>
            )}
          </section>

          {picked > 0 && (
            <button type="button" className="btn btn--link btn--sm" onClick={onReset}>
              <RotateCcw aria-hidden="true" /> Reset the {city.name} draft
            </button>
          )}
        </div>

        <footer className="drawer__footer">
          <button type="button" className="btn btn--primary btn--block btn--lg" onClick={onPreview}>
            Watch Film &amp; Boarding Pass
            <ArrowRight aria-hidden="true" />
          </button>
          <p className="drawer__footer-note">
            Both London &amp; Paris drafts save automatically on this device.
          </p>
        </footer>
      </aside>
    </>
  );
}

export default ItineraryDrawer;
