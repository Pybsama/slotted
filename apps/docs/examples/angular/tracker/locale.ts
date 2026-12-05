import { Component } from '@angular/core';
import { provideSlotted } from '@slotted/angular/i18n';
import {
  SlTracker,
  SlTrackerBar,
  SlTrackerHeader,
  SlTrackerLabel,
  SlTrackerLegend,
  SlTrackerSummary,
  trackerShare,
} from '@slotted/angular/tracker';
import type { TrackerItem } from '@slotted/angular/tracker';
import { PT_BR } from '@slotted/core/i18n/pt-BR';

const HISTORY = 'sssssssswsssssssssdssssssssmsuu';
const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info', u: 'unknown' } as const;
const FIRST_DAY = Date.UTC(2026, 10, 4);
const DAY = 86_400_000;
const LABEL = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const DAYS: TrackerItem[] = [...HISTORY].map((code, index) => ({
  key: String(index),
  status: STATUS[code as keyof typeof STATUS],
  label: LABEL.format(FIRST_DAY + index * DAY),
}));

const UPTIME = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  maximumFractionDigits: 1,
}).format(trackerShare(DAYS) ?? 0);

/* The dates come from Intl in the locale; the status words come from the catalog. */
@Component({
  selector: 'app-tracker-locale',
  imports: [
    SlTracker,
    SlTrackerBar,
    SlTrackerHeader,
    SlTrackerLabel,
    SlTrackerLegend,
    SlTrackerSummary,
  ],
  providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
  template: `
    <div slTracker [items]="days" lang="pt-BR">
      <div slTrackerHeader>
        <span slTrackerLabel>Northwind</span>
        <span slTrackerSummary>{{ uptime }}</span>
      </div>
      <div slTrackerBar></div>
      <div slTrackerLegend [start]="start" [end]="end"></div>
    </div>
  `,
})
export class TrackerLocale {
  protected readonly days = DAYS;
  protected readonly uptime = UPTIME;
  protected readonly start = DAYS[0]!.label;
  protected readonly end = DAYS.at(-1)!.label;
}
