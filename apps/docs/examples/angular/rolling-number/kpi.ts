import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* A feed that reports every two seconds. */
const STEPS = [3, 7, 12, 5, 9];

/** The units picked after a number of reports. */
function pickedAfter(reports: number) {
  return (
    4_812 +
    Array.from({ length: reports }, (_, report) => STEPS[report % STEPS.length]!).reduce(
      (sum, step) => sum + step,
      0,
    )
  );
}

@Component({
  selector: 'app-rolling-number-kpi',
  imports: [SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Units picked this shift</span>
        <data slRollingNumber [value]="picked()"></data>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <span slText>Reports received</span>
        <data slRollingNumber [value]="reports()"></data>
      </div>
    </div>
  `,
})
export class RollingNumberKpi {
  protected readonly reports = signal(0);
  protected readonly picked = computed(() => pickedAfter(this.reports()));

  constructor() {
    const timer = setInterval(() => this.reports.update((current) => current + 1), 2_000);

    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
