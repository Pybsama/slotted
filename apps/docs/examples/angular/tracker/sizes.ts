import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTracker, SlTrackerBar, SlTrackerHeader, SlTrackerLabel } from '@slotted/angular/tracker';
import type { TrackerItem } from '@slotted/angular/tracker';

const HISTORY = 'sssssssswsssssssssdssssssssmsss';
const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info' } as const;

const DAYS: TrackerItem[] = [...HISTORY].map((code, index) => ({
  key: String(index),
  status: STATUS[code as keyof typeof STATUS],
  label: `Nov ${index + 1}`,
}));

@Component({
  selector: 'app-tracker-sizes',
  imports: [SlStack, SlTracker, SlTrackerBar, SlTrackerHeader, SlTrackerLabel],
  template: `
    <div slStack [gap]="6">
      <div slTracker [items]="days" size="sm">
        <div slTrackerHeader>
          <span slTrackerLabel>Small, in a table row</span>
        </div>
        <div slTrackerBar></div>
      </div>
      <div slTracker [items]="days" size="md">
        <div slTrackerHeader>
          <span slTrackerLabel>Medium, in a card</span>
        </div>
        <div slTrackerBar></div>
      </div>
      <div slTracker [items]="days" size="lg">
        <div slTrackerHeader>
          <span slTrackerLabel>Large, on a status page</span>
        </div>
        <div slTrackerBar></div>
      </div>
    </div>
  `,
})
export class TrackerSizes {
  protected readonly days = DAYS;
}
