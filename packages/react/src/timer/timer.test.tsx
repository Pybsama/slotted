import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { act, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SlottedProvider } from '../i18n';
import { Timer } from './timer';
import { TimerDefaultsProvider } from './timer-defaults';
import { TimerRing } from './timer-ring';

const T0 = Date.UTC(2026, 11, 5, 9);

const timer = () => screen.getByRole('timer');
const value = () => timer().querySelector('[data-part="value"]')!.textContent;
/** Time passes in steps, so each wake schedules the next one before the clock moves on. */
function pass(ms: number) {
  for (let step = 0; step < ms; step += 100) {
    act(() => vi.advanceTimersByTime(Math.min(100, ms - step)));
  }
}

describe('Timer', () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: T0 });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts down to a deadline, second by second, under its name', () => {
    render(<Timer deadline={T0 + 90_000} label="Reply due" />);

    expect(timer().getAttribute('aria-label')).toBe('Reply due');
    expect(value()).toBe('01:30');

    pass(1_000);

    expect(value()).toBe('01:29');
  });

  it("states no time for a deadline on the server, where the clock is not the reader's", () => {
    const html = renderToString(<Timer deadline={T0 - 725_000} label="Pickup" />);

    expect(html).not.toContain('data-overdue');
    expect(html).not.toContain('data-tone');
    expect(html).toMatch(/<span data-part="value" data-part-value=""><\/span>/);
  });

  it('counts how late a deadline is once it passes, in danger', () => {
    render(<Timer deadline={T0 - 725_000} />);

    expect(value()).toBe('−12:05');
    expect(timer().hasAttribute('data-overdue')).toBe(true);
    expect(timer().getAttribute('data-tone')).toBe('danger');
  });

  it('ends a countdown once, stopping it with the reason timeout', () => {
    const onComplete = vi.fn();
    const onRunningChange = vi.fn();

    render(<Timer duration={3_000} onComplete={onComplete} onRunningChange={onRunningChange} />);
    pass(3_000);

    expect(value()).toBe('00:00');
    expect(timer().hasAttribute('data-complete')).toBe(true);
    expect(timer().hasAttribute('data-paused')).toBe(false);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onRunningChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'timeout' }),
    );

    pass(5_000);

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('holds still while the application stops it, and resumes where it was', () => {
    const { rerender } = render(<Timer duration={60_000} running />);

    pass(10_000);
    rerender(<Timer duration={60_000} running={false} />);
    pass(30_000);

    expect(value()).toBe('00:50');
    expect(timer().hasAttribute('data-paused')).toBe(true);

    rerender(<Timer duration={60_000} running />);
    pass(5_000);

    expect(value()).toBe('00:45');
  });

  it('counts up without a deadline or a duration, warning past a threshold', () => {
    render(<Timer warnAt={2_000} />);
    pass(2_500);

    expect(value()).toBe('00:02');
    expect(timer().getAttribute('data-tone')).toBe('warning');
  });

  it('announces a threshold and the end, and nothing between them', () => {
    const announce = vi.spyOn(getLiveAnnouncer(), 'announce');

    render(<Timer deadline={T0 + 6_000} label="Code" warnAt={5_000} />);
    pass(500);

    expect(announce).not.toHaveBeenCalled();

    pass(1_000);
    pass(3_000);

    expect(announce.mock.calls.map(([message]) => message)).toEqual(['Code: 5 sec left']);

    pass(2_000);

    expect(announce.mock.calls.map(([message]) => message)).toEqual([
      'Code: 5 sec left',
      'Code: Time is up',
    ]);
  });

  it('writes words, and the words of the locale in force', () => {
    render(
      <>
        <Timer data-testid="en" deadline={T0 + 252_000} format="words" />
        <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
          <TimerDefaultsProvider format="words">
            <Timer data-testid="pt" deadline={T0 - 720_000} />
          </TimerDefaultsProvider>
        </SlottedProvider>
      </>,
    );

    expect(screen.getByTestId('en').textContent).toBe('4 min 12 sec left');
    // language: pt-BR
    expect(screen.getByTestId('pt').textContent).toBe('12 min de atraso');
    // language: en-US
  });

  it('draws a ring when the length is known, and none for a stopwatch', () => {
    render(
      <>
        <Timer data-testid="ring" duration={60_000}>
          <TimerRing />
        </Timer>
        <Timer data-testid="none">
          <TimerRing />
        </Timer>
      </>,
    );

    expect(screen.getByTestId('ring').querySelector('[data-part="ring"]')).not.toBeNull();
    expect(screen.getByTestId('none').querySelector('[data-part="ring"]')).toBeNull();
  });
});
