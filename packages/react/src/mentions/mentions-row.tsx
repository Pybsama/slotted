import type { MentionItem } from '@slotted/core/mentions';

import { Avatar } from '../avatar';
import { Highlight } from '../highlight';

export interface MentionsRowProps {
  item: MentionItem;
  query: string;
}

/** The default row: the avatar when the item has one, the name with the query marked, the description. */
export function MentionsRow({ item, query }: MentionsRowProps) {
  return (
    <>
      {item.avatar !== undefined && (
        <span data-part="avatar" data-part-avatar="">
          <Avatar decorative name={item.label} size="sm" src={item.avatar || undefined} />
        </span>
      )}

      <span data-part="label" data-part-label="">
        <Highlight query={query} text={item.label} />
      </span>
      {item.description !== undefined && (
        <span data-part="description" data-part-description="">
          {item.description}
        </span>
      )}
    </>
  );
}
