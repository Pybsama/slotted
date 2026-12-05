import { afterEach, describe, expect, it, vi } from 'vitest';

import { createLeaveGuard } from './leave-guard';
import type { LeaveAttempt } from './leave-guard';

/** The navigate event as the Navigation API fires it, for a test window. */
function navigateEvent(init: {
  url?: string;
  navigationType?: 'push' | 'replace' | 'reload' | 'traverse';
  userInitiated?: boolean;
  sourceElement?: Element | null;
  key?: string | null;
}) {
  const event = new Event('navigate', { cancelable: true });

  return Object.assign(event, {
    navigationType: init.navigationType ?? 'push',
    destination: { url: init.url ?? 'https://northwind.test/orders', key: init.key ?? null },
    hashChange: false,
    userInitiated: init.userInitiated ?? false,
    sourceElement: init.sourceElement ?? null,
    downloadRequest: null,
  });
}

function testWindow() {
  const navigation = Object.assign(new EventTarget(), {
    navigate: vi.fn(),
    traverseTo: vi.fn(),
  });
  const target = Object.assign(new EventTarget(), { navigation }) as unknown as Window;

  return { navigation, target };
}

describe('createLeaveGuard', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('holds a link the reader follows and clicks it again on proceed', () => {
    const { navigation, target } = testWindow();
    const attempts: LeaveAttempt[] = [];
    const link = document.body.appendChild(document.createElement('a'));
    const clicked = vi.fn((event: Event) => event.preventDefault());

    link.href = '/orders';
    link.addEventListener('click', clicked);
    createLeaveGuard({ isDirty: () => true, onLeave: (attempt) => attempts.push(attempt), target });

    const event = navigateEvent({ sourceElement: link });

    navigation.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(attempts).toHaveLength(1);

    attempts[0]!.proceed();

    expect(clicked).toHaveBeenCalledTimes(1);

    const replayed = navigateEvent({ sourceElement: link });

    navigation.dispatchEvent(replayed);

    expect(replayed.defaultPrevented).toBe(false);
  });

  it('goes back to the entry the reader asked for', () => {
    const { navigation, target } = testWindow();
    let attempt: LeaveAttempt | undefined;

    createLeaveGuard({ isDirty: () => true, onLeave: (next) => (attempt = next), target });
    navigation.dispatchEvent(
      navigateEvent({ navigationType: 'traverse', userInitiated: true, key: 'entry-3' }),
    );
    attempt!.proceed();

    expect(navigation.traverseTo).toHaveBeenCalledWith('entry-3');
  });

  it('leaves alone a navigation started in code, and one with nothing to lose', () => {
    const { navigation, target } = testWindow();
    const onLeave = vi.fn();
    let dirty = true;

    createLeaveGuard({ isDirty: () => dirty, onLeave, target });

    const coded = navigateEvent({});

    navigation.dispatchEvent(coded);
    dirty = false;

    const clean = navigateEvent({ userInitiated: true });

    navigation.dispatchEvent(clean);

    expect(coded.defaultPrevented).toBe(false);
    expect(clean.defaultPrevented).toBe(false);
    expect(onLeave).not.toHaveBeenCalled();
  });

  it('asks the browser to prompt on close only while dirty, and not after a proceed', () => {
    vi.useFakeTimers();

    const { navigation, target } = testWindow();
    let attempt: LeaveAttempt | undefined;

    const guard = createLeaveGuard({
      isDirty: () => true,
      onLeave: (next) => (attempt = next),
      target,
    });

    const first = new Event('beforeunload', { cancelable: true });

    target.dispatchEvent(first);
    navigation.dispatchEvent(navigateEvent({ userInitiated: true }));
    attempt!.proceed();

    const second = new Event('beforeunload', { cancelable: true });

    target.dispatchEvent(second);

    expect(first.defaultPrevented).toBe(true);
    expect(second.defaultPrevented).toBe(false);
    expect(guard.released()).toBe(true);
    vi.advanceTimersByTime(1_000);
    expect(guard.released()).toBe(false);
    expect(navigation.navigate).toHaveBeenCalledWith('https://northwind.test/orders', {
      history: 'auto',
    });
  });

  it('keeps only the close prompt for a router that blocks on its own', () => {
    const { navigation, target } = testWindow();
    const onLeave = vi.fn();

    createLeaveGuard({ isDirty: () => true, onLeave, navigations: false, target });
    navigation.dispatchEvent(navigateEvent({ userInitiated: true }));

    expect(onLeave).not.toHaveBeenCalled();
  });
});
