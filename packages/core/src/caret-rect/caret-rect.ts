/**
 * Every property that decides where a textarea's text wraps and how tall its
 * lines are. A copy of the box with these values breaks lines where the
 * textarea does, which is how both the caret and a layer drawn over the text
 * are placed.
 */
export const TEXT_BOX_PROPERTIES = [
  'box-sizing',
  'direction',
  'writing-mode',
  'border-block-start-width',
  'border-block-end-width',
  'border-inline-start-width',
  'border-inline-end-width',
  'border-style',
  'padding-block-start',
  'padding-block-end',
  'padding-inline-start',
  'padding-inline-end',
  'font-family',
  'font-size',
  'font-size-adjust',
  'font-stretch',
  'font-style',
  'font-variant',
  'font-weight',
  'font-feature-settings',
  'font-variation-settings',
  'font-kerning',
  'line-height',
  'letter-spacing',
  'word-spacing',
  'tab-size',
  'text-align',
  'text-indent',
  'text-transform',
  'text-rendering',
  'white-space',
  'word-break',
  'overflow-wrap',
  'hyphens',
] as const;

/** Copies the text box of `source` onto `target`, so the two wrap alike. */
export function copyTextBox(source: HTMLTextAreaElement, target: HTMLElement): void {
  const style = getComputedStyle(source);

  for (const property of TEXT_BOX_PROPERTIES) {
    target.style.setProperty(property, style.getPropertyValue(property));
  }

  target.style.setProperty('border-color', 'transparent');
  /* A textarea wraps by default whatever `white-space` says; the copy must too. */
  if (style.whiteSpace === 'normal' || style.whiteSpace === '') {
    target.style.setProperty('white-space', 'pre-wrap');
  }
}

/**
 * The rectangle of the caret at `index` in the viewport: as wide as nothing
 * and as tall as its line. A hidden copy of the textarea holds the text
 * before the caret and a marker after it; the marker's place, moved by the
 * textarea's position and scroll, is the caret's.
 */
export function caretRect(textarea: HTMLTextAreaElement, index = textarea.selectionEnd): DOMRect {
  const document = textarea.ownerDocument;
  const mirror = document.createElement('div');
  const marker = document.createElement('span');

  copyTextBox(textarea, mirror);
  Object.assign(mirror.style, {
    boxSizing: 'border-box',
    position: 'absolute',
    insetBlockStart: '0',
    insetInlineStart: '-9999px',
    visibility: 'hidden',
    overflow: 'hidden',
    width: `${textarea.offsetWidth}px`,
    height: 'auto',
  });
  reserveScrollbar(textarea, mirror);

  mirror.textContent = textarea.value.slice(0, index);
  marker.textContent = textarea.value.slice(index) || '.';
  mirror.append(marker);
  document.body.append(mirror);

  try {
    const box = textarea.getBoundingClientRect();
    const lineHeight = marker.getClientRects()[0]?.height ?? marker.offsetHeight;
    const x = box.left + marker.offsetLeft - textarea.scrollLeft;
    const y = box.top + marker.offsetTop - textarea.scrollTop;

    return new DOMRect(x, y, 0, lineHeight);
  } finally {
    mirror.remove();
  }
}

/** A scrollbar takes width from the lines; the copy reserves the same at its end. */
export function reserveScrollbar(textarea: HTMLTextAreaElement, copy: HTMLElement): void {
  const style = getComputedStyle(textarea);
  const borders = parseFloat(style.borderInlineStartWidth) + parseFloat(style.borderInlineEndWidth);
  const scrollbar = Math.max(0, textarea.offsetWidth - textarea.clientWidth - borders);

  copy.style.paddingInlineEnd = `${parseFloat(style.paddingInlineEnd) + scrollbar}px`;
}
