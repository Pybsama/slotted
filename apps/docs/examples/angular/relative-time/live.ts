import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlText } from '@slotted/angular/typography';

/* The page opened a moment ago: watch the seconds count, then the minute take over. */
@Component({
  selector: 'app-relative-time-live',
  imports: [SlInline, SlRelativeTime, SlText],
  template: `
    <div slInline justify="between" align="baseline" [gap]="4">
      <span slText>Inventory last synced</span>
      <time slRelativeTime [value]="opened" numeric="always"></time>
    </div>
  `,
})
export class RelativeTimeLive {
  protected readonly opened = Date.now();
}
