import { plainDate, quarterStart } from '@slotted/core/date';
import type { PlainDate } from '@slotted/core/date';

/** What a key does in a grid of quarters or of years: move the focus, choose, or nothing. */
export type PeriodKeyAnswer = { move: PlainDate } | { choose: true } | null;

interface PeriodKeyOptions {
  readonly key: string;
  readonly forward: string;
  readonly backward: string;
  readonly focused: PlainDate;
  /** The years one page shows, for Home and End in the years. */
  readonly page: readonly number[];
}

/**
 * The keyboard of the quarters (two columns) and of the years (three columns),
 * as the months already have it: the arrows move one cell or one row, Home and
 * End reach the first and the last cell, the page keys move one year of
 * quarters or one page of years, and Enter or Space chooses.
 */
export function periodKey(view: 'quarter' | 'year', options: PeriodKeyOptions): PeriodKeyAnswer {
  const { key, forward, backward, focused, page } = options;
  const quarters = view === 'quarter';
  const columns = quarters ? 2 : 3;
  const step = (delta: number) => ({
    move: quarters ? toQuarter(focused, delta) : toYear(focused, delta),
  });

  switch (key) {
    case forward:
      return step(1);
    case backward:
      return step(-1);
    case 'ArrowUp':
      return step(-columns);
    case 'ArrowDown':
      return step(columns);
    case 'Home':
      return {
        move: quarters ? plainDate(focused.year, 1, 1) : plainDate(page[0] ?? focused.year, 1, 1),
      };
    case 'End':
      return {
        move: quarters
          ? plainDate(focused.year, 10, 1)
          : plainDate(page.at(-1) ?? focused.year, 1, 1),
      };
    case 'PageUp':
      return step(quarters ? -4 : -page.length);
    case 'PageDown':
      return step(quarters ? 4 : page.length);
    case 'Enter':
    case ' ':
      return { choose: true };
    default:
      return null;
  }
}

function toQuarter(date: PlainDate, delta: number): PlainDate {
  const index = date.year * 4 + Math.ceil(date.month / 3) - 1 + delta;

  return quarterStart({ year: Math.floor(index / 4), quarter: (index % 4) + 1 });
}

function toYear(date: PlainDate, delta: number): PlainDate {
  return plainDate(date.year + delta, 1, 1);
}
