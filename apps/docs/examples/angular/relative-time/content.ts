import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-relative-time-content',
  imports: [SlInline, SlRelativeTime, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Contract renewal</span>
        <time slRelativeTime [value]="renewal" [absoluteAfter]="null"></time>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Last login, read as a number</span>
        <time slRelativeTime [value]="login" numeric="always"></time>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Delivery not yet scheduled</span>
        <time slRelativeTime value="">—</time>
      </div>
    </div>
  `,
})
export class RelativeTimeContent {
  protected readonly renewal = Date.now() + 400 * 24 * 3_600_000;
  protected readonly login = Date.now() - 26 * 3_600_000;
}
