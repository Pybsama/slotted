import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlMentions } from '@slotted/angular/mentions';
import { SlTextarea } from '@slotted/angular/textarea';

const team = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:18', label: 'Andrea Santos', description: 'Treasury', avatar: '' },
  { id: 'user:21', label: 'Anita Duarte', description: 'Logistics', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

@Component({
  selector: 'app-mentions-comment',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlMentions, SlTextarea],
  template: `
    <div slField>
      <label slFieldLabel>Comment on invoice NW-1042</label>
      <sl-mentions [defaultValue]="initial" [sources]="sources">
        <textarea slTextarea rows="4"></textarea>
      </sl-mentions>
      <span slFieldDescription
        >Type &#64; to mention a teammate; Backspace after a name removes it.</span
      >
    </div>
  `,
})
export class MentionsComment {
  protected readonly initial = '@[Carla Mendes](user:33) the freight line is billed twice. ';
  protected readonly sources = [{ trigger: '@', items: team }];
}
