import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* One instant ten days ago, under three thresholds. */
@Component({
  selector: 'app-relative-time-threshold',
  imports: [SlInline, SlRelativeTime, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>After one day</span>
        <time slRelativeTime [value]="received" [absoluteAfter]="1"></time>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>After a week (default)</span>
        <time slRelativeTime [value]="received"></time>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Never</span>
        <time slRelativeTime [value]="received" [absoluteAfter]="null"></time>
      </div>
    </div>
  `,
})
export class RelativeTimeThreshold {
  protected readonly received = Date.now() - 10 * 24 * 3_600_000;
}
