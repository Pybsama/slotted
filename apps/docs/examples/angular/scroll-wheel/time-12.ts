import { Component } from '@angular/core';
import {
  SlScrollWheel,
  SlScrollWheelColumn,
  SlScrollWheelSeparator,
} from '@slotted/angular/scroll-wheel';

@Component({
  selector: 'app-scroll-wheel-time-12',
  imports: [SlScrollWheel, SlScrollWheelColumn, SlScrollWheelSeparator],
  template: `
    <div slScrollWheel aria-label="Pickup time">
      <div
        slScrollWheelColumn
        aria-label="Hour"
        defaultValue="4"
        loop
        name="hour"
        [options]="hours"
      ></div>
      <span slScrollWheelSeparator>:</span>
      <div
        slScrollWheelColumn
        aria-label="Minute"
        defaultValue="30"
        loop
        name="minute"
        [options]="minutes"
      ></div>
      <div
        slScrollWheelColumn
        aria-label="Period"
        defaultValue="pm"
        name="period"
        [options]="periods"
      ></div>
    </div>
  `,
})
export class ScrollWheelTime12 {
  protected readonly hours = Array.from({ length: 12 }, (_, at) => ({
    label: String(at + 1),
    value: String(at + 1),
  }));
  protected readonly minutes = Array.from({ length: 12 }, (_, at) => {
    const label = String(at * 5).padStart(2, '0');

    return { label, value: label };
  });
  protected readonly periods = [
    { label: 'AM', value: 'am' },
    { label: 'PM', value: 'pm' },
  ];
}
