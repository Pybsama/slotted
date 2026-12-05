import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimer } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

/* The pickup was due 12 minutes ago: past the deadline, the timer counts how late it is. */
const DUE = Date.now() - 12 * 60_000 - 5_000;

@Component({
  selector: 'app-timer-overdue',
  imports: [SlInline, SlStack, SlText, SlTimer],
  template: `
    <div slStack [gap]="3">
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Carrier pickup · Reno dock 4</p>
        <span slTimer [deadline]="due" label="Carrier pickup"></span>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Same pickup, in words</p>
        <span slTimer [deadline]="due" format="words" label="Carrier pickup"></span>
      </div>
    </div>
  `,
})
export class TimerOverdue {
  protected readonly due = DUE;
}
