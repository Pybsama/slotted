import { describe, expect, it } from 'vitest';

import { formChanges } from './form-changes';

function formOf(html: string) {
  const form = document.createElement('form');

  form.innerHTML = html;
  document.body.replaceChildren(form);

  return form;
}

describe('formChanges', () => {
  it('lists each edited field by its label, with the value before and after', () => {
    const form = formOf(`
      <label>Customer name <input name="customer" value="Northwind Traders"></label>
      <label for="limit">Credit limit</label><input id="limit" name="limit" value="5000">
      <label>Notes <textarea name="notes">Net 30</textarea></label>
      <input type="hidden" name="token" value="a">
    `);
    const [customer, limit] = form.querySelectorAll('input');

    customer!.value = 'Northwind Trading';
    limit!.value = '7500';
    form.querySelector<HTMLInputElement>('[name="token"]')!.value = 'b';

    expect(formChanges(form)).toEqual([
      {
        key: 'customer',
        label: 'Customer name',
        kind: 'text',
        before: 'Northwind Traders',
        after: 'Northwind Trading',
      },
      { key: 'limit', label: 'Credit limit', kind: 'text', before: '5000', after: '7500' },
    ]);
  });

  it('names a radio group by its legend and its choices by their labels', () => {
    const form = formOf(`
      <fieldset><legend>Payment terms</legend>
        <label><input type="radio" name="terms" value="30" checked> Net 30</label>
        <label><input type="radio" name="terms" value="60"> Net 60</label>
      </fieldset>
      <label><input type="checkbox" name="tax"> Tax exempt</label>
      <label>Region <select name="region"><option selected>North</option><option>South</option></select></label>
    `);

    form.querySelector<HTMLInputElement>('[value="60"]')!.checked = true;
    form.querySelector<HTMLInputElement>('[name="tax"]')!.checked = true;
    form.querySelector('select')!.selectedIndex = 1;

    expect(formChanges(form)).toEqual([
      { key: 'terms', label: 'Payment terms', kind: 'choice', before: 'Net 30', after: 'Net 60' },
      { key: 'tax', label: 'Tax exempt', kind: 'toggle', before: 'false', after: 'true' },
      { key: 'region', label: 'Region', kind: 'choice', before: 'North', after: 'South' },
    ]);
  });

  it('never gives the value of a password', () => {
    const form = formOf(`<label>Password <input type="password" name="password" value=""></label>`);

    form.querySelector('input')!.value = 'hunter2';

    expect(formChanges(form)).toEqual([
      { key: 'password', label: 'Password', kind: 'secret', before: '', after: '' },
    ]);
  });

  it('is empty for a form as it was loaded', () => {
    expect(formChanges(formOf(`<input name="a" value="1">`))).toEqual([]);
  });
});
