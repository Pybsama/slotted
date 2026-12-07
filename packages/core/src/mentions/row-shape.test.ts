import { describe, expect, it } from 'vitest';

import { rowShape } from './row-shape';

describe('rowShape', () => {
  it('reserves a part when any item of the answer fills it', () => {
    const people = [
      { id: 'u1', label: 'Ana Lima', avatar: '' },
      { id: 'u2', label: 'Bruno Costa', description: 'Sales' },
    ];
    const orders = [{ id: 'o1', label: 'NW-1042' }];

    expect(rowShape(people)).toEqual({ avatar: true, description: true });
    expect(rowShape(orders)).toEqual({ avatar: false, description: false });
  });
});
