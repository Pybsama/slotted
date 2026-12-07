import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { PromptComposer, PromptComposerInput } from '../prompt-composer';
import { Textarea } from '../textarea';
import { Mentions } from './mentions';

const PEOPLE = [
  { id: 'user:1', label: 'Ana Lima', description: 'Finance', avatar: '' },
  { id: 'user:2', label: 'Anita Duarte', description: 'Logistics', avatar: '' },
  { id: 'user:3', label: 'Bruno Costa', description: 'Sales', avatar: '' },
];

describe('Mentions', () => {
  it('opens a list at the trigger, marks the query, and inserts the picked name', () => {
    const onValueChange = vi.fn();
    render(
      <Mentions sources={[{ trigger: '@', items: PEOPLE }]} onValueChange={onValueChange}>
        <Textarea aria-label="Comment" />
      </Mentions>,
    );
    const textarea = screen.getByRole<HTMLTextAreaElement>('textbox');

    type(textarea, 'Ask @an');
    const list = screen.getByRole('listbox', { name: 'Suggestions' });
    expect(screen.getAllByRole('option').map((row) => row.textContent)).toEqual([
      'ALAna LimaFinance',
      'ADAnita DuarteLogistics',
    ]);
    expect(list.querySelector('mark')?.textContent).toBe('An');
    expect(textarea.getAttribute('aria-activedescendant')).toBe(
      screen.getAllByRole('option')[0]?.id,
    );

    fireEvent.click(screen.getAllByRole('option')[1]!);

    expect(textarea.value).toBe('Ask @Anita Duarte ');
    expect(onValueChange).toHaveBeenLastCalledWith(
      'Ask @[Anita Duarte](user:2) ',
      expect.objectContaining({ reason: 'select' }),
    );
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('draws each mention on the layer over the textarea and posts the value with the form', () => {
    const { container } = render(
      <form>
        <Mentions
          defaultValue="Hi @[Ana Lima](user:1)"
          name="comment"
          sources={[{ trigger: '@', items: PEOPLE }]}
        >
          <Textarea aria-label="Comment" />
        </Mentions>
      </form>,
    );

    expect(screen.getByRole<HTMLTextAreaElement>('textbox').value).toBe('Hi @Ana Lima');
    expect(container.querySelector('[data-part="mark"]')?.textContent).toBe('@Ana Lima');
    expect(container.querySelector('[data-part="highlight"]')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
    expect(new FormData(container.querySelector('form')!).get('comment')).toBe(
      'Hi @[Ana Lima](user:1)',
    );
  });

  it('follows a value the consumer owns', () => {
    function Controlled() {
      const [value, setValue] = useState('');

      return (
        <>
          <button onClick={() => setValue('Re: @[Bruno Costa](user:3)')} type="button">
            Reply
          </button>
          <Mentions
            sources={[{ trigger: '@', items: PEOPLE }]}
            value={value}
            onValueChange={setValue}
          >
            <Textarea aria-label="Comment" />
          </Mentions>
        </>
      );
    }
    render(<Controlled />);

    fireEvent.click(screen.getByRole('button', { name: 'Reply' }));

    expect(screen.getByRole<HTMLTextAreaElement>('textbox').value).toBe('Re: @Bruno Costa');
  });

  it('says when nothing matches, and when a search failed, with a retry', async () => {
    const search = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValue([]);
    render(
      <Mentions sources={[{ trigger: '#', search }]}>
        <Textarea aria-label="Comment" />
      </Mentions>,
    );

    type(screen.getByRole('textbox'), '#zz');
    await act(() => new Promise((resolve) => setTimeout(resolve, 20)));
    expect(screen.getByText('Search failed')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await act(() => new Promise((resolve) => setTimeout(resolve, 20)));

    expect(screen.getByText('No matches for “zz”')).toBeInTheDocument();
  });

  it('accepts a row with Enter in a prompt composer without submitting it', () => {
    const onSubmit = vi.fn();
    render(
      <PromptComposer onSubmit={onSubmit}>
        <Mentions sources={[{ trigger: '@', items: PEOPLE }]}>
          <PromptComposerInput aria-label="Message" />
        </Mentions>
      </PromptComposer>,
    );
    const textarea = screen.getByRole<HTMLTextAreaElement>('textbox');

    type(textarea, '@bru');
    fireEvent.keyDown(textarea, { key: 'Enter' });

    expect(textarea.value).toBe('@Bruno Costa ');
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

function type(textarea: HTMLTextAreaElement, text: string) {
  act(() => {
    textarea.focus();
    fireEvent.change(textarea, { target: { value: text } });
    textarea.setSelectionRange(text.length, text.length);
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
