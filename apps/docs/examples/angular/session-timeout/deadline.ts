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

/* The token ends 40 seconds after signing in: the warning opens at 20, whatever the activity. */
@Component({
  selector: 'app-session-timeout-deadline',
  imports: [SlButton, SlInline, SlSessionTimeout, SlText],
  template: `
    <div slInline justify="between" align="center" [gap]="4">
      <p slText role="status" [tone]="signedIn() ? undefined : 'muted'">{{ status() }}</p>
      @if (signedIn()) {
        <sl-session-timeout
          [idleTimeout]="idleTimeout"
          [warningDuration]="20000"
          [expiresAt]="expiresAt()"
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
export class SessionTimeoutDeadline {
  protected readonly signedIn = signal(false);
  protected readonly ended = signal<SessionEndReason | 'none'>('none');
  protected readonly idleTimeout = 15 * 60_000;
  protected readonly expiresAt = signal(0);
  protected readonly until = () => new Date(this.expiresAt()).toLocaleTimeString('en-US');

  protected readonly extend = () => {
    const next = Date.now() + 40_000;

    this.expiresAt.set(next);

    return next;
  };

  protected readonly status = computed(() =>
    this.signedIn() ? 'Token valid until ' + this.until() : STATUS[this.ended()],
  );

  protected signIn() {
    this.expiresAt.set(Date.now() + 40_000);
    this.signedIn.set(true);
  }

  protected onExpire(reason: SessionEndReason) {
    this.ended.set(reason);
    this.signedIn.set(false);
  }
}
