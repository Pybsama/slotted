import type { MentionItem } from './controller';

/** Which parts of the default row a list's items fill, so its wait can reserve them. */
export interface RowShape {
  readonly avatar: boolean;
  readonly description: boolean;
}

/** The default row whole: what a trigger's first wait reserves before any answer. */
export const FULL_ROW: RowShape = { avatar: true, description: true };

/** The parts the items of one answer fill: a part any item fills is reserved. */
export function rowShape(items: readonly MentionItem[]): RowShape {
  return {
    avatar: items.some((item) => item.avatar !== undefined),
    description: items.some((item) => (item.description ?? '') !== ''),
  };
}
