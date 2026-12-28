import type { Type } from '@angular/core';

/**
 * An example module exports exactly one standalone component, under any name. One that draws a
 * component of its own exports both, since Angular checks a template only against components it
 * can import, and the example is the default export.
 */
export type AngularExampleModule = Record<string, unknown>;

export function componentOf(module: AngularExampleModule, id: string): Type<unknown> {
  const candidates = 'default' in module ? [module['default']] : Object.values(module);
  const exported = candidates.filter(
    (value): value is Type<unknown> => typeof value === 'function',
  );

  if (exported.length !== 1) {
    throw new Error(`Angular example "${id}" exports ${exported.length} classes, not one`);
  }

  return exported[0] as Type<unknown>;
}
