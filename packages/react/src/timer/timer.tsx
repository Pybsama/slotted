import '@slotted/styles/timer/timer.css';

import { timerMessages } from '@slotted/core/i18n';
import { keyedProps } from '@slotted/core/selector-key';
import { timerAnnouncement, timerText } from '@slotted/core/timer';

import { useLocale, useMessages } from '../i18n';
import { TimerContext } from './timer-context';
import { useTimerDefaults } from './timer-defaults';
import type { TimerProps, TimerRootProps } from './timer.types';
import { useAnnouncements } from './use-announcements';
import { toMillis, useTimer } from './use-timer';

/**
 * A countdown to a deadline, a pausable countdown or a stopwatch. The time
 * is read from the clock, never added up from ticks, and the text changes on
 * the second it states, from one clock for the whole page.
 */
export function Timer({
  children,
  dangerAt,
  deadline,
  defaultRunning,
  duration,
  format,
  from,
  label,
  messages,
  onComplete,
  onRunningChange,
  render,
  running,
  warnAt,
  ...nativeProps
}: TimerProps) {
  const defaults = useTimerDefaults();
  const locale = useLocale();
  const t = useMessages(timerMessages, messages);

  const resolvedFormat = format ?? defaults.format;
  const state = useTimer({
    dangerAt,
    deadline: toMillis(deadline),
    defaultRunning,
    duration,
    format: resolvedFormat,
    from: toMillis(from),
    onComplete,
    onRunningChange,
    running,
    warnAt,
  });
  const { reading } = state;
  const text = state.pending ? '' : timerText(reading, resolvedFormat, locale, t);
  const shown = state.pending ? null : reading;

  useAnnouncements(reading, state.mounted, () => timerAnnouncement(reading, label, locale, t));

  const rootProps = keyedProps({
    'aria-label': label,
    ...nativeProps,
    children: (
      <TimerContext.Provider value={reading}>
        {children}
        <span data-part="value" data-part-value="">
          {text}
        </span>
      </TimerContext.Provider>
    ),
    'data-complete': shown?.complete ? '' : undefined,
    'data-format': resolvedFormat,
    'data-overdue': shown?.overdue ? '' : undefined,
    'data-part': 'root',
    'data-paused': !state.running && !reading.complete ? '' : undefined,
    'data-tone': shown === null || shown.tone === 'neutral' ? undefined : shown.tone,
    'data-ui': 'timer',
    role: 'timer',
  }) as TimerRootProps;

  return render === undefined ? <span {...rootProps} /> : render(rootProps);
}
