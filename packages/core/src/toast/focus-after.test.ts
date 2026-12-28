import { beforeEach, describe, expect, it } from 'vitest';

import { createFocusScope } from '../focus';
import { focusAfterToasts } from './focus-after';

const element = (id: string) => document.getElementById(id)!;

describe('focusAfterToasts', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <button id="page">page</button>
      <section id="region"></section>
      <div id="layer"><button id="inside">inside</button></div>
    `;
  });

  it('is the control the focus came from, while the reader can reach it', () => {
    const scope = createFocusScope(element('layer'), { restore: false });

    expect(focusAfterToasts(element('region'), element('inside'))).toBe(element('inside'));
    scope.destroy();
  });

  it.each([
    ['came from nowhere', () => null],
    ['came from the page, now inert', () => element('page')],
    ['came from a control that is gone', () => document.createElement('button')],
  ])('is the layer over the page when the focus %s', (_, from) => {
    element('page').setAttribute('inert', '');
    const scope = createFocusScope(element('layer'), { restore: false });

    expect(focusAfterToasts(element('region'), from())).toBe(element('layer'));
    expect(document.activeElement).toBe(element('layer'));
    scope.destroy();
  });

  it('has no answer of its own with no layer open', () => {
    expect(focusAfterToasts(element('region'), null)).toBeNull();
  });
});
