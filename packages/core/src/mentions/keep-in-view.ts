/**
 * Scrolls `list` alone, never the page, so that `row` shows whole inside it,
 * past the list's scroll padding. `scrollIntoView` would also scroll every
 * ancestor, and the page jumps when the list opens before it is placed.
 */
export function keepInView(list: HTMLElement, row: HTMLElement): void {
  const style = getComputedStyle(list);
  const padStart = parseFloat(style.scrollPaddingBlockStart || style.scrollPaddingTop) || 0;
  const padEnd = parseFloat(style.scrollPaddingBlockEnd || style.scrollPaddingBottom) || 0;
  const frame = list.getBoundingClientRect();
  const box = row.getBoundingClientRect();

  if (box.top < frame.top + padStart) {
    list.scrollTop -= frame.top + padStart - box.top;
  } else if (box.bottom > frame.bottom - padEnd) {
    list.scrollTop += box.bottom - (frame.bottom - padEnd);
  }
}
