import { Component, computed, input, signal } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { SlButton } from '@slotted/angular/button';
import {
  SlAlertDialog,
  SlAlertDialogAction,
  SlAlertDialogCancel,
  SlDialogBody,
  SlDialogFooter,
  SlDialogHeader,
} from '@slotted/angular/dialog';
import { provideSlotted } from '@slotted/angular/i18n';
import { PT_BR } from '@slotted/core/i18n/pt-BR';
import type { SessionEndReason } from '@slotted/core/session-timeout';

import { SlSessionTimeout } from './session-timeout';
import {
  SlSessionTimeoutDescription,
  SlSessionTimeoutError,
  SlSessionTimeoutTimer,
  SlSessionTimeoutTitle,
} from './session-timeout-parts';
import {
  ANGULAR_SESSION_TIMEOUT_DOCS,
  ANGULAR_SESSION_TIMEOUT_TOKENS,
} from './session-timeout.docs';
import { SlSessionWatch } from './session-watch';

const SECOND = 1_000;
const ENDED: Record<SessionEndReason, string> = {
  timeout: 'Signed out after inactivity.',
  signOut: 'Signed out.',
  elsewhere: 'Signed out in another tab.',
};

type SceneMode = 'default' | 'deadline' | 'renew' | 'custom';

/**
 * One demonstration, opened from Sign in: an alert dialog is modal, so a
 * scene that stood open would take the whole page over.
 */
@Component({
  selector: 'sb-session-scene',
  imports: [
    SlAlertDialog,
    SlAlertDialogAction,
    SlAlertDialogCancel,
    SlButton,
    SlDialogBody,
    SlDialogFooter,
    SlDialogHeader,
    SlSessionTimeout,
    SlSessionTimeoutDescription,
    SlSessionTimeoutError,
    SlSessionTimeoutTimer,
    SlSessionTimeoutTitle,
    SlSessionWatch,
  ],
  template: `
    <section class="slotted-demo-scene">
      <header class="slotted-demo-scene__header">
        <span class="slotted-demo-scene__label">{{ label() }}</span>
        <span class="slotted-demo-scene__note">{{ note() }}</span>
      </header>
      <div class="slotted-demo-stage" data-align="start" data-layout="stack">
        <p role="status">{{ status() }}</p>
        @if (signedIn() && mode() === 'custom') {
          <sl-alert-dialog
            slSessionWatch
            #session="slSessionWatch"
            [idleTimeout]="idleTimeout()"
            [warningDuration]="20000"
            [channel]="null"
            (expire)="onExpire($event)"
          >
            <header slDialogHeader>
              <h2 slSessionTimeoutTitle>Still working on the March close?</h2>
              <p slSessionTimeoutDescription>Your ledger stays locked while you are away.</p>
            </header>
            <div slDialogBody>
              <sl-session-timeout-timer figure="ring"></sl-session-timeout-timer>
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
        }
        @if (signedIn() && mode() !== 'custom') {
          <sl-session-timeout
            [idleTimeout]="idleTimeout()"
            [warningDuration]="warningDuration()"
            [expiresAt]="mode() === 'deadline' ? expiresAt() : undefined"
            [channel]="channel()"
            [extendSession]="extend"
            (expire)="onExpire($event)"
          ></sl-session-timeout>
        }
        @if (!signedIn()) {
          <button slButton size="sm" variant="outline" (click)="signIn()">Sign in</button>
        }
      </div>
    </section>
  `,
})
class SessionScene {
  readonly label = input.required<string>();
  readonly note = input.required<string>();
  readonly mode = input<SceneMode>('default');
  readonly warningDuration = input(20 * SECOND);
  readonly channel = input<string | null>(null);

  protected readonly signedIn = signal(false);
  protected readonly status = signal('Not signed in.');
  protected readonly expiresAt = signal(0);
  private attempts = 0;

  protected readonly idleTimeout = computed(() =>
    this.mode() === 'deadline' ? 15 * 60 * SECOND : 10 * SECOND,
  );

  /* The deadline returns the next token's end; the renewal fails every other time. */
  protected readonly extend = () => {
    if (this.mode() === 'deadline') {
      const next = Date.now() + 40 * SECOND;

      this.expiresAt.set(next);

      return next;
    }

    if (this.mode() !== 'renew') return undefined;

    this.attempts += 1;

    const attempt = this.attempts;

    return new Promise<void>((resolve, reject) => {
      setTimeout(
        () => (attempt % 2 === 1 ? reject(new Error('Network error')) : resolve()),
        SECOND,
      );
    });
  };

  protected signIn() {
    this.expiresAt.set(Date.now() + 40 * SECOND);
    this.status.set('Signed in · leave the page alone for 10 seconds.');
    this.signedIn.set(true);
  }

  protected onExpire(reason: SessionEndReason) {
    this.status.set(ENDED[reason]);
    this.signedIn.set(false);
  }
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_SESSION_TIMEOUT_DOCS.sessionTimeout.scenes, {
    playground: Playground,
    idle: Idle,
    deadline: Deadline,
    renew: Renew,
    tabs: Tabs,
    locale: Locale,
    custom: Custom,
    accessibility: Accessibility,
  }) as never;

const meta: Meta = {
  title: 'Components/Session timeout',
  component: SlSessionTimeout,
  decorators: [moduleMetadata({ imports: [SessionScene] })],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Session timeout',
        description: 'Warns before a session ends for inactivity, with a dial of the time left.',
        framework: 'Angular',
        ...ANGULAR_SESSION_TIMEOUT_DOCS.sessionTimeout,
        tokens: ANGULAR_SESSION_TIMEOUT_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj;

const story = (id: string, template: string): Story => ({
  parameters: scenario(id),
  render: () => ({ template }),
});

export const Playground = story(
  'playground',
  `<sb-session-scene label="Ten seconds idle" note="The warning lasts 20 seconds."></sb-session-scene>`,
);

export const Idle = story(
  'idle',
  `<sb-session-scene label="Activity starts again" note="Move the pointer before the warning to restart."></sb-session-scene>`,
);

export const Deadline = story(
  'deadline',
  `<sb-session-scene mode="deadline" label="A 40-second token" note="The warning opens at 20 seconds, whatever the activity."></sb-session-scene>`,
);

export const Renew = story(
  'renew',
  `<sb-session-scene mode="renew" label="The first renewal fails" note="Stay loads, then the error line speaks."></sb-session-scene>`,
);

export const Tabs = story(
  'tabs',
  `<sb-session-scene channel="slotted-storybook-session" label="Two tabs" note="Open this story in a second tab and sign in."></sb-session-scene>`,
);

export const Locale: Story = {
  ...story(
    'locale',
    `<sb-session-scene label="Portuguese" note="Every word from the pt-BR catalog."></sb-session-scene>`,
  ),
  decorators: [
    moduleMetadata({
      providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
    }),
  ],
};

export const Custom = story(
  'custom',
  `<sb-session-scene mode="custom" label="An own look" note="A header, the ring in a row, its own words."></sb-session-scene>`,
);

export const Accessibility = story(
  'accessibility',
  `<sb-session-scene [warningDuration]="60000" label="A minute to answer" note="Focus on Stay signed in; the time left is said every 30 seconds."></sb-session-scene>`,
);
