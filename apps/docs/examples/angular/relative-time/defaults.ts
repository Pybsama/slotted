import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { provideRelativeTimeDefaults, SlRelativeTime } from '@slotted/angular/relative-time';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const DAY = 24 * 3_600_000;

/* The audit log writes short distances and never the date itself; one entry states its own. */
@Component({
  selector: 'app-relative-time-defaults',
  imports: [SlInline, SlRelativeTime, SlStack, SlText],
  providers: [provideRelativeTimeDefaults({ format: 'short', absoluteAfter: null })],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Price list approved</span>
        <time slRelativeTime [value]="approved"></time>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Credit limit raised</span>
        <time slRelativeTime [value]="raised"></time>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Account created</span>
        <time slRelativeTime [value]="created" [absoluteAfter]="30"></time>
      </div>
    </div>
  `,
})
export class RelativeTimeDefaults {
  protected readonly approved = Date.now() - 40 * 60_000;
  protected readonly raised = Date.now() - 45 * DAY;
  protected readonly created = Date.now() - 400 * DAY;
}
