import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-rolling-number-basic',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Orders today</span>
          <data slRollingNumber [value]="orders()"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="book()">Book an order</button>
      </div>
    </div>
  `,
})
export class RollingNumberBasic {
  protected readonly orders = signal(1284);

  protected book(): void {
    this.orders.update((current) => current + 1);
  }
}
