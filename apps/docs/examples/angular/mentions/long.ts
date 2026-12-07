import { Component } from '@angular/core';
import type { MentionItem } from '@slotted/core/mentions';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlMentions } from '@slotted/angular/mentions';
import { SlTextarea } from '@slotted/angular/textarea';

const warehouses: MentionItem[] = Array.from({ length: 200 }, (_, index) => ({
  id: `site:${index + 1}`,
  label:
    index === 0
      ? 'Distribution Centre San Jose del Valle — Cold Chain and Pharmaceuticals Annex'
      : `Warehouse ${String(index + 1).padStart(3, '0')}`,
  description:
    index === 0
      ? 'Interstate 5, Exit 154, Building 7, Docks 12 to 18, San Jose del Valle, CA'
      : `Aisle ${(index % 24) + 1} · ${(index * 37) % 900} pallets free`,
}));

@Component({
  selector: 'app-mentions-long',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlMentions, SlTextarea],
  template: `
    <div slField>
      <label slFieldLabel>Transfer instructions</label>
      <sl-mentions [sources]="sources">
        <textarea slTextarea rows="3"></textarea>
      </sl-mentions>
      <span slFieldDescription
        >Two hundred sites; the first one has the longest name in the network.</span
      >
    </div>
  `,
})
export class MentionsLong {
  protected readonly sources = [{ trigger: '@', items: warehouses }];
}
