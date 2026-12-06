import { Component } from '@angular/core';
import { SlScrollWheel, SlScrollWheelColumn } from '@slotted/angular/scroll-wheel';

const BOOKED = new Set(['09:30', '10:30', '11:00', '13:30']);

@Component({
  selector: 'app-scroll-wheel-disabled-options',
  imports: [SlScrollWheel, SlScrollWheelColumn],
  template: `
    <div slScrollWheel aria-label="Dock appointment">
      <div
        slScrollWheelColumn
        aria-label="Dock 3 slot"
        defaultValue="10:00"
        [options]="slots"
      ></div>
    </div>
  `,
})
export class ScrollWheelDisabledOptions {
  protected readonly slots = Array.from({ length: 16 }, (_, at) => {
    const minutes = 8 * 60 + at * 30;
    const hour = String(Math.floor(minutes / 60)).padStart(2, '0');
    const label = `${hour}:${String(minutes % 60).padStart(2, '0')}`;

    return { disabled: BOOKED.has(label), label, value: label };
  });
}
