import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';

import type { PartialMessages, TrackerMessages } from '@slotted/core/i18n';
import type { TrackerItem } from '@slotted/core/tracker';

import { injectTrackerDefaults, SlTrackerIdFactory } from './tracker-defaults';
import type { TrackerSize } from './tracker-defaults';

/**
 * A row of blocks, one status per period, with its name, its summary and
 * the ends of its period. The root holds the items; `slTrackerBar` draws them.
 */
@Component({
  selector: 'div[slTracker]',
  standalone: true,
  exportAs: 'slTracker',
  template: '<ng-content></ng-content>',
  styleUrl: '../../../styles/src/tracker/tracker.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-ui': 'tracker',
    'data-ui-tracker': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class SlTracker {
  /** One item per period, oldest first: a day, a build, a deploy. */
  readonly items = input.required<readonly TrackerItem[]>();
  readonly size = input<TrackerSize | undefined>(undefined);
  readonly messages = input<PartialMessages<TrackerMessages> | undefined>(undefined);
  /**
   * Whether a block answers a press, Enter and Space with `activate`. React
   * reads the same fact from whether a handler was passed; Angular cannot see
   * whether an output was subscribed, so the opt-in is stated.
   */
  readonly activatable = input(false, { transform: booleanAttribute });
  /** Emitted when an activatable block is pressed, with the items it stands for. */
  readonly activate = output<readonly TrackerItem[]>();

  private readonly defaults = injectTrackerDefaults();
  private readonly base = inject(SlTrackerIdFactory).next();

  readonly labelId = `${this.base}-label`;
  readonly summaryId = `${this.base}-summary`;
  readonly hasLabel = signal(false);
  readonly hasSummary = signal(false);

  protected readonly resolvedSize = computed(() => this.size() ?? this.defaults.size);
}
