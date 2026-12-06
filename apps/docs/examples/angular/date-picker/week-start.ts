import { Component } from '@angular/core';
import { SlDatePicker } from '@slotted/angular/date-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainYearWeek } from '@slotted/core/date';

@Component({
  selector: 'app-date-picker-week-start',
  imports: [SlDatePicker, SlField, SlFieldDescription, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Timesheet, United States</label>
        <div slDatePicker granularity="week" locale="en-US" [defaultValue]="week"></div>
        <span slFieldDescription>Weeks start on Sunday.</span>
      </div>

      <div slField>
        <label slFieldLabel>Timesheet, Brazil</label>
        <div slDatePicker granularity="week" locale="pt-BR" [defaultValue]="week"></div>
        <span slFieldDescription>Weeks start on Sunday.</span>
      </div>

      <div slField>
        <label slFieldLabel>Timesheet, Germany</label>
        <div slDatePicker granularity="week" locale="de-DE" [defaultValue]="week"></div>
        <span slFieldDescription>Weeks start on Monday, numbered by ISO 8601.</span>
      </div>
    </div>
  `,
})
export class DatePickerWeekStart {
  protected readonly week = plainYearWeek(2026, 49);
}
