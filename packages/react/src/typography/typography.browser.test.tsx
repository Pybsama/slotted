import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';

import { Button } from '../button';
import { Inline } from '../inline';
import { inkSpan, paint } from '../test/ink';
import { Heading, Text } from './index';

describe('the box of a text', () => {
  it('is trimmed on the root when asked, and left whole by default', () => {
    const { container } = render(
      <>
        <Text data-testid="both" textBox="both">
          Both
        </Text>
        <Text data-testid="start" textBox={{ trim: 'start', edge: 'cap' }}>
          Start
        </Text>
        <Heading
          data-testid="heading"
          textBox={{ trim: 'end', edge: { over: 'cap', under: 'alphabetic' } }}
        >
          Heading
        </Heading>
        <Text data-testid="none">None</Text>
      </>,
    );
    const style = (id: string) =>
      getComputedStyle(container.querySelector(`[data-testid="${id}"]`)!);

    expect(style('both').textBoxTrim).toBe('trim-both');
    expect(style('both').textBoxEdge).toBe('cap alphabetic');
    expect(style('start').textBoxTrim).toBe('trim-start');
    expect(style('start').textBoxEdge).toBe('cap text');
    expect(style('heading').textBoxTrim).toBe('trim-end');
    expect(style('none').textBoxTrim).toBe('none');
  });

  it('reads the theme’s edge, as a button’s label does', () => {
    const { container } = render(
      <div style={{ '--slotted-text-box-edge': 'text alphabetic' } as CSSProperties}>
        <Text data-testid="text" textBox="both">
          Text
        </Text>
        <Button>Label</Button>
      </div>,
    );

    expect(getComputedStyle(container.querySelector('[data-testid="text"]')!).textBoxEdge).toBe(
      'text alphabetic',
    );
    expect(getComputedStyle(container.querySelector('[data-part="label"]')!).textBoxEdge).toBe(
      'text alphabetic',
    );
  });

  it('lines two sizes up on one top edge, each box as tall as its cap height', () => {
    const { container } = render(
      <Inline align="start" gap={2}>
        <Text data-testid="large" size="2xl" textBox="both" weight="semibold">
          1,240.00
        </Text>
        <Text data-testid="small" size="xs" textBox="both" tone="muted">
          per month
        </Text>
      </Inline>,
    );
    const box = (id: string) => container.querySelector(`[data-testid="${id}"]`)!;
    const large = box('large').getBoundingClientRect();
    const small = box('small').getBoundingClientRect();
    const cap = (element: Element) => parseFloat(getComputedStyle(element).fontSize) * 0.75;

    expect(Math.abs(large.top - small.top)).toBeLessThan(1);
    expect(Math.abs(large.height - cap(box('large')))).toBeLessThan(1.5);
    expect(Math.abs(small.height - cap(box('small')))).toBeLessThan(1.5);
  });
});

/**
 * One line was a line clamp of one, and the trim does not hold on that kind of box: a line that
 * fitted lost it, and a line that was cut lost the tails of its letters with it.
 */
describe('a text cut to one line', () => {
  const TRIMS = ['both', 'start', 'end'] as const;
  const SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const;
  const FITS = 'Paging Ångström';
  const CUT = 'Paging Ångström and a line that has to be cut before it ends';

  const heights = (container: Element) =>
    [...container.querySelectorAll('[data-ui="typography"]')].map(
      (element) => element.getBoundingClientRect().height,
    ) as [number, number, number];

  it.each(SIZES.flatMap((size) => TRIMS.map((textBox) => ({ size, textBox }))))(
    'is as tall as the whole line, $size $textBox',
    ({ size, textBox }) => {
      const { container } = render(
        <div style={{ inlineSize: 160 }}>
          <Text size={size} style={{ display: 'block', whiteSpace: 'nowrap' }} textBox={textBox}>
            {FITS}
          </Text>
          <Text size={size} textBox={textBox} truncate>
            {FITS}
          </Text>
          <Text size={size} textBox={textBox} truncate>
            {CUT}
          </Text>
        </div>,
      );
      const [whole, fits, cut] = heights(container);

      expect(Math.abs(fits - whole)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(cut - whole)).toBeLessThanOrEqual(0.5);
    },
  );

  it.each(TRIMS)('is as tall as the whole line of a heading, %s', (textBox) => {
    const { container } = render(
      <div style={{ inlineSize: 160 }}>
        <Heading style={{ whiteSpace: 'nowrap' }} textBox={textBox}>
          {FITS}
        </Heading>
        <Heading textBox={textBox} truncate>
          {FITS}
        </Heading>
        <Heading textBox={textBox} truncate={1}>
          {CUT}
        </Heading>
      </div>,
    );
    const [whole, fits, cut] = heights(container);

    expect(Math.abs(fits - whole)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(cut - whole)).toBeLessThanOrEqual(0.5);
  });

  it('paints the letters whole, past the trimmed edges, and ends in an ellipsis', async () => {
    const { container } = render(
      <div style={{ background: '#fff', color: '#000', inlineSize: 220, padding: 24 }}>
        <Text style={{ fontSize: 32, lineHeight: 1.5 }} textBox="both" truncate wrap="balance">
          {CUT}
        </Text>
      </div>,
    );
    const text = container.querySelector<HTMLElement>('[data-ui="typography"]')!;
    const box = text.getBoundingClientRect();
    const around = new DOMRect(box.left, box.top - 14, box.width, box.height + 28);
    const ink = inkSpan(await paint(), around);
    const { overflowX, overflowY, textOverflow } = getComputedStyle(text);

    expect({ overflowX, overflowY, textOverflow }).toEqual({
      overflowX: 'clip',
      overflowY: 'visible',
      textOverflow: 'ellipsis',
    });
    expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
    expect(ink.top).toBeLessThan(box.top - 4);
    expect(ink.bottom).toBeGreaterThan(box.bottom + 4);
  });
});

/**
 * The trim of a clamped box differs by engine and by whether the text is cut, so one row in a list
 * was taller than the next. A clamp of two lines or more keeps the whole line box everywhere.
 */
describe('a text cut to two lines', () => {
  it.each(['one line', 'exactly\ntwo lines', 'this one\nhas three\nlines'])(
    'keeps its line boxes, %j',
    (content) => {
      const { container } = render(
        <div style={{ inlineSize: 320, lineHeight: '24px', whiteSpace: 'pre-line' }}>
          <Text style={{ fontSize: 16, lineHeight: '24px' }} textBox="both" truncate={2}>
            {content}
          </Text>
        </div>,
      );
      const lines = Math.min(2, content.split('\n').length);

      expect(
        container.querySelector('[data-ui="typography"]')!.getBoundingClientRect().height,
      ).toBeCloseTo(lines * 24, 0);
    },
  );
});
