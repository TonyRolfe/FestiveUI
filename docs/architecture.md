# FestiveUI architecture

This document records the design decisions behind FestiveUI and the constraints they respond to. It is the reference for contributors; user-facing guides live alongside it in `docs/`.

## Constraints found at project start

| Constraint | Consequence |
| --- | --- |
| Greenfield repository, no prior license | MIT license, no legacy code to conform to |
| npm is the only package manager available | npm workspaces monorepo |
| `typescript-eslint` supports TypeScript below 6.1 | TypeScript pinned to 6.0.x, not 7.x |
| `eslint-plugin-jsx-a11y` supports ESLint up to 9 | ESLint pinned to 9.x |
| No external runtime API, CDN or image service allowed | System font stacks only; all artwork is inline SVG or CSS |

## Principles

1. **CSS does the work.** Every visual effect, animation and decoration is native CSS. JavaScript only holds state (which theme, which tab is open) and never runs an animation loop.
2. **A good guest.** FestiveUI must not change an application it is added to. Everything is namespaced, nothing is reset globally, and all rules live in cascade layers so unlayered application CSS always wins.
3. **Themes are data, not code.** A theme is a block of custom properties plus optional metadata. Adding a holiday never touches core.
4. **Decoration is optional and independent.** Decorations, motion and symbol categories each have their own switch, and each can be scoped to a subtree.
5. **Respect.** Religious and cultural symbols are tagged, filterable, and only used by the tradition they belong to.

## Packages

```text
packages/
  core/        tokens, cascade layers, scope plumbing, component CSS, utilities (framework-agnostic)
  themes/      one CSS file + one metadata module per holiday, registry, schedule resolvers
  icons/       original SVG icon set, tree-shakable React components, HolidayIcon
  animations/  reusable CSS visual effects (snow, lights, flames, fireworks ...)
  css-art/     illustrations built only from CSS, plus thin markup helpers
  react/       HolidayProvider, hooks, all React components
apps/
  showcase/    interactive demonstration site
  storybook/   component workbench
tests/         Vitest unit tests and Playwright end-to-end, accessibility and visual tests
examples/      plain HTML/CSS and React consumers of the built packages
```

Dependency direction is one-way: `react` → `icons`, `themes`, `core`; `themes` → `core`; `animations`, `css-art` → nothing at runtime (they read tokens that `core` defines). No package imports a CSS file from JavaScript, so server rendering and any bundler work without configuration. Applications import the CSS they want.

### Distribution

| Import | Contents |
| --- | --- |
| `@festive-ui/react/styles.css` | Everything, one file |
| `@festive-ui/core/festive.css` | Tokens, base, all component CSS, utilities |
| `@festive-ui/core/tokens.css`, `/base.css`, `/components/button.css` ... | Individual pieces |
| `@festive-ui/themes/<theme>.css` | One theme |
| `@festive-ui/themes/all.css` | All themes |
| `@festive-ui/animations/<effect>.css`, `/animations.css` | One effect, or all |
| `@festive-ui/css-art/<piece>.css`, `/css-art.css` | One illustration, or all |

JavaScript packages ship ESM and CommonJS with preserved modules and `sideEffects: false`, so unused components and icons are dropped by any tree-shaking bundler.

## Naming

| Kind | Prefix | Example |
| --- | --- | --- |
| Class | `fui-` | `.fui-button`, `.fui-button--primary` |
| Public custom property | `--festive-` | `--festive-primary` |
| Private custom property | `--fui-` | `--fui-button-bg` |
| Data attribute | `data-festive-` | `data-festive-theme` |
| Keyframes | `fui-` | `@keyframes fui-twinkle` |
| Cascade layer | `festive.` | `@layer festive.components` |
| Container name | `fui-` | `container-name: fui-card` |

`scripts/lint-css.mjs` enforces these prefixes on every stylesheet.

## Cascade layers

```css
@layer festive.tokens, festive.themes, festive.base, festive.components,
       festive.effects, festive.art, festive.utilities, festive.overrides;
```

- `tokens` defines defaults. `themes` overrides them. `base` holds scope modifiers (mode, enterprise, contrast), which therefore beat themes without specificity tricks.
- `overrides` is last and holds the accessibility and filtering rules (hide decorations, stop motion, forced colors). Nothing in the framework can accidentally defeat them.
- Because layered rules always lose to unlayered rules, a host application's own CSS is never overridden. Applications whose global resets are unlayered and would flatten FestiveUI components can import those resets into a layer of their own, or use the `*.unlayered.css` builds.

## Tokens and theme scoping

Tokens are declared on `:where(:root, [data-festive-theme])`. Declaring them on `:root` means components work with no setup; redeclaring them on every theme scope means derived tokens (hover colours, focus rings) are recomputed from that scope's palette, so themes nest correctly.

