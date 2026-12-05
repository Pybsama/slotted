import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimer } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

const MINUTE = 60_000;
const NOW = Date.now();

/* Three tickets against the same two-hour target: the tone follows what is left. */
const TICKETS = [
  { id: '4821', subject: 'Refund not received', due: NOW + 74 * MINUTE },
  { id: '4817', subject: 'Wrong size delivered', due: NOW + 22 * MINUTE },
  { id: '4809', subject: 'Card declined twice', due: NOW + 6 * MINUTE },
];

@Component({
  selector: 'app-timer-sla',
  imports: [SlInline, SlStack, SlText, SlTimer],
  template: `
    <div slStack [gap]="3">
      @for (ticket of tickets; track ticket.id) {
        <div slInline justify="between" align="baseline" [gap]="4">
          <p slText>#{{ ticket.id }} · {{ ticket.subject }}</p>
          <span
            slTimer
            [deadline]="ticket.due"
            [label]="'Reply to #' + ticket.id + ' due'"
            [warnAt]="30 * minute"
            [dangerAt]="10 * minute"
          ></span>
        </div>
      }
    </div>
  `,
})
export class TimerSla {
  protected readonly tickets = TICKETS;
  protected readonly minute = MINUTE;
}
