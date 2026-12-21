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

const DAD_LEAD =
  'Merry Christmas, Brittany — no school runs, no bedtime negotiations, no Oliver, Luca, or Finn. Dad’s on full boy duty. Grab Mal & Jenna for 30 hours in London or Paris, March 12–13, 2027.';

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

  const STATE_CLASS: Record<Stage, string> = {
    sealed: '',
    cracking: 'is-cracking',
    opening: 'is-opened',
    sinking: 'is-opened is-reading',
    letter: 'is-opened is-reading',
    leaving: 'is-opened is-reading is-leaving',
  };
  const stateClass = STATE_CLASS[stage];

  const showLetter = stage === 'letter' || stage === 'leaving';

  return (
    <section className={`unseal ${stateClass}`.trim()} aria-label="A Christmas letter for Brittany">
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

      <button type="button" className="btn btn--outline-light btn--sm unseal__skip" onClick={skip}>
        Skip to destinations
      </button>

      <div className="unseal__stage">
        {!showLetter && (
          <>
            <header className="unseal__intro">
              <p className="eyebrow">{note.kicker}</p>
              <h1 className="unseal__title">
                For <em>Brittany</em>, with love
              </h1>
              <p className="unseal__hint">
                {stage === 'sealed' ? 'Press the wax seal to open your gift' : 'Opening…'}
              </p>
            </header>

            <div className="envelope">
              <div className="envelope__body" aria-hidden="true" />
              <div className="envelope__flap" aria-hidden="true" />
              <div className="envelope__address" aria-hidden="true" style={{ bottom: '6%' }}>
                <p className="envelope__to">For Brittany</p>
                <p className="envelope__postmark">Amsterdam · 25 · XII · 2026 · Par Avion</p>
              </div>
              <button
                type="button"
                className="wax-seal"
                onClick={breakSeal}
                aria-label="Break the wax seal and open Dad’s Christmas letter"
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
            style={{ paddingBlock: 'clamp(1.5rem, 3.2vh, 2.5rem)' }}
          >
            <span className="letter__fold" aria-hidden="true" />
            <span className="letter__fold" aria-hidden="true" />

            <header className="letter__head" style={{ marginBottom: '1rem' }}>
              <div>
                <span className="letter__monogram" aria-hidden="true" style={{ width: 44, height: 44, fontSize: '1.45rem', marginBottom: '0.5rem' }}>
                  B
                </span>
              </div>
              <p className="eyebrow">{note.kicker}</p>
              <h1 id="letter-heading" className="display-sm">
                {note.headline}
              </h1>
            </header>

            <p className="letter__salutation" style={{ marginBottom: '0.75rem' }}>{note.salutation}</p>
            <div className="letter__body" style={{ gap: '0.75rem' }}>
              <p>{DAD_LEAD}</p>
              <p>
                You choose the city, the journey, the boutique suite, the Friday-night table and every
                unhurried hour in between — the itinerary is entirely yours.
              </p>
            </div>

            <dl className="letter__details" style={{ margin: '1rem 0' }}>
              <div className="letter__detail" style={{ paddingBlock: '0.65rem' }}>
                <dt className="letter__detail-label">Travellers</dt>
                <dd className="letter__detail-value">Brittany · Mal · Jenna</dd>
              </div>
              <div className="letter__detail" style={{ paddingBlock: '0.65rem' }}>
                <dt className="letter__detail-label">Dates</dt>
                <dd className="letter__detail-value">Fri 12 – Sat 13 March</dd>
              </div>
              <div className="letter__detail" style={{ paddingBlock: '0.65rem' }}>
                <dt className="letter__detail-label">Destination</dt>
                <dd className="letter__detail-value">London or Paris</dd>
              </div>
            </dl>

            <p className="letter__signoff" style={{ marginTop: '0.75rem' }}>
              {note.signOff}
              <br />— Dad
            </p>

            <div className="letter__actions" style={{ marginTop: '1.25rem' }}>
              <button type="button" className="btn btn--primary btn--lg" onClick={continueOn}>
                Choose our city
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
