import { useState } from 'react';

const LEAVE_MS = 900;

/** The gift itself: a letter in the post, stamped for both cities. */
export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const open = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onOpen, still ? 0 : LEAVE_MS);
  };

  return (
    <main className={`envelope${leaving ? ' is-leaving' : ''}`}>
      <div className="mail" onClick={open}>
        <div className="mail__paper">
          <p className="mail__from">
            From your boys
            <br />
            Amsterdam
          </p>
          <div className="mail__stamps" aria-hidden="true">
            <span className="stamp-print">
              <img src="/art/london.svg" alt="" />
            </span>
            <span className="stamp-print">
              <img src="/art/paris.svg" alt="" />
            </span>
            <svg className="mail__postmark" viewBox="0 0 200 100">
              <circle cx="50" cy="50" r="46" />
              <circle cx="50" cy="50" r="33" />
              <text x="50" y="47">25 DEC</text>
              <text x="50" y="62">2026</text>
              <path d="M98 26q14-8 28 0t28 0 28 0M100 42q14-8 28 0t28 0 28 0M100 58q14-8 28 0t28 0 28 0M98 74q14-8 28 0t28 0 28 0" />
            </svg>
          </div>
          <div className="mail__to">
            <h1>Brittany</h1>
            <p>Wherever you like</p>
          </div>
        </div>
      </div>
      <button type="button" className="btn btn--white btn--big" onClick={open}>
        Open it
      </button>
    </main>
  );
}

export function Letter({ onNext }: { onNext: () => void }) {
  return (
    <main className="letter">
      <div className="letter__words">
        <p className="letter__to">Merry Christmas, Brittany</p>
        <h1>Choose your own adventure</h1>
        <p>
          A day completely for yourself, with Mal and Jenna, in one of our favorite cities. Friday,
          March&nbsp;12 to Saturday, March&nbsp;13.
        </p>
        <p>
          Pick the city, how you get there, your room, and where the three of you have dinner on
          Friday. The room is only yours. So is the rest of the time.
        </p>
        <p>
          Christian gets a copy of your picks along the way, and books it. No diapers, screaming,
          school runs, or bedtimes: those are ours.
        </p>
        <p className="letter__from">
          Love, your boys
          <span>Christian, Oliver, Luca, and Finn</span>
        </p>
        <button type="button" className="btn btn--white btn--big" onClick={onNext}>
          Where to?
        </button>
      </div>
      <div className="letter__posters" aria-hidden="true">
        <img src="/art/london.svg" alt="" />
        <img src="/art/paris.svg" alt="" />
      </div>
    </main>
  );
}
