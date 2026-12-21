import { BookOpen } from 'lucide-react';
import type { CityId } from '../data';
import {
  CITY_CHAPTERS,
  TOTAL_SELECTIONS,
  type Chapter,
  type CityChapter,
  type CityDraft,
  type BudgetSnapshot,
  countSelections,
} from '../state/useTripStore';

export interface ChapterNavProps {
  city: CityId;
  chapter: Chapter;
  draft: CityDraft;
  budget: BudgetSnapshot;
  drawerOpen: boolean;
  onSwitchCity: (city: CityId) => void;
  onGoTo: (chapter: CityChapter) => void;
  onHome: () => void;
  onToggleDrawer: () => void;
}

const CITY_OPTIONS: { id: CityId; label: string }[] = [
  { id: 'london', label: 'London' },
  { id: 'paris', label: 'Paris' },
];

const isComplete = (id: CityChapter, d: CityDraft): boolean => {
  switch (id) {
    case 'journey':
      return d.transitId !== null;
    case 'suite':
      return d.hotelId !== null;
    case 'dinner':
      return d.dinnerId !== null;
    case 'moments':
      return Object.values(d.experiences).some((v) => v !== null);
    case 'finale':
      return d.sealed;
    default:
      return false;
  }
};

export function ChapterNav({
  city,
  chapter,
  draft,
  budget,
  drawerOpen,
  onSwitchCity,
  onGoTo,
  onHome,
  onToggleDrawer,
}: ChapterNavProps) {
  const picked = countSelections(draft);
  const hasPrices = budget.transitPP !== null || budget.hotelTotal !== null;
  const budgetLabel = !hasPrices ? 'Budget open' : budget.withinBudget ? 'On budget' : 'Over budget';

  return (
    <header className="chapter-nav">
      <div className="chapter-nav__inner">
        <button
          type="button"
          className="chapter-nav__brand"
          onClick={onHome}
          aria-label="Back to the city gateway"
        >
          <span className="chapter-nav__monogram" aria-hidden="true">
            B
          </span>
          <span className="chapter-nav__title">
            Brittany’s <em>Escape</em>
          </span>
        </button>

        <div className="city-switch" role="group" aria-label="Switch city">
          {CITY_OPTIONS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`city-switch__btn${c.id === city ? ' is-active' : ''}`}
              aria-pressed={c.id === city}
              onClick={() => c.id !== city && onSwitchCity(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <nav className="chapter-rail" aria-label="Trip chapters">
          {CITY_CHAPTERS.map((c) => {
            const active = c.id === chapter;
            const done = isComplete(c.id, draft);
            return (
              <button
                key={c.id}
                type="button"
                className={`chapter-rail__item${active ? ' is-active' : ''}${done ? ' is-complete' : ''}`}
                aria-current={active ? 'step' : undefined}
                onClick={() => onGoTo(c.id)}
              >
                <span className="chapter-rail__num">{c.num}</span>
                <span className="chapter-rail__label">{c.label}</span>
                {done && <span className="visually-hidden"> (complete)</span>}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          className={`passport-pill${hasPrices && !budget.withinBudget ? ' is-over' : ''}`}
          onClick={onToggleDrawer}
          aria-expanded={drawerOpen}
          aria-controls="itinerary-drawer"
          aria-label={`Passport and budget: ${picked} of ${TOTAL_SELECTIONS} selections, ${budgetLabel}`}
        >
          <BookOpen className="passport-pill__icon" aria-hidden="true" />
          <span className="passport-pill__stamps">
            {picked}/{TOTAL_SELECTIONS} stamps
          </span>
          <span className="passport-pill__divider" aria-hidden="true" />
          <span className="passport-pill__budget">{budgetLabel}</span>
        </button>
      </div>
    </header>
  );
}

export default ChapterNav;
