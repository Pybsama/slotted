import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { usePhoneNumber } from './use-phone-number';

const BASE = {
  country: undefined,
  defaultCountry: undefined,
  detected: () => '',
  locale: 'en-US',
  onCountryChange: undefined,
  onValueChange: undefined,
  value: undefined,
};

describe('usePhoneNumber', () => {
  it('keeps the country and a partial number as typed after the number is erased', () => {
    const { result } = renderHook(() =>
      usePhoneNumber({ ...BASE, defaultValue: '+5511987654321' }),
    );

    act(() => result.current.typeNational('', 'keyboard', null));
    act(() => result.current.typeNational('1', 'keyboard', null));

    expect(result.current.country).toBe('BR');
    expect(result.current.national).toBe('1');
  });

  it('keeps a trunk 0 the E.164 form drops', () => {
    const { result } = renderHook(() =>
      usePhoneNumber({ ...BASE, defaultCountry: 'GB', defaultValue: undefined }),
    );

    act(() => result.current.typeNational('02079460958', 'keyboard', null));

    expect(result.current.national).toBe('02079460958');
  });

  it('writes the digits under a country the consumer owns, and stops when it cancels', () => {
    const asked: string[] = [];
    const { result } = renderHook(() =>
      usePhoneNumber({
        ...BASE,
        country: 'BR',
        defaultValue: '+5521987654321',
        onCountryChange: (next, request) => {
          if (next === 'AR') request.cancel();
        },
        onValueChange: (next) => asked.push(next),
      }),
    );

    act(() => result.current.chooseCountry('PT', 'pointer', null));
    act(() => result.current.chooseCountry('AR', 'pointer', null));

    expect(asked).toEqual(['+35121987654321']);
  });

  it('follows a number set from outside to its country', () => {
    const { rerender, result } = renderHook(
      ({ value }) => usePhoneNumber({ ...BASE, defaultValue: undefined, value }),
      { initialProps: { value: '+5511987654321' } },
    );

    rerender({ value: '+442079460958' });

    expect(result.current.country).toBe('GB');
    expect(result.current.national).toBe('02079460958');
  });
});
