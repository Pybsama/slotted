import { Component } from '@angular/core';
import { SlMentions } from '@slotted/angular/mentions';
import {
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';

const agents = [
  {
    id: 'agent:billing',
    label: 'Billing',
    description: 'Invoices, refunds and credit notes',
    avatar: '',
  },
  {
    id: 'agent:shipping',
    label: 'Shipping',
    description: 'Carriers, tracking and delays',
    avatar: '',
  },
  { id: 'agent:stock', label: 'Stock', description: 'Levels, reorders and transfers', avatar: '' },
];

const files = [
  { id: 'file:q4-forecast', label: 'q4-forecast.xlsx', description: 'Finance · 2.4 MB' },
  { id: 'file:carrier-sla', label: 'carrier-sla.pdf', description: 'Operations · 380 KB' },
];

@Component({
  selector: 'app-mentions-prompt',
  imports: [
    SlMentions,
    SlPromptComposer,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
  ],
  template: `
    <form slPromptComposer>
      <sl-mentions [sources]="sources">
        <textarea
          slPromptComposerInput
          aria-label="Message"
          placeholder="Ask &#64;Billing about #q4-forecast.xlsx"
        ></textarea>
      </sl-mentions>
      <div slPromptComposerFooter>
        <button slPromptComposerSubmit></button>
      </div>
    </form>
  `,
})
export class MentionsPrompt {
  protected readonly sources = [
    { trigger: '@', items: agents },
    { trigger: '#', items: files },
  ];
}
