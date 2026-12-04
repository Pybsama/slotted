import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { wakeAt } from './index';

function setHidden(hidden: boolean) {
  Object.defineProperty(document, 'hidden', { configurable: true, value: hidden });
  document.dispatchEvent(new Event('visibilitychange'));
}

describe('wakeAt', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
  });

  afterEach(() => {
    setHidden(false);
    vi.useRealTimers();
  });

  it('calls back once, at the instant asked for', () => {
    const callback = vi.fn();

    wakeAt(1000, callback);
    vi.advanceTimersByTime(999);

    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);

    expect(callback).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(5000);

    expect(callback).toHaveBeenCalledTimes(1);
  });

  /** One timeout serves every instance: the page holds one, whatever the count. */
  it('keeps one timer for any number of waiting callbacks', () => {
    for (let index = 1; index <= 50; index += 1) wakeAt(index * 1000, () => {});

    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(50_000);

    expect(vi.getTimerCount()).toBe(0);
  });

  it('wakes callbacks in the order of their instants', () => {
    const order: string[] = [];

    wakeAt(3000, () => order.push('late'));
    wakeAt(1000, () => order.push('early'));
    vi.advanceTimersByTime(3000);

    expect(order).toEqual(['early', 'late']);
  });

  it('forgets a callback that was cancelled', () => {
    const callback = vi.fn();
    const cancel = wakeAt(1000, callback);

    cancel();
    vi.advanceTimersByTime(2000);

    expect(callback).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  /** A hidden tab spends no timer; on its return every instant passed is answered at once. */
  it('sleeps while the page is hidden and catches up when it returns', () => {
    const callback = vi.fn();

    wakeAt(1000, callback);
    setHidden(true);

    expect(vi.getTimerCount()).toBe(0);

    vi.setSystemTime(60_000);
    setHidden(false);

    expect(callback).toHaveBeenCalledTimes(1);
  });

  /** setTimeout overflows past 2^31 − 1 ms and would fire at once. */
  it('waits for an instant further away than a timeout can hold', () => {
    const callback = vi.fn();
    const far = 40 * 24 * 3600 * 1000;

    wakeAt(far, callback);
    vi.advanceTimersByTime(far - 1);

    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);

    expect(callback).toHaveBeenCalledTimes(1);
  });
});
