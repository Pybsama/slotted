import type { Mention, MentionText } from './model';

/**
 * Carries the mentions across an edit the reader made in the textarea. The
 * edit is read as the span between the common start and the common end of
 * the two texts; a mention the span touches turns back into text, and the
 * mentions after it move by the change in length.
 */
export function applyTextChange(current: MentionText, next: string): MentionText {
  const before = current.text;
  const max = Math.min(before.length, next.length);
  let start = 0;
  while (start < max && before.charAt(start) === next.charAt(start)) start += 1;

  let tail = 0;
  while (
    tail < max - start &&
    before.charAt(before.length - 1 - tail) === next.charAt(next.length - 1 - tail)
  ) {
    tail += 1;
  }

  const removedEnd = before.length - tail;
  const shift = next.length - before.length;
  const mentions: Mention[] = [];

  for (const mention of current.mentions) {
    const touched =
      removedEnd > start
        ? mention.start < removedEnd && mention.end > start
        : mention.start < start && mention.end > start;
    if (touched) continue;

    mentions.push(
      mention.start >= removedEnd
        ? { ...mention, start: mention.start + shift, end: mention.end + shift }
        : mention,
    );
  }

  return { text: next, mentions };
}

/** Replaces `[start, end)` — a trigger and its query — with a mention and the space after it. */
export function insertMention(
  current: MentionText,
  range: { readonly start: number; readonly end: number },
  mention: Pick<Mention, 'trigger' | 'label' | 'id'>,
): { text: MentionText; caret: number } {
  const { text } = current;
  const written = mention.trigger + mention.label.replace(/\s+/g, ' ');
  const space = /^\s/.test(text.slice(range.end)) ? '' : ' ';
  const next = text.slice(0, range.start) + written + space + text.slice(range.end);
  const moved = applyTextChange(current, text.slice(0, range.start) + text.slice(range.end));
  const shift = written.length + space.length;

  const mentions = moved.mentions.map((item) =>
    item.start >= range.start
      ? { ...item, start: item.start + shift, end: item.end + shift }
      : item,
  );
  mentions.push({
    ...mention,
    label: written.slice(1),
    start: range.start,
    end: range.start + written.length,
  });
  mentions.sort((a, b) => a.start - b.start);

  return {
    text: { text: next, mentions },
    caret: range.start + written.length + space.length,
  };
}

/** The mention that ends at the caret, which Backspace removes whole. */
export function mentionBefore(current: MentionText, caret: number): Mention | undefined {
  return current.mentions.find((mention) => mention.end === caret);
}

/** Removes one mention and its text. */
export function removeMention(current: MentionText, mention: Mention): MentionText {
  const text = current.text.slice(0, mention.start) + current.text.slice(mention.end);

  return applyTextChange(current, text);
}
