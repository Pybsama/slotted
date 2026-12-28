/**
 * Brings a row of a popup list into view without moving the page: the
 * nearest scrolling box between the row and the popup surface is scrolled, by
 * the least distance that shows the whole row, and nothing past it.
 * `scrollIntoView` scrolls every ancestor too, and on the first open it runs
 * before the popup is positioned — a control far down a page sent the page to
 * its top.
 *
 * The box's `scroll-padding` is kept clear, as `scrollIntoView` keeps it: a
 * group label stuck to the top of the list covers that much of it.
 *
 * In a bottom sheet the panel and its content are one scroll, and the layer
 * holds it (`revealInSheet`).
 */
export function revealWithin(option: HTMLElement, surface: HTMLElement): void {
  let box: HTMLElement = surface;
  for (
    let node = option.parentElement;
    node !== null && node !== surface;
    node = node.parentElement
  ) {
    if (scrolls(node)) {
      box = node;
      break;
    }
  }

  const sheet = box === surface ? surface.closest<HTMLElement>('[data-sheet="panel"]') : null;
  if (sheet !== null && !scrolls(surface)) {
    revealInSheet(option, sheet);
    return;
  }

  const row = option.getBoundingClientRect();
  const style = getComputedStyle(box);
  const edge = box.getBoundingClientRect().top + box.clientTop;
  /* `auto` reads as no padding. */
  const top = edge + (Number.parseFloat(style.scrollPaddingBlockStart) || 0);
  const bottom = edge + box.clientHeight - (Number.parseFloat(style.scrollPaddingBlockEnd) || 0);
  if (row.top < top) box.scrollTop -= top - row.top;
  else if (row.bottom > bottom) box.scrollTop += Math.min(row.bottom - bottom, row.top - top);
}

/**
 * How far a sheet's layer scrolls to show a row whole, clear of what sticks
 * over its content: down as a positive number, 0 when nothing hides it. The
 * stylesheet states what sticks as the row's `scroll-margin-block`. A row that
 * covers the room there is stays where it is, as `scrollIntoView` leaves it.
 */
export function sheetDistance(row: HTMLElement, layer: HTMLElement): number {
  const style = getComputedStyle(row);
  const edge = layer.getBoundingClientRect().top + layer.clientTop;
  const box = row.getBoundingClientRect();
  const above = box.top - edge - (Number.parseFloat(style.scrollMarginTop) || 0);
  const below =
    box.bottom - edge - layer.clientHeight + (Number.parseFloat(style.scrollMarginBottom) || 0);
  if (above < 0) return below > 0 ? 0 : above;

  return below > 0 ? Math.min(below, above) : 0;
}

/**
 * A sheet at rest below the top of the screen snaps back to its stop from any
 * place short of the top, so it goes there at least. One on its way, or out of
 * sight, is left alone.
 */
function revealInSheet(row: HTMLElement, layer: HTMLElement) {
  const panel = layer.querySelector<HTMLElement>(':scope > [data-sheet-panel]');
  if (panel === null || layer.hasAttribute('data-sheet-moving')) return;

  const room = panel.getBoundingClientRect().top - layer.getBoundingClientRect().top;
  if (room >= layer.clientHeight) return;

  const distance = sheetDistance(row, layer);
  if (distance > 0 || (distance < 0 && room < 0)) layer.scrollTop += Math.max(distance, room);
}

function scrolls(node: HTMLElement): boolean {
  const { overflowY } = getComputedStyle(node);

  return overflowY === 'auto' || overflowY === 'scroll';
}
