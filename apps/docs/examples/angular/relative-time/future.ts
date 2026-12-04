import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const HOUR = 3_600_000;

function arrivals(now: number) {
  return [
    { id: 'SH-2207', carrier: 'Federal Shipping', at: now + 2 * HOUR + 15 * 60_000 },
    { id: 'SH-2208', carrier: 'United Package', at: now + 26 * HOUR },
    { id: 'SH-2209', carrier: 'Speedy Express', at: now + 4 * 24 * HOUR },
  ];
}

@Component({
  selector: 'app-relative-time-future',
  imports: [SlInline, SlRelativeTime, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (arrival of arrivals; track arrival.id) {
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>{{ arrival.id }} · {{ arrival.carrier }}</span>
          <span slText>Arrives <time slRelativeTime [value]="arrival.at"></time></span>
        </div>
      }
    </div>
  `,
})
export class RelativeTimeFuture {
  protected readonly arrivals = arrivals(Date.now());
}
