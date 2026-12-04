import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { provideRollingNumberDefaults, SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* The finance board writes euros and rolls like an odometer; the margin states its own format. */
@Component({
  selector: 'app-rolling-number-defaults',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  providers: [
    provideRollingNumberDefaults({
      format: { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 },
      trend: 'up',
    }),
  ],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Booked revenue</span>
          <data slRollingNumber [value]="412_000 + week() * 18_400"></data>
        </div>
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Open receivables</span>
          <data slRollingNumber [value]="96_300 - week() * 4_150"></data>
        </div>
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Gross margin</span>
          <data slRollingNumber [value]="0.412 + week() * 0.003" [format]="percent"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="next()">Next week</button>
      </div>
    </div>
  `,
})
export class RollingNumberDefaults {
  protected readonly week = signal(0);
  protected readonly percent = { style: 'percent', minimumFractionDigits: 1 } as const;

  protected next(): void {
    this.week.update((current) => current + 1);
  }
}
