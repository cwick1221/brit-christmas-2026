import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { Check, Images, MapPin, Star } from 'lucide-react';
import type { MediaAsset } from '../data';

export type VenueKind = 'hotel' | 'dinner' | 'experience';

export interface VenueCardProps {
  kind: VenueKind;
  id: string;
  name: string;
  neighborhood: string;
  tagline: string;
  description: string;
  gallery: MediaAsset[];
  rating: number;
  reviewCount?: string;
  isSelected: boolean;
  isBrittanyPick?: boolean;
  isWeekendSpecial?: boolean;
  /** Use 16:10 media for feature cards. */
  wide?: boolean;
  /** Heading level inside the page outline (2 in a chapter, 3 inside a subsection). */
  headingLevel?: 2 | 3;
  /** Small tags or structured details rendered under the description. */
  meta?: ReactNode;
  /** Extra inline controls (e.g. seating-time chips once a dinner is chosen). */
  children?: ReactNode;
  /** Inline layout overrides. */
  style?: CSSProperties;
  /** Text inside the passport stamp overlay. */
  stampText?: string;
  onToggle: () => void;
  onPeek: () => void;
}

const KIND_NOUN: Record<VenueKind, string> = {
  hotel: 'suite',
  dinner: 'table',
  experience: 'moment',
};

const fromNestedControl = (e: MouseEvent<HTMLElement>): boolean => {
  const target = e.target as HTMLElement;
  const control = target.closest('button, a, input, select, label, [role="option"]');
  return control !== null && control !== e.currentTarget;
};

/** True for a beat right after an item becomes selected (drives the card "thump"). */
export function useStampPulse(selected: boolean): boolean {
  const [pulse, setPulse] = useState(false);
  const prev = useRef(selected);
  useEffect(() => {
    if (selected && !prev.current) {
      setPulse(true);
      const t = window.setTimeout(() => setPulse(false), 720);
      prev.current = selected;
      return () => window.clearTimeout(t);
    }
    prev.current = selected;
    return undefined;
  }, [selected]);
  return pulse;
}

export function VenueCard({
  kind,
  id,
  name,
  neighborhood,
  tagline,
  description,
  gallery,
  rating,
  isSelected,
  isBrittanyPick = false,
  isWeekendSpecial = false,
  wide = false,
  headingLevel = 2,
  meta,
  children,
  stampText = 'Chosen',
  style,
  onToggle,
  onPeek,
}: VenueCardProps) {
  const cover = gallery[0];
  const stamping = useStampPulse(isSelected);
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const titleId = `venue-${id}-title`;
  const ribbonText = isBrittanyPick
    ? 'Brittany’s Pick'
    : isWeekendSpecial
      ? 'Mar 12–13 Special'
      : null;

  return (
    <article
      className={`venue-card venue-card--${kind}${wide ? ' venue-card--wide' : ''}${
        isSelected ? ' is-selected' : ''
      }${stamping ? ' is-stamping' : ''}`}
      aria-labelledby={titleId}
      style={style}
      onClick={(e) => {
        if (!fromNestedControl(e) && !isSelected) onToggle();
      }}
    >
      <button
        type="button"
        className="venue-card__media"
        onClick={onPeek}
        aria-label={`Peek inside ${name} — ${gallery.length} photo${gallery.length === 1 ? '' : 's'}`}
      >
        {cover && (
          <img
            className="venue-card__img"
            src={cover.src}
            alt={cover.alt}
            loading="eager"
            draggable={false}
          />
        )}
        {ribbonText && (
          <span className="venue-card__ribbon">
            <Star aria-hidden="true" size={10} />
            {ribbonText}
          </span>
        )}
        {gallery.length > 1 && (
          <span className="venue-card__photo-count" aria-hidden="true">
            <Images />
            {gallery.length}
          </span>
        )}
        <span className="rating-pill rating-pill--overlay" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
          <Star aria-hidden="true" />
          <span className="rating-pill__score">{rating.toFixed(1)}</span>
        </span>
      </button>

      {isSelected && (
        <span className="stamp stamp--sm venue-card__stamp" aria-hidden="true">
          <span className="stamp__inner">
            <span className="stamp__top">{KIND_NOUN[kind]}</span>
            <span className="stamp__text">{stampText}</span>
            <span className="stamp__date">12·03·27</span>
          </span>
        </span>
      )}

      <div className="venue-card__body">
        <p className="venue-card__kicker">
          <MapPin aria-hidden="true" />
          {neighborhood}
          {ribbonText && <span className="visually-hidden"> · {ribbonText}</span>}
        </p>
        <Heading id={titleId} className="venue-card__title">
          {name}
        </Heading>
        <p className="venue-card__tagline">{tagline}</p>
        <p className="venue-card__desc">{description}</p>
        {meta && <div className="venue-card__meta">{meta}</div>}
        {children}
        <div className="venue-card__actions">
          <button type="button" className="btn btn--ghost" onClick={onPeek}>
            Peek Inside
          </button>
          <button
            type="button"
            className="btn btn--primary"
            aria-pressed={isSelected}
            onClick={onToggle}
          >
            {isSelected ? (
              <>
                <Check aria-hidden="true" /> Chosen
              </>
            ) : (
              `Choose this ${KIND_NOUN[kind]}`
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default VenueCard;
