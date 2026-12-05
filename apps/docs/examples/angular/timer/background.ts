import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimer } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

const STARTED = Date.now();

/* Switch to another tab and come back: the time is read from the clock, so it never falls behind. */
@Component({
  selector: 'app-timer-background',
  imports: [SlInline, SlStack, SlText, SlTimer],
  template: `
    <div slStack [gap]="3">
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Inventory count started</p>
        <span slTimer label="Inventory count running"></span>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Count locks in</p>
        <span slTimer [deadline]="locks" label="Count locks in"></span>
      </div>
    </div>
  `,
})
export class TimerBackground {
  protected readonly locks = STARTED + 10 * 60_000;
}
