import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

/**
 * Resolve `@festive-ui/*` imports to package source during development and
 * testing, so the apps and tests never need a prior package build.
 *
 * Package subpaths mirror the `src` layout exactly, which is what makes these
 * three patterns sufficient:
 *   @festive-ui/core                  -> packages/core/src/index.ts
 *   @festive-ui/themes/hanukkah       -> packages/themes/src/hanukkah
 *   @festive-ui/themes/hanukkah.css   -> packages/themes/src/hanukkah.css
 */
export const festiveAliases = [
  {
    find: /^@festive-ui\/(core|themes|icons|animations|css-art|react)$/,
    replacement: `${root}packages/$1/src/index.ts`,
  },
  {
    find: /^@festive-ui\/(core|themes|icons|animations|css-art|react)\/(.+)$/,
    replacement: `${root}packages/$1/src/$2`,
  },
];

export const repoRoot = root;
