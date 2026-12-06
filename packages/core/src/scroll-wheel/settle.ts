/** The quiet time after the last scroll that counts as settled, where `scrollend` is missing. */
export const SETTLE_FALLBACK = 120;

export interface SettleHandle {
  destroy(): void;
}

/**
 * Calls `onSettle` once a scroll container stops moving: on `scrollend` where
 * the browser fires it (Chrome 114, Firefox 109, Safari 26.2), else after
 * `SETTLE_FALLBACK` milliseconds with no `scroll` event and no finger on the
 * container. A finger that rests without lifting is still holding the
 * column: `scrollend` waits for the lift, and so does the fallback.
 */
export function createScrollSettle(element: HTMLElement, onSettle: () => void): SettleHandle {
  /* The DOM types declare `onscrollend` on every element; an older engine lacks it. */
  if ('onscrollend' in (element as object)) {
    element.addEventListener('scrollend', onSettle);

    return { destroy: () => element.removeEventListener('scrollend', onSettle) };
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  let touching = false;
  const wait = () => {
    clearTimeout(timer);
    if (!touching) timer = setTimeout(onSettle, SETTLE_FALLBACK);
  };
  const onTouchStart = () => {
    touching = true;
    clearTimeout(timer);
  };
  const onTouchEnd = () => {
    touching = false;
    wait();
  };
  const listeners = [
    ['scroll', wait],
    ['touchstart', onTouchStart],
    ['touchend', onTouchEnd],
    ['touchcancel', onTouchEnd],
  ] as const;
  for (const [type, listener] of listeners) {
    element.addEventListener(type, listener, { passive: true });
  }

  return {
    destroy: () => {
      clearTimeout(timer);
      for (const [type, listener] of listeners) element.removeEventListener(type, listener);
    },
  };
}
