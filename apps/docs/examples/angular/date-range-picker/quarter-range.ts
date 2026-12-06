import { Component } from '@angular/core';
import { SlDateRangePicker } from '@slotted/angular/date-range-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { plainYearQuarter } from '@slotted/core/date';

@Component({
  selector: 'app-date-range-picker-quarter-range',
  imports: [SlDateRangePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Forecast horizon</label>
      <div
        slDateRangePicker
        endName="to"
        granularity="quarter"
        startName="from"
        [defaultValue]="horizon"
        [maxLength]="8"
      ></div>
      <span slFieldDescription>Up to two years of quarters.</span>
    </div>
  `,
})
export class DateRangePickerQuarterRange {
  protected readonly horizon = { start: plainYearQuarter(2026, 3), end: plainYearQuarter(2027, 2) };
}
