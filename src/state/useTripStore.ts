import { useCallback, useEffect, useMemo, useReducer } from 'react';
import type {
  CityData,
  CityId,
  DinnerOption,
  ExperienceOption,
  ExperienceSlot,
  HotelOption,
  TransitOption,
} from '../data/types';

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type Chapter =
  | 'unseal'
  | 'gateway'
  | 'journey'
  | 'suite'
  | 'dinner'
  | 'moments'
  | 'finale';

/** Chapters that live inside a city (shown on the ChapterNav rail). */
export type CityChapter = Exclude<Chapter, 'unseal' | 'gateway'>;

export const CITY_CHAPTERS: { id: CityChapter; num: string; label: string }[] = [
  { id: 'journey', num: '01', label: 'Journey' },
  { id: 'suite', num: '02', label: 'Suite' },
  { id: 'dinner', num: '03', label: 'Dinner' },
  { id: 'moments', num: '04', label: 'Moments' },
  { id: 'finale', num: '05', label: 'Boarding Pass' },
];

export const EXPERIENCE_SLOTS: ExperienceSlot[] = [
  'friday-afternoon',
  'friday-nightcap',
  'saturday-morning',
];

/** One fully independent draft per city — Brittany can build BOTH trips. */
export interface CityDraft {
  transitId: string | null;
  hotelId: string | null;
  dinnerId: string | null;
  seatingTime: string | null;
  /** One experience id (or null) per slot so the 30 hours weave cleanly. */
  experiences: Record<ExperienceSlot, string | null>;
  /** Whether the passport has been sealed on the finale screen. */
  sealed: boolean;
}

export interface TripState {
  version: number;
  chapter: Chapter;
  activeCity: CityId | null;
  letterOpened: boolean;
  drafts: Record<CityId, CityDraft>;
}

type Action =
  | { type: 'openLetter' }
  | { type: 'goTo'; chapter: Chapter }
  | { type: 'enterCity'; city: CityId; chapter?: CityChapter }
  | { type: 'selectTransit'; city: CityId; id: string | null }
  | { type: 'selectHotel'; city: CityId; id: string | null }
  | { type: 'selectDinner'; city: CityId; id: string | null; seatingTime?: string | null }
  | { type: 'setSeatingTime'; city: CityId; time: string | null }
  | { type: 'toggleExperience'; city: CityId; slot: ExperienceSlot; id: string }
  | { type: 'setSealed'; city: CityId; sealed: boolean }
  | { type: 'resetCity'; city: CityId };

/* -------------------------------------------------------------------------- */
/*  Defaults & persistence                                                    */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = 'brittany-escape-2026:v1';
const STATE_VERSION = 1;

export const emptyDraft = (): CityDraft => ({
  transitId: null,
  hotelId: null,
  dinnerId: null,
  seatingTime: null,
  experiences: {
    'friday-afternoon': null,
    'friday-nightcap': null,
    'saturday-morning': null,
  },
  sealed: false,
});

const initialState = (): TripState => ({
  version: STATE_VERSION,
  chapter: 'unseal',
  activeCity: null,
  letterOpened: false,
  drafts: { london: emptyDraft(), paris: emptyDraft() },
});

const CHAPTERS: Chapter[] = ['unseal', 'gateway', 'journey', 'suite', 'dinner', 'moments', 'finale'];

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const strOrNull = (v: unknown): string | null => (typeof v === 'string' ? v : null);

const sanitizeDraft = (raw: unknown): CityDraft => {
  const base = emptyDraft();
  if (!isRecord(raw)) return base;
  const exp = isRecord(raw.experiences) ? raw.experiences : {};
  return {
    transitId: strOrNull(raw.transitId),
    hotelId: strOrNull(raw.hotelId),
    dinnerId: strOrNull(raw.dinnerId),
    seatingTime: strOrNull(raw.seatingTime),
    experiences: {
      'friday-afternoon': strOrNull(exp['friday-afternoon']),
      'friday-nightcap': strOrNull(exp['friday-nightcap']),
      'saturday-morning': strOrNull(exp['saturday-morning']),
    },
    sealed: raw.sealed === true,
  };
};

