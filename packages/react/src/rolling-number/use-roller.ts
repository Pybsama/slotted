import { createRoller } from '@slotted/core/rolling-number';
import type { Roller, RollingTrend } from '@slotted/core/rolling-number';
import { useCallback, useLayoutEffect, useRef } from 'react';
import type { Ref, RefCallback } from 'react';

/**
 * The ref of the root, and the roll of its digits after every commit that
 * changed the number. The roll starts before the frame paints, so the new
 * digit is never shown at rest first.
 */
export function useRoller(
  value: number | null,
  trend: RollingTrend,
  animated: boolean,
  ref: Ref<HTMLDataElement> | undefined,
): RefCallback<HTMLDataElement> {
  const roller = useRef<Roller | null>(null);

  const attach = useCallback(
    (element: HTMLDataElement | null) => {
      roller.current?.stop();
      roller.current = element === null ? null : createRoller(element);

      if (typeof ref === 'function') return ref(element);
      if (ref !== null && ref !== undefined) ref.current = element;

      return undefined;
    },
    [ref],
  );

  useLayoutEffect(() => {
    if (value !== null && Number.isFinite(value)) roller.current?.update(value, trend, animated);
  }, [animated, trend, value]);

  return attach;
}
