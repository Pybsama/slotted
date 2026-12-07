/** Reduces a label to the letters a search compares: no case, no accents. */
function fold(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLocaleLowerCase();
}

/**
 * The items whose label, or a word of it, starts with the query, ignoring
 * case and accents; labels that start with it come first, otherwise the
 * source's order holds.
 */
export function filterMentions<T extends { readonly label: string }>(
  items: readonly T[],
  query: string,
): T[] {
  const wanted = fold(query.trim());
  if (wanted === '') return [...items];

  const first: T[] = [];
  const later: T[] = [];

  for (const item of items) {
    const label = fold(item.label);
    if (label.startsWith(wanted)) first.push(item);
    else if (label.split(/[\s\-_.]+/).some((word) => word.startsWith(wanted))) later.push(item);
  }

  return [...first, ...later];
}
