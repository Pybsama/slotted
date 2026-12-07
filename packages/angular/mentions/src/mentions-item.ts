import { Directive, inject, TemplateRef } from '@angular/core';
import type { MentionItem } from '@slotted/core/mentions';

/** What a custom row knows: its item, the query typed and the trigger that opened the list. */
export interface MentionsItemContext<T extends MentionItem = MentionItem> {
  readonly $implicit: T;
  readonly query: string;
  readonly trigger: string;
}

/** Draws a row's content in place of the avatar, label and description; the row stays the list's. */
@Directive({ selector: 'ng-template[slMentionsItem]', standalone: true })
export class SlMentionsItem {
  readonly template = inject<TemplateRef<MentionsItemContext>>(TemplateRef);

  static ngTemplateContextGuard(
    _directive: SlMentionsItem,
    context: unknown,
  ): context is MentionsItemContext {
    return context !== null;
  }
}
