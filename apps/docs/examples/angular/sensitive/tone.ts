import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSensitive } from '@slotted/angular/sensitive';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* The mosaic is drawn in the ink of the text around it, so a toned figure keeps its tone hidden. */
@Component({
  selector: 'app-sensitive-tone',
  imports: [SlInline, SlSensitive, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Overdue invoices</p>
        <p slText tone="danger"><span slSensitive label="overdue total">$18,240.00</span></p>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Collected this month</p>
        <p slText tone="success"><span slSensitive label="collected total">$96,410.55</span></p>
      </div>
    </div>
  `,
})
export class SensitiveTone {}
