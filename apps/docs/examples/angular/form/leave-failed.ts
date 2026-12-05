import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/* The first save fails, as a lost connection would: the dialog stays and says so. */
@Component({
  selector: 'app-form-leave-failed',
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
        <label slFieldLabel>Shipping address</label>
        <div slTextField>
          <input slTextFieldInput name="address" value="12 Harbor Way, Portland" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Delivery window</label>
        <div slTextField><input slTextFieldInput name="window" value="8:00 to 12:00" /></div>
      </div>
      <div slFormActions align="between">
        <a href="?view=orders">Back to orders</a>
        <button slButton type="submit">Save order</button>
      </div>
      <p role="status" slText size="sm" tone="muted">{{ status() }}</p>
    </form>
  `,
})
export class FormLeaveFailed {
  private readonly attempts = signal(0);
  protected readonly status = computed(() => `${String(this.attempts())} save attempts`);

  protected async save() {
    const attempt = this.attempts() + 1;

    this.attempts.set(attempt);
    await wait(800);

    if (attempt % 2 === 1) throw new Error('Network error');
  }
}
