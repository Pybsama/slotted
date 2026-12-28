import { act, render } from '@testing-library/react';
import { useState } from 'react';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Drawer } from './drawer';
import { DrawerBody, DrawerFooter, DrawerHeader, DrawerPanel, DrawerTitle } from './drawer-parts';
import type { DrawerProps } from './drawer.types';

/**
 * Content read past the top of the screen folds the spacer above the panel away. Content that
 * shrank until it fitted left nothing to scroll with the spacer folded: the panel jumped to the
 * top of the screen, and the page showed under it until the next touch.
 */
describe('a content sheet read past the screen whose content shrinks', () => {
  beforeEach(async () => {
    await page.viewport(390, 844);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it.each([150, 560])('stands on the foot of the screen with a body of %i pixels', async (body) => {
    const resize = open();
    await readOn();

    await resize(body);

    expect(layer().hasAttribute('data-sheet-anchored')).toBe(false);
    expect(layer().hasAttribute('data-sheet-content')).toBe(false);
    expect(Math.abs(gap())).toBeLessThanOrEqual(1);
    expect(Math.abs(844 - panel().offsetHeight - top())).toBeLessThanOrEqual(1);
  });

  it('keeps its place in content that is still taller than the screen', async () => {
    const resize = open();
    await readOn();

    await resize(900);

    expect(layer().hasAttribute('data-sheet-anchored')).toBe(true);
    expect(Math.abs(gap())).toBeLessThanOrEqual(1);
  });

  it('stands on the foot of the screen when the content shrinks during a fling', async () => {
    const onOpenChange = vi.fn();
    const resize = open({ onOpenChange });
    await readOn();
    const read = layer().scrollTop;

    /* Down and let go at speed: the fling runs toward the top of the content, and the close. */
    await swipe(300, 3);
    await frames(1);
    const flung = layer().scrollTop;
    const drawn = watchGap();
    await resize(150);
    const apart = drawn().filter((pixels) => Math.abs(pixels) > 1);

    expect(flung).toBeLessThan(read);
    expect(onOpenChange).not.toHaveBeenCalled();
    /* The frame the content shrinks in, and the one that follows it. */
    expect(apart.length).toBeLessThanOrEqual(2);
    expect(layer().hasAttribute('data-sheet-anchored')).toBe(false);
    expect(Math.abs(gap())).toBeLessThanOrEqual(1);
  });

  it('stays on the stop the reader pulled it to', async () => {
    const resize = open({ snapPoints: [0.5, 1] });
    await readOn();

    await resize(150);

    expect(layer().hasAttribute('data-sheet-anchored')).toBe(false);
    expect(top()).toBeLessThanOrEqual(1);
    expect(Math.abs(gap())).toBeLessThanOrEqual(1);
  });
});

const layer = () => document.querySelector<HTMLElement>('[data-ui="drawer"]')!;
const panel = () => layer().querySelector<HTMLElement>('[data-part="panel"]')!;
const top = () => panel().getBoundingClientRect().top;

/** How far the panel's foot is above the foot of the layer. */
const gap = () => layer().getBoundingClientRect().bottom - panel().getBoundingClientRect().bottom;

/** Reads the gap in every frame until the function it returns is called for them. */
function watchGap() {
  const gaps: number[] = [];
  let id = 0;
  const read = () => {
    gaps.push(gap());
    id = requestAnimationFrame(read);
  };
  id = requestAnimationFrame(read);

  return () => {
    cancelAnimationFrame(id);

    return gaps;
  };
}

/** Opens a sheet of 1400 pixels of content; the function it returns resizes the body, and waits. */
function open(props: Partial<DrawerProps> = {}) {
  let write: (height: number) => void = () => undefined;

  function Sheet() {
    const [height, setHeight] = useState(1400);
    write = setHeight;

    return (
      <Drawer defaultOpen side="bottom" size="content" {...props}>
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <div style={{ blockSize: height }} />
          </DrawerBody>
          <DrawerFooter>Apply</DrawerFooter>
        </DrawerPanel>
      </Drawer>
    );
  }
  render(<Sheet />);

  return async (height: number) => {
    act(() => write(height));
    await rested();
  };
}

/** Drags the content up until the sheet reads it with its spacer folded. */
async function readOn() {
  await vi.waitFor(() => expect(layer().hasAttribute('data-sheet-ready')).toBe(true));
  await rested();
  for (let drags = 0; drags < 6; drags += 1) {
    await swipe(-300, 12, 8);
    await rested();
    if (layer().hasAttribute('data-sheet-anchored') && layer().scrollTop > 400) return;
  }

  throw new Error('The drags did not reach the content past the screen.');
}

/** A finger moved by `by` in `steps` frames, held still for `hold` of them before it lifts. */
async function swipe(by: number, steps: number, hold = 0) {
  const from = by < 0 ? 600 : 300;
  await touch('touchStart', from);
  for (let step = 1; step <= steps; step += 1) {
    await touch('touchMove', from + (by * step) / steps);
    await frames(1);
  }

  await frames(hold);
  await touch('touchEnd', from + by);
}

async function touch(type: 'touchStart' | 'touchMove' | 'touchEnd', y: number) {
  const frame = window.frameElement?.getBoundingClientRect();
  const point = { x: (frame?.left ?? 0) + 195, y: (frame?.top ?? 0) + y };
  await cdp().send('Input.dispatchTouchEvent', {
    type,
    touchPoints: type === 'touchEnd' ? [] : [point],
  });
}

/** No scroll for ten frames, and no travel in flight. */
async function rested() {
  let still = 0;
  let last = NaN;
  for (let index = 0; index < 180 && still < 10; index += 1) {
    await frames(1);
    const at = layer().scrollTop;
    still = at === last && !layer().hasAttribute('data-sheet-moving') ? still + 1 : 0;
    last = at;
  }
}

async function frames(count: number) {
  for (let index = 0; index < count; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}
