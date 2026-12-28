import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';

import { Popover } from './popover';
import {
  PopoverContent,
  PopoverHeader,
  PopoverLayer,
  PopoverTitle,
  PopoverTrigger,
} from './popover-parts';

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/* An empty `auto` track keeps its gutter: the close column left one gap at the end. */
describe('a popover header without its close', () => {
  it('gives its title the header’s full content width', async () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverLayer>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>
                A title long enough to fill the header of the popover from one edge to the other
              </PopoverTitle>
            </PopoverHeader>
          </PopoverContent>
        </PopoverLayer>
      </Popover>,
    );
    for (let index = 0; index < 5; index += 1) await frame();
    const header = document.querySelector(
      '[data-ui="popover"] [data-part="header"]',
    ) as HTMLElement;
    const title = header.querySelector('[data-part="title"]') as HTMLElement;
    const contentRight =
      header.getBoundingClientRect().right - parseFloat(getComputedStyle(header).paddingRight);

    expect(title.getBoundingClientRect().right).toBeCloseTo(contentRight, 0);
  });
});

/* The offset along the alignment is inward from the edge the layer is aligned to. A fixed
   direction pushed the panel the wrong way when it turned to the anchor's other edge. */
describe('a popover that turns to the other edge of its anchor', () => {
  describe.each(['ltr', 'rtl'] as const)('in %s', (dir) => {
    it.each([
      ['start', 'start', 'start', 0],
      ['start', 'end', 'end', 0],
      ['end', 'end', 'end', 0],
      ['end', 'start', 'start', 0],
      ['start', 'start', 'start', 10],
      ['start', 'end', 'end', 10],
      ['end', 'end', 'end', 10],
      ['end', 'start', 'start', 10],
    ] as const)(
      'aligned to %s with the anchor at the %s, meets the %s edge, offset %i',
      async (align, place, resolved, alignOffset) => {
        const { layer, panel, trigger } = await openAt({ align, alignOffset, dir, place });
        const right = (resolved === 'end') === (dir === 'ltr');
        const inward = right ? trigger.right - panel.right : panel.left - trigger.left;

        expect(layer.dataset['align']).toBe(resolved);
        expect(Math.abs(inward - alignOffset)).toBeLessThanOrEqual(0.5);
      },
    );
  });
});

/** Opens a panel of 240 pixels on a trigger of 80, 20 pixels from one inline edge of the page. */
async function openAt({
  align,
  alignOffset,
  dir,
  place,
}: {
  align: 'start' | 'end';
  alignOffset: number;
  dir: 'ltr' | 'rtl';
  place: 'start' | 'end';
}) {
  await page.viewport(900, 600);
  const inset: CSSProperties =
    place === 'start' ? { insetInlineStart: 20 } : { insetInlineEnd: 20 };
  render(
    <div dir={dir}>
      <div style={{ insetBlockStart: 40, position: 'absolute', ...inset }}>
        <Popover align={align} alignOffset={alignOffset} defaultOpen side="bottom">
          <PopoverTrigger style={{ inlineSize: 80 }}>Open</PopoverTrigger>
          <PopoverLayer>
            <PopoverContent style={{ inlineSize: 240 }}>Filters</PopoverContent>
          </PopoverLayer>
        </Popover>
      </div>
    </div>,
  );
  await expect.poll(() => document.querySelector('[data-positioned]')).not.toBeNull();
  for (let index = 0; index < 3; index += 1) await frame();
  const layer = document.querySelector<HTMLElement>('[data-positioned]')!;
  await Promise.all(layer.getAnimations({ subtree: true }).map((animation) => animation.finished));

  return {
    layer,
    panel: document.querySelector('[role="dialog"]')!.getBoundingClientRect(),
    trigger: document.querySelector('[aria-haspopup="dialog"]')!.getBoundingClientRect(),
  };
}
