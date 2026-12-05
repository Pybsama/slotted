import type { PartialMessages, TimerMessages } from '@slotted/core/i18n';
import type { ChangeRequest } from '@slotted/core/state';
import type { TimerFormat } from '@slotted/core/timer';
import type { ComponentPropsWithRef, ReactNode } from 'react';

export type { TimerFormat, TimerTone } from '@slotted/core/timer';

/** An instant: a `Date`, milliseconds since the epoch, or an ISO 8601 text. */
export type TimerInstant = Date | number | string;

/** What an application decides once for every timer it draws. */
export interface TimerDefaults {
  format: TimerFormat;
}

export interface TimerDefaultsProviderProps extends Partial<TimerDefaults> {
  children?: ReactNode;
}

/** What `render` receives: the native props of the root with the family's own attributes. */
export type TimerRootProps = ComponentPropsWithRef<'span'> & {
  'data-ui': 'timer';
  'data-part': 'root';
};

export interface TimerProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  /** Counts down to this instant, then counts how late it is. */
  deadline?: TimerInstant | undefined;
  /** Where a deadline countdown started, so a ring can draw the share left. */
  from?: TimerInstant | undefined;
  /** Counts down this many milliseconds of run time. Without it or a deadline, counts up. */
  duration?: number | undefined;
  /** Whether it runs. Passing it makes the state controlled. A deadline always runs. */
  running?: boolean | undefined;
  defaultRunning?: boolean | undefined;
  /** Called with every request to run or stop: `timeout` when a countdown ends. */
  onRunningChange?: ((running: boolean, request: ChangeRequest<boolean>) => void) | undefined;
  /** Called once when a countdown reaches zero while on screen. */
  onComplete?: (() => void) | undefined;
  /** Milliseconds left (counting down) or run (counting up) that turn it to the warning tone. */
  warnAt?: number | null | undefined;
  /** The same for the danger tone. A deadline that passed is always in danger. */
  dangerAt?: number | null | undefined;
  format?: TimerFormat | undefined;
  /** What the timer measures, for its name and its announcements: "Reply due". */
  label?: string | undefined;
  messages?: PartialMessages<TimerMessages> | undefined;
  /** A `TimerRing`, drawn before the value. */
  children?: ReactNode;
  render?: ((props: TimerRootProps) => ReactNode) | undefined;
}

export type TimerRingProps = Omit<ComponentPropsWithRef<'span'>, 'children'>;
