import type { MentionsMessages } from '@slotted/core/i18n';
import type { MentionItem, MentionSource } from '@slotted/core/mentions';
import type { ChangeRequest } from '@slotted/core/state';
import type { ComponentPropsWithRef, ReactNode } from 'react';

/** What a custom row knows besides its item. */
export interface MentionsRowContext {
  readonly query: string;
  readonly trigger: string;
}

export interface MentionsProps<T extends MentionItem = MentionItem> extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'defaultValue' | 'onChange'
> {
  /** The textarea the mentions are written in: a `Textarea` or a `PromptComposerInput`. */
  children: ReactNode;
  /** One source per trigger character; `T` comes from `renderItem` only, so item shapes may differ. */
  sources: readonly MentionSource<NoInfer<T>>[];
  /** The text with its mentions as `@[label](id)`, owned by the consumer. */
  value?: string | undefined;
  /** The value an uncontrolled field starts from. */
  defaultValue?: string | undefined;
  onValueChange?: ((value: string, request: ChangeRequest<string>) => void) | undefined;
  /** Posts the value, mentions included, with the surrounding form. */
  name?: string | undefined;
  /** Draws a row's content in place of the avatar, label and description. */
  renderItem?: ((item: T, context: MentionsRowContext) => ReactNode) | undefined;
  messages?: Partial<MentionsMessages> | undefined;
}
