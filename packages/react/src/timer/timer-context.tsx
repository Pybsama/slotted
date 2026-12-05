import type { TimerReading } from '@slotted/core/timer';
import { createContext, useContext } from 'react';

export const TimerContext = createContext<TimerReading | null>(null);

/** The reading of the timer a part belongs to; a part outside one is a mistake the page should see. */
export function useTimerReading(): TimerReading {
  const reading = useContext(TimerContext);

  if (reading === null) throw new Error('A timer part was rendered outside <Timer>.');

  return reading;
}