const loadState = (): TripState => {
  const fallback = initialState();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== STATE_VERSION) return fallback;
    const drafts = isRecord(parsed.drafts) ? parsed.drafts : {};
    const activeCity =
      parsed.activeCity === 'london' || parsed.activeCity === 'paris' ? parsed.activeCity : null;
    const letterOpened = parsed.letterOpened === true;
    let chapter: Chapter =
      typeof parsed.chapter === 'string' && (CHAPTERS as string[]).includes(parsed.chapter)
        ? (parsed.chapter as Chapter)
        : 'unseal';
    // City chapters require a city; otherwise fall back gracefully.
    if (!activeCity && chapter !== 'unseal') chapter = letterOpened ? 'gateway' : 'unseal';
    return {
      version: STATE_VERSION,
      chapter,
      activeCity,
      letterOpened,
      drafts: { london: sanitizeDraft(drafts.london), paris: sanitizeDraft(drafts.paris) },
    };
  } catch {
    return fallback;
  }
};

/* -------------------------------------------------------------------------- */
/*  Reducer                                                                   */
/* -------------------------------------------------------------------------- */

const patchDraft = (state: TripState, city: CityId, patch: Partial<CityDraft>): TripState => ({
  ...state,
  drafts: {
    ...state.drafts,
    // Any edit to a sealed pass un-seals it so the ceremony reflects the latest plan.
    [city]: { ...state.drafts[city], sealed: false, ...patch },
  },
});

function reducer(state: TripState, action: Action): TripState {
  switch (action.type) {
    case 'openLetter':
      return { ...state, letterOpened: true };
    case 'goTo':
      if (action.chapter !== 'unseal' && action.chapter !== 'gateway' && !state.activeCity) {
        return { ...state, chapter: 'gateway' };
      }
      return { ...state, chapter: action.chapter };
    case 'enterCity': {
      const keepChapter =
        state.activeCity !== null && state.chapter !== 'unseal' && state.chapter !== 'gateway';
      return {
        ...state,
        letterOpened: true,
        activeCity: action.city,
        chapter: action.chapter ?? (keepChapter ? state.chapter : 'journey'),
      };
    }
    case 'selectTransit':
      return patchDraft(state, action.city, { transitId: action.id });
    case 'selectHotel':
      return patchDraft(state, action.city, { hotelId: action.id });
    case 'selectDinner':
      return patchDraft(state, action.city, {
        dinnerId: action.id,
        seatingTime: action.id === null ? null : action.seatingTime ?? null,
      });
    case 'setSeatingTime':
      return patchDraft(state, action.city, { seatingTime: action.time });
    case 'toggleExperience': {
      const current = state.drafts[action.city].experiences[action.slot];
      return patchDraft(state, action.city, {
        experiences: {
          ...state.drafts[action.city].experiences,
          [action.slot]: current === action.id ? null : action.id,
        },
      });
    }
    case 'setSealed':
      return {
        ...state,
        drafts: {
          ...state.drafts,
          [action.city]: { ...state.drafts[action.city], sealed: action.sealed },
        },
      };
    case 'resetCity':
      return { ...state, drafts: { ...state.drafts, [action.city]: emptyDraft() } };
    default:
      return state;
  }
}

/* -------------------------------------------------------------------------- */
/*  Hook                                                                      */
/* -------------------------------------------------------------------------- */

export interface TripActions {
  openLetter: () => void;
  goTo: (chapter: Chapter) => void;
  enterCity: (city: CityId, chapter?: CityChapter) => void;
  selectTransit: (city: CityId, id: string | null) => void;
  selectHotel: (city: CityId, id: string | null) => void;
  selectDinner: (city: CityId, id: string | null, seatingTime?: string | null) => void;
  setSeatingTime: (city: CityId, time: string | null) => void;
  toggleExperience: (city: CityId, slot: ExperienceSlot, id: string) => void;
  setSealed: (city: CityId, sealed: boolean) => void;
  resetCity: (city: CityId) => void;
}

/** Count of selections made in a draft (transit, hotel, dinner, + each experience). */
export const countSelections = (draft: CityDraft): number =>
  [draft.transitId, draft.hotelId, draft.dinnerId, ...EXPERIENCE_SLOTS.map((s) => draft.experiences[s])].filter(
    (v) => v !== null,
  ).length;

