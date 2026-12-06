import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlScrollWheel, SlScrollWheelColumn } from '@slotted/angular/scroll-wheel';

@Component({
  selector: 'app-scroll-wheel-sizes',
  imports: [SlInline, SlScrollWheel, SlScrollWheelColumn],
  template: `
    <div slInline align="center" [gap]="6">
      <div slScrollWheel aria-label="Small" size="sm">
        <div slScrollWheelColumn aria-label="Pallets" defaultValue="4" [options]="quantities"></div>
      </div>
      <div slScrollWheel aria-label="Medium">
        <div slScrollWheelColumn aria-label="Pallets" defaultValue="4" [options]="quantities"></div>
      </div>
      <div slScrollWheel aria-label="Large" size="lg">
        <div slScrollWheelColumn aria-label="Pallets" defaultValue="4" [options]="quantities"></div>
      </div>
    </div>
  `,
})
export class ScrollWheelSizes {
  protected readonly quantities = Array.from({ length: 20 }, (_, at) => ({
    label: `${at + 1} pallets`,
    value: String(at + 1),
  }));
}
