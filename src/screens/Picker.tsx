import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import type { Option } from '../data';

interface Props {
  title: string;
  options: Option[];
  chosen: string[];
  /** The time already chosen, for options that have times. */
  time?: string | null;
  verb: string;
  multi?: boolean;
  /** True when choosing this one would replace another. */
  swaps?: (o: Option) => boolean;
  onLook: (o: Option) => void;
  /** A new time for the option that is already chosen. */
  onTime: (o: Option, time: string) => void;
  onChoose: (o: Option, time: string | null) => void;
}

/**
 * Options stand side by side as full-height photographs (stacked on a phone). Touching one opens
 * it in place, so there is nothing to dismiss and no second screen to come back from.
 */
export function Picker(props: Props) {
  const { title, options, chosen, verb, multi, swaps, onLook, onTime, onChoose } = props;
  const [open, setOpen] = useState(() => {
    const i = options.findIndex((o) => chosen.includes(o.id));
    return i < 0 ? 0 : i;
  });
  const [times, setTimes] = useState<Record<string, string>>({});
  const [second, setSecond] = useState<string | null>(null);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const touched = useRef(false);

  useEffect(() => {
    onLook(options[open]);
    if (!touched.current) return;
    // On a phone the opened photo may sit off screen; wait for it to finish growing.
    const t = window.setTimeout(() => {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panels.current[open]?.scrollIntoView({
        block: 'nearest',
        behavior: still ? 'auto' : 'smooth',
      });
    }, 460);
    return () => window.clearTimeout(t);
    // Only a change of panel counts as a look.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <div className="panels" role="group" aria-label={title} data-count={options.length}>
      {options.map((o, i) => {
        const isOpen = i === open;
        const isChosen = chosen.includes(o.id);
        const day = o.day === 'fri' ? 'Friday' : o.day === 'sat' ? 'Saturday' : null;
        const badge = [day, o.badge].filter(Boolean).join(': ');
        const time =
          times[o.id] ?? (isChosen ? props.time : null) ?? o.times?.[1] ?? o.times?.[0] ?? null;
        const photo = second === o.id && o.photo2 ? o.photo2 : o.photo;
        const sameAsSaved = isChosen && !multi && time === (props.time ?? time);
        return (
          <section
            key={o.id}
            ref={(el) => {
              panels.current[i] = el;
            }}
            className={`panel${isOpen ? ' is-open' : ''}${isChosen ? ' is-chosen' : ''}`}
          >
            <img className="panel__photo" src={photo} alt="" style={{ objectPosition: o.focus }} />
            <button
              type="button"
              className="panel__head"
              aria-expanded={isOpen}
              aria-controls={`about-${o.id}`}
              onClick={() => {
                touched.current = true;
                setOpen(i);
              }}
            >
              {badge && <span className="panel__badge">{badge}</span>}
              <span className="panel__name">{o.name}</span>
              <span className="panel__area">{o.area}</span>
              {isChosen && (
                <span className="panel__tick">
                  <Check aria-hidden="true" />
                  <span className="sr-only">Chosen</span>
                </span>
              )}
            </button>
            <div className="panel__about" id={`about-${o.id}`} hidden={!isOpen}>
              <p className="panel__line">{o.line}</p>
              <ul className="panel__facts">
                {o.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {o.times && o.times.length > 1 && (
                <div className="times" role="group" aria-label="Dinner time">
                  {o.times.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={t === time}
                      onClick={() => {
                        setTimes((v) => ({ ...v, [o.id]: t }));
                        if (isChosen && t !== time) onTime(o, t);
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
              <div className="panel__do">
                <button
                  type="button"
                  className={`btn ${isChosen ? 'btn--yellow' : 'btn--white'} btn--big`}
                  aria-pressed={multi ? isChosen : undefined}
                  onClick={() => onChoose(o, time)}
                >
                  {multi
                    ? isChosen
                      ? 'Added'
                      : swaps?.(o)
                        ? 'Do this instead'
                        : verb
                    : sameAsSaved
                      ? 'Keep this one'
                      : verb}
                </button>
                {o.photo2 && (
                  <button
                    type="button"
                    className="peek"
                    onClick={() => setSecond((s) => (s === o.id ? null : o.id))}
                  >
                    <img src={photo === o.photo ? o.photo2 : o.photo} alt="" />
                    <span className="sr-only">Show the other photo of {o.name}</span>
                  </button>
                )}
                {o.link && (
                  <a className="panel__link" href={o.link} target="_blank" rel="noopener noreferrer">
                    See real photos
                  </a>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
