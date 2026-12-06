import { Directive } from '@angular/core';

/** A mark between two columns, on the center line: the colon of a time. Read by neither. */
@Directive({
  selector: '[slScrollWheelSeparator]',
  standalone: true,
  host: {
    'aria-hidden': 'true',
    'data-part': 'separator',
    'data-part-separator': '',
  },
})
export class SlScrollWheelSeparator {}
