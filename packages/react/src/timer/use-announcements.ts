import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import type { TimerReading } from '@slotted/core/timer';
import { useEffect, useRef } from 'react';

/**
 * Says the timer's state when it crosses a threshold or ends, and at no
 * other time: a timer that spoke every second would drown the page.
 */
export function useAnnouncements(reading: TimerReading, mounted: boolean, sentence: () => string) {
  const before = useRef<string | null>(null);
  const moment = `${reading.tone}:${String(reading.complete)}`;
  const latest = useRef(sentence);

  latest.current = sentence;

  useEffect(() => {
    if (!mounted) return;

    const was = before.current;

    before.current = moment;

    if (was === null || was === moment) return;
    if (reading.tone === 'neutral' && !reading.complete) return;

    getLiveAnnouncer().announce(latest.current(), { politeness: 'polite' });
  }, [mounted, moment, reading.complete, reading.tone]);
}
