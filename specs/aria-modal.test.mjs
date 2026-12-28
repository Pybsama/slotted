import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = fileURLToPath(new URL('..', import.meta.url));
const SOURCES = ['packages/react/src/**/*.{ts,tsx}', 'packages/angular/*/src/**/*.ts'];
const NOT_SOURCES = /\.(test|spec|stories|docs)\.tsx?$/;
const WRITTEN = /\[attr\.aria-modal\]|aria-modal=|'aria-modal'\s*:/;

/**
 * #286: `inert` is what takes the page away under a modal layer. WebKit takes
 * everything outside an `aria-modal` node out of the accessibility tree too, so
 * a message over the layer and every live region went silent in Safari.
 */
test('no family writes aria-modal', () => {
  const files = globSync(SOURCES, { cwd: root }).filter((file) => !NOT_SOURCES.test(file));
  const writers = files.filter((file) => WRITTEN.test(readFileSync(`${root}/${file}`, 'utf8')));

  assert.ok(files.length > 500, `read ${String(files.length)} files`);
  assert.deepEqual(writers, []);
});
