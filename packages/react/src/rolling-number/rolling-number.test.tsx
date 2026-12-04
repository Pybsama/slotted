import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { SlottedProvider } from '../i18n';
import { RollingNumber } from './rolling-number';
import { RollingNumberDefaultsProvider } from './rolling-number-defaults';

const root = (container: HTMLElement) => container.querySelector('[data-ui="rolling-number"]')!;
const keys = (container: HTMLElement) =>
  [...container.querySelectorAll('[data-part="digit"], [data-part="symbol"]')].map(
    (node) => (node as HTMLElement).dataset['key'] ?? node.textContent,
  );

describe('RollingNumber', () => {
  it('is a data element whose value is the number and whose text is read', () => {
    const { container } = render(<RollingNumber value={12345} />);
    const element = root(container);

    expect(element.tagName).toBe('DATA');
    expect(element.getAttribute('value')).toBe('12345');
    expect(element.getAttribute('data-trend')).toBe('auto');
    expect(element.querySelector('[data-part="text"]')?.textContent).toBe('12,345');
  });

  it('hides the drawn columns from assistive technology', () => {
    const { container } = render(<RollingNumber value={7} />);

    expect(container.querySelector('[data-part="number"]')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
  });

  it('draws one column per digit, keyed by its place, and the separators between them', () => {
    const { container } = render(<RollingNumber value={10000} />);

    expect(keys(container)).toEqual(['i4', 'i3', ',', 'i2', 'i1', 'i0']);
  });

  it('rests each column on its digit, with a strip of 0–9 twice', () => {
    const { container } = render(<RollingNumber value={3} />);
    const column = container.querySelector<HTMLElement>('[data-part="digit"]')!;

    expect(column.dataset['digit']).toBe('3');
    expect(column.dataset['glyph']).toBe('3');
    expect(column.querySelector('[data-part="strip"]')?.children).toHaveLength(20);
  });

  it('keeps the column of a place when the number gains places', () => {
    const { container, rerender } = render(<RollingNumber value={9} />);
    const ones = container.querySelector('[data-key="i0"]');

    rerender(<RollingNumber value={10} />);

    expect(container.querySelector('[data-key="i0"]')).toBe(ones);
    expect(container.querySelector<HTMLElement>('[data-key="i1"]')?.dataset['digit']).toBe('1');
  });

  it('formats a currency in the locale in force', () => {
    const { container } = render(
      <SlottedProvider locale="pt-BR">
        <RollingNumber value={1480} format={{ style: 'currency', currency: 'BRL' }} />
      </SlottedProvider>,
    );

    expect(container.querySelector('[data-part="text"]')?.textContent).toBe('R$ 1.480,00');
  });

  it('takes the application defaults, and an explicit prop wins over them', () => {
    render(
      <RollingNumberDefaultsProvider format={{ style: 'percent' }} trend="up">
        <RollingNumber data-testid="a" value={0.5} />
        <RollingNumber
          data-testid="b"
          value={0.5}
          format={{ maximumFractionDigits: 1 }}
          trend="down"
        />
      </RollingNumberDefaultsProvider>,
    );

    expect(screen.getByTestId('a').querySelector('[data-part="text"]')?.textContent).toBe('50%');
    expect(screen.getByTestId('a').getAttribute('data-trend')).toBe('up');
    expect(screen.getByTestId('b').querySelector('[data-part="text"]')?.textContent).toBe('0.5');
    expect(screen.getByTestId('b').getAttribute('data-trend')).toBe('down');
  });

  it('draws the placeholder for no number', () => {
    const { container } = render(<RollingNumber value={null} placeholder="—" />);

    expect(root(container).textContent).toBe('—');
    expect(root(container).hasAttribute('value')).toBe(false);
  });

  it('forwards native props and the ref to the data element', () => {
    const ref = createRef<HTMLDataElement>();
    const { container } = render(<RollingNumber ref={ref} className="kpi" value={1} />);

    expect(ref.current).toBe(root(container));
    expect(root(container).className).toBe('kpi');
  });
});
