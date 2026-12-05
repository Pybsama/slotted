/**
 * What a reader changed in a form since it was last reset, one entry per
 * field, in document order, for the dialog that asks before leaving.
 */

export type FormChangeKind = 'text' | 'toggle' | 'choice' | 'secret';

export interface FormChange {
  /** The field's name, or its id when it has none. */
  readonly key: string;
  /** What the reader calls the field: its label, its accessible name, or its name. */
  readonly label: string;
  /**
   * `text`: before and after are the values; `toggle`: `'true'` or `'false'`;
   * `choice`: the labels of the options chosen; `secret`: a password, whose
   * values are never given.
   */
  readonly kind: FormChangeKind;
  readonly before: string;
  readonly after: string;
}

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/** The fields edited since the last reset, as the reader sees them. */
export function formChanges(form: HTMLFormElement): FormChange[] {
  const changes: FormChange[] = [];
  const seen = new Set<string>();

  for (const element of Array.from(form.elements)) {
    if (!isControl(element)) continue;

    const key = element.name || element.id;

    if (key === '' || seen.has(key)) continue;

    const change = changeOf(form, element, key);

    if (change === null) continue;

    seen.add(key);
    changes.push(change);
  }

  return changes;
}

function changeOf(form: HTMLFormElement, element: Control, key: string): FormChange | null {
  if (element instanceof HTMLSelectElement) return selectChange(element, key);
  if (element instanceof HTMLTextAreaElement) return textChange(element, key);

  switch (element.type) {
    case 'hidden':
    case 'submit':
    case 'button':
    case 'reset':
    case 'image':
      return null;
    case 'radio':
      return radioChange(form, element, key);
    case 'checkbox':
      return checkboxChange(form, element, key);
    case 'file':
      return fileChange(element, key);
    case 'password':
      return element.value === element.defaultValue
        ? null
        : { key, label: labelOf(element), kind: 'secret', before: '', after: '' };
    default:
      return textChange(element, key);
  }
}

function textChange(
  element: HTMLInputElement | HTMLTextAreaElement,
  key: string,
): FormChange | null {
  if (element.value === element.defaultValue) return null;

  return {
    key,
    label: labelOf(element),
    kind: 'text',
    before: element.defaultValue,
    after: element.value,
  };
}

function selectChange(element: HTMLSelectElement, key: string): FormChange | null {
  const options = Array.from(element.options);

  if (options.every((option) => option.selected === option.defaultSelected)) return null;

  const texts = (pick: (option: HTMLOptionElement) => boolean) =>
    options
      .filter(pick)
      .map((option) => option.text.trim())
      .join(', ');

  return {
    key,
    label: labelOf(element),
    kind: 'choice',
    before: texts((option) => option.defaultSelected),
    after: texts((option) => option.selected),
  };
}

function radioChange(
  form: HTMLFormElement,
  element: HTMLInputElement,
  key: string,
): FormChange | null {
  const group = sameName(form, element);

  if (group.every((radio) => radio.checked === radio.defaultChecked)) return null;

  const chosen = (pick: (radio: HTMLInputElement) => boolean) =>
    group.filter(pick).map(labelOf).join(', ');

  return {
    key,
    label: groupLabel(element),
    kind: 'choice',
    before: chosen((radio) => radio.defaultChecked),
    after: chosen((radio) => radio.checked),
  };
}

/* One checkbox is a toggle; several under one name are a choice among them. */
function checkboxChange(
  form: HTMLFormElement,
  element: HTMLInputElement,
  key: string,
): FormChange | null {
  const group = element.name === '' ? [element] : sameName(form, element);

  if (group.every((box) => box.checked === box.defaultChecked)) return null;

  if (group.length === 1) {
    return {
      key,
      label: labelOf(element),
      kind: 'toggle',
      before: String(element.defaultChecked),
      after: String(element.checked),
    };
  }

  const chosen = (pick: (box: HTMLInputElement) => boolean) =>
    group.filter(pick).map(labelOf).join(', ');

  return {
    key,
    label: groupLabel(element),
    kind: 'choice',
    before: chosen((box) => box.defaultChecked),
    after: chosen((box) => box.checked),
  };
}

function fileChange(element: HTMLInputElement, key: string): FormChange | null {
  const files = Array.from(element.files ?? []);

  if (files.length === 0) return null;

  return {
    key,
    label: labelOf(element),
    kind: 'text',
    before: '',
    after: files.map((file) => file.name).join(', '),
  };
}

function sameName(form: HTMLFormElement, element: HTMLInputElement): HTMLInputElement[] {
  return Array.from(form.elements).filter(
    (other): other is HTMLInputElement =>
      other instanceof HTMLInputElement &&
      other.type === element.type &&
      other.name === element.name,
  );
}

/** The label of a control, without the text of a control nested inside it. */
function labelOf(element: Control): string {
  const label = element.labels?.[0];

  if (label !== undefined) {
    const copy = label.cloneNode(true) as HTMLElement;

    copy.querySelectorAll('input, select, textarea').forEach((nested) => nested.remove());

    const text = clean(copy.textContent);

    if (text !== '') return text;
  }

  return namedBy(element) ?? element.name ?? element.id;
}

/* A group is named by its fieldset's legend or its radiogroup's name. */
function groupLabel(element: HTMLInputElement): string {
  const group = element.closest('fieldset, [role="radiogroup"], [role="group"]');
  const legend = group?.querySelector(':scope > legend');

  if (legend) return clean(legend.textContent);
  if (group instanceof HTMLElement) return namedBy(group) ?? element.name;

  return element.name;
}

function namedBy(element: Element): string | null {
  const label = element.getAttribute('aria-label');

  if (label) return clean(label);

  const ids = element.getAttribute('aria-labelledby');

  if (!ids) return null;

  const text = ids
    .split(/\s+/)
    .map((id) => element.ownerDocument.getElementById(id)?.textContent ?? '')
    .join(' ');

  return clean(text) || null;
}

function isControl(element: Element): element is Control {
  return (
    element instanceof HTMLInputElement ||
    element instanceof HTMLTextAreaElement ||
    element instanceof HTMLSelectElement
  );
}

function clean(text: string | null): string {
  return (text ?? '').replace(/\s+/g, ' ').trim();
}
