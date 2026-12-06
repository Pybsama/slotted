import { createWheelColumn, LOOP_COPIES, middleRow, optionOf } from '@slotted/core/scroll-wheel';
import type { WheelColumnHandle, WheelKeyEvent } from '@slotted/core/scroll-wheel';
import type { ChangeReason } from '@slotted/core/state';
import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import type { ScrollWheelOption } from './scroll-wheel.types';

interface WheelColumnOptions {
  readonly choose: (option: number, reason: ChangeReason, source: unknown) => void;
  readonly columnRef: RefObject<HTMLDivElement | null>;
  readonly disabled: boolean;
  /** The option the column holds. */
  readonly index: number;
  readonly loop: boolean;
  readonly options: readonly ScrollWheelOption[];
  readonly pageStep: number;
  readonly perspective: boolean;
}

/**
 * One column's rows and its motion. The motion is core's `createWheelColumn`,
 * handed the state of each render; this hook draws the rows and marks the one
 * the controller puts on the center line.
 */
export function useWheelColumn(options: WheelColumnOptions) {
  const { choose, columnRef, disabled, index, loop, pageStep, perspective } = options;
  const count = options.options.length;
  const [centered, setCentered] = useState(() => middleRow(index, count, loop));
  const handle = useRef<WheelColumnHandle | null>(null);
  const chooseRef = useRef(choose);
  chooseRef.current = choose;

  useLayoutEffect(() => {
    const column = columnRef.current;
    if (column === null) return;

    const created = createWheelColumn(column, {
      onCentered: setCentered,
      onChoose: (option, reason, source) => chooseRef.current(option, reason, source),
    });
    handle.current = created;

    return () => {
      created.destroy();
      handle.current = null;
    };
  }, [columnRef]);

  /* Every render hands the controller what the column holds now. */
  useLayoutEffect(() => {
    handle.current?.update({
      disabled: options.options.map((option) => option.disabled === true),
      index,
      inert: disabled,
      labels: options.options.map((option) => option.label),
      loop,
      pageStep,
      perspective,
    });
  });

  const rows = Array.from({ length: loop ? count * LOOP_COPIES : count }, (_, row) => {
    const entry = options.options[optionOf(row, count)];

    return {
      centered: row === centered,
      disabled: entry?.disabled === true,
      key: row,
      label: entry?.label ?? '',
      row,
    };
  });

  return {
    onKeyDown: (event: WheelKeyEvent) => handle.current?.keydown(event),
    press: (row: number, event: unknown) => handle.current?.press(row, event),
    rows,
  };
}
