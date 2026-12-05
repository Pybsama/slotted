import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getLiveAnnouncer } from '@slotted/core/live-announcer';

import { SessionTimeout } from './session-timeout';
import { useSessionTimeoutContext } from './session-timeout-context';
import { SessionTimeoutDescription } from './session-timeout-description';
import { SessionTimeoutStay } from './session-timeout-stay';
import { SessionTimeoutTimer } from './session-timeout-timer';
import { SessionTimeoutTitle } from './session-timeout-title';

const T0 = Date.UTC(2026, 11, 5, 9);

/** A closing layer stays in the document for its exit, without `data-open`. */
const isOpen = () =>
  document.querySelector('[data-ui="dialog"]')?.hasAttribute('data-open') ?? false;

/** Time passes in steps, so each timeout schedules the next before the clock moves on. */
async function pass(ms: number) {
  for (let step = 0; step < ms; step += 500) {
    await act(async () => {
      vi.advanceTimersByTime(Math.min(500, ms - step));
      await Promise.resolve();
    });
  }
}

describe('SessionTimeout', () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: T0, toFake: ['setTimeout', 'clearTimeout', 'Date'] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('warns after the idle time, with the time left, and the focus on staying', async () => {
    render(<SessionTimeout idleTimeout={10_000} warningDuration={30_000} channel={null} />);

    expect(screen.queryByRole('alertdialog')).toBeNull();

    await pass(10_000);

    const dialog = screen.getByRole('alertdialog', { name: 'Your session is about to end' });

    expect(dialog.querySelector('[role="timer"]')?.textContent).toContain('00:30');
    expect(screen.getByRole('button', { name: 'Stay signed in' })).toHaveFocus();
  });

  it('lights the dial for the share left, turning to warning then danger', async () => {
    render(<SessionTimeout idleTimeout={10_000} warningDuration={20_000} channel={null} />);
    await pass(10_000);

    const timer = () => screen.getByRole('timer');
    const lit = () => timer().querySelectorAll('line[data-on]').length;

    expect(lit()).toBe(60);
    expect(timer()).not.toHaveAttribute('data-tone');

    await pass(5_000);

    expect(lit()).toBe(45);
    expect(timer()).toHaveAttribute('data-tone', 'warning');

    await pass(5_000);

    expect(timer()).toHaveAttribute('data-tone', 'danger');
  });

  it('draws a composition of its parts in place of the default', async () => {
    const renew = vi.fn(() => Promise.resolve());

    render(
      <SessionTimeout idleTimeout={10_000} warningDuration={30_000} channel={null} onExtend={renew}>
        <section className="brand-warning">
          <SessionTimeoutTitle>Still there?</SessionTimeoutTitle>
          <SessionTimeoutDescription />
          <SessionTimeoutTimer>{null}</SessionTimeoutTimer>
          <Attempts />
          <SessionTimeoutStay variant="ghost">Keep working</SessionTimeoutStay>
        </section>
      </SessionTimeout>,
    );
    await pass(10_000);

    expect(screen.getByRole('alertdialog')).toHaveAccessibleName('Still there?');
    expect(screen.getByRole('timer').querySelector('[data-part="dial"]')).toBeNull();
    expect(document.querySelector('[data-ui="session-timeout"]')).toBeNull();
    expect(screen.getByText('warning')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Keep working' })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Keep working' }));
    await pass(500);

    expect(renew).toHaveBeenCalledTimes(1);
    expect(isOpen()).toBe(false);
  });

  it('renews with onExtend and closes the warning', async () => {
    const onExtend = vi.fn(() => Promise.resolve());

    render(
      <SessionTimeout
        idleTimeout={10_000}
        warningDuration={30_000}
        channel={null}
        onExtend={onExtend}
      />,
    );
    await pass(12_000);
    fireEvent.click(screen.getByRole('button', { name: 'Stay signed in' }));
    await pass(500);

    expect(onExtend).toHaveBeenCalledTimes(1);
    expect(isOpen()).toBe(false);
  });

  it('keeps the warning and says so when the renewal fails', async () => {
    const onExtend = vi.fn(() => Promise.reject(new Error('401')));

    render(
      <SessionTimeout
        idleTimeout={10_000}
        warningDuration={30_000}
        channel={null}
        onExtend={onExtend}
      />,
    );
    await pass(12_000);
    fireEvent.click(screen.getByRole('button', { name: 'Stay signed in' }));
    await pass(500);

    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    expect(screen.getByRole('alert').textContent).toBe(
      'Your session could not be renewed. Try again.',
    );
  });

  it('ends on sign-out and on timeout, with the reason', async () => {
    const onExpire = vi.fn();
    const { unmount } = render(
      <SessionTimeout
        idleTimeout={10_000}
        warningDuration={20_000}
        channel={null}
        onExpire={onExpire}
      />,
    );

    await pass(10_000);
    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));

    expect(onExpire).toHaveBeenLastCalledWith('signOut');

    unmount();
    render(
      <SessionTimeout
        idleTimeout={10_000}
        warningDuration={20_000}
        channel={null}
        onExpire={onExpire}
      />,
    );
    await pass(30_000);

    expect(onExpire).toHaveBeenLastCalledWith('timeout');
  });

  it('says the time left every 30 seconds of the warning', async () => {
    const announce = vi.spyOn(getLiveAnnouncer(), 'announce');

    render(<SessionTimeout idleTimeout={10_000} warningDuration={90_000} channel={null} />);
    await pass(10_000 + 61_000);

    expect(announce.mock.calls.map(([message]) => message)).toEqual([
      'Signing out in 1 min',
      'Signing out in 30 sec',
    ]);
  });
});

/* Any markup of the application reads the session from the context. */
function Attempts() {
  const { session } = useSessionTimeoutContext();

  return <span>{session.phase}</span>;
}
