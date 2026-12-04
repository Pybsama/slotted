import { Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlSensitive } from '@slotted/angular/sensitive';
import {
  SlStatCard,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-sensitive-balance',
  imports: [
    SlAmount,
    SlSensitive,
    SlStatCard,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardValue,
  ],
  template: `
    <div slStatCard>
      <div slStatCardHeader>
        <span slStatCardLabel>Available balance</span>
      </div>
      <div slStatCardFigure>
        <span slStatCardValue>
          <span slSensitive label="available balance">
            <data slAmount [value]="48213.07" currency="USD"></data>
          </span>
        </span>
      </div>
    </div>
  `,
})
export class SensitiveBalance {}
