import { Maskito, maskitoTransform } from '@maskito/core';
import type { MaskitoMaskExpression, MaskitoOptions, MaskitoPreprocessor } from '@maskito/core';

/** A mask for a text field: what may be typed, how it reads, and the value a model keeps. */
export interface TextMask {
  /** The preset's name: cpf, cnpj, cep. */
  readonly id: string;
  /** What the engine enforces: the slots, the separators and the case. */
  readonly options: MaskitoOptions;
  /** The keyboard a touch screen opens for it. */
  readonly inputMode: 'numeric' | 'text' | 'tel';
  /** The browser autofill token, where one names this value. */
  readonly autocomplete?: string | undefined;
  /** The value as it reads, from the characters a model keeps. */
  format(raw: string): string;
  /** The characters a model keeps: the value without its separators. */
  unmask(formatted: string): string;
  /** Every slot of the pattern in force is filled. */
  complete(formatted: string): boolean;
  /** The whole pattern as a guide: the typed characters, then `_` for each slot left and the separators. */
  guide(formatted: string): string;
}

export interface MaskHandle {
  destroy(): void;
}

/** Puts a mask on an input: typing, pasting, deleting, composition and undo go through it. */
export function createMask(element: HTMLInputElement, mask: TextMask): MaskHandle {
  const engine = new Maskito(element, mask.options);

  return { destroy: () => engine.destroy() };
}

/** Builds a preset from the pattern in force for a value. */
export function defineTextMask(definition: {
  readonly id: string;
  readonly inputMode: TextMask['inputMode'];
  readonly autocomplete?: string;
  /** The slots and separators for a value; a dynamic preset picks one by what was typed. */
  readonly pattern: (value: string) => readonly (RegExp | string)[];
  readonly uppercase?: boolean;
}): TextMask {
  const { pattern, uppercase = false } = definition;
  const options: MaskitoOptions = {
    mask: ({ value }) => [...pattern(value)] as MaskitoMaskExpression,
    preprocessors: uppercase ? [toUpperCase] : [],
  };
  const separators = (value: string) =>
    new Set(pattern(value).filter((slot): slot is string => typeof slot === 'string'));

  return {
    autocomplete: definition.autocomplete,
    id: definition.id,
    inputMode: definition.inputMode,
    options,
    format: (raw) => maskitoTransform(uppercase ? raw.toUpperCase() : raw, options),
    unmask: (formatted) =>
      [...formatted].filter((character) => !separators(formatted).has(character)).join(''),
    complete: (formatted) => formatted.length === pattern(formatted).length,
    guide: (formatted) =>
      pattern(formatted)
        .map((slot, at) => formatted[at] ?? (typeof slot === 'string' ? slot : '_'))
        .join(''),
  };
}

const toUpperCase: MaskitoPreprocessor = ({ elementState, data }) => ({
  elementState: { ...elementState, value: elementState.value.toUpperCase() },
  data: data.toUpperCase(),
});
