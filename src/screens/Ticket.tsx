import { useRef, useState, useSyncExternalStore } from 'react';
import { answerSaved, onSaved } from '../log';
import { CITIES, mapLink, OTHER, type CityId, type Idea, type Part } from '../data';
import { picksKey, type State } from '../store';
import { shareText, share } from '../share';

interface Props {
  state: State;
  city: CityId;
  onChange: (part: Part) => void;
  onNote: (note: string) => void;
  onSend: () => Promise<void>;
  onCity: (c: CityId) => void;
}

export function Ticket({ state, city, onChange, onNote, onSend, onCity }: Props) {
  const c = CITIES[city];
  const d = state.drafts[city];
  const [sending, setSending] = useState(false);
  /** Brings the Change links and the note back after sending. */
  const [editing, setEditing] = useState(false);
  const saved = useSyncExternalStore(onSaved, answerSaved);
  const [shared, setShared] = useState('');
  const ticket = useRef<HTMLElement>(null);
  const after = useRef<HTMLElement>(null);

  const journey = c.journey.find((o) => o.id === d.journey);
  const hotel = c.hotel.find((o) => o.id === d.hotel);
  const dinner = c.dinner.find((o) => o.id === d.dinner);
  if (!journey?.trip || !hotel || !dinner) return null;

  const sent =
    !sending &&
    state.sent !== null &&
    state.sent.picks === picksKey(city, d) &&
    state.sent.note.trim() === state.note.trim();
  const settled = sent && !editing;
  const { out, back } = journey.trip;
  const ideas = [...(c.nearby[hotel.id] ?? []), ...c.anywhere];

  const send = async () => {
    setSending(true);
    await onSend();
    setSending(false);
    setEditing(false);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Show the stamp when it landed, or what to do next when it didn't, once the page has redrawn.
    const next = answerSaved() ? ticket : after;
    requestAnimationFrame(() =>
      next.current?.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }),
    );
  };

  const onShare = async () => {
    const r = await share(c.name, shareText(c, d, saved ? '' : state.note));
    setShared(r === 'copied' ? 'Copied. Paste it anywhere.' : r === 'failed' ? 'That didn’t work. Try again.' : '');
  };

  const row = (time: string, what: string, where: string, part: Part, key = part as string) => (
    <li key={key}>
      <span className="row__time">{time}</span>
      <span className="row__what">
        <strong>{what}</strong>
        <span>{where}</span>
      </span>
      {key !== 'back' && (
        <button type="button" className="row__change" onClick={() => onChange(part)}>
          Change<span className="sr-only"> {what}</span>
        </button>
      )}
    </li>
  );

  const free = (time: string, what: string, where: string) => (
    <li key={time} className="is-free">
      <span className="row__time">{time}</span>
      <span className="row__what">
        <strong>{what}</strong>
        <span>{where}</span>
      </span>
    </li>
  );

  const list = (title: string, who: Idea['who']) => (
    <div>
      <h3>{title}</h3>
      <ul>
        {ideas
          .filter((i) => i.who === who)
          .map((i) => (
            <li key={i.name}>
              <a href={mapLink(i, c)} target="_blank" rel="noopener noreferrer">
                {i.name}
              </a>
              <p>{i.line}</p>
            </li>
          ))}
      </ul>
    </div>
  );

  return (
    <main className={`trip trip--${city}`}>
      <article className={`ticket${settled ? ' is-sent' : ''}`} ref={ticket}>
        <div className="ticket__art">
          <img src={`/art/${city}.svg`} alt="" />
          <div className="ticket__title">
            <h1>{c.name}</h1>
            <p>Brittany, Mal, and Jenna</p>
          </div>
          {sent && saved && (
            <p className="stamp" aria-hidden="true">
              Off duty
              <span>March 12–13, 2027</span>
            </p>
          )}
        </div>
        <div className="ticket__rows">
          <h2>Friday, March 12</h2>
          <ol>
            {row(out.leave, out.how, `Arrives ${out.arrive}, ${out.to}`, 'journey', 'out')}
            {row('Then', hotel.name, `${hotel.area}. Your own room`, 'hotel')}
            {free('Afternoon', 'All yours', 'Nothing planned, on purpose')}
            {row(d.time ?? 'Evening', dinner.name, 'With Mal and Jenna', 'dinner')}
          </ol>
          <h2>Saturday, March 13</h2>
          <ol>
            {free('Morning', 'Sleep in', 'Nobody is coming in to wake you')}
            {row(back.leave, back.how, `Home by ${back.arrive}`, 'journey', 'back')}
          </ol>
          <p className="ticket__small">Times and tables can change until it’s all booked.</p>
        </div>
      </article>

      <section className="send" aria-live="polite" ref={after}>
        {settled ? (
          <>
            <h2>{saved ? 'Christian’s on it' : 'One more step'}</h2>
            <p>
              {saved
                ? 'It’s in. Christian takes it from here.'
                : 'This hasn’t reached Christian yet. It’ll keep trying, but text it over to be sure.'}
            </p>
            <div className="send__row">
              <button type="button" className="btn btn--white btn--big" onClick={onShare}>
                {saved ? 'Tell Mal and Jenna' : 'Text it to Christian'}
              </button>
              <button type="button" className="btn btn--plain" onClick={() => setEditing(true)}>
                Change something
              </button>
              <button type="button" className="btn btn--plain" onClick={() => onCity(OTHER[city])}>
                Look at {CITIES[OTHER[city]].name}
              </button>
            </div>
          </>
        ) : (
          <>
            <label htmlFor="note">Anything Christian should know?</label>
            <textarea
              id="note"
              rows={2}
              maxLength={600}
              value={state.note}
              disabled={sending}
              placeholder="A backup choice, a food thing, a better idea…"
              onChange={(e) => onNote(e.target.value)}
            />
            <div className="send__row">
              <button
                type="button"
                className="btn btn--red btn--big"
                disabled={sending}
                onClick={send}
              >
                {sending
                  ? 'Sending…'
                  : state.sent
                    ? 'Send Christian the change'
                    : 'Send it to Christian'}
              </button>
              <button type="button" className="btn btn--plain" onClick={() => onCity(OTHER[city])}>
                Look at {CITIES[OTHER[city]].name} first
              </button>
            </div>
          </>
        )}
        <p className="send__shared">{shared}</p>
      </section>

      <section className="ideas">
        <h2>If you feel like it</h2>
        <p>Nothing booked and nothing to decide. Some are close to {hotel.name}, and some are worth a trip across town.</p>
        <div className="ideas__lists">
          {list('Just you', 'you')}
          {list('With Mal and Jenna', 'three')}
        </div>
      </section>
    </main>
  );
}
