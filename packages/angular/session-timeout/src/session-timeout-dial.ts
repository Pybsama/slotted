import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { SESSION_DIAL_SIZE, sessionDialTicks } from '@slotted/core/session-timeout';

import { SlTimer } from '@slotted/angular/timer';

import { SlSessionWatch } from './session-watch';

/**
 * Sixty second-ticks around the timer's digits, lit for the share of the
 * warning left. Written inside the timer, so it reads the timer's own reading
 * and tone; hidden from assistive technology, which hears the timer.
 */
@Component({
  selector: 'span[slSessionTimeoutDial]',
  standalone: true,
  template: `<svg focusable="false" [attr.viewBox]="viewBox">
      @for (tick of ticks(); track $index) {
        <line
          [attr.data-head]="tick.head ? '' : null"
          [attr.data-major]="tick.major ? '' : null"
          [attr.data-on]="tick.on ? '' : null"
          [attr.x1]="tick.x1"
          [attr.x2]="tick.x2"
          [attr.y1]="tick.y1"
          [attr.y2]="tick.y2"
        ></line>
      }
    </svg>
    <span data-part="caption" data-part-caption="">{{
      caption() ?? session.t('remaining')
    }}</span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    'data-part': 'dial',
    'data-part-dial': '',
  },
})
export class SlSessionTimeoutDial {
  /** The word under the digits. Default the catalog's `remaining`. */
  readonly caption = input<string | undefined>(undefined);

  protected readonly session = inject(SlSessionWatch);

  private readonly timer = inject(SlTimer);

  protected readonly viewBox = `0 0 ${String(SESSION_DIAL_SIZE)} ${String(SESSION_DIAL_SIZE)}`;
  protected readonly ticks = computed(() => sessionDialTicks(this.timer.reading().fraction ?? 0));
}
