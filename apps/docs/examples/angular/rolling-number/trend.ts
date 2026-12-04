import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* One sequence, three directions: 128, then 131, then 127. */
@Component({
  selector: 'app-rolling-number-trend',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>By the sign of the change</span>
          <data slRollingNumber [value]="values[index()]!"></data>
        </div>
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Always up, like an odometer</span>
          <data slRollingNumber [value]="values[index()]!" trend="up"></data>
        </div>
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Always down, like a countdown</span>
          <data slRollingNumber [value]="values[index()]!" trend="down"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="next()">Next reading</button>
      </div>
    </div>
  `,
})
export class RollingNumberTrend {
  protected readonly index = signal(0);
  protected readonly values = [128, 131, 127];

  protected next(): void {
    this.index.update((current) => (current + 1) % this.values.length);
  }
}
