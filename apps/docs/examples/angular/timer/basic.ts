import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlTimer } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

const MINUTE = 60_000;
/* The ticket arrived 46 minutes ago and its first reply is due within two hours. */
const DUE = Date.now() + 74 * MINUTE;

@Component({
  selector: 'app-timer-basic',
  imports: [SlInline, SlText, SlTimer],
  template: `
    <div slInline justify="between" align="baseline" [gap]="4">
      <p slText>First reply due · #4821</p>
      <span
        slTimer
        [deadline]="due"
        label="First reply due"
        [warnAt]="30 * minute"
        [dangerAt]="10 * minute"
      ></span>
    </div>
  `,
})
export class TimerBasic {
  protected readonly due = DUE;
  protected readonly minute = MINUTE;
}
