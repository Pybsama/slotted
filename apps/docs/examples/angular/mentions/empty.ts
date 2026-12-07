import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlMentions } from '@slotted/angular/mentions';
import { SlTextarea } from '@slotted/angular/textarea';

const approvers = [
  { id: 'user:12', label: 'Ana Lima', description: 'Up to $10,000', avatar: '' },
  { id: 'user:40', label: 'Rui Fonseca', description: 'Up to $50,000', avatar: '' },
];

@Component({
  selector: 'app-mentions-empty',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlMentions, SlTextarea],
  template: `
    <div slField>
      <label slFieldLabel>Request approval</label>
      <sl-mentions [sources]="sources">
        <textarea slTextarea rows="3"></textarea>
      </sl-mentions>
      <span slFieldDescription
        >Only two people approve purchases. Type &#64;zed to see a query with no match.</span
      >
    </div>
  `,
})
export class MentionsEmpty {
  protected readonly sources = [{ trigger: '@', items: approvers }];
}
