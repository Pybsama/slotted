import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createRef } from 'react';
import { renderToString } from 'react-dom/server';

import { SlottedProvider } from '../i18n';
import { RelativeTime, RelativeTimeDefaultsProvider } from './index';

const NOW = Date.UTC(2026, 2, 12, 15, 0, 0);
const MINUTE = 60_000;

const words = (element: HTMLElement) => element.firstChild?.textContent;

describe('RelativeTime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('is a time element whose datetime is the instant and whose words are the distance', () => {
    render(<RelativeTime data-testid="t" value={NOW - 5 * MINUTE} timeZone="UTC" />);

    const time = screen.getByTestId('t');

    expect(time.tagName).toBe('TIME');
    expect(time).toHaveAttribute('data-ui', 'relative-time');
    expect(time).toHaveAttribute('data-part', 'root');
    expect(time).toHaveAttribute('datetime', '2026-03-12T14:55:00.000Z');
    expect(words(time)).toBe('5 minutes ago');
  });

  it('writes its axes, and its defaults', () => {
    render(<RelativeTime data-testid="t" value={NOW - 5 * MINUTE} />);

    const time = screen.getByTestId('t');

    expect(time).toHaveAttribute('data-format', 'long');
    expect(time).toHaveAttribute('data-numeric', 'auto');
    expect(time).not.toHaveAttribute('data-absolute');
  });

  it('gives the tooltip and the ear the full date', () => {
    render(<RelativeTime data-testid="t" value={NOW - 3 * 60 * MINUTE} timeZone="UTC" />);

    const time = screen.getByTestId('t');
    const full = 'Thursday, March 12, 2026 at 12:00 PM UTC';

    expect(time).toHaveAttribute('title', full);
    expect(time.querySelector('[data-part="full"]')).toHaveTextContent(full);
  });

  /** One wake per change of words, at the instant they change, not on a beat. */
  it('updates itself at the instant its words change', () => {
    render(<RelativeTime data-testid="t" value={NOW - 90_000} />);

    const time = screen.getByTestId('t');

    expect(words(time)).toBe('1 minute ago');

    act(() => vi.advanceTimersByTime(29_000));

    expect(words(time)).toBe('1 minute ago');

    act(() => vi.advanceTimersByTime(1_000));

    expect(words(time)).toBe('2 minutes ago');
  });

  it('stays still when live is off', () => {
    render(<RelativeTime data-testid="t" value={NOW - 90_000} live={false} />);

    act(() => vi.advanceTimersByTime(5 * MINUTE));

    expect(words(screen.getByTestId('t'))).toBe('1 minute ago');
  });

  it('writes the date itself past the threshold', () => {
    render(<RelativeTime data-testid="t" value={NOW - 10 * 24 * 60 * MINUTE} timeZone="UTC" />);

    const time = screen.getByTestId('t');

    expect(words(time)).toBe('Mar 2');
    expect(time).toHaveAttribute('data-absolute', '');
  });

  it('formats in the locale of the provider', () => {
    render(
      <SlottedProvider locale="pt-BR">
        <RelativeTime data-testid="t" value={NOW - 3 * 60 * MINUTE} />
      </SlottedProvider>,
    );

    // language: pt-BR
    expect(words(screen.getByTestId('t'))).toBe('há 3 horas');
    // language: en-US
  });

  it('takes the application defaults, and an explicit prop wins over them', () => {
    render(
      <RelativeTimeDefaultsProvider format="short" absoluteAfter={null}>
        <RelativeTime data-testid="a" value={NOW - 3 * 60 * MINUTE} />
        <RelativeTime data-testid="b" value={NOW - 3 * 60 * MINUTE} format="long" />
      </RelativeTimeDefaultsProvider>,
    );

    expect(words(screen.getByTestId('a'))).toBe('3 hr. ago');
    expect(words(screen.getByTestId('b'))).toBe('3 hours ago');
  });

  it('draws the placeholder for a value that names no instant', () => {
    render(<RelativeTime data-testid="t" value="soon" placeholder="—" />);

    const time = screen.getByTestId('t');

    expect(time).toHaveTextContent('—');
    expect(time).not.toHaveAttribute('datetime');
  });

  it('forwards native props and the ref, and keeps a title the consumer wrote', () => {
    const ref = createRef<HTMLTimeElement>();

    render(<RelativeTime ref={ref} className="mine" title="Posted" value={NOW} />);

    expect(ref.current).toHaveClass('mine');
    expect(ref.current).toHaveAttribute('title', 'Posted');
  });

  /** The server and the hydrating client agree on these words, so nothing mismatches. */
  it('paints the date itself on a server that states no clock, and the distance on one that does', () => {
    const value = NOW - 5 * MINUTE;

    expect(renderToString(<RelativeTime value={value} timeZone="UTC" />)).toContain('>Mar 12<');
    expect(renderToString(<RelativeTime value={value} now={NOW} timeZone="UTC" />)).toContain(
      '>5 minutes ago<',
    );
  });
});
