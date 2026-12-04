/** How many columns the mosaic can be shifted by before its pattern repeats. */
export const MOSAIC_OFFSETS = 8;

/**
 * Which column the mosaic of one value starts at. The same seed gives the
 * same column on the server and in the browser, and two values in one table
 * rarely share a pattern.
 */
export function mosaicOffset(seed: string): number {
  let hash = 0;

  for (const character of seed) {
    hash = (hash * 31 + (character.codePointAt(0) ?? 0)) >>> 0;
  }

  return hash % MOSAIC_OFFSETS;
}
