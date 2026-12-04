#!/usr/bin/env node
/**
 * Confirm every package dist has the files its export map promises.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { repoRoot } from './lib/css.mjs';

const packages = ['core', 'themes', 'icons', 'animations', 'css-art', 'react'];
let errors = 0;

function fail(message) {
  errors += 1;
  console.error(`✗ ${message}`);
}

function ok(message) {
  console.log(`✓ ${message}`);
}

for (const name of packages) {
  const pkgDir = path.join(repoRoot, 'packages', name);
  const pkg = JSON.parse(readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
  const dist = path.join(pkgDir, 'dist');
  if (!existsSync(dist)) {
    fail(`@festive-ui/${name}: dist/ missing — run npm run build:packages`);
    continue;
  }

  for (const required of [
    'es/index.js',
    'cjs/index.cjs',
    'types/index.d.ts',
  ]) {
    if (!existsSync(path.join(dist, required))) fail(`@festive-ui/${name}: missing ${required}`);
  }

  if (name === 'css-art') {
    for (const required of ['es/react.js', 'cjs/react.cjs', 'types/react.d.ts']) {
      if (!existsSync(path.join(dist, required))) fail(`@festive-ui/${name}: missing ${required}`);
    }
  }

  // At least one CSS artefact
  const cssFiles = readdirSync(dist).filter((f) => f.endsWith('.css'));
  if (cssFiles.length === 0) fail(`@festive-ui/${name}: no CSS in dist/`);
  else ok(`@festive-ui/${name}: ${cssFiles.length} css, exports ready`);

  // package.json points into dist
  for (const field of ['main', 'module', 'types']) {
    const value = pkg[field];
    if (!value) continue;
    const target = path.join(pkgDir, value);
    if (!existsSync(target)) fail(`@festive-ui/${name}: ${field} → ${value} missing`);
  }
}

// Sanity: festive.css is non-trivial
const festive = path.join(repoRoot, 'packages/core/dist/festive.css');
if (existsSync(festive)) {
  const size = statSync(festive).size;
  if (size < 5_000) fail(`core festive.css looks too small (${size} bytes)`);
  else ok(`core festive.css ${Math.round(size / 1024)} KB`);
}

if (errors) {
  console.error(`\nverify-build failed with ${errors} error(s)\n`);
  process.exit(1);
}

console.log('\nverify-build ok\n');
