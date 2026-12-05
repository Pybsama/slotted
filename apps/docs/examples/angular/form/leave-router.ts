import { Component, inject, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormLeaves } from '@slotted/angular/form';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';

type View = 'profile' | 'orders';

/*
 * The application's router asks before leaving. These few lines stand in for
 * a route with canDeactivate: [canLeaveForm], which asks SlFormLeaves the same way.
 */
@Component({
  selector: 'app-form-leave-router',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlInline,
    SlStack,
    SlText,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="2">
        <button
          slButton
          size="sm"
          type="button"
          [variant]="view() === 'profile' ? 'solid' : 'ghost'"
          (click)="go('profile')"
        >
          Profile
        </button>
        <button
          slButton
          size="sm"
          type="button"
          [variant]="view() === 'orders' ? 'solid' : 'ghost'"
          (click)="go('orders')"
        >
          Orders
        </button>
      </div>
      @if (view() === 'profile') {
        <form slForm guardUnsaved>
          <div slField>
            <label slFieldLabel>Contact name</label>
            <div slTextField><input slTextFieldInput name="contact" value="Maria Anders" /></div>
          </div>
          <div slField>
            <label slFieldLabel>Phone</label>
            <div slTextField><input slTextFieldInput name="phone" value="030-0074321" /></div>
          </div>
        </form>
      }
      @if (view() === 'orders') {
        <p slText tone="muted">Twelve open orders.</p>
      }
    </div>
  `,
})
export class FormLeaveRouter {
  private readonly leaves = inject(SlFormLeaves);
  protected readonly view = signal<View>('profile');

  protected async go(target: View) {
    if (target === this.view()) return;
    if (await this.leaves.confirm()) this.view.set(target);
  }
}
