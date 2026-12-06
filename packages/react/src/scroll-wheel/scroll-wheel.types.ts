import type { ChangeRequest } from '@slotted/core/state';
import type { ComponentPropsWithRef, ReactNode } from 'react';

/** The type step and the row height of the wheel. */
export type ScrollWheelSize = 'sm' | 'md' | 'lg';

/** One option of a column: the value it posts and the words it shows. */
export interface ScrollWheelOption {
  readonly value: string;
  readonly label: string;
  /** Drawn, and skipped by keys and by a scroll that settles on it. */
  readonly disabled?: boolean | undefined;
}

export interface ScrollWheelProps extends ComponentPropsWithRef<'div'> {
  children?: ReactNode;
  size?: ScrollWheelSize | undefined;
  /** How many rows stand in view, the center one included. Odd. Default 5. */
  rows?: number | undefined;
  /** Turns each option by its distance from the center line, as on a drum. */
  perspective?: boolean | undefined;
  /** Disables every column. */
  disabled?: boolean | undefined;
}

export interface ScrollWheelColumnProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'defaultValue' | 'onChange'
> {
  options: readonly ScrollWheelOption[];
  value?: string | undefined;
  /** The first enabled option when absent. */
  defaultValue?: string | undefined;
  onValueChange?: ((value: string, request: ChangeRequest<string>) => void) | undefined;
  /** The column wraps from its last option to its first, as minutes do. */
  loop?: boolean | undefined;
  /** How many options PageUp and PageDown move. Default 5. */
  pageStep?: number | undefined;
  disabled?: boolean | undefined;
  /** Posts the value under this name with the form around the wheel. */
  name?: string | undefined;
}

export type ScrollWheelSeparatorProps = ComponentPropsWithRef<'span'>;

/** What the wheel hands each column. */
export interface ScrollWheelContextValue {
  readonly disabled: boolean;
  readonly perspective: boolean;
}
