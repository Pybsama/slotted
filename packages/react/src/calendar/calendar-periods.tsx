import { plainDate } from '@slotted/core/date';
import type { PlainDate } from '@slotted/core/date';
import type { MouseEvent } from 'react';

import { CalendarQuarters, periodStateAttributes } from './calendar-quarters';
import type { CalendarQuartersProps, PeriodState } from './calendar-quarters';
import type { CalendarGranularity, CalendarView } from './calendar.types';

type Press = MouseEvent<HTMLButtonElement>;

/** The view a year walks down to; none where the year is the choice. */
const WALKS_TO: Record<CalendarGranularity, CalendarView | null> = {
  day: 'month',
  week: 'month',
  month: 'month',
  quarter: 'quarter',
  year: null,
};

interface CalendarPeriodsProps extends CalendarQuartersProps {
  readonly granularity: CalendarGranularity;
  readonly onWalkDown: (date: PlainDate, view: CalendarView, event: Press) => void;
  readonly view: CalendarView;
  readonly years: readonly number[];
}

/** The months or the quarters of a year, or a page of years, above the day grid. */
export function CalendarPeriods({
  granularity,
  onWalkDown,
  view,
  years,
  ...quarters
}: CalendarPeriodsProps) {
  const { focused, format, onChoose, refused, stateOf } = quarters;
  const monthly = granularity === 'month';

  if (view === 'quarter') return <CalendarQuarters {...quarters} />;

  if (view === 'year') {
    return (
      <div data-part="years" data-part-years="">
        {years.map((year) => (
          <CalendarYear
            focused={focused}
            key={year}
            onChoose={onChoose}
            onWalkDown={onWalkDown}
            refused={refused}
            stateOf={stateOf}
            walksTo={WALKS_TO[granularity]}
            year={year}
          />
        ))}
      </div>
    );
  }

  return (
    <div data-part="months" data-part-months="">
      {format.monthNames('long').map((name, index) => {
        const month = index + 1;
        const reached = focused.month === month;
        const first = plainDate(focused.year, month, 1);
        const state = monthly ? stateOf(first) : null;
        const chosen = monthly ? state === 'start' || state === 'end' : reached;
        const choice = {
          'aria-label': format.monthYear(first),
          tabIndex: reached ? 0 : -1,
          ...(refused(first) ? { 'aria-disabled': true, 'data-unavailable': '' } : {}),
          ...(reached ? { 'data-focused': '' } : {}),
        };

        return (
          <button
            aria-pressed={chosen}
            data-part="period"
            data-part-period=""
            key={name}
            onClick={(event) => {
              if (monthly) onChoose(first, event);
              else onWalkDown({ ...focused, month, day: 1 }, 'day', event);
            }}
            type="button"
            {...periodStateAttributes(state)}
            {...(!monthly && reached ? { 'data-selected': '' } : {})}
            {...(monthly ? choice : {})}
          >
            {name}
          </button>
        );
      })}
    </div>
  );
}

interface CalendarYearProps {
  readonly focused: PlainDate;
  readonly onChoose: (date: PlainDate, event: Press) => void;
  readonly onWalkDown: (date: PlainDate, view: CalendarView, event: Press) => void;
  readonly refused: (date: PlainDate) => boolean;
  readonly stateOf: (first: PlainDate) => PeriodState;
  /** The view a press walks down to; `null` where the year is the choice. */
  readonly walksTo: CalendarView | null;
  readonly year: number;
}

/** One year of the page: a step down to its months or quarters, or the choice itself. */
function CalendarYear({
  focused,
  onChoose,
  onWalkDown,
  refused,
  stateOf,
  walksTo,
  year,
}: CalendarYearProps) {
  const reached = focused.year === year;

  if (walksTo !== null) {
    return (
      <button
        aria-pressed={reached}
        data-part="period"
        data-part-period=""
        onClick={(event) => onWalkDown({ ...focused, year, day: 1 }, walksTo, event)}
        type="button"
        {...(reached ? { 'data-selected': '' } : {})}
      >
        {year}
      </button>
    );
  }

  const first = plainDate(year, 1, 1);
  const state = stateOf(first);
  const chosen = state === 'start' || state === 'end';

  return (
    <button
      aria-pressed={chosen}
      data-part="period"
      data-part-period=""
      onClick={(event) => onChoose(first, event)}
      tabIndex={reached ? 0 : -1}
      type="button"
      {...periodStateAttributes(state)}
      {...(reached ? { 'data-focused': '' } : {})}
      {...(refused(first) ? { 'aria-disabled': true, 'data-unavailable': '' } : {})}
    >
      {year}
    </button>
  );
}
