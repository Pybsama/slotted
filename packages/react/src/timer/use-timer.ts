import { createControllable } from '@slotted/core/state';
import type { ChangeReason } from '@slotted/core/state';
import { wakeAt } from '@slotted/core/ticker';
import { pauseTimer, readTimer, resumeTimer, TIMER_STOPPED } from '@slotted/core/timer';
import type { TimerFormat, TimerReading, TimerSpan } from '@slotted/core/timer';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import type { TimerInstant, TimerProps } from './timer.types';

type TimerOptions = Pick<
  TimerProps,
  | 'dangerAt'
  | 'defaultRunning'
  | 'duration'
  | 'onComplete'
  | 'onRunningChange'
  | 'running'
  | 'warnAt'
> & {
  deadline: number | undefined;
  from: number | undefined;
  format: TimerFormat;
};

export interface TimerState {
  reading: TimerReading;
  running: boolean;
  /** Whether the clock has been read in the browser; before it, the text may differ from the server's. */
  mounted: boolean;
  /** A deadline not read against the clock yet: the server and the first render state no time. */
  pending: boolean;
}

/**
 * The clock of one timer: its run time, read from the clock and never added
 * up, the instant its text next changes, and the end of a countdown, which
 * stops it with the reason `timeout`.
 */
export function useTimer({
  dangerAt,
  deadline,
  defaultRunning = true,
  duration,
  format,
  from,
  onComplete,
  onRunningChange,
  running,
  warnAt,
}: TimerOptions): TimerState {
  const [own, setOwn] = useState(defaultRunning);
  const [span, setSpan] = useState<TimerSpan>(TIMER_STOPPED);
  const [clock, setClock] = useState<number | null>(null);
  const current = deadline !== undefined || (running ?? own);

  /* Read before the first paint, so a browser never shows the server's guess at the time. */
  useLayoutEffect(() => {
    const now = Date.now();

    setSpan((before) => (current ? resumeTimer(before, now) : pauseTimer(before, now)));
    setClock(now);
  }, [current]);

  const reading = readTimer({
    deadline,
    from,
    duration,
    span,
    now: clock ?? deadline ?? 0,
    warnAt,
    dangerAt,
    format,
  });

  useEffect(() => {
    if (clock === null || reading.nextChange === null) return undefined;

    return wakeAt(reading.nextChange, () => setClock(Date.now()));
  }, [clock, reading.nextChange]);

  const request = (next: boolean, reason: ChangeReason) => {
    const state = createControllable<boolean>({
      controlled: running,
      initial: current,
      onRequest: (change) => onRunningChange?.(change.value, change),
    });

    if (state.request(next, reason)) setOwn(next);
  };
  const latest = useRef({ onComplete, request });

  latest.current = { onComplete, request };

  /* The end is reported when it is seen to happen, not for a deadline already past on arrival. */
  const seen = useRef<boolean | null>(null);

  useEffect(() => {
    if (clock === null) return;

    const was = seen.current;

    seen.current = reading.complete;

    if (was !== false || !reading.complete) return;

    latest.current.onComplete?.();

    if (deadline === undefined) latest.current.request(false, 'timeout');
  }, [clock, deadline, reading.complete]);

  return {
    reading,
    running: current,
    mounted: clock !== null,
    pending: clock === null && deadline !== undefined,
  };
}

/** An instant in milliseconds since the epoch; `undefined` when absent. */
export function toMillis(value: TimerInstant | undefined): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return Date.parse(value);

  return value.getTime();
}
