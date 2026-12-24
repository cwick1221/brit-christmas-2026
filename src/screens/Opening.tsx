import { useState } from 'react';

const LEAVE_MS = 900;

/** The gift itself: one photograph, one button. */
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
      {still ? (
        <img className="envelope__scene" src="/images/reveal/christmas-table.jpg" alt="" />
      ) : (
        <video
          className="envelope__scene"
          src="/videos/reveal-ambient.mp4"
          poster="/images/reveal/christmas-table.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      )}
      <div className="envelope__words">
        <h1>For Brittany</h1>
        <button type="button" className="btn btn--red btn--big" onClick={open}>
          Open it
        </button>
      </div>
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
          March 12 to Saturday, March 13.
        </p>
        <p>
          Pick the city, how you get there, the hotel, and Friday dinner. Christian sees your picks as
          you make them, and books it all. No diapers, screaming, school runs, or bedtimes: those are
          ours.
        </p>
        <p className="letter__from">Love, your boys: Christian, Oliver, Luca, and Finn</p>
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
