import { Component } from '@angular/core';
import { SlTimer, SlTimerRing } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

const SENT = Date.now();

/* With from, the ring draws the share of the minute still left. */
@Component({
  selector: 'app-timer-ring',
  imports: [SlText, SlTimer, SlTimerRing],
  template: `
    <p slText>
      Approve on your phone within
      <span
        slTimer
        [deadline]="sent + 60000"
        [from]="sent"
        label="Approve within"
        [warnAt]="20000"
        [dangerAt]="10000"
        ><span slTimerRing></span
      ></span>
    </p>
  `,
})
export class TimerRingExample {
  protected readonly sent = SENT;
}
