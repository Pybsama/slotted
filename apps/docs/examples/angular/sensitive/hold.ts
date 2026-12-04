import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSensitive } from '@slotted/angular/sensitive';
import { SlText } from '@slotted/angular/typography';

/* Shown only while the mosaic is held: by pointer, or by Space or Enter. */
@Component({
  selector: 'app-sensitive-hold',
  imports: [SlInline, SlSensitive, SlText],
  template: `
    <div slInline justify="between" align="baseline" [gap]="4">
      <p slText>Warehouse alarm code</p>
      <span slSensitive label="alarm code" reveal="hold">4471-09</span>
    </div>
  `,
})
export class SensitiveHold {}
