import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Star,
  X,
} from 'lucide-react';
import type { DinnerOption, ExperienceOption, HotelOption, MediaAsset } from '../data';

export type DossierTarget =
  | { kind: 'hotel'; item: HotelOption }
  | { kind: 'dinner'; item: DinnerOption }
  | { kind: 'experience'; item: ExperienceOption };

export interface VenueDossierModalProps {
  target: DossierTarget | null;
  isSelected: boolean;
  /** Currently chosen seating time (dinners only). */
  seatingTime: string | null;
  onToggleSelect: () => void;
  onSeatingTime: (time: string) => void;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* -------------------------------------------------------------------------- */
/*  Carousel                                                                  */
/* -------------------------------------------------------------------------- */

function Carousel({ slides, label }: { slides: MediaAsset[]; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const count = slides.length;

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current;
      const next = Math.max(0, Math.min(count - 1, i));
      setIndex(next);
      if (track) track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
    },
    [count],
  );

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== index) setIndex(Math.max(0, Math.min(count - 1, i)));
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    drag.current = { x: e.clientX, id: e.pointerId };
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    drag.current = null;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  if (count === 0) return null;

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        className="carousel__track"
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-label={`${label} photos — use arrow keys or swipe`}
      >
        {slides.map((s, i) => (
          <figure
            key={s.src + i}
            className="carousel__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
          >
            <img className="carousel__img" src={s.src} alt={s.alt} draggable={false} decoding="async" />
            {s.caption && <figcaption className="carousel__caption">{s.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {count > 1 && (
        <>
          <span className="carousel__counter" aria-live="polite">
            {index + 1} / {count}
          </span>
          <button
            type="button"
            className="icon-btn icon-btn--light carousel__nav carousel__nav--prev"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous photo"
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn--light carousel__nav carousel__nav--next"
            onClick={() => goTo(index + 1)}
            disabled={index === count - 1}
            aria-label="Next photo"
          >
            <ChevronRight aria-hidden="true" />
          </button>
          <div className="carousel__thumbs" role="group" aria-label="Choose photo">
            {slides.map((s, i) => (
              <button
                key={s.src + i}
                type="button"
                className={`carousel__thumb${i === index ? ' is-active' : ''}`}
                aria-current={i === index ? 'true' : undefined}
                aria-label={`Show photo ${i + 1}: ${s.alt}`}
                onClick={() => goTo(i)}
              >
                <img src={s.src} alt="" decoding="async" draggable={false} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Kind-specific body sections (price-free)                                  */
/* -------------------------------------------------------------------------- */

function hotelSections({ item }: { item: HotelOption }) {
  return {
    main: (
      <section className="dossier__section" aria-labelledby="dossier-amenities">
        <h3 id="dossier-amenities" className="dossier__section-title">
          The suite for three
        </h3>
        <ul className="dossier__list">
          <li className="dossier__list-item is-recommended">
            <span>
              <span className="dossier__list-name">{item.suiteConfigName}</span>
              <span className="dossier__list-desc">{item.bedSetup}</span>
            </span>
          </li>
          {item.amenities.map((a) => (
            <li key={a} className="dossier__list-item">
              <span className="dossier__list-desc">{a}</span>
            </li>
          ))}
        </ul>
      </section>
    ),
    facts: (
      <dl className="dossier__facts">
        <dt>Vibe</dt>
        <dd>{item.brandVibe}</dd>
        <dt>Address</dt>
        <dd>{item.address}</dd>
        <dt>Beds</dt>
        <dd>{item.bedSetup}</dd>
        <dt>Getting about</dt>
        <dd>{item.walkNote}</dd>
      </dl>
    ),
  };
}

function dinnerSections({
  item,
  seatingTime,
  onSeatingTime,
}: {
  item: DinnerOption;
  seatingTime: string | null;
  onSeatingTime: (t: string) => void;
}) {
  return {
    main: (
      <>
        <section className="dossier__section" aria-labelledby="dossier-menu">
          <h3 id="dossier-menu" className="dossier__section-title">
            Order these
          </h3>
          <ul className="dossier__list">
            {item.signatureDishes.map((d, i) => (
              <li key={d.name} className={`dossier__list-item${i === 0 ? ' is-recommended' : ''}`}>
                <span>
                  <span className="dossier__list-name">{d.name}</span>
                  <span className="dossier__list-desc">{d.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="dossier__section" aria-labelledby="dossier-aperitif">
          <h3 id="dossier-aperitif" className="dossier__section-title">
            Aperitif pairing
          </h3>
          <p className="lede">{item.aperitifPairing}</p>
        </section>
      </>
    ),
    facts: (
      <>
        <SeatingPicker
          times={item.seatingTimes}
          value={seatingTime}
          onChange={onSeatingTime}
          note={item.bookingTip}
        />
        <dl className="dossier__facts">
          <dt>Cuisine</dt>
          <dd>{item.cuisine}</dd>
          <dt>Mood</dt>
          <dd>{item.vibeTag}</dd>
          <dt>Address</dt>
          <dd>{item.address}</dd>
        </dl>
      </>
    ),
  };
}

function experienceSections({ item }: { item: ExperienceOption }) {
  return {
    main: (
      <section className="dossier__section" aria-labelledby="dossier-highlights">
        <h3 id="dossier-highlights" className="dossier__section-title">
          Highlights
        </h3>
        <ul className="dossier__list">
          {item.highlights.map((h, i) => (
            <li key={h} className={`dossier__list-item${i === 0 ? ' is-recommended' : ''}`}>
              <span className="dossier__list-name">{h}</span>
            </li>
          ))}
        </ul>
      </section>
    ),
    facts: (
      <dl className="dossier__facts">
        <dt>Best time</dt>
        <dd>{item.slotLabel}</dd>
        <dt>Pace</dt>
        <dd>{item.duration}</dd>
        <dt>Address</dt>
        <dd>{item.address}</dd>
      </dl>
    ),
  };
}

/* -------------------------------------------------------------------------- */
/*  Seating picker                                                            */
/* -------------------------------------------------------------------------- */

export function SeatingPicker({
  times,
  value,
  onChange,
  note,
  compact = false,
}: {
  times: string[];
  value: string | null;
  onChange: (t: string) => void;
  note?: string;
  compact?: boolean;
}) {
  return (
    <div className="seating">
      <p className="seating__label">
        <span>
          <Clock
            aria-hidden="true"
            size={12}
            style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }}
          />
          Friday seating
        </span>
        <span className="num">{value ?? 'Choose a time'}</span>
      </p>
      <div className="seating__chips chip-group" role="listbox" aria-label="Friday seating time">
        {times.map((t) => (
          <button
            key={t}
            type="button"
            role="option"
            className="chip"
            aria-selected={t === value}
            onClick={() => onChange(t)}
          >
            {t}
          </button>
        ))}
      </div>
      {note && !compact && <p className="seating__note">{note}</p>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Modal                                                                     */
/* -------------------------------------------------------------------------- */

const KIND_LABEL = { hotel: 'Suite', dinner: 'Friday Dinner', experience: 'Moment' } as const;

export function VenueDossierModal({
  target,
  isSelected,
  seatingTime,
  onToggleSelect,
  onSeatingTime,
  onClose,
}: VenueDossierModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = target !== null;
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => onCloseRef.current(), reduce ? 0 : 260);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (n) => n.offsetParent !== null || n === document.activeElement,
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open, requestClose]);

  if (!target) return null;

  const { kind, item } = target;
  const sections =
    kind === 'hotel'
      ? hotelSections({ item })
      : kind === 'dinner'
        ? dinnerSections({ item, seatingTime, onSeatingTime })
        : experienceSections({ item });

  const footerSub =
    kind === 'hotel'
      ? `${item.neighborhood} · ${item.suiteConfigName}`
      : kind === 'dinner'
        ? `${item.neighborhood} · ${item.cuisine}${isSelected && seatingTime ? ` · ${seatingTime}` : ''}`
        : `${item.slotLabel} · ${item.duration}`;

  const isPick = kind === 'dinner' && item.isBrittanyPick === true;
  const isSpecial = kind === 'experience' && item.isWeekendSpecial === true;
  const nameNoun = kind === 'hotel' ? 'suite' : kind === 'dinner' ? 'table' : 'moment';

  return (
    <div
      className={`modal-backdrop${closing ? ' is-closing' : ''}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        ref={dialogRef}
        className="dossier"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
      >
        <div className="dossier__grab" aria-hidden="true" />

        <button
          ref={closeRef}
          type="button"
          className="icon-btn icon-btn--light dossier__close"
          onClick={requestClose}
          aria-label="Close dossier"
        >
          <X aria-hidden="true" />
        </button>

        <div className="dossier__scroll">
          <Carousel key={item.id} slides={item.gallery} label={item.name} />

          <div className="dossier__body">
            <div className="dossier__main">
              <header className="dossier__header">
                <p className="dossier__kicker">
                  <MapPin aria-hidden="true" size={12} />
                  {KIND_LABEL[kind]} · {item.neighborhood}
                  {isPick && <span className="tag tag--seal">★ Brittany’s Pick</span>}
                  {isSpecial && <span className="tag tag--seal">★ Mar 12–13 Special</span>}
                </p>
                <h2 id="dossier-title" className="dossier__title">
                  {item.name}
                </h2>
                <p className="dossier__tagline">{item.tagline}</p>
                <div className="cluster" style={{ marginTop: '0.25rem' }}>
                  <span className="rating-pill">
                    <Star aria-hidden="true" />
                    <span className="rating-pill__score">{item.rating.toFixed(1)}</span>
                    <span className="rating-pill__count">· {item.reviewCount}</span>
                  </span>
                </div>
              </header>
              <p className="dossier__lede">{item.description}</p>

              <blockquote className="review-quote">
                <p className="review-quote__text">“{item.reviewHighlight.quote}”</p>
                <cite className="review-quote__source">{item.reviewHighlight.source}</cite>
              </blockquote>

              {sections.main}
            </div>

            <aside className="dossier__aside" aria-label="Details">
              <section className="dossier__section" aria-labelledby="dossier-facts">
                <h3 id="dossier-facts" className="dossier__section-title">
                  The essentials
                </h3>
                {sections.facts}
              </section>

              <blockquote className="concierge-note">
                <p>{item.conciergeNote}</p>
                <cite>Concierge note</cite>
              </blockquote>

              <div className="dossier__links">
                <a
                  className="btn btn--ghost dossier__link-btn"
                  href={item.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation aria-hidden="true" />
                  Open in Google Maps
                </a>
                <a
                  className="btn btn--ghost dossier__link-btn"
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink aria-hidden="true" />
                  Official Website
                </a>
              </div>
            </aside>
          </div>
        </div>

        <footer className="dossier__footer">
          <div className="dossier__footer-summary">
            <p className="dossier__footer-title">{item.name}</p>
            <p className="body-sm muted">{footerSub}</p>
          </div>
          <div className="dossier__footer-actions">
            <button type="button" className="btn btn--ghost" onClick={requestClose}>
              Keep browsing
            </button>
            <button
              type="button"
              className={`btn ${isSelected ? 'btn--seal' : 'btn--primary'}`}
              aria-pressed={isSelected}
              aria-label={isSelected ? 'Chosen — tap to remove from your trip' : undefined}
              onClick={onToggleSelect}
            >
              {isSelected ? (
                <>
                  <Check aria-hidden="true" /> Chosen · Remove
                </>
              ) : (
                `Choose this ${nameNoun}`
              )}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default VenueDossierModal;
