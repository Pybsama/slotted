import { Component } from '@angular/core';
import { SlDatePicker } from '@slotted/angular/date-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-picker-multiple',
  imports: [SlDatePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Days of leave</label>
      <div slDatePicker name="leave" selectionMode="multiple" [defaultValue]="leave"></div>
      <span slFieldDescription>Type a date to add it, or choose days in the calendar.</span>
    </div>
  `,
})
export class DatePickerMultiple {
  protected readonly leave = [
    plainDate(2026, 12, 21),
    plainDate(2026, 12, 22),
    plainDate(2026, 12, 23),
  ];
}
