import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TRIP_META } from '../data';

export interface GiftUnsealProps {
  /** True when Brittany has already broken the seal on a previous visit. */
  alreadyOpened: boolean;
  /** Called the moment the seal is broken (persists the "opened" flag). */
  onOpen: () => void;
  /** Called from the letter CTA — continue to the city gateway. */
  onContinue: () => void;
}

type Stage = 'sealed' | 'cracking' | 'opening' | 'sinking' | 'letter' | 'leaving';

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const STATE_CLASS: Record<Stage, string> = {
  sealed: '',
  cracking: 'is-cracking',
  opening: 'is-opened',
  sinking: 'is-opened is-reading',
  letter: 'is-opened is-reading',
  leaving: 'is-opened is-reading is-leaving',
};

const renderWithNames = (text: string, sep: string, namesClass: string) => {
  const idx = text.indexOf(sep);
  if (idx === -1) return text;
  const lead = text.slice(0, idx + sep.length);
  const names = text.slice(idx + sep.length);
  return (
    <>
      {lead}
      <span className={namesClass}>{names}</span>
    </>
  );
};

export function GiftUnseal({ alreadyOpened, onOpen, onContinue }: GiftUnsealProps) {
  const [stage, setStage] = useState<Stage>(alreadyOpened ? 'letter' : 'sealed');
  const timers = useRef<number[]>([]);
  const letterRef = useRef<HTMLElement>(null);
  const note = TRIP_META.christmasNote;

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    if (stage === 'letter') letterRef.current?.focus({ preventScroll: true });
  }, [stage]);

  const schedule = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const breakSeal = useCallback(() => {
    if (stage !== 'sealed') return;
    onOpen();
    const fast = prefersReducedMotion();
    setStage('cracking');
    schedule(() => setStage('opening'), fast ? 40 : 420);
    schedule(() => setStage('sinking'), fast ? 80 : 1320);
    schedule(() => setStage('letter'), fast ? 120 : 1840);
  }, [stage, onOpen]);

  const continueOn = useCallback(() => {
    if (stage === 'leaving') return;
    setStage('leaving');
    schedule(onContinue, prefersReducedMotion() ? 40 : 700);
  }, [stage, onContinue]);

  const skip = () => {
    if (stage === 'sealed') onOpen();
    continueOn();
  };

  const stateClass = STATE_CLASS[stage];
  const showLetter = stage === 'letter' || stage === 'leaving';

  return (
    <section className={`unseal ${stateClass}`.trim()} aria-label="A Christmas card for Brittany">
      <video
        className="unseal__backdrop"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={TRIP_META.revealImage}
        src={TRIP_META.revealVideo}
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="unseal__vignette" aria-hidden="true" />

      {!showLetter && (
        <button type="button" className="btn btn--outline-light btn--sm unseal__skip" onClick={skip}>
          Skip to destinations
        </button>
      )}

      <div className="unseal__stage">
        {!showLetter && (
          <>
            <header className="unseal__intro">
              <p className="eyebrow">{note.cardEyebrow}</p>
              <h1 className="unseal__title">
                Merry Christmas, <em>Brittany</em>
              </h1>
              <p className="unseal__from">
                {renderWithNames(note.cardFrom, ': ', 'unseal__from-names')}
              </p>
              <p className="unseal__hint">
                {stage === 'sealed' ? 'Tap the wax seal to open' : 'Opening…'}
              </p>
            </header>

            <div className="envelope">
              <div className="envelope__body" aria-hidden="true" />
              <div className="envelope__flap" aria-hidden="true" />
              <div className="envelope__address" aria-hidden="true">
                <p className="envelope__to">{note.cardTitle}</p>
                <p className="envelope__postmark">
                  {renderWithNames(note.envelopePostmark, ' · ', 'envelope__postmark-names')}
                </p>
              </div>
              <button
                type="button"
                className="wax-seal"
                onClick={breakSeal}
                aria-label="Break the wax seal and open your Christmas card from Christian, Oliver, Luca, and Finn"
                disabled={stage !== 'sealed'}
              >
                <span className="wax-seal__halo" aria-hidden="true" />
                <span className="wax-seal__letter" aria-hidden="true">
                  B
                </span>
                <span className="wax-seal__shard wax-seal__shard--left" aria-hidden="true" />
                <span className="wax-seal__shard wax-seal__shard--right" aria-hidden="true" />
              </button>
            </div>
          </>
        )}

        {showLetter && (
          <article
            className="letter"
            ref={letterRef}
            tabIndex={-1}
            aria-labelledby="letter-heading"
          >
            <span className="letter__fold" aria-hidden="true" />
            <span className="letter__fold" aria-hidden="true" />

            <header className="letter__head">
              <div>
                <span className="letter__monogram" aria-hidden="true">
                  B
                </span>
              </div>
              <p className="eyebrow">{note.kicker}</p>
              <h1 id="letter-heading" className="display-sm">
                {note.headline}
              </h1>
            </header>

            <p className="letter__salutation">{note.salutation}</p>
            <div className="letter__body">
              {note.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <dl className="letter__details">
              <div className="letter__detail">
                <dt className="letter__detail-label">Travellers</dt>
                <dd className="letter__detail-value">Brittany · Mal · Jenna</dd>
              </div>
              <div className="letter__detail">
                <dt className="letter__detail-label">Dates</dt>
                <dd className="letter__detail-value">Fri 12 – Sat 13 March</dd>
              </div>
              <div className="letter__detail">
                <dt className="letter__detail-label">Destination</dt>
                <dd className="letter__detail-value">London or Paris</dd>
              </div>
            </dl>

            <p className="letter__signoff">
              {renderWithNames(note.signOff, ' — ', 'letter__signoff-names')}
            </p>

            <div className="letter__actions">
              <button type="button" className="btn btn--primary btn--lg" onClick={continueOn}>
                Choose your city
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

export default GiftUnseal;
