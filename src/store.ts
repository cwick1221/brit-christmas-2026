import { useEffect, useReducer } from 'react';
import { CITIES, PARTS, type CityId, type Part } from './data';

export type Screen = 'open' | 'letter' | 'cities' | Part | 'trip';

export interface Draft {
  journey: string | null;
  hotel: string | null;
  dinner: string | null;
  time: string | null;
}

export interface Sent {
  city: CityId;
  at: string;
  note: string;
  /** The picks as sent, so a later change can be spotted. */
  picks: string;
}

export interface State {
  screen: Screen;
  city: CityId | null;
  drafts: Record<CityId, Draft>;
  note: string;
  sent: Sent | null;
}

export type Action =
  | { type: 'go'; screen: Screen }
  | { type: 'city'; city: CityId }
  | { type: 'pick'; part: Part; id: string; time?: string | null }
  | { type: 'time'; time: string }
  | { type: 'note'; note: string }
  | { type: 'sent'; at: string };

const KEY = 'escape:v7';
const SCREENS: Screen[] = ['open', 'letter', 'cities', ...PARTS, 'trip'];

const emptyDraft = (): Draft => ({
  journey: null,
  hotel: null,
  dinner: null,
  time: null,
});

const fresh = (): State => ({
  screen: 'open',
  city: null,
  drafts: { london: emptyDraft(), paris: emptyDraft() },
  note: '',
  sent: null,
});

export const isDone = (d: Draft, part: Part): boolean => d[part] !== null;

/** The first unanswered step, or the ticket when everything is answered. */
export const nextScreen = (d: Draft): Screen => PARTS.find((p) => !isDone(d, p)) ?? 'trip';

export const picksKey = (city: CityId, d: Draft): string =>
  JSON.stringify([city, d.journey, d.hotel, d.dinner, d.time]);

export function reduce(s: State, a: Action): State {
  const draft = s.city ? s.drafts[s.city] : null;
  const withDraft = (d: Draft, screen: Screen = s.screen): State =>
    s.city ? { ...s, screen, drafts: { ...s.drafts, [s.city]: d } } : s;

  switch (a.type) {
    case 'go':
      return { ...s, screen: a.screen };
    case 'city':
      return { ...s, city: a.city, screen: nextScreen(s.drafts[a.city]) };
    case 'pick': {
      if (!draft) return s;
      const d = { ...draft, [a.part]: a.id };
      if (a.part === 'dinner') d.time = a.time ?? null;
      return withDraft(d, nextScreen(d));
    }
    case 'time':
      return draft ? withDraft({ ...draft, time: a.time }) : s;
    case 'note':
      return { ...s, note: a.note };
    case 'sent':
      return s.city && draft
        ? {
            ...s,
            sent: { city: s.city, at: a.at, note: s.note, picks: picksKey(s.city, draft) },
          }
        : s;
  }
}

/** Reads saved state, dropping anything that is not the expected shape. */
export function restore(raw: string | null): State {
  const base = fresh();
  if (!raw) return base;
  try {
    const v = JSON.parse(raw) as Partial<State>;
    const str = (x: unknown) => (typeof x === 'string' ? x : null);
    const draft = (c: CityId, x: Partial<Draft> | undefined): Draft => {
      // An option that is no longer on offer counts as not chosen.
      const known = (part: Part, id: unknown) =>
        CITIES[c][part].some((o) => o.id === id) ? (id as string) : null;
      const dinner = known('dinner', x?.dinner);
      const time = str(x?.time);
      const times = CITIES[c].dinner.find((o) => o.id === dinner)?.times ?? [];
      return {
        journey: known('journey', x?.journey),
        hotel: known('hotel', x?.hotel),
        dinner,
        time: time && times.includes(time) ? time : (times[0] ?? null),
      };
    };
    const city = v.city === 'london' || v.city === 'paris' ? v.city : null;
    let screen = SCREENS.includes(v.screen as Screen) ? (v.screen as Screen) : 'open';
    if (!city && screen !== 'open' && screen !== 'letter') screen = 'cities';
    const sentCity = v.sent?.city === 'london' || v.sent?.city === 'paris';
    const drafts = {
      london: draft('london', v.drafts?.london),
      paris: draft('paris', v.drafts?.paris),
    };
    if (screen === 'trip' && city) screen = nextScreen(drafts[city]);
    return {
      screen,
      city,
      drafts,
      note: str(v.note) ?? '',
      sent: v.sent && sentCity && str(v.sent.picks) && str(v.sent.at) ? v.sent : null,
    };
  } catch {
    return base;
  }
}

const read = (): string | null => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

/** Puts this device back to the unopened envelope. */
export const forget = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing was stored.
  }
};

export function useStore() {
  const [state, dispatch] = useReducer(reduce, undefined, () => restore(read()));
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Private mode or full storage: the visit still works, it just is not remembered.
    }
  }, [state]);
  return [state, dispatch] as const;
}
