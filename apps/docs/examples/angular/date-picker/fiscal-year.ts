import { Component } from '@angular/core';
import { SlDatePicker } from '@slotted/angular/date-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';

@Component({
  selector: 'app-date-picker-fiscal-year',
  imports: [SlDatePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Fiscal year</label>
      <div
        slDatePicker
        granularity="year"
        name="fiscalYear"
        [defaultValue]="2026"
        [max]="2030"
        [min]="2019"
      ></div>
      <span slFieldDescription>Budgets open five years ahead.</span>
    </div>
  `,
})
export class DatePickerFiscalYear {}
