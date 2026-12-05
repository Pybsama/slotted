import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlSessionTimeout } from '@slotted/angular/session-timeout';
import type { SessionEndReason } from '@slotted/angular/session-timeout';
import { SlText } from '@slotted/angular/typography';

const STATUS: Record<SessionEndReason | 'none', string> = {
  none: 'Not signed in.',
  timeout: 'Signed out after inactivity.',
  signOut: 'Signed out.',
  elsewhere: 'Signed out in another tab.',
};

/* The first renewal fails after a second, as a lost connection would; the next one succeeds. */
@Component({
  selector: 'app-session-timeout-renew',
  imports: [SlButton, SlInline, SlSessionTimeout, SlText],
  template: `
    <div slInline justify="between" align="center" [gap]="4">
      <p slText role="status" [tone]="signedIn() ? undefined : 'muted'">{{ status() }}</p>
      @if (signedIn()) {
        <sl-session-timeout
          [idleTimeout]="idleTimeout"
          [warningDuration]="20000"
          [channel]="null"
          [extendSession]="extend"
          (expire)="onExpire($event)"
        ></sl-session-timeout>
      } @else {
        <button slButton variant="outline" (click)="signIn()">Sign in</button>
      }
    </div>
  `,
})
export class SessionTimeoutRenew {
  protected readonly signedIn = signal(false);
  protected readonly ended = signal<SessionEndReason | 'none'>('none');
  protected readonly idleTimeout = 10_000;
  protected readonly attempts = signal(0);

  protected readonly extend = () => {
    const attempt = this.attempts() + 1;

    this.attempts.set(attempt);

    return new Promise<void>((resolve, reject) => {
      setTimeout(() => (attempt % 2 === 1 ? reject(new Error('Network error')) : resolve()), 1_000);
    });
  };

  protected readonly status = computed(() =>
    this.signedIn() ? 'Signed in · ' + this.attempts() + ' renewal attempts' : STATUS[this.ended()],
  );

  protected signIn() {
    this.signedIn.set(true);
  }

  protected onExpire(reason: SessionEndReason) {
    this.ended.set(reason);
    this.signedIn.set(false);
  }
}
