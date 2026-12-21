import { useCallback, useEffect, useMemo, useReducer } from 'react';
import type {
  CityData,
  CityId,
  DinnerOption,
  ExperienceOption,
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
  { id: 'finale', num: '05', label: 'Film & Pass' },
];

/** Maximum relaxed highlights so plenty of open hours remain for shopping & wandering. */
export const MAX_EXPERIENCES = 2;

/** Four core decision steps: Journey, Suite, Dinner, and Schedule/Moments. */
export const TOTAL_SELECTIONS = 4;

/** One fully independent draft per city — Brittany can explore BOTH trips freely. */
export interface CityDraft {
  transitId: string | null;
  hotelId: string | null;
  dinnerId: string | null;
  seatingTime: string | null;
  /** Up to MAX_EXPERIENCES relaxed highlight IDs. */
  experienceIds: string[];
  /** True when Brittany explicitly skips scheduled activities (Travel, Hotel & Dinner only). */
  skipActivities: boolean;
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
  | { type: 'toggleExperience'; city: CityId; id: string }
  | { type: 'setSkipActivities'; city: CityId; skip: boolean }
  | { type: 'setSealed'; city: CityId; sealed: boolean }
  | { type: 'resetCity'; city: CityId };

/* -------------------------------------------------------------------------- */
/*  Defaults & persistence                                                    */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = 'brittany-escape-2026:v3';
const STATE_VERSION = 3;

export const emptyDraft = (): CityDraft => ({
  transitId: null,
  hotelId: null,
  dinnerId: null,
  seatingTime: null,
  experienceIds: [],
  skipActivities: false,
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
  const rawExp = Array.isArray(raw.experienceIds) ? raw.experienceIds : [];
  const experienceIds = Array.from(
    new Set(rawExp.filter((v): v is string => typeof v === 'string')),
  ).slice(0, MAX_EXPERIENCES);
  return {
    transitId: strOrNull(raw.transitId),
    hotelId: strOrNull(raw.hotelId),
    dinnerId: strOrNull(raw.dinnerId),
    seatingTime: strOrNull(raw.seatingTime),
    experienceIds,
    skipActivities: raw.skipActivities === true && experienceIds.length === 0,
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
      const current = state.drafts[action.city].experienceIds;
      if (current.includes(action.id)) {
        return patchDraft(state, action.city, {
          experienceIds: current.filter((id) => id !== action.id),
        });
      }
      if (current.length >= MAX_EXPERIENCES) {
        return state;
      }
      return patchDraft(state, action.city, {
        experienceIds: [...current, action.id],
        skipActivities: false,
      });
    }
    case 'setSkipActivities':
      return patchDraft(
        state,
        action.city,
        action.skip ? { skipActivities: true, experienceIds: [] } : { skipActivities: false },
      );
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
/*  Selectors & Hook                                                          */
/* -------------------------------------------------------------------------- */

export interface TripActions {
  openLetter: () => void;
  goTo: (chapter: Chapter) => void;
  enterCity: (city: CityId, chapter?: CityChapter) => void;
  selectTransit: (city: CityId, id: string | null) => void;
  selectHotel: (city: CityId, id: string | null) => void;
  selectDinner: (city: CityId, id: string | null, seatingTime?: string | null) => void;
  setSeatingTime: (city: CityId, time: string | null) => void;
  toggleExperience: (city: CityId, id: string) => void;
  setSkipActivities: (city: CityId, skip: boolean) => void;
  setSealed: (city: CityId, sealed: boolean) => void;
  resetCity: (city: CityId) => void;
}

export interface ResolvedDraft {
  transit: TransitOption | null;
  hotel: HotelOption | null;
  dinner: DinnerOption | null;
  seatingTime: string | null;
  experiences: ExperienceOption[];
}

export const isChapterComplete = (chapter: CityChapter, draft: CityDraft): boolean => {
  switch (chapter) {
    case 'journey':
      return draft.transitId !== null;
    case 'suite':
      return draft.hotelId !== null;
    case 'dinner':
      return draft.dinnerId !== null;
    case 'moments':
      return draft.skipActivities || draft.experienceIds.length > 0;
    case 'finale':
      return draft.sealed;
    default:
      return false;
  }
};

export const countSelections = (draft: CityDraft): number =>
  [
    draft.transitId !== null,
    draft.hotelId !== null,
    draft.dinnerId !== null,
    draft.skipActivities || draft.experienceIds.length > 0,
  ].filter(Boolean).length;

export const resolveDraft = (city: CityData, draft: CityDraft): ResolvedDraft => ({
  transit: city.transitOptions.find((t) => t.id === draft.transitId) ?? null,
  hotel: city.hotels.find((h) => h.id === draft.hotelId) ?? null,
  dinner: city.dinners.find((d) => d.id === draft.dinnerId) ?? null,
  seatingTime: draft.seatingTime,
  experiences: draft.experienceIds
    .map((id) => city.experiences.find((e) => e.id === id))
    .filter((e): e is ExperienceOption => e !== undefined),
});

export function useTripStore(): { state: TripState; actions: TripActions } {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be unavailable (private mode / quota); keep working in-memory.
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
      toggleExperience: (city, id) => dispatch({ type: 'toggleExperience', city, id }),
      setSkipActivities: (city, skip) => dispatch({ type: 'setSkipActivities', city, skip }),
      setSealed: (city, sealed) => dispatch({ type: 'setSealed', city, sealed }),
      resetCity: (city) => dispatch({ type: 'resetCity', city }),
    }),
    [goTo],
  );

  return { state, actions };
}

export default useTripStore;
