import '@slotted/styles/rolling-number/rolling-number.css';

import { formatRollingNumber } from '@slotted/core/rolling-number';
import { keyedProps } from '@slotted/core/selector-key';

import { useLocale } from '../i18n';
import { RollingDigit } from './rolling-digit';
import { useRollingNumberDefaults } from './rolling-number-defaults';
import type { RollingNumberProps, RollingNumberRootProps } from './rolling-number.types';
import { useRoller } from './use-roller';

/**
 * A number whose changed digits roll to the new value. Each digit keeps its
 * column by its place, so a digit that did not change stays still. The final
 * number is clipped from view for the ear and for a copy; the columns are
 * hidden from both.
 */
export function RollingNumber({
  animated,
  format,
  placeholder,
  ref,
  render,
  trend,
  value,
  ...nativeProps
}: RollingNumberProps) {
  const defaults = useRollingNumberDefaults();
  const locale = useLocale();

  const resolvedTrend = trend ?? defaults.trend;
  const attach = useRoller(value, resolvedTrend, animated ?? defaults.animated, ref);
  const display =
    value === null
      ? null
      : formatRollingNumber({ value, locale, format: format ?? defaults.format });

  const rootProps = keyedProps({
    ...(display ? { value: String(value) } : {}),
    ...nativeProps,
    children: display ? (
      <>
        <span data-part="text" data-part-text="">
          {display.text}
        </span>
        <span aria-hidden="true" data-part="number" data-part-number="">
          {display.parts.map((part) =>
            part.type === 'digit' ? (
              <RollingDigit
                key={part.key}
                digit={part.digit}
                digits={display.digits}
                place={part.key}
              />
            ) : (
              <span key={part.key} data-part="symbol" data-part-symbol="">
                {part.text}
              </span>
            ),
          )}
        </span>
      </>
    ) : (
      placeholder
    ),
    'data-part': 'root',
    'data-trend': resolvedTrend,
    'data-ui': 'rolling-number',
    ref: attach,
  }) as RollingNumberRootProps;

  return render === undefined ? <data {...rootProps} /> : render(rootProps);
}
