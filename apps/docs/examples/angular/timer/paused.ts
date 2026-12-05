import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlTimer } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

/* A picking wave on hold: the countdown keeps what is left and resumes from it. */
@Component({
  selector: 'app-timer-paused',
  imports: [SlButton, SlInline, SlText, SlTimer],
  template: `
    <div slInline justify="between" align="center" [gap]="4">
      <p slText>
        Wave 12 closes in
        <span
          slTimer
          [duration]="25 * 60000"
          [running]="running()"
          label="Wave 12 closes in"
        ></span>
      </p>
      <button slButton variant="outline" (click)="running.set(!running())">
        {{ running() ? 'Hold wave' : 'Resume wave' }}
      </button>
    </div>
  `,
})
export class TimerPaused {
  protected readonly running = signal(false);
}
