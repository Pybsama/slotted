import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { SlProgressCircle } from '@slotted/angular/progress-indicator';

import { SlTimer } from './timer';

const RING_TONE = { neutral: 'accent', warning: 'warning', danger: 'danger' } as const;

/**
 * The share of a countdown still left, as a ring beside the value. It draws
 * nothing when the length is unknown: a stopwatch, or a deadline without
 * `from`. The circle is a span, so the ring stays phrasing content inside a
 * sentence. The ring is decorative; the value is what is read.
 */
@Component({
  selector: 'span[slTimerRing]',
  standalone: true,
  imports: [SlProgressCircle],
  template: `@if (fraction() !== null) {
    <span slProgressCircle decorative size="sm" [tone]="tone()" [value]="fraction()! * 100"></span>
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    'data-part': 'ring',
    'data-part-ring': '',
    '[attr.hidden]': 'fraction() === null ? "" : null',
  },
})
export class SlTimerRing {
  private readonly timer = inject(SlTimer);

  protected readonly fraction = computed(() => this.timer.reading().fraction);
  protected readonly tone = computed(() => RING_TONE[this.timer.reading().tone]);
}
