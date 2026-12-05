import { Component, computed, signal } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTracker, SlTrackerBar, SlTrackerHeader, SlTrackerLabel } from '@slotted/angular/tracker';
import { SlText } from '@slotted/angular/typography';
import type { TrackerItem } from '@slotted/angular/tracker';

const HISTORY = 'sssssssswsssssssssdssssssssmsss';
const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info' } as const;
const DETAILS: Record<number, string> = {
  8: 'Degraded 22 min: payment provider timeouts',
  18: 'Down 12 min: database failover',
  27: 'Maintenance 2 h: card network upgrade',
};

const DAYS: TrackerItem[] = [...HISTORY].map((code, index) => ({
  key: String(index),
  status: STATUS[code as keyof typeof STATUS],
  label: `Nov ${index + 1}`,
  detail: DETAILS[index],
}));

/* Pressing a block, or Enter on it, opens what happened that day. */
@Component({
  selector: 'app-tracker-activate',
  imports: [SlStack, SlText, SlTracker, SlTrackerBar, SlTrackerHeader, SlTrackerLabel],
  template: `
    <div slStack [gap]="4">
      <div slTracker [items]="days" activatable (activate)="selected.set($event)">
        <div slTrackerHeader>
          <span slTrackerLabel>Payments</span>
        </div>
        <div slTrackerBar></div>
      </div>
      <p slText tone="muted">{{ said() }}</p>
    </div>
  `,
})
export class TrackerActivate {
  protected readonly days = DAYS;
  protected readonly selected = signal<readonly TrackerItem[]>([]);
  protected readonly said = computed(() => {
    const day = this.selected()[0];

    return day === undefined
      ? 'Select a day to see its incidents.'
      : `${day.label}: ${day.detail ?? 'No incidents'}`;
  });
}
