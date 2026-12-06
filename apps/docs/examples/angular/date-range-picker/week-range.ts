import { Component } from '@angular/core';
import { SlDateRangePicker } from '@slotted/angular/date-range-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { plainYearWeek } from '@slotted/core/date';

@Component({
  selector: 'app-date-range-picker-week-range',
  imports: [SlDateRangePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Release train</label>
      <div
        slDateRangePicker
        granularity="week"
        [defaultValue]="train"
        [maxLength]="6"
        [minLength]="2"
      ></div>
      <span slFieldDescription>A train runs two to six weeks.</span>
    </div>
  `,
})
export class DateRangePickerWeekRange {
  protected readonly train = { start: plainYearWeek(2026, 49), end: plainYearWeek(2027, 2) };
}
