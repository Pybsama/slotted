import { afterEach, describe, expect, it, vi } from 'vitest';

import { keepInView } from './keep-in-view';

describe('keepInView', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('scrolls the list down to a row below its frame, up to one above, and leaves a visible one', () => {
    const list = element(100, 300);
    /* jsdom computes no scroll padding; the list's stylesheet gives 4px. */
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      scrollPaddingBlockStart: '4px',
      scrollPaddingBlockEnd: '4px',
    } as CSSStyleDeclaration);
    let scrolled = 50;
    /* jsdom lays nothing out, so its scrollTop stays 0; this one keeps what is set. */
    Object.defineProperty(list, 'scrollTop', {
      get: () => scrolled,
      set: (value: number) => {
        scrolled = value;
      },
    });

    keepInView(list, element(320, 350));
    expect(list.scrollTop).toBe(104);

    keepInView(list, element(90, 120));
    expect(list.scrollTop).toBe(90);

    keepInView(list, element(150, 180));
    expect(list.scrollTop).toBe(90);
  });
});

function element(top: number, bottom: number): HTMLElement {
  const node = document.createElement('div');
  node.getBoundingClientRect = () => new DOMRect(0, top, 100, bottom - top);

  return node;
}
