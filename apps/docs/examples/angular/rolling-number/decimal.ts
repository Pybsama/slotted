import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-rolling-number-decimal',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Average parcel weight</span>
          <data slRollingNumber [value]="weights[index()]!" [format]="kilograms"></data>
        </div>
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>On-time rate</span>
          <data slRollingNumber [value]="rates[index()]!" [format]="percent"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="next()">Next shift</button>
      </div>
    </div>
  `,
})
export class RollingNumberDecimal {
  protected readonly index = signal(0);
  protected readonly weights = [12.48, 12.51, 11.97, 12.06];
  protected readonly rates = [0.974, 0.976, 0.969, 0.981];
  protected readonly kilograms = {
    style: 'unit',
    unit: 'kilogram',
    minimumFractionDigits: 2,
  } as const;
  protected readonly percent = { style: 'percent', minimumFractionDigits: 1 } as const;

  protected next(): void {
    this.index.update((current) => (current + 1) % this.weights.length);
  }
}
