import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';

export interface ChangeTarget<T> {
  /** The consumer's value; `undefined` leaves the value to the family. */
  controlled: T | undefined;
  /** The family's own value, read when the consumer holds none. */
  own: T;
  onChange: ((value: T, request: ChangeRequest<T>) => void) | undefined;
  setOwn: (value: T) => void;
}

/**
 * Asks for a change through the consumer's callback, and keeps it when the
 * family owns the value. A request in controlled mode answers `false`, so
 * only the family's own value is ever set here.
 */
export function requestChange<T>(
  target: ChangeTarget<T>,
  next: T,
  reason: ChangeReason,
  source?: unknown,
): void {
  const state = createControllable<T>({
    controlled: target.controlled,
    initial: target.own,
    onRequest: (request) => target.onChange?.(request.value, request),
  });

  if (state.request(next, reason, source)) target.setOwn(next);
}
