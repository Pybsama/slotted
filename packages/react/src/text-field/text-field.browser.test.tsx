import { act, render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';

import { TextField } from './index';

/** The theme's motion tokens, which this package does not load. */
const MOTION = {
  '--slotted-control-transition-duration': '100ms',
  '--slotted-control-transition-easing': 'ease-out',
  '--slotted-duration-short': '150ms',
  '--slotted-easing-enter': 'ease-out',
  '--slotted-easing-exit': 'ease-in',
} as CSSProperties;

/**
 * The end padding of the frame went back to the text's as soon as the button took `hidden`, and the
 * button stayed drawn for the length of its exit: it slid 8.5 px toward the text and faded there.
 */
describe('a button that leaves the end of the field', () => {
  it.each([
    ['clear', 'ltr', { clearable: true }],
    ['clear', 'rtl', { clearable: true }],
    ['copy', 'ltr', { copyable: true }],
    ['copy', 'ltr', { clearable: true, copyable: true }],
  ] as const)('fades %s where it stands in %s, %o', async (part, dir, capabilities) => {
    const { container } = render(
      <div dir={dir} style={{ ...MOTION, inlineSize: 300 }}>
        <TextField aria-label="Name" defaultValue="a" {...capabilities} />
      </div>,
    );
    const field = container.querySelector<HTMLElement>('[data-ui="text-field"]')!;
    const button = field.querySelector<HTMLElement>(`[data-part="${part}"]`)!;
    const input = field.querySelector('input')!;
    const edge = () => {
      const box = button.getBoundingClientRect();
      return dir === 'ltr' ? box.left : box.right;
    };
    await settled(button);
    const before = edge();
    const fieldEnd = field.getBoundingClientRect()[dir === 'ltr' ? 'right' : 'left'];
    const gapWithButton = Math.abs(
      fieldEnd - button.getBoundingClientRect()[dir === 'ltr' ? 'right' : 'left'],
    );

    await userEvent.click(input);
    const frames = await framesWhile(
      () => getComputedStyle(button).display !== 'none',
      edge,
      () => userEvent.keyboard('{Backspace}'),
      () => button.hasAttribute('hidden'),
    );

    expect(frames.length).toBeGreaterThan(2);
    expect(Math.abs(frames[0]! - before)).toBeLessThanOrEqual(0.5);
    for (const left of frames) expect(Math.abs(left - before)).toBeLessThanOrEqual(2.5);

    /* The wide padding is the text's, the same at both ends of the field. */
    const { paddingInlineEnd, paddingInlineStart } = getComputedStyle(field);
    expect(paddingInlineEnd).toBe(paddingInlineStart);
    expect(parseFloat(paddingInlineEnd)).toBeGreaterThan(gapWithButton);
  });

  it('stands at its place from the first frame it enters', async () => {
    const { container } = render(
      <div style={{ ...MOTION, inlineSize: 300 }}>
        <TextField aria-label="Name" clearable />
      </div>,
    );
    const button = container.querySelector<HTMLElement>('[data-part="clear"]')!;
    const center = () => {
      const { left, width } = button.getBoundingClientRect();
      return left + width / 2;
    };

    await userEvent.click(container.querySelector('input')!);
    const frames = await framesWhile(
      () => button.getAnimations().length > 0,
      center,
      () => userEvent.keyboard('a'),
      () => !button.hidden,
    );

    for (const at of frames) expect(Math.abs(at - center())).toBeLessThanOrEqual(0.5);
  });
});

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/** Waits for the element's own transitions, the entry it plays when it is mounted. */
async function settled(element: Element) {
  await frame();
  await Promise.all(element.getAnimations().map((animation) => animation.finished));
}

/** Runs `change` and reads `value` on every frame from the one `started` holds in, while `going`. */
async function framesWhile<Value>(
  going: () => boolean,
  value: () => Value,
  change: () => Promise<void>,
  started: () => boolean,
): Promise<Value[]> {
  const frames: Value[] = [];
  const recorded = (async () => {
    while (!started()) await frame();
    for (let count = 0; going() && count < 120; count += 1) {
      frames.push(value());
      await frame();
    }
  })();

  await act(change);
  await recorded;

  return frames;
}
