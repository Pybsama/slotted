import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSensitive } from '@slotted/angular/sensitive';
import { SlText } from '@slotted/angular/typography';

/* Revealed, the code hides itself again after five seconds. */
@Component({
  selector: 'app-sensitive-timeout',
  imports: [SlInline, SlSensitive, SlText],
  template: `
    <div slInline justify="between" align="baseline" [gap]="4">
      <p slText>Gate PIN, Reno dock 4</p>
      <span slSensitive label="gate PIN" [hideAfter]="5000">902114</span>
    </div>
  `,
})
export class SensitiveTimeout {}
