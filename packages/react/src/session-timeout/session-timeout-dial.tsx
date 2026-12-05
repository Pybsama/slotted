import { sessionDialTicks, SESSION_DIAL_SIZE } from '@slotted/core/session-timeout';

import { useTimerReading } from '../timer/timer-context';
import { useSessionTimeoutContext } from './session-timeout-context';
import type { SessionTimeoutDialProps } from './session-timeout.types';

/**
 * Sixty second-ticks around the timer's digits, lit for the share of the
 * warning left. Drawn inside the timer, so it reads the timer's own reading
 * and tone; hidden from assistive technology, which hears the timer.
 */
export function SessionTimeoutDial({ caption }: SessionTimeoutDialProps) {
  const reading = useTimerReading();
  const { t } = useSessionTimeoutContext();
  const ticks = sessionDialTicks(reading.fraction ?? 0);

  return (
    <span aria-hidden="true" data-part="dial" data-part-dial="">
      <svg
        focusable="false"
        viewBox={`0 0 ${String(SESSION_DIAL_SIZE)} ${String(SESSION_DIAL_SIZE)}`}
      >
        {ticks.map((tick) => (
          <line
            data-head={tick.head ? '' : undefined}
            data-major={tick.major ? '' : undefined}
            data-on={tick.on ? '' : undefined}
            key={`${String(tick.x1)} ${String(tick.y1)}`}
            x1={tick.x1}
            x2={tick.x2}
            y1={tick.y1}
            y2={tick.y2}
          />
        ))}
      </svg>
      <span data-part="caption" data-part-caption="">
        {caption ?? t('remaining')}
      </span>
    </span>
  );
}
