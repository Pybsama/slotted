import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { provideSlotted } from '@slotted/angular/i18n';

import { SlRelativeTime } from './relative-time';
import { provideRelativeTimeDefaults } from './relative-time-defaults';

const NOW = Date.UTC(2026, 2, 12, 15, 0, 0);
const MINUTE = 60_000;

/** The declared template names the component, so the compiler does not report it unused. */
@Component({
  standalone: true,
  imports: [SlRelativeTime],
  template: `<time slRelativeTime [value]="0"></time>`,
})
class Host {}

function renderTemplate(template: string, providers: unknown[] = []) {
  TestBed.overrideComponent(Host, { set: { template } });
  TestBed.configureTestingModule({ providers: providers as never[] });

  const fixture = TestBed.createComponent(Host);

  fixture.detectChanges();
  TestBed.tick();

  return { fixture, root: fixture.nativeElement as HTMLElement };
}

const words = (element: Element | null) => element?.firstChild?.textContent;

describe('SlRelativeTime', () => {
  beforeEach(() => {
    TestBed.resetTestingModule();
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('is a time element whose datetime is the instant and whose words are the distance', () => {
    const { root } = renderTemplate(
      `<time slRelativeTime [value]="${NOW - 5 * MINUTE}" timeZone="UTC"></time>`,
    );
    const time = root.querySelector('time')!;

    expect(time.getAttribute('data-part')).toBe('root');
    expect(time.getAttribute('datetime')).toBe('2026-03-12T14:55:00.000Z');
    expect(words(time)).toBe('5 minutes ago');
    expect(time.getAttribute('data-format')).toBe('long');
    expect(time.getAttribute('data-numeric')).toBe('auto');
  });

  it('gives the tooltip and the ear the full date', () => {
    const { root } = renderTemplate(
      `<time slRelativeTime [value]="${NOW - 180 * MINUTE}" timeZone="UTC"></time>`,
    );
    const time = root.querySelector('time')!;
    const full = 'Thursday, March 12, 2026 at 12:00 PM UTC';

    expect(time.getAttribute('title')).toBe(full);
    expect(time.querySelector('[data-part="full"]')?.textContent).toBe(` ${full}`);
  });

  it('updates itself at the instant its words change', () => {
    const { fixture, root } = renderTemplate(
      `<time slRelativeTime [value]="${NOW - 90_000}"></time>`,
    );

    expect(words(root.querySelector('time'))).toBe('1 minute ago');

    vi.advanceTimersByTime(30_000);
    TestBed.tick();
    fixture.detectChanges();

    expect(words(root.querySelector('time'))).toBe('2 minutes ago');
  });

  it('writes the date itself past the threshold', () => {
    const { root } = renderTemplate(
      `<time slRelativeTime [value]="${NOW - 10 * 24 * 60 * MINUTE}" timeZone="UTC"></time>`,
    );
    const time = root.querySelector('time')!;

    expect(words(time)).toBe('Mar 2');
    expect(time.hasAttribute('data-absolute')).toBe(true);
  });

  it('formats in the locale in force', () => {
    const { root } = renderTemplate(
      `<time slRelativeTime [value]="${NOW - 180 * MINUTE}"></time>`,
      [provideSlotted({ locale: 'pt-BR' })],
    );

    // language: pt-BR
    expect(words(root.querySelector('time'))).toBe('há 3 horas');
    // language: en-US
  });

  it('takes the application defaults, and an explicit input wins over them', () => {
    const { root } = renderTemplate(
      `<time slRelativeTime id="a" [value]="${NOW - 180 * MINUTE}"></time><time slRelativeTime id="b" [value]="${NOW - 180 * MINUTE}" format="long"></time>`,
      [provideRelativeTimeDefaults({ format: 'short', absoluteAfter: null })],
    );

    expect(words(root.querySelector('#a'))).toBe('3 hr. ago');
    expect(words(root.querySelector('#b'))).toBe('3 hours ago');
  });

  it('projects the placeholder for a value that names no instant', () => {
    const { root } = renderTemplate(`<time slRelativeTime value="soon">—</time>`);
    const time = root.querySelector('time')!;

    expect(time.textContent).toBe('—');
    expect(time.hasAttribute('datetime')).toBe(false);
  });

  it('keeps a title the consumer wrote', () => {
    const { root } = renderTemplate(`<time slRelativeTime [value]="${NOW}" title="Posted"></time>`);

    expect(root.querySelector('time')?.getAttribute('title')).toBe('Posted');
  });
});
