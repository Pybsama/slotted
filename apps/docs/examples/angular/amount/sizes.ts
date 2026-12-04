import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-amount-sizes',
  imports: [SlAmount, SlStack],
  template: `
    <div slStack [gap]="3">
      @for (size of sizes; track size) {
        <data slAmount [value]="2099.32" currency="USD" [size]="size"></data>
      }
    </div>
  `,
})
export class AmountSizes {
  protected readonly sizes = ['sm', 'md', 'lg', 'xl'] as const;
}
