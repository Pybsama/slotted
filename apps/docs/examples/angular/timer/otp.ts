import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlTimer } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

const WAIT = 60_000;

/* A new code can be asked for once the last one expires; asking sets a new deadline. */
@Component({
  selector: 'app-timer-otp',
  imports: [SlButton, SlInline, SlText, SlTimer],
  template: `
    <div slInline justify="between" align="center" [gap]="4">
      <p slText tone="muted">
        Code sent to ••• 4471.
        @if (!expired()) {
          New code in
          <span
            slTimer
            [deadline]="sentAt() + wait"
            label="New code available in"
            (complete)="expired.set(true)"
          ></span>
        }
      </p>
      <button slButton variant="outline" [disabled]="!expired()" (click)="resend()">
        Resend code
      </button>
    </div>
  `,
})
export class TimerOtp {
  protected readonly wait = WAIT;
  protected readonly sentAt = signal(Date.now());
  protected readonly expired = signal(false);

  protected resend() {
    this.sentAt.set(Date.now());
    this.expired.set(false);
  }
}
