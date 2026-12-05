import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlTimer } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

/* A call's handling time: starting, pausing, and reset() through the exported timer. */
@Component({
  selector: 'app-timer-stopwatch',
  imports: [SlButton, SlInline, SlText, SlTimer],
  template: `
    <div slInline justify="between" align="center" [gap]="4">
      <p slText>
        Handling time
        <span
          slTimer
          #watch="slTimer"
          [running]="running()"
          label="Handling time"
          [warnAt]="5 * 60000"
        ></span>
      </p>
      <div slInline [gap]="2">
        <button slButton variant="outline" (click)="running.set(!running())">
          {{ running() ? 'Pause' : 'Start' }}
        </button>
        <button slButton variant="ghost" (click)="running.set(false); watch.reset()">Reset</button>
      </div>
    </div>
  `,
})
export class TimerStopwatch {
  protected readonly running = signal(false);
}
