/**
 * Build static preview pages for visual review while authoring CSS:
 *
 *   node scripts/preview.mjs
 *
 *   .cache/preview/fx.html    every effect in the catalogue
 *   .cache/preview/art.html   every CSS illustration
 *
 * Query parameters set the scope: ?theme=hanukkah&mode=dark&decor=festive&anim=enabled
 * Serve the folder with any static server, for example:
 *
 *   python3 -m http.server 4321 --directory .cache
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { bundleCss, repoRoot } from './lib/css.mjs';
import { festiveAliases } from '../festive.aliases.ts';

const outDir = path.join(repoRoot, '.cache/preview');
mkdirSync(outDir, { recursive: true });

const css = [
  'packages/core/src/festive.css',
  'packages/themes/src/all.css',
  'packages/icons/src/icons.css',
  'packages/animations/src/animations.css',
  'packages/css-art/src/css-art.css',
]
  .map((entry) => bundleCss(entry))
  .join('\n');
writeFileSync(path.join(outDir, 'festive.css'), css);

const server = await createServer({
  root: repoRoot,
  configFile: false,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
  resolve: { alias: festiveAliases },
});

let effects;
let artworks;
let renderArtHtml;
let themes;
try {
  ({ effects } = await server.ssrLoadModule('/packages/animations/src/index.ts'));
  ({ artworks, renderArtHtml } = await server.ssrLoadModule('/packages/css-art/src/index.ts'));
  themes = (await server.ssrLoadModule('/packages/themes/src/index.ts')).builtInThemes.map((theme) => theme.id);
} finally {
  await server.close();
}

const controls = `
<script>
  const params = new URLSearchParams(location.search);
  const root = document.documentElement;
  root.dataset.festiveTheme = params.get('theme') ?? 'christmas-classic';
  root.dataset.festiveMode = params.get('mode') ?? 'light';
  root.dataset.festiveDecorations = params.get('decor') ?? 'extravagant';
  root.dataset.festiveAnimations = params.get('anim') ?? 'enabled';
  if (params.get('motion')) root.dataset.festiveReducedMotion = params.get('motion');
</script>`;

const nav = (page) => `
<nav class="bar">
  <strong>${page}</strong>
  <a href="fx.html">effects</a> <a href="art.html">art</a>
  <span>theme:</span>
  ${themes.map((id) => `<a href="?theme=${id}">${id}</a>`).join(' ')}
  <span>mode:</span>
  <a href="#" onclick="go('mode','light');return false">light</a>
  <a href="#" onclick="go('mode','dark');return false">dark</a>
  <span>anim:</span>
  <a href="#" onclick="go('anim','disabled');return false">off</a>
  <a href="#" onclick="go('anim','enabled');return false">on</a>
</nav>
<script>
  function go(key, value) {
    const next = new URLSearchParams(location.search);
    next.set(key, value);
    location.search = next.toString();
  }
</script>`;

const page = (title, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FestiveUI preview: ${title}</title>
<link rel="stylesheet" href="festive.css">
<style>
  body { margin: 0; padding: 1rem; font: 14px/1.4 system-ui, sans-serif; }
  .bar { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; margin-bottom: 1rem; font-size: 12px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); gap: 1rem; }
  .cell { border: 1px solid var(--festive-border); border-radius: 8px; padding: .75rem; background: var(--festive-surface); }
  .cell h2 { margin: 0 0 .5rem; font-size: 12px; font-weight: 600; }
  .demo { display: grid; min-height: 11rem; }
  .demo > * { min-height: 11rem; }
  .art { display: grid; place-items: center; min-height: 15rem; }
</style>
${controls}
</head>
<body class="fui-canvas">
${nav(title)}
${body}
</body>
</html>`;

writeFileSync(
  path.join(outDir, 'fx.html'),
  page(
    'effects',
    `<div class="grid">${effects
      .map(
        (effect) =>
          `<section class="cell" id="${effect.name}"><h2>${effect.name} <small>(${effect.kind})</small></h2><div class="demo">${effect.html}</div></section>`,
      )
      .join('\n')}</div>`,
  ),
);

writeFileSync(
  path.join(outDir, 'art.html'),
  page(
    'art',
    `<div class="grid">${artworks
      .map(
        (art) =>
          `<section class="cell" id="${art.name}"><h2>${art.name}</h2><div class="art">${renderArtHtml(art, { size: '14rem' })}</div></section>`,
      )
      .join('\n')}</div>`,
  ),
);

console.log(`Preview: ${effects.length} effects, ${artworks.length} illustrations -> .cache/preview/{fx,art}.html`);
