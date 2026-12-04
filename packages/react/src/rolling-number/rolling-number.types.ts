import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { RollingTrend } from '@slotted/core/rolling-number';

export type { RollingTrend };

/** What an application decides once for every rolling number it draws. */
export interface RollingNumberDefaults {
  /** The options of `Intl.NumberFormat`: a currency, a percent, the fraction digits. */
  format: Intl.NumberFormatOptions | undefined;
  /** The direction the digits roll: by the sign of the change, or always one way. */
  trend: RollingTrend;
  /** `false` replaces the digits without rolling them. */
  animated: boolean;
}

export interface RollingNumberDefaultsProviderProps extends Partial<RollingNumberDefaults> {
  children?: ReactNode;
}

/** What `render` receives: the native props of the root with the family's own attributes. */
export type RollingNumberRootProps = ComponentPropsWithRef<'data'> & {
  'data-ui': 'rolling-number';
  'data-part': 'root';
};

export interface RollingNumberProps extends Omit<
  ComponentPropsWithRef<'data'>,
  'children' | 'value'
> {
  /** The number. `null` draws the placeholder. */
  value: number | null;
  format?: Intl.NumberFormatOptions | undefined;
  trend?: RollingTrend | undefined;
  animated?: boolean | undefined;
  /** Drawn when `value` is `null` or not a finite number. */
  placeholder?: ReactNode;
  render?: ((props: RollingNumberRootProps) => ReactNode) | undefined;
}
