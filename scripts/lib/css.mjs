import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundle, transform } from 'lightningcss';

export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** The layer order statement, read from the one place it is declared. */
export function layerOrderStatement() {
  const source = readFileSync(path.join(repoRoot, 'packages/core/src/layers.css'), 'utf8');
  const match = source.match(/@layer\s+festive\.[^;]+;/);
  if (!match) throw new Error('layers.css does not contain the layer order statement');
  return match[0].replace(/\s+/g, ' ');
}

/** Inline every @import reachable from `entry` and return one stylesheet. */
export function bundleCss(entry, { minify = false } = {}) {
  const { code } = bundle({
    filename: path.resolve(repoRoot, entry),
    minify,
    errorRecovery: false,
  });
  return code.toString();
}

export function minifyCss(code, filename = 'style.css') {
  return transform({ filename, code: Buffer.from(code), minify: true }).code.toString();
}
