import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* Under prefers-reduced-motion the theme resolves no duration, and every number is replaced like the second. */
@Component({
  selector: 'app-rolling-number-reduced',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Rolling</span>
          <data slRollingNumber [value]="picked()"></data>
        </div>
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Replaced, as under reduced motion</span>
          <data slRollingNumber [value]="picked()" [animated]="false"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="pick()">Pick a batch</button>
      </div>
    </div>
  `,
})
export class RollingNumberReduced {
  protected readonly picked = signal(320);

  protected pick(): void {
    this.picked.update((current) => current + 48);
  }
}
