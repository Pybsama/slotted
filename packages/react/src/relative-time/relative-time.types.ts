import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { RelativeTimeInput, RelativeTimeNumeric, RelativeTimeStyle } from '@slotted/core/date';

export type { RelativeTimeInput, RelativeTimeNumeric, RelativeTimeStyle };

/** What an application decides once for every instant it draws. */
export interface RelativeTimeDefaults {
  /** How long the words are: "3 hours ago", "3 hr. ago", "3h ago". */
  format: RelativeTimeStyle;
  numeric: RelativeTimeNumeric;
  /** Days after which the date itself is written; `null` never writes it. */
  absoluteAfter: number | null;
  live: boolean;
  /** The zone dates are written in; the runtime's when absent. */
  timeZone: string | undefined;
}

export interface RelativeTimeDefaultsProviderProps extends Partial<RelativeTimeDefaults> {
  children?: ReactNode;
}

/** What `render` receives: the native props of the root with the family's own attributes. */
export type RelativeTimeRootProps = ComponentPropsWithRef<'time'> & {
  'data-ui': 'relative-time';
  'data-part': 'root';
};

export interface RelativeTimeProps extends Omit<ComponentPropsWithRef<'time'>, 'children'> {
  /** The instant: a `Date`, milliseconds since the epoch, or an ISO 8601 text. */
  value: RelativeTimeInput;
  /**
   * The clock of the first paint, in milliseconds since the epoch. A server
   * states it so the client hydrates the same words; without it the first
   * paint is the date itself, and the distance follows once the page runs.
   */
  now?: number | undefined;
  /** How long the words are: "3 hours ago", "3 hr. ago", "3h ago". */
  format?: RelativeTimeStyle | undefined;
  numeric?: RelativeTimeNumeric | undefined;
  absoluteAfter?: number | null | undefined;
  /** Keeps the words current. `false` draws them once. */
  live?: boolean | undefined;
  timeZone?: string | undefined;
  /** Drawn when `value` names no instant. */
  placeholder?: ReactNode;
  render?: ((props: RelativeTimeRootProps) => ReactNode) | undefined;
}
