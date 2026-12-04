import { Component } from '@angular/core';
import { SlRelativeTime } from '@slotted/angular/relative-time';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-relative-time-basic',
  imports: [SlRelativeTime, SlText],
  template: `
    <p slText>Ernst Handel paid invoice INV-2041 <time slRelativeTime [value]="paid"></time>.</p>
  `,
})
export class RelativeTimeBasic {
  protected readonly paid = Date.now() - 42 * 60_000;
}
