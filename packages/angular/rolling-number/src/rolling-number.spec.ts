import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { provideSlotted } from '@slotted/angular/i18n';

import { SlRollingNumber } from './rolling-number';
import { provideRollingNumberDefaults } from './rolling-number-defaults';

/** The declared template names the component, so the compiler does not report it unused. */
@Component({
  standalone: true,
  imports: [SlRollingNumber],
  template: `<data slRollingNumber [value]="value()"></data>`,
})
class Host {
  readonly value = signal<number | null>(0);
}

function renderTemplate(template: string, providers: unknown[] = []) {
  TestBed.overrideComponent(Host, { set: { template } });
  TestBed.configureTestingModule({ providers: providers as never[] });

  const fixture = TestBed.createComponent(Host);

  fixture.detectChanges();

  return { fixture, root: fixture.nativeElement as HTMLElement };
}

const text = (element: Element | null) => element?.querySelector('[data-part="text"]')?.textContent;
const keys = (root: HTMLElement) =>
  [...root.querySelectorAll('[data-part="digit"], [data-part="symbol"]')].map(
    (node) => node.getAttribute('data-key') ?? node.textContent,
  );

describe('SlRollingNumber', () => {
  beforeEach(() => {
    TestBed.resetTestingModule();
  });

  it('is a data element whose value is the number and whose text is read', () => {
    const { root } = renderTemplate(`<data slRollingNumber [value]="12345"></data>`);
    const element = root.querySelector('data')!;

    expect(element.getAttribute('data-part')).toBe('root');
    expect(element.getAttribute('value')).toBe('12345');
    expect(element.getAttribute('data-trend')).toBe('auto');
    expect(text(element)).toBe('12,345');
  });

  it('hides the drawn columns from assistive technology', () => {
    const { root } = renderTemplate(`<data slRollingNumber [value]="7"></data>`);

    expect(root.querySelector('[data-part="number"]')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('draws one column per digit, keyed by its place, with a strip of 0–9 twice', () => {
    const { root } = renderTemplate(`<data slRollingNumber [value]="10000"></data>`);
    const ones = root.querySelector('[data-key="i0"]')!;

    expect(keys(root)).toEqual(['i4', 'i3', ',', 'i2', 'i1', 'i0']);
    expect(ones.getAttribute('data-glyph')).toBe('0');
    expect(ones.querySelector('[data-part="strip"]')?.children).toHaveLength(20);
  });

  it('keeps the column of a place when the number gains places', () => {
    const { fixture, root } = renderTemplate(`<data slRollingNumber [value]="value()"></data>`);

    fixture.componentInstance.value.set(9);
    fixture.detectChanges();

    const ones = root.querySelector('[data-key="i0"]');

    fixture.componentInstance.value.set(10);
    fixture.detectChanges();

    expect(root.querySelector('[data-key="i0"]')).toBe(ones);
    expect(root.querySelector('[data-key="i1"]')?.getAttribute('data-digit')).toBe('1');
  });

  it('formats a currency in the locale in force', () => {
    const { root } = renderTemplate(
      `<data slRollingNumber [value]="1480" [format]="{ style: 'currency', currency: 'BRL' }"></data>`,
      [provideSlotted({ locale: 'pt-BR' })],
    );

    expect(text(root)).toBe('R$ 1.480,00');
  });

  it('takes the application defaults, and an explicit input wins over them', () => {
    const { root } = renderTemplate(
      `<data slRollingNumber id="a" [value]="0.5"></data><data slRollingNumber id="b" [value]="0.5" [format]="{ maximumFractionDigits: 1 }" trend="down"></data>`,
      [provideRollingNumberDefaults({ format: { style: 'percent' }, trend: 'up' })],
    );

    expect(text(root.querySelector('#a'))).toBe('50%');
    expect(root.querySelector('#a')?.getAttribute('data-trend')).toBe('up');
    expect(text(root.querySelector('#b'))).toBe('0.5');
    expect(root.querySelector('#b')?.getAttribute('data-trend')).toBe('down');
  });

  it('projects the placeholder for no number', () => {
    const { root } = renderTemplate(`<data slRollingNumber [value]="null">—</data>`);
    const element = root.querySelector('data')!;

    expect(element.textContent?.trim()).toBe('—');
    expect(element.hasAttribute('value')).toBe(false);
  });
});