export const TOTAL_SELECTIONS = 6;

export const selectedExperienceIds = (draft: CityDraft): string[] =>
  EXPERIENCE_SLOTS.map((s) => draft.experiences[s]).filter((v): v is string => v !== null);

/* -------------------------------------------------------------------------- */
/*  Budget & resolved selections                                              */
/* -------------------------------------------------------------------------- */

export const BUDGET = {
  /** Round-trip transit target, per person (USD). */
  transitPP: 300,
  /** One-night hotel target, total for the party of three (USD). */
  hotelTotal: 700,
  party: 3,
} as const;

export interface ResolvedDraft {
  transit: TransitOption | null;
  hotel: HotelOption | null;
  dinner: DinnerOption | null;
  seatingTime: string | null;
  experiences: ExperienceOption[];
}

export const resolveDraft = (city: CityData, draft: CityDraft): ResolvedDraft => ({
  transit: city.transitOptions.find((t) => t.id === draft.transitId) ?? null,
  hotel: city.hotels.find((h) => h.id === draft.hotelId) ?? null,
  dinner: city.dinners.find((d) => d.id === draft.dinnerId) ?? null,
  seatingTime: draft.seatingTime,
  experiences: EXPERIENCE_SLOTS.map((slot) =>
    city.experiences.find((e) => e.id === draft.experiences[slot] && e.slot === slot),
  ).filter((e): e is ExperienceOption => e !== undefined),
});

export interface BudgetSnapshot {
  transitPP: number | null;
  transitTotal: number | null;
  hotelTotal: number | null;
  dinnerPP: number | null;
  experiencesPP: number;
  transitOk: boolean;
  hotelOk: boolean;
  /** True when every chosen item is within target (unchosen items don't count against). */
  withinBudget: boolean;
  /** Estimated grand total for all three travellers. */
  grandTotal: number;
}

export const computeBudget = (r: ResolvedDraft): BudgetSnapshot => {
  const transitPP = r.transit?.estimatedPricePP ?? null;
  const hotelTotal = r.hotel?.estimatedTotalUSD ?? null;
  const dinnerPP = r.dinner?.estimatedPP ?? null;
  const experiencesPP = r.experiences.reduce((sum, e) => sum + e.estimatedPP, 0);
  const transitOk = transitPP === null || transitPP <= BUDGET.transitPP;
  const hotelOk = hotelTotal === null || hotelTotal <= BUDGET.hotelTotal;
  const transitTotal = transitPP === null ? null : transitPP * BUDGET.party;
  return {
    transitPP,
    transitTotal,
    hotelTotal,
    dinnerPP,
    experiencesPP,
    transitOk,
    hotelOk,
    withinBudget: transitOk && hotelOk,
    grandTotal:
      (transitTotal ?? 0) + (hotelTotal ?? 0) + ((dinnerPP ?? 0) + experiencesPP) * BUDGET.party,
  };
};

export const formatUSD = (n: number): string => `$${n.toLocaleString('en-US')}`;

export function useTripStore(): { state: TripState; actions: TripActions } {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be unavailable (private mode / quota); the app keeps working in-memory.
    }
  }, [state]);

  const goTo = useCallback((chapter: Chapter) => dispatch({ type: 'goTo', chapter }), []);

  const actions = useMemo<TripActions>(
    () => ({
      openLetter: () => dispatch({ type: 'openLetter' }),
      goTo,
      enterCity: (city, chapter) => dispatch({ type: 'enterCity', city, chapter }),
      selectTransit: (city, id) => dispatch({ type: 'selectTransit', city, id }),
      selectHotel: (city, id) => dispatch({ type: 'selectHotel', city, id }),
      selectDinner: (city, id, seatingTime) => dispatch({ type: 'selectDinner', city, id, seatingTime }),
      setSeatingTime: (city, time) => dispatch({ type: 'setSeatingTime', city, time }),
      toggleExperience: (city, slot, id) => dispatch({ type: 'toggleExperience', city, slot, id }),
      setSealed: (city, sealed) => dispatch({ type: 'setSealed', city, sealed }),
      resetCity: (city) => dispatch({ type: 'resetCity', city }),
    }),
    [goTo],
  );

  return { state, actions };
}

export default useTripStore;
