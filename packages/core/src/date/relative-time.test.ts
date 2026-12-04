import { describe, expect, it } from 'vitest';

import { formatRelativeTime, instantOf } from './index';

const NOW = Date.UTC(2026, 2, 12, 15, 0, 0);
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function at(offset: number, extra: Partial<Parameters<typeof formatRelativeTime>[0]> = {}) {
  return formatRelativeTime({
    value: NOW + offset,
    now: NOW,
    locale: 'en-US',
    timeZone: 'UTC',
    ...extra,
  })!;
}

describe('formatRelativeTime', () => {
  it('writes a recent instant in the largest unit that fits, truncated', () => {
    expect(at(-5 * SECOND).text).toBe('5 seconds ago');
    expect(at(-90 * SECOND).text).toBe('1 minute ago');
    expect(at(-59 * MINUTE).text).toBe('59 minutes ago');
    expect(at(-3 * HOUR).text).toBe('3 hours ago');
    expect(at(-2 * DAY).text).toBe('2 days ago');
  });

  it('writes the future in the same units', () => {
    expect(at(2 * HOUR + 10 * MINUTE).text).toBe('in 2 hours');
    expect(at(3 * DAY).text).toBe('in 3 days');
  });

  it('says now and yesterday where the locale has a word for them', () => {
    expect(at(0).text).toBe('now');
    expect(at(-DAY - HOUR).text).toBe('yesterday');
    expect(at(-DAY - HOUR, { numeric: 'always' }).text).toBe('1 day ago');
  });

  it('takes the style and the locale', () => {
    expect(at(-3 * HOUR, { style: 'short' }).text).toBe('3 hr. ago');
    // language: pt-BR
    expect(at(-3 * HOUR, { locale: 'pt-BR' }).text).toBe('há 3 horas');
    // language: en-US
  });

  /** Past the threshold a date reads better than "5 weeks ago". */
  it('writes the date itself past the threshold, with the year only outside this one', () => {
    expect(at(-10 * DAY)).toMatchObject({ text: 'Mar 2', absolute: true });
    expect(at(-400 * DAY).text).toBe('Feb 5, 2025');
    expect(at(-10 * DAY, { absoluteAfter: null }).text).toBe('last week');
    expect(at(-60 * DAY, { absoluteAfter: null }).text).toBe('2 months ago');
  });

  it('gives the full date for the tooltip and the ear, and the instant for the time element', () => {
    const display = at(-3 * HOUR);

    expect(display.full).toBe('Thursday, March 12, 2026 at 12:00 PM UTC');
    expect(display.iso).toBe('2026-03-12T12:00:00.000Z');
  });

  /** The text is true until the instant the core names, and that is when the binding wakes. */
  it('names the instant the text next changes', () => {
    expect(at(-5 * SECOND).nextChange).toBe(NOW + SECOND);
    expect(at(-90 * SECOND).nextChange).toBe(NOW + 30 * SECOND);
    expect(at(2 * HOUR + 10 * MINUTE).nextChange).toBe(NOW + 10 * MINUTE + 1);
    expect(at(-10 * DAY).nextChange).toBeNull();
    expect(at(10 * DAY).nextChange).toBe(NOW + 3 * DAY + 1);
  });

  it('writes the date itself when no clock is stated', () => {
    expect(
      formatRelativeTime({ value: NOW - 5 * MINUTE, locale: 'en-US', timeZone: 'UTC' }),
    ).toMatchObject({ text: 'Mar 12', absolute: true, nextChange: null });
  });

  it('refuses an instant that is not one', () => {
    expect(formatRelativeTime({ value: 'yesterday', now: NOW })).toBeNull();
  });
});

describe('instantOf', () => {
  it('reads a Date, a number of milliseconds and an ISO 8601 text', () => {
    expect(instantOf(new Date(NOW))).toBe(NOW);
    expect(instantOf(NOW)).toBe(NOW);
    expect(instantOf('2026-03-12T15:00:00Z')).toBe(NOW);
    expect(instantOf('not a date')).toBeNull();
  });
});
