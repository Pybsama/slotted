import {
  chipDay,
  compareDate,
  createDateFormat,
  dateSetChange,
  isSameDate,
  toISODate,
  withinLimit,
} from '@slotted/core/date';
import type { PlainDate } from '@slotted/core/date';
import type { DatePickerMessages, FamilyTranslator } from '@slotted/core/i18n';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import type { ChangeReason } from '@slotted/core/state';
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { asDates, isRange } from '../calendar';
import type { CalendarValue } from '../calendar';
import type { DateFieldHandle } from '../date-field';
import type { DateHead } from './date-panel';
import { isRefusedDate } from './date-panel';
import type { DateRules } from './date-panel';

interface DateSetOptions {
  /** The picker holds a set: `selectionMode` is `multiple`. */
  readonly enabled: boolean;
  readonly fieldRef: RefObject<DateFieldHandle | null>;
  readonly held: CalendarValue;
  readonly limit: number | undefined;
  readonly locale: string;
  readonly requestValue: (next: CalendarValue, reason: ChangeReason, source: unknown) => void;
  readonly rules: DateRules;
  readonly t: FamilyTranslator<DatePickerMessages>;
  readonly today: PlainDate;
}

/**
 * The set a multiple picker holds: every write passes through the limit and
 * says what joined or left, a date typed whole joins the set and empties the
 * field for the next one, and a chip takes its date out.
 */
export function useDateSet(options: DateSetOptions) {
  const { enabled, fieldRef, held, limit, locale, requestValue, rules, t, today } = options;
  /* The field is drawn again, empty, after each date it adds. */
  const [entry, setEntry] = useState(0);
  const refocus = useRef(false);

  useEffect(() => {
    if (!refocus.current) return;

    refocus.current = false;
    fieldRef.current?.focus();
  }, [entry, fieldRef]);

  const dates = enabled ? asDates(held) : [];
  const format = createDateFormat({ locale });

  function announce(message: string) {
    if (typeof document !== 'undefined') getLiveAnnouncer(document).announce(message);
  }

  /** Writes a value; in a set, refuses one past the limit and announces a single change. */
  function write(next: CalendarValue, reason: ChangeReason, source: unknown) {
    if (!enabled) {
      requestValue(next, reason, source);
      return;
    }

    const after = asDates(next);
    if (!withinLimit(after.length, limit)) {
      announce(t('limitReached'));
      return;
    }

    const { added, removed } = dateSetChange(dates, after);
    requestValue(next, reason, source);

    const [date] = added.length === 1 ? added : removed;
    if (date === undefined || added.length + removed.length !== 1) return;

    const key = added.length === 1 ? 'added' : 'removed';
    announce(t(key, { count: after.length, date: format.describe(date) }));
  }

  /** A date the field completed joins the set, and the field empties for the next. */
  function type(next: CalendarValue, source: unknown) {
    if (next === null || Array.isArray(next) || isRange(next)) return;
    if (isRefusedDate(next, rules)) return;

    if (!dates.some((date) => isSameDate(date, next))) {
      write([...dates, next].sort(compareDate), 'keyboard', source);
    }

    refocus.current = true;
    setEntry((count) => count + 1);
  }

  function remove(date: PlainDate, source: unknown) {
    write(
      dates.filter((other) => !isSameDate(other, date)),
      'pointer',
      source,
    );
    fieldRef.current?.focus();
  }

  /** The head of a set with a limit reads how many of how many, and says when it is full. */
  function headOf(base: DateHead, draft: CalendarValue): DateHead {
    const count = asDates(draft).length;
    if (!enabled || limit === undefined || count === 0) return base;

    const meta = count >= limit ? t('limitReached') : base.meta;

    return { ...base, meta, value: t('ofLimit', { count, limit }) };
  }

  return {
    dates,
    entry,
    headOf,
    iso: dates.map(toISODate),
    labelOf: (iso: string) => {
      const date = dates.find((candidate) => toISODate(candidate) === iso);

      return date === undefined ? iso : chipDay(date, today, locale);
    },
    limitReached: () => announce(t('limitReached')),
    remove: (iso: string, source: unknown) => {
      const date = dates.find((candidate) => toISODate(candidate) === iso);
      if (date !== undefined) remove(date, source);
    },
    /** A chip's remove control is named with the chip's own words: "Remove Dec 4". */
    removeLabel: (label: string) => t('remove', { date: label }),
    type,
    write,
  };
}
