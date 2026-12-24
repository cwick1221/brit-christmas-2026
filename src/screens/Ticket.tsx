import { useRef, useState, useSyncExternalStore } from 'react';
import { answerSaved, onSaved } from '../log';
import { CITIES, OTHER, type CityId, type Part } from '../data';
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

  const journey = c.journey.find((o) => o.id === d.journey);
  const hotel = c.hotel.find((o) => o.id === d.hotel);
  const dinner = c.dinner.find((o) => o.id === d.dinner);
  const extras = c.extras.filter((o) => d.extras.includes(o.id));
  if (!journey?.trip || !hotel || !dinner) return null;

  const sent =
    !sending &&
    state.sent !== null &&
    state.sent.picks === picksKey(city, d) &&
    state.sent.note.trim() === state.note.trim();
  const settled = sent && !editing;
  const { out, back } = journey.trip;
  const friday = extras.filter((e) => e.day === 'fri');
  const saturday = extras.filter((e) => e.day === 'sat');

  const send = async () => {
    setSending(true);
    await onSend();
    setSending(false);
    setEditing(false);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ticket.current?.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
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
      <button type="button" className="row__change" onClick={() => onChange(part)}>
        Change<span className="sr-only"> {what}</span>
      </button>
    </li>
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
          {sent && (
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
            {row('Then', hotel.name, hotel.area, 'hotel')}
            {friday.map((e) => row('Then', e.name, e.area, 'extras', e.id))}
            {row(d.time ?? 'Evening', dinner.name, `Dinner, ${dinner.area}`, 'dinner')}
          </ol>
          <h2>Saturday, March 13</h2>
          <ol>
            {saturday.map((e) => row('Morning', e.name, e.area, 'extras', e.id))}
            {extras.length === 0 &&
              row('Morning', 'Nothing planned', 'On purpose', 'extras', 'none')}
            {row(back.leave, back.how, `Home by ${back.arrive}`, 'journey', 'back')}
          </ol>
          <p className="ticket__small">Times and tables can change until it’s all booked.</p>
        </div>
      </article>

      <section className="send" aria-live="polite">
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
    </main>
  );
}
