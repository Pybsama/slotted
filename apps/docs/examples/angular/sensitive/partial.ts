import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSensitive } from '@slotted/angular/sensitive';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/* Only the part that identifies the record is covered; the rest stays readable. */
@Component({
  selector: 'app-sensitive-partial',
  imports: [SlInline, SlSensitive, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Corporate card</p>
        <p slText><span slSensitive label="card number">4242 4242 4242</span> 4242</p>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Live secret key</p>
        <p slText>
          <code>sk_live_<span slSensitive label="live secret key">51HxQ2eLkd83JsPq0Z</span></code>
        </p>
      </div>
    </div>
  `,
})
export class SensitivePartial {}
