import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { provideSlotted } from '@slotted/angular/i18n';
import { SlInline } from '@slotted/angular/inline';
import { SlSessionTimeout } from '@slotted/angular/session-timeout';
import type { SessionEndReason } from '@slotted/angular/session-timeout';
import { SlText } from '@slotted/angular/typography';
import { PT_BR } from '@slotted/core/i18n/pt-BR';

const STATUS: Record<SessionEndReason | 'none', string> = {
  none: 'Not signed in.',
  timeout: 'Signed out after inactivity.',
  signOut: 'Signed out.',
  elsewhere: 'Signed out in another tab.',
};

/* The warning's words come from the catalog of the locale in force. */
@Component({
  selector: 'app-session-timeout-locale',
  imports: [SlButton, SlInline, SlSessionTimeout, SlText],
  providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
  template: `
    <div slInline justify="between" align="center" [gap]="4">
      <p slText role="status" [tone]="signedIn() ? undefined : 'muted'">{{ status() }}</p>
      @if (signedIn()) {
        <sl-session-timeout
          [idleTimeout]="idleTimeout"
          [warningDuration]="20000"
          [channel]="null"
          (expire)="onExpire($event)"
        ></sl-session-timeout>
      } @else {
        <button slButton variant="outline" (click)="signIn()">Sign in</button>
      }
    </div>
  `,
})
export class SessionTimeoutLocale {
  protected readonly signedIn = signal(false);
  protected readonly ended = signal<SessionEndReason | 'none'>('none');
  protected readonly idleTimeout = 10_000;

  protected readonly status = computed(() =>
    this.signedIn() ? 'Signed in · pt-BR' : STATUS[this.ended()],
  );

  protected signIn() {
    this.signedIn.set(true);
  }

  protected onExpire(reason: SessionEndReason) {
    this.ended.set(reason);
    this.signedIn.set(false);
  }
}
