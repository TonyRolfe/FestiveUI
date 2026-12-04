#!/usr/bin/env node
/**
 * Build every publishable package: JS (ESM + CJS), declaration files, CSS.
 */
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { build as viteBuild } from 'vite';
import { bundleCss, minifyCss, repoRoot } from './lib/css.mjs';

const festiveAliases = [
  {
    find: /^@festive-ui\/(core|themes|icons|animations|css-art|react)$/,
    replacement: `${repoRoot}packages/$1/src/index.ts`,
  },
  {
    find: /^@festive-ui\/(core|themes|icons|animations|css-art|react)\/(.+)$/,
    replacement: `${repoRoot}packages/$1/src/$2`,
  },
];

const packages = ['core', 'themes', 'icons', 'animations', 'css-art', 'react'];

const cssEntries = {
  core: ['festive.css'],
  themes: [
    'all.css',
    'carbon-bridge.css',
    'christmas-traditional.css',
    'hanukkah.css',
    'diwali.css',
    'christmas-classic.css',
    'north-pole.css',
    'winter-wonderland.css',
    'new-year.css',
    'kwanzaa.css',
    'winter-solstice.css',
    'velitas.css',
    'happy-holidays.css',
  ],
  icons: ['icons.css'],
  animations: ['animations.css'],
  'css-art': ['css-art.css'],
  react: ['styles.css'],
};

/** Extra entry points beyond index.ts (relative to src/). */
const extraEntries = {
  'css-art': ['react.ts'],
};

function fail(message) {
  console.error(`\nbuild failed: ${message}`);
  process.exit(1);
}

function run(command, args, cwd = repoRoot) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', shell: false });
  if (result.status !== 0) fail(`${command} ${args.join(' ')}`);
}

async function buildJs(name) {
  const srcDir = path.join(repoRoot, 'packages', name, 'src');
  const outDir = path.join(repoRoot, 'packages', name, 'dist');
  const entries = {
    index: path.join(srcDir, 'index.ts'),
  };
  for (const extra of extraEntries[name] ?? []) {
    const key = extra.replace(/\.tsx?$/, '');
    entries[key] = path.join(srcDir, extra);
  }

  const external = (id) => {
    if (id.startsWith('\0') || id.startsWith('.')) return false;
    if (path.isAbsolute(id)) return false;
    if (id.startsWith('@festive-ui/')) return true;
    if (['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'].includes(id)) return true;
    return !id.startsWith('/');
  };

  for (const format of /** @type {const} */ (['es', 'cjs'])) {
    await viteBuild({
      configFile: false,
      root: repoRoot,
      logLevel: 'warn',
      resolve: { alias: festiveAliases },
      build: {
        emptyOutDir: false,
        outDir: path.join(outDir, format === 'es' ? 'es' : 'cjs'),
        lib: {
          entry: entries,
          formats: [format],
          fileName: (_format, entryName) => (format === 'es' ? `${entryName}.js` : `${entryName}.cjs`),
        },
        rollupOptions: {
          external,
          output: {
            preserveModules: false,
            exports: 'named',
          },
        },
        sourcemap: true,
        minify: false,
        target: 'es2022',
      },
    });
  }
}

function buildCss(name) {
  const entries = cssEntries[name] ?? [];
  const outDir = path.join(repoRoot, 'packages', name, 'dist');
  mkdirSync(outDir, { recursive: true });

  for (const entry of entries) {
    const source = path.join('packages', name, 'src', entry);
    const absolute = path.join(repoRoot, source);
    if (!existsSync(absolute)) fail(`missing CSS entry ${source}`);
    const bundled = bundleCss(source, { minify: false });
    writeFileSync(path.join(outDir, entry), bundled);
    const minName = entry.replace(/\.css$/, '.min.css');
    writeFileSync(path.join(outDir, minName), minifyCss(bundled, entry));
  }

  // Copy any additional CSS files that apps may import individually (effects, art pieces).
  if (name === 'animations' || name === 'css-art') {
    copyLeafCss(path.join(repoRoot, 'packages', name, 'src'), outDir);
  }
}

function copyLeafCss(fromDir, toDir, relative = '') {
  for (const entry of readdirSync(path.join(fromDir, relative), { withFileTypes: true })) {
    const rel = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      copyLeafCss(fromDir, toDir, rel);
      continue;
    }
    if (!entry.name.endsWith('.css')) continue;
    if (relative === '' && (entry.name === 'animations.css' || entry.name === 'css-art.css' || entry.name === 'base.css')) {
      continue;
    }
    const dest = path.join(toDir, rel);
    mkdirSync(path.dirname(dest), { recursive: true });
    cpSync(path.join(fromDir, rel), dest);
  }
}

function buildTypes(name) {
  run('npx', ['tsc', '-p', `packages/${name}/tsconfig.build.json`]);
}

async function buildPackage(name) {
  const dist = path.join(repoRoot, 'packages', name, 'dist');
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist, { recursive: true });
  console.log(`\n▸ @festive-ui/${name}`);
  await buildJs(name);
  buildCss(name);
  buildTypes(name);
  console.log(`  ok`);
}

async function main() {
  const only = process.argv.slice(2).filter((arg) => !arg.startsWith('-'));
  const targets = only.length ? only : packages;
  for (const name of targets) {
    if (!packages.includes(name)) fail(`unknown package "${name}"`);
    await buildPackage(name);
  }
  console.log('\nAll packages built.\n');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
