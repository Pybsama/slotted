import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

/* From seconds to years: the distance, then the date itself after a week. */
function events(now: number) {
  return [
    { id: 'e1', text: 'Order SO-10431 was placed by QUICK-Stop', at: now },
    { id: 'e2', text: 'Pick list printed at Reno', at: now - 4 * MINUTE },
    { id: 'e3', text: 'Order SO-10428 shipped from Columbus', at: now - 130 * MINUTE },
    { id: 'e4', text: 'Return RMA-311 received', at: now - DAY - 3 * 60 * MINUTE },
    { id: 'e5', text: 'Supplier Exotic Liquids updated its prices', at: now - 3 * DAY },
    { id: 'e6', text: 'Warehouse Savannah opened', at: now - 23 * DAY },
    { id: 'e7', text: 'Customer Alfreds Futterkiste joined', at: now - 3 * 365 * DAY },
  ];
}

@Component({
  selector: 'app-relative-time-feed',
  imports: [SlInline, SlRelativeTime, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      @for (event of events; track event.id) {
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>{{ event.text }}</span>
          <span slText size="sm" tone="muted"><time slRelativeTime [value]="event.at"></time></span>
        </div>
      }
    </div>
  `,
})
export class RelativeTimeFeed {
  protected readonly events = events(Date.now());
}
