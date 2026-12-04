import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { provideSlotted } from '@slotted/angular/i18n';

import { SlAmount } from './amount';
import { provideAmountDefaults } from './amount-defaults';

/** The declared template names the component, so the compiler does not report it unused. */
@Component({
  standalone: true,
  imports: [SlAmount],
  template: `<data slAmount [value]="1" currency="USD"></data>`,
})
class Host {}

function renderTemplate(template: string, providers: unknown[] = []) {
  TestBed.overrideComponent(Host, { set: { template } });
  TestBed.configureTestingModule({ providers: providers as never[] });

  const fixture = TestBed.createComponent(Host);

  fixture.detectChanges();

  return fixture.nativeElement.querySelector('[data-ui="amount"]') as HTMLElement;
}

const parts = (element: HTMLElement) =>
  [...element.children].map((child) => child.getAttribute('data-part'));

describe('SlAmount', () => {
  beforeEach(() => TestBed.resetTestingModule());

  it('is a data element whose value is the number and whose parts are the sum', () => {
    const sum = renderTemplate(`<data slAmount [value]="1480.5" currency="USD"></data>`);

    expect(sum.getAttribute('data-part')).toBe('root');
    expect(sum.getAttribute('value')).toBe('1480.5');
    expect(sum.textContent).toBe('$1,480.50');
    expect(parts(sum)).toEqual(['currency', 'integer', 'decimal', 'fraction']);
    expect(sum.querySelector('[data-part="integer"]')?.hasAttribute('data-part-integer')).toBe(
      true,
    );
  });

  it('writes every axis a consumer may style on, and its defaults', () => {
    const sum = renderTemplate(`<data slAmount [value]="-3" currency="USD"></data>`);

    expect(sum.getAttribute('data-size')).toBe('inherit');
    expect(sum.getAttribute('data-emphasis')).toBe('none');
    expect(sum.getAttribute('data-sign')).toBe('negative');
    expect(sum.getAttribute('data-tone')).toBe('neutral');
    expect(sum.textContent).toBe('−$3.00');
  });

  it('formats in the locale in force', () => {
    const sum = renderTemplate(
      `<data slAmount [value]="1234" unit="minor" currency="BRL"></data>`,
      [provideSlotted({ locale: 'pt-BR' })],
    );

    expect(sum.textContent).toBe('R$ 12,34');
    expect(sum.getAttribute('value')).toBe('12.34');
  });

  it('tones the sign by the valence the consumer states', () => {
    const sum = renderTemplate(
      `<data slAmount [value]="-3" currency="USD" goodWhen="down"></data>`,
    );

    expect(sum.getAttribute('data-tone')).toBe('success');
  });

  it('gives the ear and the tooltip the whole value of a compact figure', () => {
    const sum = renderTemplate(
      `<data slAmount [value]="1234567.89" currency="USD" notation="compact"></data>`,
    );

    expect(sum.hasAttribute('data-compact')).toBe(true);
    expect(sum.getAttribute('title')).toBe('$1,234,567.89');
    expect(sum.querySelector('[data-part="full"]')?.textContent).toBe('$1,234,567.89');
    expect(sum.querySelector('[data-part="compact"]')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('keeps a title the consumer wrote', () => {
    const sum = renderTemplate(
      `<data slAmount [value]="1000000" currency="USD" notation="compact" title="Quarter"></data>`,
    );

    expect(sum.getAttribute('title')).toBe('Quarter');
  });

  it('reserves the fraction a column aligns on, hidden from the ear', () => {
    const sum = renderTemplate(
      `<data slAmount [value]="1480" currency="JPY" [alignFraction]="2"></data>`,
    );
    const pad = sum.querySelector('[data-part="pad"]');

    expect(pad?.textContent).toBe('.00');
    expect(pad?.getAttribute('aria-hidden')).toBe('true');
  });

  it('projects the placeholder when there is no value', () => {
    const sum = renderTemplate(`<data slAmount [value]="null" currency="USD">—</data>`);

    expect(sum.textContent).toBe('—');
    expect(sum.hasAttribute('value')).toBe(false);
    expect(sum.hasAttribute('data-sign')).toBe(false);
  });

  it('takes the application defaults, and an explicit input wins over them', () => {
    TestBed.overrideComponent(Host, {
      set: {
        template: `<data slAmount id="a" [value]="2"></data><data slAmount id="b" [value]="2" currency="USD" emphasis="none"></data>`,
      },
    });
    TestBed.configureTestingModule({
      providers: [provideAmountDefaults({ currency: 'EUR', emphasis: 'integer' })],
    });

    const fixture = TestBed.createComponent(Host);

    fixture.detectChanges();

    const a = fixture.nativeElement.querySelector('#a') as HTMLElement;
    const b = fixture.nativeElement.querySelector('#b') as HTMLElement;

    expect(a.textContent).toBe('€2.00');
    expect(a.getAttribute('data-emphasis')).toBe('integer');
    expect(b.textContent).toBe('$2.00');
    expect(b.getAttribute('data-emphasis')).toBe('none');
  });
});
