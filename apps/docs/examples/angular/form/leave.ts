import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/* Edit a field, then follow the link or press Back: the dialog lists what would be lost. */
@Component({
  selector: 'app-form-leave',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlFormActions,
    SlText,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <form slForm guardUnsaved (formSubmit)="$event.pending(save())">
      <div slField>
        <label slFieldLabel>Customer name</label>
        <div slTextField><input slTextFieldInput name="customer" value="Northwind Traders" /></div>
      </div>
      <div slField>
        <label slFieldLabel>Credit limit</label>
        <div slTextField>
          <input slTextFieldInput inputmode="numeric" name="limit" value="5000" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Purchase order</label>
        <div slTextField><input slTextFieldInput name="po" /></div>
      </div>
      <div slFormActions align="between">
        <a href="?view=customers">Back to customers</a>
        <button slButton type="submit">Save customer</button>
      </div>
      <p role="status" slText size="sm" tone="muted">{{ status() }}</p>
    </form>
  `,
})
export class FormLeave {
  protected readonly status = signal('Edit a field, then follow the link.');

  protected async save() {
    await wait(800);
    this.status.set('Customer saved.');
  }
}
