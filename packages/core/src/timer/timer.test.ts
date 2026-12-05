import { describe, expect, it } from 'vitest';

import {
  formatTimerDigital,
  formatTimerWords,
  pauseTimer,
  readTimer,
  resumeTimer,
  startTimer,
  timerEndsAt,
} from './timer';
import { timerText } from './timer-text';

const T0 = Date.UTC(2026, 11, 5, 9);
const IDLE = { elapsed: 0, since: null };

describe('readTimer', () => {
  it('counts down to a deadline, waking on the next second', () => {
    const reading = readTimer({ deadline: T0 + 90_500, span: IDLE, now: T0, format: 'digital' });

    expect(reading).toMatchObject({ shown: 90_500, direction: 'down', overdue: false });
    expect(reading.nextChange).toBe(T0 + 500);
    expect(formatTimerDigital(reading.shown, reading.direction)).toBe('01:31');
  });

  it('counts how late a deadline is, in danger, once it passes', () => {
    const reading = readTimer({ deadline: T0, span: IDLE, now: T0 + 725_300, format: 'digital' });

    expect(reading).toMatchObject({
      overdue: true,
      complete: true,
      tone: 'danger',
      direction: 'up',
    });
    expect(formatTimerDigital(reading.shown, reading.direction)).toBe('12:05');
    expect(reading.nextChange).toBe(T0 + 726_000);
  });

  it('reads the first second past a deadline as its end', () => {
    const reading = readTimer({ deadline: T0, span: IDLE, now: T0 + 400, format: 'digital' });

    expect(reading).toMatchObject({ shown: 0, overdue: false, complete: true, tone: 'danger' });
    expect(reading.nextChange).toBe(T0 + 1_000);
  });

  it('takes the warning and danger tones at the thresholds of what is left', () => {
    const at = (left: number) =>
      readTimer({
        deadline: T0 + left,
        span: IDLE,
        now: T0,
        warnAt: 300_000,
        dangerAt: 60_000,
        format: 'digital',
      }).tone;

    expect([at(300_001), at(300_000), at(60_000)]).toEqual(['neutral', 'warning', 'danger']);
  });

  it('gives the share left when the start of a deadline is known', () => {
    const reading = readTimer({
      deadline: T0 + 30_000,
      from: T0 - 30_000,
      span: IDLE,
      now: T0,
      format: 'digital',
    });

    expect(reading.fraction).toBe(0.5);
  });

  it('counts down a duration only while it runs, and completes at zero', () => {
    const running = startTimer(T0);
    const paused = pauseTimer(running, T0 + 20_000);

    expect(
      readTimer({ duration: 60_000, span: running, now: T0 + 20_000, format: 'digital' }).shown,
    ).toBe(40_000);
    expect(
      readTimer({ duration: 60_000, span: paused, now: T0 + 50_000, format: 'digital' }),
    ).toMatchObject({
      shown: 40_000,
      nextChange: null,
    });
    expect(
      readTimer({
        duration: 60_000,
        span: resumeTimer(paused, T0 + 50_000),
        now: T0 + 90_000,
        format: 'digital',
      }),
    ).toMatchObject({ shown: 0, complete: true, nextChange: null });
    expect(timerEndsAt({ duration: 60_000, span: resumeTimer(paused, T0 + 50_000), now: T0 })).toBe(
      T0 + 90_000,
    );
  });

  it('counts up without a deadline or a duration, warning past a threshold', () => {
    const reading = readTimer({
      span: startTimer(T0),
      now: T0 + 301_200,
      warnAt: 300_000,
      format: 'digital',
    });

    expect(reading).toMatchObject({ shown: 301_200, direction: 'up', tone: 'warning' });
    expect(reading.nextChange).toBe(T0 + 302_000);
  });

  it('wakes once a minute for words at an hour or more', () => {
    const reading = readTimer({
      deadline: T0 + 2 * 3_600_000 + 30_000,
      span: IDLE,
      now: T0,
      format: 'words',
    });

    expect(reading.nextChange).toBe(T0 + 30_000);
  });
});

describe('formatTimer', () => {
  it('writes hours, then minutes and seconds, in digits', () => {
    expect(formatTimerDigital(3_909_000, 'up')).toBe('1:05:09');
    expect(formatTimerDigital(90_000_000, 'up')).toBe('25:00:00');
    expect(formatTimerDigital(0, 'down')).toBe('00:00');
    expect(formatTimerDigital(1, 'down')).toBe('00:01');
  });

  it('writes words with seconds only below an hour', () => {
    expect(formatTimerWords(3_909_000, 'up', 'en-US')).toBe('1 hr 5 min');
    expect(formatTimerWords(252_000, 'down', 'en-US')).toBe('4 min 12 sec');
  });
});

describe('timerText', () => {
  const t = (key: string, params: Record<string, string> = {}) =>
    key === 'ended' ? 'END' : `${key}(${params['duration']})`;

  it('puts a minus before late digits, and states the words of each moment', () => {
    const late = readTimer({ deadline: T0, span: IDLE, now: T0 + 65_000, format: 'digital' });
    const left = readTimer({ deadline: T0 + 65_000, span: IDLE, now: T0, format: 'words' });
    const ended = readTimer({ deadline: T0, span: IDLE, now: T0, format: 'words' });

    expect(timerText(late, 'digital', 'en-US', t as never)).toBe('\u221201:05');
    expect(timerText(left, 'words', 'en-US', t as never)).toBe('left(1 min 5 sec)');
    expect(timerText(ended, 'words', 'en-US', t as never)).toBe('END');
  });
});
