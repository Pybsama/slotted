import { Mentions } from '@slotted/react/mentions';
import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';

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

export default function MentionsPrompt() {
  return (
    <PromptComposer>
      <Mentions
        sources={[
          { trigger: '@', items: agents },
          { trigger: '#', items: files },
        ]}
      >
        <PromptComposerInput
          aria-label="Message"
          placeholder="Ask @Billing about #q4-forecast.xlsx"
        />
      </Mentions>
      <PromptComposerFooter>
        <PromptComposerSubmit />
      </PromptComposerFooter>
    </PromptComposer>
  );
}
