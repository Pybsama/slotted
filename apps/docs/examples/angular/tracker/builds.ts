import { Component } from '@angular/core';
import {
  SlTracker,
  SlTrackerBar,
  SlTrackerHeader,
  SlTrackerLabel,
  SlTrackerLegend,
  SlTrackerSummary,
} from '@slotted/angular/tracker';
import type { TrackerItem } from '@slotted/angular/tracker';

const FAILURES: Record<number, string> = {
  6: 'Failed: lint',
  7: 'Failed: lint',
  19: 'Failed: e2e checkout',
  33: 'Failed: typecheck',
};
const FLAKY: Record<number, string> = { 12: 'Passed on retry', 27: 'Passed on retry' };

/* The last 40 builds of main: a build is a period too. */
const BUILDS: TrackerItem[] = Array.from({ length: 40 }, (_, index) => {
  const number = `#${4143 + index}`;

  if (FAILURES[index] !== undefined) {
    return { key: number, status: 'danger', label: number, detail: FAILURES[index] };
  }

  if (FLAKY[index] !== undefined) {
    return { key: number, status: 'warning', label: number, detail: FLAKY[index] };
  }

  return { key: number, status: 'success', label: number, detail: 'Passed' };
});

@Component({
  selector: 'app-tracker-builds',
  imports: [
    SlTracker,
    SlTrackerBar,
    SlTrackerHeader,
    SlTrackerLabel,
    SlTrackerLegend,
    SlTrackerSummary,
  ],
  template: `
    <div slTracker [items]="builds">
      <div slTrackerHeader>
        <span slTrackerLabel>storefront · main</span>
        <span slTrackerSummary>36 of 40 passed</span>
      </div>
      <div slTrackerBar></div>
      <div slTrackerLegend start="#4143" end="#4182"></div>
    </div>
  `,
})
export class TrackerBuilds {
  protected readonly builds = BUILDS;
}
