import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-rolling-number-currency',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Revenue today</span>
          <data slRollingNumber [value]="revenue()" [format]="usd"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="book()">Book an order</button>
      </div>
    </div>
  `,
})
export class RollingNumberCurrency {
  protected readonly revenue = signal(184_200);
  protected readonly usd = {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  } as const;

  protected book(): void {
    this.revenue.update((current) => current + 2_450);
  }
}
