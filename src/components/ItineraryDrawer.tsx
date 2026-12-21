import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  BedDouble,
  Plane,
  RotateCcw,
  Sparkles,
  TrainFront,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import type { CityData, ExperienceSlot } from '../data';
import CityMap, { type MapPinKind } from './CityMap';
import {
  BUDGET,
  EXPERIENCE_SLOTS,
  TOTAL_SELECTIONS,
  countSelections,
  formatUSD,
  type BudgetSnapshot,
  type CityChapter,
  type CityDraft,
  type ResolvedDraft,
} from '../state/useTripStore';

export interface ItineraryDrawerProps {
  open: boolean;
  city: CityData;
  draft: CityDraft;
  resolved: ResolvedDraft;
  budget: BudgetSnapshot;
  onClose: () => void;
  onGoTo: (chapter: CityChapter) => void;
  onReset: () => void;
  onPreview: () => void;
  onSelectPin?: (kind: MapPinKind, id: string) => void;
}

const SLOT_LABEL: Record<ExperienceSlot, string> = {
  'friday-afternoon': 'Friday Afternoon',
  'friday-nightcap': 'Friday Nightcap',
  'saturday-morning': 'Saturday Morning',
};

interface RowProps {
  kind: string;
  name: string | null;
  emptyPrompt: string;
  detail?: string;
  price?: string;
  thumb?: string;
  icon: ReactNode;
  onChoose: () => void;
}

function SelectionRow({ kind, name, emptyPrompt, detail, price, thumb, icon, onChoose }: RowProps) {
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
        <span className="selection-list__price">{price}</span>
      )}
    </li>
  );
}

function Meter({
  label,
  value,
  cap,
  note,
}: {
  label: string;
  value: number | null;
  cap: number;
  note: string;
}) {
  const pct = value === null ? 0 : Math.round((value / cap) * 100);
  const state = value === null ? '' : value > cap ? ' is-over' : pct >= 92 ? ' is-near' : '';
  return (
    <div
      className={`budget-meter${state}`}
      style={{ ['--pct' as string]: String(pct) }}
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={cap}
      aria-valuenow={value ?? 0}
      aria-valuetext={value === null ? 'Not chosen yet' : `${formatUSD(value)} of ${formatUSD(cap)}`}
    >
      <div className="budget-meter__head">
        <span className="budget-meter__label">{label}</span>
        <span className="budget-meter__value">
          {value === null ? '—' : formatUSD(value)}{' '}
          <span className="budget-meter__cap">/ ≤ {formatUSD(cap)}</span>
        </span>
      </div>
      <div className="budget-meter__track" aria-hidden="true">
        <span className="budget-meter__fill" />
      </div>
      <p className="budget-meter__note">{note}</p>
    </div>
  );
}

export function ItineraryDrawer({
  open,
  city,
  draft,
  resolved,
  budget,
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
  if (experiences.length === 0) missing.push('a moment or two');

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
              Passport &amp; Budget
            </h2>
            <p className="drawer__subtitle">
              {city.name} draft · {picked} of {TOTAL_SELECTIONS} stamped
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
          <section className="drawer__section" aria-labelledby="drawer-cost">
            <h3 id="drawer-cost" className="drawer__section-title">
              Cost snapshot
            </h3>
            <Meter
              label="Transit · per person, round trip"
              value={budget.transitPP}
              cap={BUDGET.transitPP}
              note={
                budget.transitTotal === null
                  ? 'Pick Eurostar or the direct flight.'
                  : `${formatUSD(budget.transitTotal)} for all three · ${transit?.priceRangeLabel ?? ''}`
              }
            />
            <Meter
              label="Hotel · 1 night, total for 3"
              value={budget.hotelTotal}
              cap={BUDGET.hotelTotal}
              note={
                hotel
                  ? `${hotel.priceRangeLabel} · ${formatUSD(Math.round(hotel.estimatedTotalUSD / BUDGET.party))} each`
                  : 'Pick a suite that sleeps three.'
              }
            />
          </section>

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
                price={transit ? `${formatUSD(transit.estimatedPricePP)} pp` : undefined}
                thumb={transit?.image.src}
                icon={<TransitIcon />}
                onChoose={() => choose('journey')}
              />
              <SelectionRow
                kind="02 · Suite"
                name={hotel?.name ?? null}
                emptyPrompt="Choose your suite"
                detail={hotel?.suiteConfigName}
                price={hotel ? formatUSD(hotel.estimatedTotalUSD) : undefined}
                thumb={hotel?.gallery[0]?.src}
                icon={<BedDouble />}
                onChoose={() => choose('suite')}
              />
              <SelectionRow
                kind="03 · Friday Dinner"
                name={dinner?.name ?? null}
                emptyPrompt="Book Friday’s table"
                detail={dinner ? `${seatingTime ?? 'Time TBC'} · ${dinner.neighborhood}` : undefined}
                price={dinner ? `~${formatUSD(dinner.estimatedPP)} pp` : undefined}
                thumb={dinner?.gallery[0]?.src}
                icon={<UtensilsCrossed />}
                onChoose={() => choose('dinner')}
              />
              {EXPERIENCE_SLOTS.map((slot) => {
                const exp = experiences.find((e) => e.slot === slot) ?? null;
                return (
                  <SelectionRow
                    key={slot}
                    kind={`04 · ${SLOT_LABEL[slot]}`}
                    name={exp?.name ?? null}
                    emptyPrompt="Open — add a moment"
                    detail={exp ? `${exp.duration} · ${exp.neighborhood}` : undefined}
                    price={exp ? (exp.estimatedPP > 0 ? `~${formatUSD(exp.estimatedPP)} pp` : 'Free') : undefined}
                    thumb={exp?.gallery[0]?.src}
                    icon={<Sparkles />}
                    onChoose={() => choose('moments')}
                  />
                );
              })}
            </ul>
            {missing.length > 0 && (
              <p className="selection-list__empty">Still to stamp: {missing.join(', ')}.</p>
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
            Preview Boarding Pass
            <ArrowRight aria-hidden="true" />
          </button>
          <p className="drawer__footer-note">
            Est. {formatUSD(budget.grandTotal)} for three · the other city’s draft is saved too.
          </p>
        </footer>
      </aside>
    </>
  );
}

export default ItineraryDrawer;
