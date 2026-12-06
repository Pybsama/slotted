import type { ScrollWheelSeparatorProps } from './scroll-wheel.types';

/** A mark between two columns, on the center line: the colon of a time. Read by neither. */
export function ScrollWheelSeparator(props: ScrollWheelSeparatorProps) {
  return <span aria-hidden="true" {...props} data-part="separator" data-part-separator="" />;
}
