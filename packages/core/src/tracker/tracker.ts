/** A reading for one period: none (`unknown`), or one of four tones of news. */
export type TrackerStatus = 'success' | 'warning' | 'danger' | 'info' | 'unknown';

export interface TrackerItem {
  /** Stable across renders: the date, the build number. */
  readonly key: string;
  readonly status: TrackerStatus;
  /** The short name of the period, written by the application: "Dec 3", "#4182". */
  readonly label: string;
  /** What happened, in place of the status word: "Down 12 min". */
  readonly detail?: string | undefined;
}

/** One block of the bar: a single item, or consecutive items drawn as one. */
export interface TrackerGroup {
  readonly key: string;
  readonly status: TrackerStatus;
  readonly items: readonly TrackerItem[];
}

/** How much worse one status is than another; a group takes its worst. */
export const TRACKER_SEVERITY: Readonly<Record<TrackerStatus, number>> = {
  unknown: 0,
  success: 1,
  info: 2,
  warning: 3,
  danger: 4,
};

/** The worst status among the items; `unknown` only when none has a reading. */
export function worstStatus(items: readonly TrackerItem[]): TrackerStatus {
  let worst: TrackerStatus = 'unknown';

  for (const item of items) {
    if (TRACKER_SEVERITY[item.status] > TRACKER_SEVERITY[worst]) worst = item.status;
  }

  return worst;
}

/** How many blocks of `cell` pixels, `gap` apart, fit in `width`; never fewer than one. */
export function trackerCapacity(width: number, cell: number, gap: number): number {
  return Math.max(1, Math.floor((width + gap) / (cell + gap)));
}

/**
 * The blocks the bar draws in `capacity` places: one per item when they fit,
 * otherwise consecutive items drawn as one, each group taking the worst
 * status of its items. Groups are counted from the end, so the most recent
 * period is always a whole group and an uneven remainder falls on the
 * oldest.
 */
export function groupTrackerItems(items: readonly TrackerItem[], capacity: number): TrackerGroup[] {
  if (items.length <= capacity) {
    return items.map((item) => ({ key: item.key, status: item.status, items: [item] }));
  }

  const size = Math.ceil(items.length / capacity);
  const groups: TrackerGroup[] = [];

  for (let end = items.length; end > 0; end -= size) {
    const slice = items.slice(Math.max(0, end - size), end);

    groups.unshift({ key: slice[0]!.key, status: worstStatus(slice), items: slice });
  }

  return groups;
}

/**
 * The share of the items with a reading whose status is in `good`, as a
 * fraction for `Intl.NumberFormat` with `style: 'percent'`; `null` when no
 * item has a reading. Maintenance counts as good unless `good` says otherwise.
 */
export function trackerShare(
  items: readonly TrackerItem[],
  good: readonly TrackerStatus[] = ['success', 'info'],
): number | null {
  const read = items.filter((item) => item.status !== 'unknown');

  if (read.length === 0) return null;

  return read.filter((item) => good.includes(item.status)).length / read.length;
}

/** The catalog lookup a binding already holds: `t('item', { label, status })`. */
export type TrackerWords = (
  key: 'success' | 'warning' | 'danger' | 'info' | 'unknown' | 'item' | 'group',
  params?: Record<string, string>,
) => string;

/**
 * The name of one block: "Dec 3: Down 12 min" for an item, from its label
 * and its detail or its status word; "Dec 1 – Dec 3: Failed" for a group,
 * from its first and last labels and its worst status.
 */
export function trackerName(group: TrackerGroup, t: TrackerWords): string {
  const first = group.items[0]!;
  const last = group.items.at(-1)!;

  if (group.items.length === 1) {
    return t('item', { label: first.label, status: first.detail ?? t(first.status) });
  }

  return t('group', { start: first.label, end: last.label, status: t(group.status) });
}
