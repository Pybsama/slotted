import { isSameDate } from './plain-date';
import type { PlainDate } from './plain-date';

/** What one write did to a set of dates: the dates it brought in and the dates it took out. */
export interface DateSetChange {
  readonly added: readonly PlainDate[];
  readonly removed: readonly PlainDate[];
}

/** The dates `after` holds that `before` does not, and the reverse. */
export function dateSetChange(
  before: readonly PlainDate[],
  after: readonly PlainDate[],
): DateSetChange {
  const missing = (from: readonly PlainDate[], within: readonly PlainDate[]) =>
    from.filter((date) => !within.some((other) => isSameDate(date, other)));

  return { added: missing(after, before), removed: missing(before, after) };
}

/** Whether a set of `count` dates stays within a limit; no limit holds any count. */
export function withinLimit(count: number, limit: number | undefined): boolean {
  return limit === undefined || count <= limit;
}
