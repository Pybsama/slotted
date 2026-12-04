import '@slotted/styles/relative-time/relative-time.css';

import { keyedProps } from '@slotted/core/selector-key';

import { useLocale } from '../i18n';
import { useRelativeTime } from './use-relative-time';
import { useRelativeTimeDefaults } from './relative-time-defaults';
import type { RelativeTimeProps, RelativeTimeRootProps } from './relative-time.types';

/**
 * An instant written relative to now, kept current. Text, not a control: it
 * announces nothing as it changes, because a change of words every minute is
 * noise to a screen reader.
 */
export function RelativeTime({
  absoluteAfter,
  format,
  live,
  now,
  numeric,
  placeholder,
  render,
  timeZone,
  value,
  ...nativeProps
}: RelativeTimeProps) {
  const defaults = useRelativeTimeDefaults();
  const locale = useLocale();

  const resolvedFormat = format ?? defaults.format;
  const resolvedNumeric = numeric ?? defaults.numeric;
  const display = useRelativeTime({
    value,
    now,
    locale,
    live: live ?? defaults.live,
    style: resolvedFormat,
    numeric: resolvedNumeric,
    absoluteAfter: absoluteAfter === undefined ? defaults.absoluteAfter : absoluteAfter,
    timeZone: timeZone ?? defaults.timeZone,
  });

  const rootProps = keyedProps({
    ...(display ? { dateTime: display.iso, title: display.full } : {}),
    ...nativeProps,
    children: display ? (
      <>
        {display.text}
        <span data-part="full" data-part-full="">
          {` ${display.full}`}
        </span>
      </>
    ) : (
      placeholder
    ),
    'data-numeric': resolvedNumeric,
    'data-part': 'root',
    'data-format': resolvedFormat,
    'data-ui': 'relative-time',
    ...(display?.absolute ? { 'data-absolute': '' } : {}),
  }) as RelativeTimeRootProps;

  return render === undefined ? <time {...rootProps} /> : render(rootProps);
}
