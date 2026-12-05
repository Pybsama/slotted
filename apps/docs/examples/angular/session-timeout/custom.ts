import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlAlertDialog,
  SlAlertDialogAction,
  SlAlertDialogCancel,
  SlDialogBody,
  SlDialogFooter,
  SlDialogHeader,
} from '@slotted/angular/dialog';
import { SlInline } from '@slotted/angular/inline';
import {
  SlSessionTimeoutDescription,
  SlSessionTimeoutError,
  SlSessionTimeoutTimer,
  SlSessionTimeoutTitle,
  SlSessionWatch,
} from '@slotted/angular/session-timeout';
import type { SessionEndReason } from '@slotted/angular/session-timeout';
import { SlText } from '@slotted/angular/typography';

const STATUS: Record<SessionEndReason | 'none', string> = {
  none: 'Not signed in.',
  timeout: 'Signed out after inactivity.',
  signOut: 'Signed out.',
  elsewhere: 'Signed out in another tab.',
};

/* The parts recomposed in the application's own look: a header, the ring in a row, its own words. */
@Component({
  selector: 'app-session-timeout-custom',
  imports: [
    SlAlertDialog,
    SlAlertDialogAction,
    SlAlertDialogCancel,
    SlButton,
    SlDialogBody,
    SlDialogFooter,
    SlDialogHeader,
    SlInline,
    SlSessionTimeoutDescription,
    SlSessionTimeoutError,
    SlSessionTimeoutTimer,
    SlSessionTimeoutTitle,
    SlSessionWatch,
    SlText,
  ],
  template: `
    <div slInline justify="between" align="center" [gap]="4">
      <p slText role="status" [tone]="signedIn() ? undefined : 'muted'">{{ status() }}</p>
      @if (signedIn()) {
        <sl-alert-dialog
          slSessionWatch
          #session="slSessionWatch"
          [idleTimeout]="10000"
          [warningDuration]="20000"
          [channel]="null"
          (expire)="onExpire($event)"
        >
          <header slDialogHeader>
            <h2 slSessionTimeoutTitle>Still working on the March close?</h2>
            <p slSessionTimeoutDescription>Your ledger stays locked while you are away.</p>
          </header>
          <div slDialogBody>
            <div slInline justify="between" align="center" [gap]="4">
              <p slText tone="muted">Signing out in</p>
              <sl-session-timeout-timer figure="ring"></sl-session-timeout-timer>
            </div>
            <span slSessionTimeoutError></span>
          </div>
          <footer slDialogFooter>
            <button
              slButton
              slAlertDialogAction
              tone="secondary"
              variant="ghost"
              [disabled]="session.extending()"
            >
              Sign out now
            </button>
            <button slButton slAlertDialogCancel [loading]="session.extending()">
              Keep working
            </button>
          </footer>
        </sl-alert-dialog>
      } @else {
        <button slButton variant="outline" (click)="signedIn.set(true)">Sign in</button>
      }
    </div>
  `,
})
export class SessionTimeoutCustom {
  protected readonly signedIn = signal(false);
  protected readonly ended = signal<SessionEndReason | 'none'>('none');

  protected readonly status = computed(() =>
    this.signedIn() ? 'Signed in · a custom warning in 10 seconds' : STATUS[this.ended()],
  );

  protected onExpire(reason: SessionEndReason) {
    this.ended.set(reason);
    this.signedIn.set(false);
  }
}
