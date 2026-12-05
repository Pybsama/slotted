import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import {
  provideTrackerDefaults,
  SlTracker,
  SlTrackerBar,
  SlTrackerHeader,
  SlTrackerLabel,
  SlTrackerSummary,
  trackerShare,
} from '@slotted/angular/tracker';
import type { TrackerItem } from '@slotted/angular/tracker';

const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info' } as const;
const PERCENT = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });

const SERVICES = [
  { id: 'storefront', name: 'Storefront', history: 'ssssssssssssssssssssssssssssss' },
  { id: 'checkout', name: 'Checkout', history: 'sssssssswssssssssssssssssdssss' },
  { id: 'warehouse', name: 'Warehouse API', history: 'ssssssssssssmsssssssssssssssss' },
].map((service) => {
  const days: TrackerItem[] = [...service.history].map((code, index) => ({
    key: String(index),
    status: STATUS[code as keyof typeof STATUS],
    label: `Nov ${index + 1}`,
  }));

  return { ...service, days, uptime: PERCENT.format(trackerShare(days) ?? 0) };
});

/* The status page draws every service small, once. */
@Component({
  selector: 'app-tracker-defaults',
  imports: [SlStack, SlTracker, SlTrackerBar, SlTrackerHeader, SlTrackerLabel, SlTrackerSummary],
  providers: [provideTrackerDefaults({ size: 'sm' })],
  template: `
    <div slStack [gap]="5">
      @for (service of services; track service.id) {
        <div slTracker [items]="service.days">
          <div slTrackerHeader>
            <span slTrackerLabel>{{ service.name }}</span>
            <span slTrackerSummary>{{ service.uptime }}</span>
          </div>
          <div slTrackerBar></div>
        </div>
      }
    </div>
  `,
})
export class TrackerDefaults {
  protected readonly services = SERVICES;
}
