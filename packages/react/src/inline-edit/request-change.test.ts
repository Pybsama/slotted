import { describe, expect, it, vi } from 'vitest';

import { requestChange } from './request-change';

describe('requestChange', () => {
  it('keeps the change when the family owns the value, and tells the consumer', () => {
    const setOwn = vi.fn();
    const onChange = vi.fn();

    requestChange({ controlled: undefined, own: 'a', onChange, setOwn }, 'b', 'keyboard');

    expect(setOwn).toHaveBeenCalledWith('b');
    expect(onChange).toHaveBeenCalledWith('b', expect.objectContaining({ reason: 'keyboard' }));
  });

  it('only asks when the consumer owns the value, and keeps nothing', () => {
    const setOwn = vi.fn();
    const onChange = vi.fn();

    requestChange({ controlled: 'a', own: 'z', onChange, setOwn }, 'b', 'pointer');

    expect(setOwn).not.toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith('b', expect.objectContaining({ previous: 'a' }));
  });

  it('does nothing for the value it already holds', () => {
    const setOwn = vi.fn();
    const onChange = vi.fn();

    requestChange({ controlled: undefined, own: 'a', onChange, setOwn }, 'a', 'blur');

    expect(setOwn).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
  });
});
