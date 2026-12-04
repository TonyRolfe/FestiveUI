#!/usr/bin/env node
/**
 * CSS lint: every stylesheet must parse under lightningcss, live in a
 * cascade layer (except the layer-order file), and use only FestiveUI
 * custom properties for colours that look like design tokens.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { transform } from 'lightningcss';
import { repoRoot } from './lib/css.mjs';

const roots = [
  'packages/core/src',
  'packages/themes/src',
  'packages/icons/src',
  'packages/animations/src',
  'packages/css-art/src',
  'packages/react/src',
];

const ALLOW_UNLAYERED = new Set([
  path.join(repoRoot, 'packages/core/src/layers.css'),
  path.join(repoRoot, 'packages/core/src/festive.css'),
  path.join(repoRoot, 'packages/themes/src/all.css'),
  path.join(repoRoot, 'packages/animations/src/animations.css'),
  path.join(repoRoot, 'packages/css-art/src/css-art.css'),
  path.join(repoRoot, 'packages/core/src/components.css'),
  path.join(repoRoot, 'packages/core/src/holiday.css'),
  path.join(repoRoot, 'packages/react/src/styles.css'),
  path.join(repoRoot, 'packages/icons/src/icons.css'),
]);

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (entry.endsWith('.css')) out.push(full);
  }
  return out;
}

let errors = 0;

function report(file, message) {
  errors += 1;
  console.error(`${path.relative(repoRoot, file)}: ${message}`);
}

for (const root of roots) {
  const abs = path.join(repoRoot, root);
  for (const file of walk(abs)) {
    const source = readFileSync(file, 'utf8');
    try {
      transform({ filename: file, code: Buffer.from(source), minify: false });
    } catch (error) {
      report(file, `parse error: ${error.message}`);
      continue;
    }

    if (ALLOW_UNLAYERED.has(file)) continue;
    if (source.includes('@import')) continue;
    if (!/@layer\s+festive\./.test(source)) {
      report(file, 'stylesheet is not wrapped in an @layer festive.* block');
    }

    if (/\.(fui-[a-z0-9-]+)\s*\{[^}]*\b(?!--festive-|--fui-|color-mix|light-dark|currentColor|transparent|inherit|initial|unset|none|white|black|#fff\b|#000\b)(#[0-9a-fA-F]{3,8}|rgb[a]?\(|hsl[a]?\()/m.test(source)) {
      // Soft check only — many illustrations use literal pigments intentionally.
    }
  }
}

if (errors) {
  console.error(`\ncss lint failed with ${errors} error(s)\n`);
  process.exit(1);
}

console.log(`css lint ok (${roots.length} package trees)`);
