import { Component } from '@angular/core';
import { SlDatePicker } from '@slotted/angular/date-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { addDays, startOfWeek, todayIn } from '@slotted/core/date';

@Component({
  selector: 'app-date-picker-multiple-limit',
  imports: [SlDatePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Interview days</label>
      <div
        slDatePicker
        name="interviews"
        selectionMode="multiple"
        [maxValues]="5"
        [presets]="presets"
      ></div>
      <span slFieldDescription>Up to five days; the shortcut fills this week.</span>
    </div>
  `,
})
export class DatePickerMultipleLimit {
  protected readonly presets = [
    {
      label: 'This workweek',
      value: () => {
        const monday = addDays(startOfWeek(todayIn(), 0), 1);

        return Array.from({ length: 5 }, (_, index) => addDays(monday, index));
      },
    },
  ];
}
