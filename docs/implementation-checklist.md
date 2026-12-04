# Implementation checklist

Living status for the FestiveUI build. Update this as work lands.

## Done

- [x] Git repository baseline (MIT license, ignore, attributes, root commit)
- [x] Architecture document (`docs/architecture.md`)
- [x] CSS conventions (`docs/css-conventions.md`)
- [x] Monorepo scaffold: workspaces, TypeScript, ESLint, package manifests
- [x] Design tokens, cascade layers, scope plumbing (`@festive-ui/core`)
- [x] Core component CSS (buttons, fields, choices, feedback, layout, tables, …)
- [x] 11 holiday themes with metadata, schedules and CSS (light + dark)
- [x] Theme registry, schedule resolvers, `createThemeCss`, Carbon bridge
- [x] Icon infrastructure (`createIcon`, variants, registry, `HolidayIcon`, contact sheet)
- [x] **112 original SVG icons** across 8 categories (validated by `scripts/icon-check.mjs`)
- [x] `HolidayProvider` + hooks (`useHoliday`, motion, theme, symbols, …)
- [x] Core React components (Button through Dialog / Toast / Table / Tabs / Accordion)
- [x] Animations package: all 20 CSS visual effects + catalogue
- [x] CSS-art package: all 11 pure-CSS illustrations + HTML/React renderers
- [x] Preview tooling (`scripts/preview.mjs`, icon contact sheet)
- [x] Holiday-specific CSS (`holiday.css`) + React wrappers (Atmosphere, greetings, countdown, candles, calendar, decor)
- [x] React `Effect` wrapper and art / icon re-exports from `@festive-ui/react`
- [x] Package build / lint / verify scripts (`scripts/build.mjs`, `lint-css.mjs`, `verify-build.mjs`)
- [x] CyberCore-style showcase app (`apps/showcase`)
- [x] README for v0.1 beta

## Deferred (post-beta)

- [ ] Storybook stories + theme toolbar
- [ ] Plain HTML/CSS and React Vite examples (beyond stubs)
- [ ] Vitest unit tests
- [ ] Playwright e2e / a11y / visual regression
- [ ] Full documentation set
- [ ] npm publish + GitHub Pages deploy of the showcase

## Known gaps / notes

- Commit and push intentionally deferred until v0.1 beta feels publish-ready.
- Playwright Chromium may need a fresh download before e2e runs.
- Theme contrast is not yet verified by an automated test (Happy Holidays uses OKLCH).
- CSS art and effects should get a visual pass in light/dark across themes before release.
- Hanukkiah icon flames stroke in their own colour in multicolour (role `c` special-case in `createIcon`).