Colour tokens use `light-dark()`. A scope chooses its mode with `color-scheme`, which `data-festive-mode="light | dark | system"` sets. There is one declaration per token rather than a duplicated dark block, `system` mode needs no JavaScript, and nothing can mismatch during hydration.

A theme scope only defines tokens. It does not paint a background or change text colour, so wrapping existing content in `data-festive-theme` is safe. Painting is opt-in through `.fui-canvas`.

### Conditional toggles

CSS cannot branch on a custom property's value in every browser, so scope state is exposed as toggle properties whose value is either `initial` (on) or `none` (off):

```css
.fui-snowfall::before { content: var(--festive-if-festive, ""); }
.fui-lights__bulb     { animation-name: var(--festive-if-motion, fui-twinkle); }
```

When a toggle is `initial` the `var()` falls back to the real value; when it is `none` the pseudo-element is not generated and the animation does not run. Toggles inherit, so they can be flipped for any subtree, and nested scopes behave correctly without selector-specificity contests.

| Toggle | On when |
| --- | --- |
| `--festive-if-subtle` / `-moderate` / `-festive` / `-extravagant` | decoration level is at least that level |
| `--festive-if-motion` | decorative motion is allowed |
| `--festive-if-motion-ui` | functional motion (spinners, transitions) is allowed |
| `--festive-if-religious` / `-cultural` / `-commercial` / `-seasonal` | that symbol category is enabled |
| `--festive-if-heavy-fx` | expensive effects (blur, large filters) are allowed |

## Theme metadata and extension

Each theme has a metadata module (`defineTheme`) describing its name, tradition, symbol categories, emblem icons, greetings, ambient effects, candle arrangement and an optional schedule resolver. React components read this through context to adapt, for example `CandleDisplay` renders a hanukkiah, a kinara or an Advent wreath arrangement depending on the active theme.

Adding a holiday requires only a CSS block for `[data-festive-theme="your-id"]` and, optionally, a `registerTheme()` call. Core is not edited.

### Scheduling

Activation by date is opt-in. Windows are produced by resolver functions rather than fixed dates, because many holidays are not fixed in the Gregorian calendar:

- Fixed Gregorian: Christmas, New Year, Kwanzaa, Día de las Velitas.
- Hebrew calendar: Hanukkah, computed with `Intl` Hebrew calendar support.
- Hindu lunisolar: Diwali, from a verified table of observed dates that applications can extend or override, since observance varies by region.
- Astronomical: the solstice, computed, with a hemisphere option.

Scheduled themes resolve after mount (or from an explicit `now` prop), so server and client markup always agree.

## Icons

Each icon is authored once on a 24-unit grid as shapes tagged with a role (`a`, `b`, `c` masses; `l` lines; `k` knock-out details). The outline, filled and multicolour variants are derived from the roles, so the set stays consistent and small. Colours are custom properties with `currentColor` defaults. Icons are decorative (`aria-hidden`) unless given a `label`.

## Accessibility

- Native elements wherever one exists (`button`, `input`, `select`, `dialog`, `details`).
- Focus indicators are a token (`--festive-focus-ring`) and are never removed.
- `prefers-reduced-motion`, `prefers-contrast` and `forced-colors` are handled in the `overrides` layer.
- All decoration is `aria-hidden`, `pointer-events: none`, and out of the layout flow (absolutely positioned or painted in pseudo-elements), so it cannot shift content or intercept input.
- Twinkling and flashing effects are limited in rate and area to stay well under three flashes per second.
- Theme palettes are checked by an automated contrast test in both modes.

## Enterprise mode

`data-festive-enterprise` keeps a theme's accent colours but restores neutral surfaces and text, inherits the host font, caps decoration at `subtle` and turns decorative motion off. An optional bridge stylesheet maps FestiveUI accents onto IBM Carbon's `--cds-*` tokens so existing Carbon components pick up the holiday accent; Carbon is not a dependency.

## Performance

- Animations use `transform` and `opacity` wherever possible. Snowfall, for example, is a tiled gradient layer moved with a transform rather than hundreds of elements.
- Particle counts are fixed and deterministic (no `Math.random` at render), which also makes server rendering stable.
- Expensive effects sit behind `--festive-if-heavy-fx`, which is switched off for `update: slow`, reduced-motion, and devices the React layer classifies as low-powered.
- Context values are memoised and split so that changing the theme does not re-render components that only read configuration setters.

## Testing strategy

| Layer | Tool | Covers |
| --- | --- | --- |
| Unit | Vitest, Testing Library | provider, hooks, components, keyboard behaviour, schedule resolvers, contrast of every theme in both modes, CSS namespace rules |
| End to end | Playwright | theme switching, isolation from host CSS, responsive layouts, reduced motion, animation disabling, symbol filtering |
| Accessibility | axe via Playwright | showcase pages across themes |
| Visual | Playwright screenshots | each theme in light and dark |
| Build | Node scripts | package builds, export maps, tree shaking |
