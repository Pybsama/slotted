import { keyedProps } from '@slotted/core/selector-key';

import { ProgressCircle } from '../progress-indicator';
import type { ProgressRootProps } from '../progress-indicator';
import { useTimerReading } from './timer-context';
import type { TimerRingProps } from './timer.types';

const RING_TONE = { neutral: 'accent', warning: 'warning', danger: 'danger' } as const;

/**
 * The share of a countdown still left, as a ring beside the value. It draws
 * nothing when the length is unknown: a stopwatch, or a deadline without
 * `from`. The ring is decorative; the value is what is read.
 */
export function TimerRing(props: TimerRingProps) {
  const reading = useTimerReading();

  if (reading.fraction === null) return null;

  return (
    <span {...keyedProps({ ...props, 'aria-hidden': true, 'data-part': 'ring' })}>
      <ProgressCircle
        decorative
        render={phrasing}
        size="sm"
        tone={RING_TONE[reading.tone]}
        value={reading.fraction * 100}
      />
    </span>
  );
}

/* A span, not the default div: the ring sits inside a sentence, where a div would close the paragraph. */
function phrasing(props: ProgressRootProps) {
  return <span {...props} />;
}
