import { Component, DestroyRef, Directive, inject, input } from '@angular/core';

import { SlTracker } from './tracker';

/** The line above the bar: the name at the start, the summary at the end. */
@Directive({
  selector: '[slTrackerHeader]',
  standalone: true,
  host: { 'data-part': 'header', 'data-part-header': '' },
})
export class SlTrackerHeader {}

/** What the bar tracks; it names the grid. */
@Directive({
  selector: '[slTrackerLabel]',
  standalone: true,
  host: { 'data-part': 'label', 'data-part-label': '', '[id]': 'tracker.labelId' },
})
export class SlTrackerLabel {
  protected readonly tracker = inject(SlTracker);

  constructor() {
    this.tracker.hasLabel.set(true);
    inject(DestroyRef).onDestroy(() => this.tracker.hasLabel.set(false));
  }
}

/** The figure that sums the period up, "99.8% uptime"; it describes the grid. */
@Directive({
  selector: '[slTrackerSummary]',
  standalone: true,
  host: { 'data-part': 'summary', 'data-part-summary': '', '[id]': 'tracker.summaryId' },
})
export class SlTrackerSummary {
  protected readonly tracker = inject(SlTracker);

  constructor() {
    this.tracker.hasSummary.set(true);
    inject(DestroyRef).onDestroy(() => this.tracker.hasSummary.set(false));
  }
}

/** Where the period starts and ends, under the two ends of the bar. */
@Component({
  selector: '[slTrackerLegend]',
  standalone: true,
  template: '<span>{{ start() }}</span><span>{{ end() }}</span>',
  host: { 'data-part': 'legend', 'data-part-legend': '' },
})
export class SlTrackerLegend {
  /** Where the period starts, under the first block: "90 days ago". */
  readonly start = input.required<string>();
  /** Where it ends, under the last block: "Today". */
  readonly end = input.required<string>();
}
