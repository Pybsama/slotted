import '@slotted/styles/scroll-wheel/scroll-wheel.css';

import { createContext, useContext, useMemo } from 'react';
import type { CSSProperties } from 'react';

import type { ScrollWheelContextValue, ScrollWheelProps } from './scroll-wheel.types';

const ScrollWheelContext = createContext<ScrollWheelContextValue | undefined>(undefined);

/** What the wheel around a column says. A column outside one has no center line to snap to. */
export function useScrollWheel(): ScrollWheelContextValue {
  const context = useContext(ScrollWheelContext);
  if (context === undefined) {
    throw new Error('ScrollWheelColumn must be rendered inside a ScrollWheel.');
  }

  return context;
}

/**
 * Columns of options that scroll and snap, side by side, the option on the
 * center line of each chosen. The root groups them and draws the band of the
 * center line behind every column and separator, so the row reads as one
 * value.
 */
export function ScrollWheel({
  children,
  disabled = false,
  perspective = false,
  rows,
  size = 'md',
  style,
  ...nativeProps
}: ScrollWheelProps) {
  const context = useMemo(() => ({ disabled, perspective }), [disabled, perspective]);
  const rowStyle =
    rows === undefined
      ? style
      : ({ ...style, '--slotted-scroll-wheel-rows': rows } as CSSProperties);

  return (
    <div
      role="group"
      {...nativeProps}
      data-disabled={disabled ? '' : undefined}
      data-part="root"
      data-part-root=""
      data-perspective={perspective ? '' : undefined}
      data-size={size}
      data-ui="scroll-wheel"
      data-ui-scroll-wheel=""
      style={rowStyle}
    >
      <div aria-hidden="true" data-part="indicator" data-part-indicator="" />
      <ScrollWheelContext value={context}>{children}</ScrollWheelContext>
    </div>
  );
}
