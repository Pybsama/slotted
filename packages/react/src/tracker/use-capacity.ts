import { trackerCapacity } from '@slotted/core/tracker';
import { useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';

/** The smallest block the stylesheet allows, when the theme states none. */
const FALLBACK_CELL = 4;

/**
 * How many blocks the row has room for, read from its width, its gap and the
 * smallest block the theme allows (`--slotted-tracker-cell-min`), and read
 * again when the row is resized. Before the first measure, on the server
 * and in the first paint, every item has a place, and a row with no width
 * keeps the count it had.
 */
export function useCapacity(row: RefObject<HTMLElement | null>, count: number): number {
  const [capacity, setCapacity] = useState(count);

  useLayoutEffect(() => {
    const element = row.current;

    if (element === null) return undefined;

    function measure(target: HTMLElement) {
      /* A row not laid out (hidden, detached) has no width to divide; it keeps the last count. */
      if (target.clientWidth === 0) return;

      const style = getComputedStyle(target);
      const cell = Number.parseFloat(style.getPropertyValue('--_cell-min')) || FALLBACK_CELL;
      const gap = Number.parseFloat(style.columnGap) || 0;

      setCapacity(trackerCapacity(target.clientWidth, cell, gap));
    }

    measure(element);

    if (typeof ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver(() => measure(element));

    observer.observe(element);

    return () => observer.disconnect();
  }, [row]);

  return Math.min(capacity, count) || count;
}
