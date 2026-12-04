import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRollingNumber } from '@slotted/angular/rolling-number';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-rolling-number-negative',
  imports: [SlButton, SlInline, SlRollingNumber, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <span slText>Net stock change, Reno</span>
          <data slRollingNumber [value]="change()" [format]="signed"></data>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="ship()">Ship 25 units</button>
        <button slButton type="button" (click)="receive()">Receive 25 units</button>
      </div>
    </div>
  `,
})
export class RollingNumberNegative {
  protected readonly change = signal(12);
  protected readonly signed = { signDisplay: 'exceptZero' } as const;

  protected ship(): void {
    this.change.update((current) => current - 25);
  }

  protected receive(): void {
    this.change.update((current) => current + 25);
  }
}
