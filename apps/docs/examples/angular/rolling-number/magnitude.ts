import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* From one place to five: the new places roll up from 0, the ones keep their column. */
@Component({
  selector: 'app-rolling-number-magnitude',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Backordered units</span>
          <data slRollingNumber [value]="backorders()"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="toggle()">
          {{ backorders() === 9 ? 'Receive a bulk order' : 'Clear the backlog' }}
        </button>
      </div>
    </div>
  `,
})
export class RollingNumberMagnitude {
  protected readonly backorders = signal(9);

  protected toggle(): void {
    this.backorders.update((current) => (current === 9 ? 10_000 : 9));
  }
}
