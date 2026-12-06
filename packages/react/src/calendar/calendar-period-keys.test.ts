import { plainDate } from '@slotted/core/date';
import { describe, expect, it } from 'vitest';

import { periodKey } from './calendar-period-keys';

const keys = {
  forward: 'ArrowRight',
  backward: 'ArrowLeft',
  page: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027],
};

describe('periodKey', () => {
  it('walks the quarters two to a row, across the turn of the year', () => {
    const focused = plainDate(2026, 10, 1);

    expect(periodKey('quarter', { ...keys, key: 'ArrowRight', focused })).toEqual({
      move: plainDate(2027, 1, 1),
    });
    expect(periodKey('quarter', { ...keys, key: 'ArrowUp', focused })).toEqual({
      move: plainDate(2026, 4, 1),
    });
    expect(periodKey('quarter', { ...keys, key: 'PageUp', focused })).toEqual({
      move: plainDate(2025, 10, 1),
    });
    expect(periodKey('quarter', { ...keys, key: 'Home', focused })).toEqual({
      move: plainDate(2026, 1, 1),
    });
  });

  it('walks the years three to a row and pages by the page', () => {
    const focused = plainDate(2026, 1, 1);

    expect(periodKey('year', { ...keys, key: 'ArrowDown', focused })).toEqual({
      move: plainDate(2029, 1, 1),
    });
    expect(periodKey('year', { ...keys, key: 'PageDown', focused })).toEqual({
      move: plainDate(2038, 1, 1),
    });
    expect(periodKey('year', { ...keys, key: 'End', focused })).toEqual({
      move: plainDate(2027, 1, 1),
    });
    expect(periodKey('year', { ...keys, key: 'Enter', focused })).toEqual({ choose: true });
    expect(periodKey('year', { ...keys, key: 'x', focused })).toBeNull();
  });
});
