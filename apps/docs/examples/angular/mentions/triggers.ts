import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlMentions } from '@slotted/angular/mentions';
import { SlTextarea } from '@slotted/angular/textarea';

const team = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

const orders = [
  { id: 'order:1042', label: 'NW-1042', description: 'Alfreds Futterkiste · $4,820.00' },
  { id: 'order:1043', label: 'NW-1043', description: 'Ernst Handel · $12,310.50' },
  {
    id: 'order:1047',
    label: 'NW-1047',
    description: 'Quick-Stop Markets · $918.20',
    disabled: true,
  },
  { id: 'order:1051', label: 'NW-1051', description: 'Rattlesnake Canyon · $2,145.00' },
];

@Component({
  selector: 'app-mentions-triggers',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlMentions, SlTextarea],
  template: `
    <div slField>
      <label slFieldLabel>Handover note</label>
      <sl-mentions [sources]="sources">
        <textarea slTextarea rows="4"></textarea>
      </sl-mentions>
      <span slFieldDescription
        >&#64; for a person, # for an order. Closed orders cannot be picked.</span
      >
    </div>
  `,
})
export class MentionsTriggers {
  protected readonly sources = [
    { trigger: '@', items: team },
    { trigger: '#', items: orders },
  ];
}
