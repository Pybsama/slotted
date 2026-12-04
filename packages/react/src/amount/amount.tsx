import '@slotted/styles/amount/amount.css';

import { amountTone, formatAmount } from '@slotted/core/currency';
import type { AmountDisplay } from '@slotted/core/currency';
import { keyedProps } from '@slotted/core/selector-key';

import { useLocale } from '../i18n';
import { useAmountDefaults } from './amount-defaults';
import type { AmountProps, AmountRootProps } from './amount.types';

/**
 * A sum of money in one currency, as the locale in force writes it.
 *
 * It is text, not a control. What it draws comes from `formatAmount` of
 * `@slotted/core/currency`, which both bindings call, so React and Angular
 * cannot disagree about where `R$` goes or what a compact figure rounds.
 */
export function Amount({
  alignFraction,
  compactDisplay,
  currency,
  currencyDisplay,
  currencySign,
  emphasis,
  fractionDigits,
  goodWhen,
  notation,
  placeholder,
  render,
  signDisplay,
  size,
  unit,
  value,
  ...nativeProps
}: AmountProps) {
  const defaults = useAmountDefaults();
  const locale = useLocale();
  const code = currency ?? defaults.currency;

  if (code === undefined) throw new Error('Amount needs a currency, as a prop or a default');

  const display =
    value === null
      ? null
      : formatAmount({
          value,
          currency: code,
          locale,
          unit: unit ?? defaults.unit,
          currencyDisplay: currencyDisplay ?? defaults.currencyDisplay,
          signDisplay: signDisplay ?? defaults.signDisplay,
          currencySign: currencySign ?? defaults.currencySign,
          notation: notation ?? defaults.notation,
          compactDisplay: compactDisplay ?? defaults.compactDisplay,
          fractionDigits,
          alignFraction,
        });
  const tone = display ? amountTone(display.sign, goodWhen ?? defaults.goodWhen) : undefined;

  const rootProps: AmountRootProps = keyedProps({
    ...(display?.full ? { title: display.full } : {}),
    ...nativeProps,
    children: display ? <AmountParts display={display} /> : placeholder,
    'data-emphasis': emphasis ?? defaults.emphasis,
    'data-part': 'root',
    'data-size': size ?? defaults.size,
    'data-ui': 'amount',
    ...(display
      ? {
          value: String(display.value),
          'data-sign': display.sign,
          'data-tone': tone,
          ...(display.full ? { 'data-compact': '' } : {}),
        }
      : {}),
  }) as AmountRootProps;

  return render === undefined ? <data {...rootProps} /> : render(rootProps);
}

/**
 * The parts of a drawn sum. A compact figure is a rounding, so its parts are
 * hidden from the ear and the whole value is read instead; `pad` is never read.
 */
function AmountParts({ display }: { display: AmountDisplay }) {
  const compact = display.full !== null;

  return (
    <>
      {display.parts.map((part, index) =>
        part.type === 'literal' ? (
          part.text
        ) : (
          <span
            key={index}
            data-part={part.type}
            {...{ [`data-part-${part.type}`]: '' }}
            {...(compact || part.type === 'pad' ? { 'aria-hidden': true } : {})}
          >
            {part.text}
          </span>
        ),
      )}
      {compact && (
        <span data-part="full" data-part-full="">
          {display.full}
        </span>
      )}
    </>
  );
}
