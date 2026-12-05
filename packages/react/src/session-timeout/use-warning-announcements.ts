import { durationLabel } from '@slotted/core/date';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { useEffect, useRef } from 'react';

/** How often the time left is said during the warning. */
const EVERY = 30_000;

/**
 * Says the time left every 30 seconds of the warning, counted from its end so
 * the sentences fall on round values. The alert dialog announces itself when
 * it opens, so the first sentence waits for the first round value.
 */
export function useWarningAnnouncements(
  warning: boolean,
  endsAt: number,
  locale: string,
  sentence: (duration: string) => string,
) {
  const latest = useRef(sentence);

  latest.current = sentence;

  useEffect(() => {
    if (!warning) return;

    let timer: ReturnType<typeof setTimeout>;

    const next = () => {
      const left = endsAt - Date.now();
      const at = Math.floor((left - 1) / EVERY) * EVERY;

      if (at <= 0) return;

      timer = setTimeout(() => {
        getLiveAnnouncer().announce(latest.current(durationLabel(at / 1000, locale, 'second')), {
          politeness: 'polite',
        });
        next();
      }, left - at);
    };

    next();

    return () => clearTimeout(timer);
  }, [warning, endsAt, locale]);
}
