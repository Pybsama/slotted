import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlGrid } from '@slotted/angular/grid';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const REGIONS = [
  { region: 'North America', revenue: 4831220.4 },
  { region: 'Europe', revenue: 2290400 },
  { region: 'Latin America', revenue: 918735.15 },
];

@Component({
  selector: 'app-amount-compact',
  imports: [SlAmount, SlGrid, SlStack, SlText],
  template: `
    <div slGrid [columns]="3" [gap]="4">
      @for (row of regions; track row.region) {
        <div slStack [gap]="1">
          <span slText size="sm" tone="muted">{{ row.region }}</span>
          <data slAmount [value]="row.revenue" currency="USD" notation="compact" size="lg"></data>
        </div>
      }
    </div>
  `,
})
export class AmountCompact {
  protected readonly regions = REGIONS;
}
