/**
 * Validate the icon library and write a contact sheet.
 *
 *   node scripts/icon-check.mjs            validate, write .cache/icon-sheet.html
 *   node scripts/icon-check.mjs religious  only report on one category
 *
 * Checks: unique kebab-case names, valid category and symbol, at least three
 * tags, well-formed path data, geometry inside the 24-unit grid, and a
 * multicolour palette entry for every mass role an icon uses.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { shapeBounds } from './lib/svg-path.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const only = process.argv[2];

const CATEGORIES = ['religious', 'cultural', 'commercial', 'seasonal', 'food', 'decorations', 'celebration', 'winter-weather'];
const SYMBOLS = ['religious', 'cultural', 'commercial', 'seasonal'];
const ROLES = ['a', 'b', 'c', 'd', 'e', 'f', 'l', 'k'];
const MASSES = 'abcdef';
const MIN = 1;
const MAX = 23;

const server = await createServer({
  root,
  configFile: false,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});

const errors = [];
const warnings = [];
let icons = [];

try {
  const files = {};
  for (const category of CATEGORIES) {
    const module = await server.ssrLoadModule(`/packages/icons/src/icons/${category}.ts`);
    files[category] = Object.entries(module).filter(([, value]) => typeof value === 'function' && value.meta);
  }
  const seen = new Map();
  for (const [file, entries] of Object.entries(files)) {
    for (const [exportName, Icon] of entries) {
      const meta = Icon.meta;
      const where = `${file}.ts › ${exportName} (${meta.name})`;
      const fail = (message) => errors.push(`${where}: ${message}`);

      if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(meta.name)) fail('name must be kebab-case');
      if (seen.has(meta.name)) fail(`duplicate name, also defined in ${seen.get(meta.name)}`);
      seen.set(meta.name, where);
      const expectedExport = meta.name.replace(/(^|-)([a-z0-9])/g, (_, __, ch) => ch.toUpperCase());
      if (exportName !== expectedExport) fail(`export should be named ${expectedExport}`);
      if (meta.category !== file) fail(`category "${meta.category}" does not match file "${file}"`);
      if (!SYMBOLS.includes(meta.symbol)) fail(`invalid symbol "${meta.symbol}"`);
      if (!Array.isArray(meta.tags) || meta.tags.length < 3) fail('needs at least three tags');

      // Render once to recover the shapes and to prove the component renders.
      let markup = '';
      try {
        markup = renderToStaticMarkup(createElement(Icon, { size: 24 }));
      } catch (error) {
        fail(`does not render: ${error.message}`);
        continue;
      }
      void markup;
      icons.push({ file, exportName, Icon, meta });
    }
  }

  // Geometry
  for (const icon of icons) {
    const definition = { shapes: icon.Icon.shapes ?? [] };
    const where = `${icon.file}.ts › ${icon.exportName} (${icon.meta.name})`;
    if (definition.shapes.length === 0) errors.push(`${where}: has no shapes`);
    if (definition.shapes.length > 16) warnings.push(`${where}: ${definition.shapes.length} shapes; consider simplifying`);
    const usedMasses = new Set();
    definition.shapes.forEach((shape, index) => {
      const role = shape[0];
      if (!ROLES.includes(role)) {
        errors.push(`${where}: shape ${index} has invalid role "${role}"`);
        return;
      }
      if (MASSES.includes(role)) usedMasses.add(role);
      try {
        const box = shapeBounds(shape);
        if (box.minX < MIN || box.minY < MIN || box.maxX > MAX || box.maxY > MAX) {
          errors.push(
            `${where}: shape ${index} leaves the grid (x ${box.minX.toFixed(2)}..${box.maxX.toFixed(2)}, y ${box.minY.toFixed(2)}..${box.maxY.toFixed(2)})`,
          );
        }
        if (MASSES.includes(role) && shape.length === 2 && !/[zZ]\s*$/.test(shape[1])) {
          warnings.push(`${where}: shape ${index} is a mass (role ${role}) but its path is not closed with z`);
        }
      } catch (error) {
        errors.push(`${where}: shape ${index}: ${error.message}`);
      }
    });
    for (const role of usedMasses) {
      if (!icon.meta.colors[role]) errors.push(`${where}: uses role ${role} but has no colors.${role}`);
    }
  }

  // Contact sheet
  const groups = CATEGORIES.map((category) => {
    const members = icons.filter((icon) => icon.file === category);
    const cells = members
      .map((icon) => {
        const variants = ['outline', 'filled', 'multicolor']
          .map((variant) => renderToStaticMarkup(createElement(icon.Icon, { size: 56, variant })))
          .join('');
        return `<figure><div class="v">${variants}</div><figcaption>${icon.meta.name}</figcaption></figure>`;
      })
      .join('\n');
    return `<section><h2>${category} <small>${members.length}</small></h2><div class="grid">${cells}</div></section>`;
  }).join('\n');

  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>FestiveUI icon sheet</title>
<style>
  body{font:14px system-ui;margin:24px;color:#1c2a20;background:#fff;--festive-surface:#fff}
  h1{margin:0 0 8px} h2{margin:28px 0 12px;text-transform:capitalize} small{color:#777;font-weight:400}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
  figure{margin:0;padding:12px;border:1px solid #ddd;border-radius:8px;text-align:center}
  .v{display:flex;justify-content:center;gap:10px}
  .v svg{background:repeating-conic-gradient(#f4f4f4 0 25%,#fff 0 50%) 0 0/8px 8px;border-radius:4px}
  figcaption{margin-top:8px;font:12px ui-monospace,monospace}
</style>
<h1>FestiveUI icons <small>${icons.length} icons · outline, filled, multicolour</small></h1>
${groups}</html>`;
  mkdirSync(`${root}.cache`, { recursive: true });
  writeFileSync(`${root}.cache/icon-sheet.html`, html);
} finally {
  await server.close();
}

const counts = Object.fromEntries(CATEGORIES.map((c) => [c, icons.filter((i) => i.file === c).length]));
const match = (line) => !only || line.startsWith(`${only}.ts`);
console.log('Icons per category:', counts);
console.log(`Total: ${icons.length}`);
for (const warning of warnings.filter(match)) console.warn(`warning  ${warning}`);
for (const error of errors.filter(match)) console.error(`error    ${error}`);
console.log(`Contact sheet: .cache/icon-sheet.html`);
if (errors.filter(match).length > 0) {
  console.error(`\n${errors.filter(match).length} error(s).`);
  process.exit(1);
}
console.log('Icon checks passed.');
