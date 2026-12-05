import { ChangeDetectionStrategy, Component, inject, ViewEncapsulation } from '@angular/core';

import { SlButton } from '@slotted/angular/button';
import {
  SlAlertDialog,
  SlAlertDialogAction,
  SlAlertDialogCancel,
  SlDialogBody,
  SlDialogFooter,
} from '@slotted/angular/dialog';

import {
  SlSessionTimeoutDescription,
  SlSessionTimeoutError,
  SlSessionTimeoutTimer,
  SlSessionTimeoutTitle,
} from './session-timeout-parts';
import { SlSessionWatch } from './session-watch';

/**
 * Warns before a session ends for inactivity, in an alert dialog led by a
 * dial of the time left. "Stay signed in" holds the focus and renews the
 * session, as Escape does; "Sign out" ends it in every tab. Activity on the
 * page during the warning does not dismiss it. For the application's own
 * look, write `slSessionWatch` on a `sl-alert-dialog` and compose the parts.
 */
@Component({
  selector: 'sl-session-timeout',
  standalone: true,
  exportAs: 'slSessionTimeout',
  imports: [
    SlAlertDialog,
    SlAlertDialogAction,
    SlAlertDialogCancel,
    SlButton,
    SlDialogBody,
    SlDialogFooter,
    SlSessionTimeoutDescription,
    SlSessionTimeoutError,
    SlSessionTimeoutTimer,
    SlSessionTimeoutTitle,
  ],
  hostDirectives: [
    {
      directive: SlSessionWatch,
      inputs: [
        'idleTimeout',
        'warningDuration',
        'expiresAt',
        'channel',
        'extendSession',
        'warnAt',
        'dangerAt',
        'format',
        'sessionMessages: messages',
      ],
      outputs: ['expire'],
    },
  ],
  template: `
    <sl-alert-dialog
      [open]="session.phase() === 'warning'"
      (openChangeRequest)="session.answer($event)"
    >
      <div slDialogBody>
        <div
          data-part="root"
          data-part-root=""
          data-ui="session-timeout"
          data-ui-session-timeout=""
          [attr.data-loading]="session.extending() ? '' : null"
        >
          <sl-session-timeout-timer></sl-session-timeout-timer>
          <h2 slSessionTimeoutTitle></h2>
          <p slSessionTimeoutDescription></p>
          <span slSessionTimeoutError></span>
        </div>
      </div>
      <footer slDialogFooter>
        <button
          slButton
          slAlertDialogAction
          tone="secondary"
          variant="outline"
          [disabled]="session.extending()"
        >
          {{ session.t('signOut') }}
        </button>
        <button slButton slAlertDialogCancel [loading]="session.extending()">
          {{ session.t('stay') }}
        </button>
      </footer>
    </sl-alert-dialog>
  `,
  styleUrl: '../../../styles/src/session-timeout/session-timeout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SlSessionTimeout {
  /** The session this warning draws; its state and answers. */
  readonly session = inject(SlSessionWatch);
}
