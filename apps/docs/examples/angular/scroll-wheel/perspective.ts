import { Component } from '@angular/core';
import {
  SlScrollWheel,
  SlScrollWheelColumn,
  SlScrollWheelSeparator,
} from '@slotted/angular/scroll-wheel';

const pad = (value: number) => String(value).padStart(2, '0');

@Component({
  selector: 'app-scroll-wheel-perspective',
  imports: [SlScrollWheel, SlScrollWheelColumn, SlScrollWheelSeparator],
  template: `
    <div slScrollWheel aria-label="Alarm" perspective size="lg">
      <div slScrollWheelColumn aria-label="Hour" defaultValue="06" loop [options]="hours"></div>
      <span slScrollWheelSeparator>:</span>
      <div slScrollWheelColumn aria-label="Minute" defaultValue="30" loop [options]="minutes"></div>
    </div>
  `,
})
export class ScrollWheelPerspective {
  protected readonly hours = Array.from({ length: 24 }, (_, hour) => ({
    label: pad(hour),
    value: pad(hour),
  }));
  protected readonly minutes = Array.from({ length: 60 }, (_, minute) => ({
    label: pad(minute),
    value: pad(minute),
  }));
}
