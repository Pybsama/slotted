import { describe, expect, it } from 'vitest';

import {
  groupTrackerItems,
  trackerCapacity,
  trackerName,
  trackerShare,
  worstStatus,
} from './tracker';
import type { TrackerItem, TrackerStatus } from './tracker';

const day = (n: number, status: TrackerStatus = 'success'): TrackerItem => ({
  key: `d${n}`,
  status,
  label: `Day ${n}`,
});
const days = (statuses: TrackerStatus[]) => statuses.map((status, n) => day(n + 1, status));

describe('worstStatus', () => {
  it('takes danger over warning over maintenance over success', () => {
    expect(worstStatus(days(['success', 'info', 'warning']))).toBe('warning');
    expect(worstStatus(days(['warning', 'danger', 'success']))).toBe('danger');
  });

  it('is unknown only when no item has a reading', () => {
    expect(worstStatus(days(['unknown', 'success']))).toBe('success');
    expect(worstStatus(days(['unknown', 'unknown']))).toBe('unknown');
  });
});

describe('trackerCapacity', () => {
  it('fits blocks and the gaps between them, and never fewer than one', () => {
    expect(trackerCapacity(538, 4, 2)).toBe(90);
    expect(trackerCapacity(178, 4, 2)).toBe(30);
    expect(trackerCapacity(2, 4, 2)).toBe(1);
  });
});

describe('groupTrackerItems', () => {
  it('draws one block per item when they fit', () => {
    const groups = groupTrackerItems(days(['success', 'danger']), 90);

    expect(groups.map((group) => group.status)).toEqual(['success', 'danger']);
    expect(groups[1]!.items).toHaveLength(1);
  });

  it('draws 90 days in 30 blocks of three, each with its worst day', () => {
    const items = Array.from({ length: 90 }, (_, n) => day(n + 1, n === 40 ? 'danger' : 'success'));
    const groups = groupTrackerItems(items, 30);

    expect(groups).toHaveLength(30);
    expect(groups.every((group) => group.items.length === 3)).toBe(true);
    expect(groups[13]!.status).toBe('danger');
    expect(groups.filter((group) => group.status === 'danger')).toHaveLength(1);
  });

  it('keeps the most recent group whole and leaves the remainder on the oldest', () => {
    const groups = groupTrackerItems(
      days(['success', 'success', 'success', 'success', 'success']),
      2,
    );

    expect(groups.map((group) => group.items.length)).toEqual([2, 3]);
    expect(groups.at(-1)!.items.at(-1)!.key).toBe('d5');
  });
});

describe('trackerShare', () => {
  it('counts maintenance as good and leaves days without a reading out', () => {
    expect(trackerShare(days(['success', 'info', 'danger', 'unknown']))).toBeCloseTo(2 / 3);
  });

  it('is null with no reading', () => {
    expect(trackerShare(days(['unknown']))).toBeNull();
  });

  it('counts what the application names as good', () => {
    expect(trackerShare(days(['success', 'info']), ['success'])).toBe(0.5);
  });
});

describe('trackerName', () => {
  const t = (key: string, params: Record<string, string> = {}) =>
    key === 'item'
      ? `${params['label']}: ${params['status']}`
      : key === 'group'
        ? `${params['start']} – ${params['end']}: ${params['status']}`
        : key.toUpperCase();

  it('names an item by its label and its detail, or its status word', () => {
    const [plain, detailed] = groupTrackerItems(
      [day(1, 'danger'), { ...day(2, 'danger'), detail: 'Down 12 min' }],
      2,
    );

    expect(trackerName(plain!, t)).toBe('Day 1: DANGER');
    expect(trackerName(detailed!, t)).toBe('Day 2: Down 12 min');
  });

  it('names a group by its first and last labels and its worst status', () => {
    const [group] = groupTrackerItems(days(['success', 'warning', 'success', 'success']), 2);

    expect(trackerName(group!, t)).toBe('Day 1 – Day 2: WARNING');
  });
});
