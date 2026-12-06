import { useRef } from 'react';
import type { KeyboardEvent } from 'react';

import { usePickerValue } from '../picker-panel/use-picker-value';
import { useScrollWheel } from './scroll-wheel';
import type { ScrollWheelColumnProps, ScrollWheelOption } from './scroll-wheel.types';
import { useWheelColumn } from './use-wheel-column';

/**
 * One column of a wheel: a spinbutton whose options scroll under the center
 * line. A scroll commits the option it settles on; a key or a press on an
 * option commits at once and scrolls to it.
 */
export function ScrollWheelColumn({
  defaultValue,
  disabled,
  loop = false,
  name,
  onKeyDown,
  onValueChange,
  options,
  pageStep = 5,
  ref,
  value,
  ...nativeProps
}: ScrollWheelColumnProps) {
  const wheel = useScrollWheel();
  const columnRef = useRef<HTMLDivElement | null>(null);

  const { held, requestValue } = usePickerValue({
    defaultValue: defaultValue ?? firstEnabled(options),
    equals: Object.is,
    onValueChange,
    rootRef: columnRef,
    value,
  });

  const off = disabled === true || wheel.disabled;
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === held),
  );
  const column = useWheelColumn({
    choose: (option, reason, source) => {
      const next = options[option];
      if (next !== undefined) requestValue(next.value, reason, source);
    },
    columnRef,
    disabled: off,
    index,
    loop,
    options,
    pageStep,
    perspective: wheel.perspective,
  });

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (!event.defaultPrevented) column.onKeyDown(event);
  }

  return (
    <div
      {...nativeProps}
      aria-disabled={off ? true : undefined}
      aria-valuemax={options.length}
      aria-valuemin={1}
      aria-valuenow={index + 1}
      aria-valuetext={options[index]?.label}
      data-disabled={off ? '' : undefined}
      data-loop={loop ? '' : undefined}
      data-part="column"
      data-part-column=""
      onKeyDown={handleKeyDown}
      ref={(element: HTMLDivElement | null) => {
        columnRef.current = element;
        if (typeof ref === 'function') ref(element);
        else if (ref !== null && ref !== undefined) ref.current = element;
      }}
      role="spinbutton"
      tabIndex={off ? -1 : 0}
    >
      {column.rows.map((row) => (
        <div
          key={row.key}
          aria-hidden="true"
          data-centered={row.centered ? '' : undefined}
          data-disabled={row.disabled ? '' : undefined}
          data-part="option"
          data-part-option=""
          onClick={(event) => column.press(row.row, event)}
        >
          {row.label}
        </div>
      ))}
      {name !== undefined && <input disabled={off} name={name} type="hidden" value={held} />}
    </div>
  );
}

function firstEnabled(options: readonly ScrollWheelOption[]): string {
  return (options.find((option) => option.disabled !== true) ?? options[0])?.value ?? '';
}
