import { Component } from '@angular/core';
import { SlDatePicker } from '@slotted/angular/date-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { addDays, dayOfWeek, plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-picker-multiple-overflow',
  imports: [SlDatePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>On-call shifts</label>
      <div slDatePicker name="shifts" selectionMode="multiple" [defaultValue]="shifts"></div>
      <span slFieldDescription>Thirty weekdays; the chips that do not fit are counted.</span>
    </div>
  `,
})
export class DatePickerMultipleOverflow {
  /* Thirty weekdays from December 1, 2026. */
  protected readonly shifts = Array.from({ length: 42 }, (_, index) =>
    addDays(plainDate(2026, 12, 1), index),
  )
    .filter((date) => dayOfWeek(date) % 6 !== 0)
    .slice(0, 30);
}
