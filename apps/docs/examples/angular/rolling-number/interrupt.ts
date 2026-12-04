import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* Click faster than a roll lasts: each roll starts from where the last one stands. */
@Component({
  selector: 'app-rolling-number-interrupt',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Parcels scanned</span>
          <data slRollingNumber [value]="scans()"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="scan()">Scan a parcel</button>
      </div>
    </div>
  `,
})
export class RollingNumberInterrupt {
  protected readonly scans = signal(0);

  protected scan(): void {
    this.scans.update((current) => current + 1);
  }
}
