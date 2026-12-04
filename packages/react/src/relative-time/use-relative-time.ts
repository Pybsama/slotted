import { formatRelativeTime } from '@slotted/core/date';
import type { RelativeTimeDisplay, RelativeTimeRequest } from '@slotted/core/date';
import { wakeAt } from '@slotted/core/ticker';
import { useEffect, useState } from 'react';

interface Clocked extends Omit<RelativeTimeRequest, 'now'> {
  /** The clock of the first paint, as the server stated it. */
  now: number | undefined;
  live: boolean;
}

/**
 * The words of an instant, kept current by the page's one clock.
 *
 * The first paint uses the clock the server stated, or none: without one, it
 * is the date itself, which the server and the hydrating client agree on.
 * Once mounted the client reads its own clock, then wakes only at the instant
 * the words change.
 */
export function useRelativeTime({ live, now, ...request }: Clocked): RelativeTimeDisplay | null {
  const [clock, setClock] = useState<number | undefined>(now);

  useEffect(() => {
    if (live || now === undefined) setClock(Date.now());
  }, [live, now]);

  const display = formatRelativeTime({ ...request, now: clock });
  const nextChange = live && clock !== undefined ? (display?.nextChange ?? null) : null;

  useEffect(() => {
    if (nextChange === null) return undefined;

    return wakeAt(nextChange, () => setClock(Date.now()));
  }, [nextChange]);

  return display;
}
