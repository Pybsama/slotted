import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlText } from '@slotted/angular/typography';

/* A report renders the clock it was generated with, and does not move. */
@Component({
  selector: 'app-relative-time-server',
  imports: [SlInline, SlRelativeTime, SlText],
  template: `
    <div slInline justify="between" align="baseline" [gap]="4">
      <span slText>Books closed</span>
      <time slRelativeTime [value]="closed" [now]="generated" [live]="false" timeZone="UTC"></time>
    </div>
  `,
})
export class RelativeTimeServer {
  protected readonly generated = Date.UTC(2026, 2, 12, 9, 30);
  protected readonly closed = Date.UTC(2026, 2, 12, 6, 0);
}
