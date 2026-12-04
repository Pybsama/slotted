import type { ChangeReason } from '@slotted/core/state';
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react';

import type { SensitiveReveal } from './sensitive.types';

const HOLD_KEYS = new Set([' ', 'Enter']);

interface SensitiveMaskProps {
  label: string;
  mode: SensitiveReveal;
  revealed: boolean;
  request: (next: boolean, reason: ChangeReason, source?: unknown) => void;
}

/**
 * The mosaic over the value, and the control that reveals it: a toggle
 * button named for the value, pressed while it is shown. Held, it reveals
 * from the press to the release, by pointer or by Space and Enter. Under
 * `none` it is only the mosaic, hidden from assistive technology.
 */
export function SensitiveMask({ label, mode, request, revealed }: SensitiveMaskProps) {
  if (mode === 'none') {
    return <span aria-hidden="true" data-part="mask" data-part-mask="" />;
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    request(!revealed, event.detail === 0 ? 'keyboard' : 'pointer', event);
  }

  /* The pointer is captured, so the press holds while the pointer drifts off the value. */
  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (typeof event.currentTarget.setPointerCapture === 'function') {
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    request(true, 'pointer', event);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!HOLD_KEYS.has(event.key) || event.repeat) return;

    event.preventDefault();
    request(true, 'keyboard', event);
  }

  function handleKeyUp(event: KeyboardEvent<HTMLButtonElement>) {
    if (HOLD_KEYS.has(event.key)) request(false, 'keyboard', event);
  }

  const handlers =
    mode === 'hold'
      ? {
          onBlur: () => request(false, 'keyboard'),
          onKeyDown: handleKeyDown,
          onKeyUp: handleKeyUp,
          onLostPointerCapture: () => request(false, 'pointer'),
          onPointerDown: handlePointerDown,
        }
      : { onClick: handleClick };

  return (
    <button
      aria-label={label}
      aria-pressed={revealed}
      data-part="mask"
      data-part-mask=""
      type="button"
      {...handlers}
    />
  );
}
