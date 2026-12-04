import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { RollingNumber } from './rolling-number';

const DURATION = { '--slotted-duration-long': '400ms' } as React.CSSProperties;
const strip = (container: HTMLElement, key: string) =>
  container.querySelector<HTMLElement>(`[data-key="${key}"] [data-part="strip"]`)!;

describe('RollingNumber in the browser', () => {
  it('rolls only the columns whose digit changed', () => {
    const { container, rerender } = render(
      <div style={DURATION}>
        <RollingNumber value={120} />
      </div>,
    );

    rerender(
      <div style={DURATION}>
        <RollingNumber value={125} />
      </div>,
    );

    expect(strip(container, 'i0').getAnimations()).toHaveLength(1);
    expect(strip(container, 'i1').getAnimations()).toHaveLength(0);
    expect(strip(container, 'i2').getAnimations()).toHaveLength(0);
  });

  it('rolls a new place up from 0', () => {
    const { container, rerender } = render(
      <div style={DURATION}>
        <RollingNumber value={9} />
      </div>,
    );

    rerender(
      <div style={DURATION}>
        <RollingNumber value={10} />
      </div>,
    );

    const [animation] = strip(container, 'i1').getAnimations() as CSSAnimation[];
    const frames = (animation!.effect as KeyframeEffect).getKeyframes();

    expect(frames.map((frame) => frame['transform'])).toEqual([
      'translateY(0%)',
      'translateY(-5%)',
    ]);
    /* The ones roll up through 9 to 0, not back down. */
    const ones = (
      strip(container, 'i0').getAnimations()[0]!.effect as KeyframeEffect
    ).getKeyframes();

    expect(ones.map((frame) => frame['transform'])).toEqual([
      'translateY(-45%)',
      'translateY(-50%)',
    ]);
  });

  it('replaces the digits in one step when the theme resolves no duration', () => {
    const { container, rerender } = render(
      <div style={{ '--slotted-duration-long': '0ms' } as React.CSSProperties}>
        <RollingNumber value={1} />
      </div>,
    );

    rerender(
      <div style={{ '--slotted-duration-long': '0ms' } as React.CSSProperties}>
        <RollingNumber value={2} />
      </div>,
    );

    expect(strip(container, 'i0').getAnimations()).toHaveLength(0);
  });

  it('starts a change during a roll from where the strip stands', async () => {
    const { container, rerender } = render(
      <div style={DURATION}>
        <RollingNumber value={1} />
      </div>,
    );

    rerender(
      <div style={DURATION}>
        <RollingNumber value={5} />
      </div>,
    );

    const first = strip(container, 'i0').getAnimations()[0]!;

    first.currentTime = 200;
    await new Promise((resolve) => requestAnimationFrame(resolve));

    rerender(
      <div style={DURATION}>
        <RollingNumber value={6} />
      </div>,
    );

    const frames = (
      strip(container, 'i0').getAnimations()[0]!.effect as KeyframeEffect
    ).getKeyframes();
    const start = Number(/-([\d.]+)%/.exec(String(frames[0]!['transform']))![1]);

    expect(first.playState).toBe('idle');
    expect(start).toBeGreaterThan(5);
    expect(start).toBeLessThan(25);
  });
});
