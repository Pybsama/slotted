import type { MaskHandle, TextMask } from './text-mask';

/**
 * Draws the pattern beside an input: the typed characters take no paint and
 * hold their width, the slots left read as `_` and the separators as they
 * will be typed. The guide is laid over the input's own box, measured, so an
 * adornment before the input never shifts it; it follows the input's scroll
 * and shows while the input has focus or a value.
 */
export function createMaskGuide(
  input: HTMLInputElement,
  guide: HTMLElement,
  mask: TextMask,
): MaskHandle {
  const typed = input.ownerDocument.createElement('span');
  const rest = input.ownerDocument.createTextNode('');
  typed.setAttribute('data-typed', '');
  guide.replaceChildren(typed, rest);

  const paint = () => {
    const value = input.value;
    const pattern = mask.guide(value);
    typed.textContent = pattern.slice(0, value.length);
    rest.data = pattern.slice(value.length);
    guide.hidden = value === '' && input.ownerDocument.activeElement !== input;
    guide.style.translate = `${-input.scrollLeft}px 0`;
  };

  /* From the boxes rather than the offsets, which round to whole pixels. */
  const place = () => {
    const parent = input.offsetParent;
    if (!(parent instanceof HTMLElement)) return;

    const box = input.getBoundingClientRect();
    const frame = parent.getBoundingClientRect();
    guide.style.left = `${box.left - frame.left - parent.clientLeft}px`;
    guide.style.top = `${box.top - frame.top - parent.clientTop}px`;
    guide.style.width = `${box.width}px`;
    guide.style.height = `${box.height}px`;
  };

  const events = ['input', 'focus', 'blur', 'scroll', 'select'] as const;
  for (const name of events) input.addEventListener(name, paint);

  const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(place);
  resize?.observe(input);

  place();
  paint();

  return {
    destroy: () => {
      for (const name of events) input.removeEventListener(name, paint);
      resize?.disconnect();
    },
  };
}
