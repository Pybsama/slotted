import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { declaredProperties, defineTheme, renderTheme, themeTokenNames } from '../dist/index.js';
import { validateRules } from './validate-rules.mjs';

/**
 * Builds one theme module into `<name>.css`, `<name>.js` and `<name>.d.ts`. A
 * rule given as a URL is read here, so the published module carries every
 * rule as text and `applyTheme` never fetches.
 */
export async function buildTheme(modulePath, outDir) {
  let theme;
  try {
    theme = (await import(pathToFileURL(resolve(modulePath)).href)).default;
  } catch (error) {
    // `defineTheme` refuses a rule given as text while the module evaluates, naming it by its
    // index; the build names the module too, as it does for the rules it validates itself.
    throw new Error(error.message.replaceAll(/^- rules\[/gm, `- ${modulePath}#rules[`), {
      cause: error,
    });
  }
  if (theme?.kind !== 'slotted-theme') {
    throw new Error(`${modulePath}: the default export is not a theme from defineTheme`);
  }
  const rules = await Promise.all(
    (theme.rules ?? []).map((rule) => (typeof rule === 'string' ? rule : readFile(rule, 'utf8'))),
  );
  const declared = declaredProperties({ ...theme, rules });
  const errors = (theme.rules ?? []).flatMap((rule, index) => {
    const filename =
      typeof rule === 'string' ? `${modulePath}#rules[${index}]` : fileURLToPath(rule);

    return validateRules(rules[index], filename, declared);
  });
  if (errors.length > 0) {
    throw new Error(`Invalid theme rules:\n${errors.map((error) => `- ${error}`).join('\n')}`);
  }
  const { kind: _kind, ...definition } = theme;
  const built = defineTheme({ ...definition, rules });
  const css = renderTheme(built);
  await mkdir(resolve(outDir), { recursive: true });
  await writeFile(resolve(outDir, `${built.name}.css`), css);
  await writeFile(
    resolve(outDir, `${built.name}.js`),
    `export default ${JSON.stringify(built, null, 2)};\n`,
  );
  await writeFile(
    resolve(outDir, `${built.name}.d.ts`),
    "import type { Theme } from '@slotted/theme';\n\n" +
      tokenNamesType(built) +
      'declare const theme: Theme;\nexport default theme;\n',
  );
  return { name: built.name, css };
}

/** The product's names as a type, so a misspelled one fails where the application writes it. */
function tokenNamesType(theme) {
  const names = [...themeTokenNames(theme.tokens)].sort();
  if (names.length === 0) return '';

  return `/** The custom properties this theme declares for the product. */
export type TokenName =
${names.map((name) => `  | '${name}'`).join('\n')};

`;
}
