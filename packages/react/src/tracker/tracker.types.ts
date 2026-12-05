import type { PartialMessages, TrackerMessages } from '@slotted/core/i18n';
import type { TrackerItem } from '@slotted/core/tracker';
import type { ComponentPropsWithRef, ReactNode } from 'react';

export type { TrackerGroup, TrackerItem, TrackerStatus } from '@slotted/core/tracker';

export type TrackerSize = 'sm' | 'md' | 'lg';

/** What an application decides once for every tracker it draws. */
export interface TrackerDefaults {
  size: TrackerSize;
}

export interface TrackerDefaultsProviderProps extends Partial<TrackerDefaults> {
  children?: ReactNode;
}

/** What `render` receives: the native props of the root with the family's own attributes. */
export type TrackerRootProps = ComponentPropsWithRef<'div'> & {
  'data-ui': 'tracker';
  'data-part': 'root';
};

export interface TrackerProps extends ComponentPropsWithRef<'div'> {
  /** One item per period, oldest first: a day, a build, a deploy. */
  items: readonly TrackerItem[];
  size?: TrackerSize | undefined;
  /**
   * Called when a block is pressed or Enter is pressed on it, with the items
   * the block stands for. Without it the blocks are not activatable.
   */
  onActivate?: ((items: readonly TrackerItem[]) => void) | undefined;
  messages?: PartialMessages<TrackerMessages> | undefined;
  render?: ((props: TrackerRootProps) => ReactNode) | undefined;
}

export type TrackerPartProps = ComponentPropsWithRef<'div'>;

export type TrackerTextProps = ComponentPropsWithRef<'span'>;

export interface TrackerLegendProps extends ComponentPropsWithRef<'div'> {
  /** Where the period starts, under the first block: "90 days ago". */
  start: ReactNode;
  /** Where it ends, under the last block: "Today". */
  end: ReactNode;
}
