import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { provideTimerDefaults, SlTimer } from '@slotted/angular/timer';
import { SlText } from '@slotted/angular/typography';

const MINUTE = 60_000;
const NOW = Date.now();

/* The queue writes every timer in words, once. */
@Component({
  selector: 'app-timer-defaults',
  imports: [SlInline, SlStack, SlText, SlTimer],
  providers: [provideTimerDefaults({ format: 'words' })],
  template: `
    <div slStack [gap]="3">
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Returns desk</p>
        <span slTimer [deadline]="now + 95 * minute" label="Returns desk closes"></span>
      </div>
      <div slInline justify="between" align="baseline" [gap]="4">
        <p slText>Chat queue</p>
        <span
          slTimer
          [deadline]="now + 4 * minute"
          label="Next chat due"
          [warnAt]="5 * minute"
        ></span>
      </div>
    </div>
  `,
})
export class TimerDefaults {
  protected readonly now = NOW;
  protected readonly minute = MINUTE;
}
