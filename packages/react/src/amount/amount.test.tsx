import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { createRef } from 'react';

import { SlottedProvider } from '../i18n';
import { Amount, AmountDefaultsProvider } from './index';

const parts = (element: HTMLElement) =>
  [...element.children].map((child) => child.getAttribute('data-part'));

describe('Amount', () => {
  it('is a data element whose value is the number and whose parts are the sum', () => {
    render(<Amount data-testid="sum" value={1480.5} currency="USD" />);

    const sum = screen.getByTestId('sum');

    expect(sum.tagName).toBe('DATA');
    expect(sum).toHaveAttribute('data-ui', 'amount');
    expect(sum).toHaveAttribute('data-part', 'root');
    expect(sum).toHaveAttribute('value', '1480.5');
    expect(sum).toHaveTextContent('$1,480.50');
    expect(parts(sum)).toEqual(['currency', 'integer', 'decimal', 'fraction']);
    expect(sum.querySelector('[data-part="integer"]')).toHaveAttribute('data-part-integer', '');
  });

  it('writes every axis a consumer may style on, and its defaults', () => {
    render(<Amount data-testid="sum" value={-3} currency="USD" />);

    const sum = screen.getByTestId('sum');

    expect(sum).toHaveAttribute('data-size', 'inherit');
    expect(sum).toHaveAttribute('data-emphasis', 'none');
    expect(sum).toHaveAttribute('data-sign', 'negative');
    expect(sum).toHaveAttribute('data-tone', 'neutral');
    expect(sum).toHaveTextContent('−$3.00');
  });

  it('formats in the locale of the provider', () => {
    render(
      <SlottedProvider locale="pt-BR">
        <Amount data-testid="sum" value={1234} unit="minor" currency="BRL" />
      </SlottedProvider>,
    );

    /* textContent, not toHaveTextContent, which folds the no-break space pt-BR writes. */
    expect(screen.getByTestId('sum').textContent).toBe('R$\u00a012,34');
    expect(screen.getByTestId('sum')).toHaveAttribute('value', '12.34');
  });

  it('tones the sign by the valence the consumer states', () => {
    render(<Amount data-testid="sum" value={-3} currency="USD" goodWhen="down" />);

    expect(screen.getByTestId('sum')).toHaveAttribute('data-tone', 'success');
  });

  it('gives the ear and the tooltip the whole value of a compact figure', () => {
    render(<Amount data-testid="sum" value={1234567.89} currency="USD" notation="compact" />);

    const sum = screen.getByTestId('sum');
    const full = sum.querySelector('[data-part="full"]');

    expect(sum).toHaveAttribute('data-compact', '');
    expect(sum).toHaveAttribute('title', '$1,234,567.89');
    expect(full).toHaveTextContent('$1,234,567.89');
    expect(sum.querySelector('[data-part="compact"]')).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps a title the consumer wrote', () => {
    render(
      <Amount data-testid="sum" value={1e6} currency="USD" notation="compact" title="Quarter" />,
    );

    expect(screen.getByTestId('sum')).toHaveAttribute('title', 'Quarter');
  });

  it('reserves the fraction a column aligns on, hidden from the ear', () => {
    render(<Amount data-testid="sum" value={1480} currency="JPY" alignFraction={2} />);

    const pad = screen.getByTestId('sum').querySelector('[data-part="pad"]');

    expect(pad).toHaveTextContent('.00');
    expect(pad).toHaveAttribute('aria-hidden', 'true');
  });

  it('draws the placeholder the consumer gives when there is no value', () => {
    render(<Amount data-testid="sum" value={null} currency="USD" placeholder="—" />);

    const sum = screen.getByTestId('sum');

    expect(sum).toHaveTextContent('—');
    expect(sum).not.toHaveAttribute('value');
    expect(sum).not.toHaveAttribute('data-sign');
  });

  it('takes the application defaults, and an explicit prop wins over them', () => {
    render(
      <AmountDefaultsProvider currency="EUR" emphasis="integer">
        <Amount data-testid="a" value={2} />
        <Amount data-testid="b" value={2} currency="USD" emphasis="none" />
      </AmountDefaultsProvider>,
    );

    expect(screen.getByTestId('a')).toHaveTextContent('€2.00');
    expect(screen.getByTestId('a')).toHaveAttribute('data-emphasis', 'integer');
    expect(screen.getByTestId('b')).toHaveTextContent('$2.00');
    expect(screen.getByTestId('b')).toHaveAttribute('data-emphasis', 'none');
  });

  it('forwards native props and the ref to the data element', () => {
    const ref = createRef<HTMLDataElement>();

    render(<Amount ref={ref} id="total" className="mine" value={1} currency="USD" />);

    expect(ref.current?.id).toBe('total');
    expect(ref.current).toHaveClass('mine');
  });

  it('lets the consumer render another element with the same props', () => {
    render(
      <Amount
        value={1}
        currency="USD"
        render={(props) => <span {...props} data-testid="custom" />}
      />,
    );

    expect(screen.getByTestId('custom').tagName).toBe('SPAN');
    expect(screen.getByTestId('custom')).toHaveAttribute('data-ui', 'amount');
  });
});
