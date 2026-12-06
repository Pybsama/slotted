import { plainDate, plainSpaces, quarterEnd, quarterStart } from '@slotted/core/date';
import type { DateFormat, PlainDate } from '@slotted/core/date';
import type { CalendarMessages, FamilyTranslator } from '@slotted/core/i18n';
import type { MouseEvent } from 'react';

/** Where a period stands in the value: an end of it, inside a run, or outside. */
export type PeriodState = 'start' | 'end' | 'inside' | null;

export interface CalendarQuartersProps {
  readonly focused: PlainDate;
  readonly format: DateFormat;
  /** Where the period that starts on a day stands in the value. */
  readonly stateOf: (first: PlainDate) => PeriodState;
  readonly onChoose: (date: PlainDate, event: MouseEvent<HTMLButtonElement>) => void;
  readonly refused: (date: PlainDate) => boolean;
  readonly t: FamilyTranslator<CalendarMessages>;
}

/** The four quarters of the focused year, each with the months it holds. */
export function CalendarQuarters({
  focused,
  format,
  onChoose,
  refused,
  stateOf,
  t,
}: CalendarQuartersProps) {
  const months = new Intl.DateTimeFormat(format.locale, { month: 'short', timeZone: 'UTC' });
  const year = focused.year;
  const reached = Math.ceil(focused.month / 3);

  return (
    <div data-part="quarters" data-part-quarters="">
      {[1, 2, 3, 4].map((quarter) => {
        const start = quarterStart({ year, quarter });
        const end = quarterEnd({ year, quarter });
        const span = plainSpaces(months.formatRange(utc(start), utc(end)));
        const state = stateOf(start);
        const chosen = state === 'start' || state === 'end';
        const focusedHere = reached === quarter;

        return (
          <button
            aria-label={t('quarterName', { quarter, year: String(year), months: span })}
            aria-pressed={chosen}
            data-part="period"
            data-part-period=""
            key={quarter}
            onClick={(event) => onChoose(plainDate(year, quarter * 3 - 2, 1), event)}
            tabIndex={focusedHere ? 0 : -1}
            type="button"
            {...periodStateAttributes(state)}
            {...(focusedHere ? { 'data-focused': '' } : {})}
            {...(refused(start) ? { 'aria-disabled': true, 'data-unavailable': '' } : {})}
          >
            <span data-period-name="">{t('quarter', { quarter })}</span>
            <span data-period-detail="">{span}</span>
          </button>
        );
      })}
    </div>
  );
}

function utc(date: PlainDate) {
  return new Date(Date.UTC(date.year, date.month - 1, date.day));
}

/** The attributes a period cell carries for its place in the value, as a day cell does. */
export function periodStateAttributes(state: PeriodState) {
  return {
    ...(state === 'start' || state === 'end' ? { 'data-selected': '' } : {}),
    ...(state === 'start' ? { 'data-range-start': '' } : {}),
    ...(state === 'end' ? { 'data-range-end': '' } : {}),
    ...(state === 'inside' ? { 'data-in-range': '' } : {}),
  };
}
