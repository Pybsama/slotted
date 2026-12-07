import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlMentions } from '@slotted/angular/mentions';
import { SlStack } from '@slotted/angular/stack';
import { SlTextarea } from '@slotted/angular/textarea';

const team = [
  { id: 'user:12', label: 'Ana Lima', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', avatar: '' },
];

const note = 'Approved by @[Ana Lima](user:12); @[Carla Mendes](user:33) books the carrier.';

@Component({
  selector: 'app-mentions-states',
  imports: [SlField, SlFieldLabel, SlMentions, SlStack, SlTextarea],
  template: `
    <div slStack [gap]="4">
      <div slField readOnly>
        <label slFieldLabel>Approval note</label>
        <sl-mentions [defaultValue]="note" [sources]="sources">
          <textarea slTextarea rows="2"></textarea>
        </sl-mentions>
      </div>
      <div slField disabled>
        <label slFieldLabel>Archived note</label>
        <sl-mentions [defaultValue]="note" [sources]="sources">
          <textarea slTextarea rows="2"></textarea>
        </sl-mentions>
      </div>
    </div>
  `,
})
export class MentionsStates {
  protected readonly note = note;
  protected readonly sources = [{ trigger: '@', items: team }];
}
