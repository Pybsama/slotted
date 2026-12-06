import { Component } from '@angular/core';
import { SlDatePicker } from '@slotted/angular/date-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { plainYearQuarter } from '@slotted/core/date';

@Component({
  selector: 'app-date-picker-quarter',
  imports: [SlDatePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Reporting quarter</label>
      <div
        slDatePicker
        granularity="quarter"
        name="quarter"
        [defaultValue]="reported"
        [max]="latest"
        [min]="earliest"
      ></div>
      <span slFieldDescription>Quarters from 2024 until the current one.</span>
    </div>
  `,
})
export class DatePickerQuarter {
  protected readonly reported = plainYearQuarter(2026, 2);
  protected readonly earliest = plainYearQuarter(2024, 1);
  protected readonly latest = plainYearQuarter(2026, 3);
}
