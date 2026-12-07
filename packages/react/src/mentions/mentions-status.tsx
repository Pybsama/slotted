import type { MentionsStatus, RowShape } from '@slotted/core/mentions';

import { Button } from '../button';
import { Skeleton } from '../skeleton';

export interface MentionsStatusProps {
  status: MentionsStatus;
  count: number;
  /** The parts the trigger's rows fill, so the wait occupies the boxes its answer will. */
  shape: RowShape;
  empty: string;
  error: string;
  retry: string;
  onRetry: () => void;
}

/* A name and its description in three lengths each, so the wait does not read as equal bars. */
const PLACEHOLDERS = [
  { name: '46%', description: '30%' },
  { name: '38%', description: '44%' },
  { name: '54%', description: '26%' },
];

/**
 * What the list shows besides rows: the wait of a first search, nothing
 * matched, or a failed search with its retry. A later search keeps its rows
 * and draws nothing here.
 */
export function MentionsStatusRows({
  status,
  count,
  shape,
  empty,
  error,
  retry,
  onRetry,
}: MentionsStatusProps) {
  if (status === 'loading' && count === 0) {
    return PLACEHOLDERS.map((lengths) => (
      <div aria-hidden="true" data-part="placeholder" data-part-placeholder="" key={lengths.name}>
        {shape.avatar && (
          <span data-part="avatar" data-part-avatar="">
            <Skeleton shape="circle" />
          </span>
        )}
        <span data-part="label" data-part-label="">
          <Skeleton inlineSize={lengths.name} shape="text" />
        </span>
        {shape.description && (
          <span data-part="description" data-part-description="">
            <Skeleton inlineSize={lengths.description} shape="text" />
          </span>
        )}
      </div>
    ));
  }

  if (status === 'error') {
    return (
      <div data-error="" data-part="status" data-part-status="">
        <span>{error}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={onRetry}
          onPointerDown={(event) => event.preventDefault()}
        >
          {retry}
        </Button>
      </div>
    );
  }

  if (status === 'ready' && count === 0) {
    return (
      <div data-part="status" data-part-status="">
        <span>{empty}</span>
      </div>
    );
  }

  return null;
}
