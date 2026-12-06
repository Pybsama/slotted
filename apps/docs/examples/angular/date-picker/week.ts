import { Component } from '@angular/core';
import { SlDatePicker } from '@slotted/angular/date-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { plainYearWeek } from '@slotted/core/date';

@Component({
  selector: 'app-date-picker-week',
  imports: [SlDatePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Sprint week</label>
      <div slDatePicker granularity="week" name="sprint" [defaultValue]="sprint"></div>
      <span slFieldDescription>Planning locks on the Friday before the week starts.</span>
    </div>
  `,
})
export class DatePickerWeek {
  protected readonly sprint = plainYearWeek(2026, 49);
}
