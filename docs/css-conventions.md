# CSS conventions

Rules for writing FestiveUI CSS. They apply to every package, and
`npm run lint:css` enforces the ones a script can check.

## Names

| Thing | Form | Example |
| --- | --- | --- |
| Component class | `fui-<block>`, BEM | `.fui-card`, `.fui-card__title`, `.fui-card--raised` |
| Effect class | `fui-fx-<effect>` | `.fui-fx-snow` |
| Illustration class | `fui-art-<name>` | `.fui-art-snowman__hat` |
| Public custom property | `--festive-*` | `--festive-primary` |
| Private custom property | `--fui-*` | `--fui-flake-size` |
| Keyframes | `fui-*` | `@keyframes fui-fx-snow-fall` |
| Data attribute | `data-festive-*` | `data-festive-decor="festive"` |
| Container name | `fui-*` | `container-name: fui-card` |

Nothing else may be introduced: no element selectors outside a `fui-` class,
no `*` rules, no `:root` rules outside the token layer, no ids.

Component-local variables that are set through an inline `style` must use the
private prefix (`--fui-*`). An inline `--festive-*` makes the element a token
scope and recomputes every derived token there, which is only wanted for real
overrides.

## Layers

Every rule lives in a cascade layer. The order is declared once in
`@festive-ui/core/layers.css`:

```css
@layer festive.tokens, festive.themes, festive.base, festive.components,
  festive.effects, festive.art, festive.utilities, festive.overrides;
```

| Layer | Holds |
| --- | --- |
| `festive.tokens` | Token defaults |
| `festive.themes` | One `[data-festive-theme="…"]` block per theme |
| `festive.base` | Scope modifiers: mode, decoration and animation levels, enterprise, contrast |
| `festive.components` | Components and icons |
| `festive.effects` | `fui-fx-*` |
| `festive.art` | `fui-art-*` |
| `festive.utilities` | Single-purpose helpers |
| `festive.overrides` | Guarantees: reduced motion, filtering, forced colours, print |

Unlayered CSS always beats layered CSS, so a host application's own styles win
without specificity fights.

## Colour

Use tokens, never literal colours, for anything that should follow the theme:

- Text on a surface: `--festive-text`, `--festive-text-muted`, `--festive-link`
- Surfaces: `--festive-bg`, `--festive-bg-subtle`, `--festive-surface`,
  `--festive-surface-raised`, `--festive-surface-sunken`
- Brand: `--festive-primary`, `--festive-secondary`, `--festive-accent`, each
  with `--festive-on-*` for content placed on it
- Borders: `--festive-border`, `--festive-border-strong`
- Decoration only, never text: `--festive-deco-1` to `--festive-deco-5`,
  `--festive-glow`, `--festive-flame`, `--festive-flame-core`,
  `--festive-snow`, `--festive-snow-shade`, `--festive-metal`,
  `--festive-metal-shine`, `--festive-evergreen`, `--festive-evergreen-shade`,
  `--festive-stripe-a`, `--festive-stripe-b`

Tokens already switch between light and dark through `light-dark()`. When a
literal colour is unavoidable (an illustration's fixed palette), declare it
once as a private property at the top of the block and, if it needs a darker
variant, use `light-dark()` there.

## Conditional toggles

Scopes publish their state as custom properties that are either `initial`
(on) or `none` (off). Put the real value in the `var()` fallback:

```css
.fui-thing::after {
  /* Only exists at the festive level or above */
  content: var(--festive-if-festive, "");
  /* Only moves while decorative motion is allowed */
  animation-name: var(--festive-if-motion, fui-thing-drift);
}
```

| Toggle | On when |
| --- | --- |
| `--festive-if-subtle`, `-moderate`, `-festive`, `-extravagant` | The decoration level is at least that |
| `--festive-if-motion` | Decorative motion is allowed |
| `--festive-if-still` | Decorative motion is not allowed (the inverse) |
| `--festive-if-motion-ui` | Functional motion is allowed |
| `--festive-if-heavy-fx` | Expensive effects (blur, large filters) are allowed |
| `--festive-if-religious`, `-cultural`, `-commercial`, `-seasonal` | That symbol category is allowed |

Nest fallbacks for a logical AND:
`content: var(--festive-if-festive, var(--festive-if-motion, ""))`.

Numbers are available too: `--festive-decoration-intensity` (0 to 1),
`--festive-animation-intensity` (0, 0.5, 1 or 1.5) and `--festive-speed`
(divide durations by it).

## Motion

1. **Gate every decorative animation** by writing its name through the toggle:
   `animation-name: var(--festive-if-motion, fui-fx-snow-fall)`. Never write
   the name in the `animation` shorthand, and never add your own
   `prefers-reduced-motion` query; the toggle already accounts for it, for the
   `animations` setting, for print and for slow displays.
2. **Design the still frame.** With motion off the element stays in its
   un-animated state, so that state must look finished: stars visible, lights
   lit, snow resting. Do not rely on `animation-fill-mode` to reveal content.
3. **Animate only `transform` and `opacity`.** Those run on the compositor.
   Do not animate `background-position`, `box-shadow`, `filter`, `width`,
   `height`, `top` or `left`. Move a pseudo-element with `translate` instead
   of sliding a background.
4. **Retime with the scope:**
   `animation-duration: calc(12s / var(--festive-speed))`.
5. **No flashing.** Nothing may flash more than three times a second, and
   large areas must not swing between dark and bright at all. Twinkles change
   opacity gently (not below about 0.35) over a second or more. Bursts fade.
6. **Expensive effects are optional.** Put `backdrop-filter`, `filter: blur()`
   and large `mix-blend-mode` areas behind `--festive-if-heavy-fx` and provide
   a flat fallback.
7. **Vary by structure, not by script.** Use several layers with different
   sizes, durations and negative delays, or `:nth-child()` rules, to make
   repetition irregular. No JavaScript, no random numbers.

## Decoration

- A decorative element carries `aria-hidden="true"` and
  `data-festive-decor="<level>"`, where the level is the lowest decoration
  setting at which it appears (`subtle`, `moderate`, `festive` or
  `extravagant`). The overrides layer hides it below that level and gives it
  `pointer-events: none`.
- An element that depicts a symbol carries
  `data-festive-symbol="religious|cultural|commercial|seasonal"` so that
  applications can filter it.
- Decoration must not change layout. Overlays are absolutely positioned inside
  their host and clipped by it; pseudo-elements must not add to the scroll
  area.
- Decoration must never be the only carrier of meaning.

## Sizing

- Components size in `rem` through the spacing and type tokens.
- Illustrations and effects size in `em` from one font-size on their root, so
  a single property scales the whole drawing.
- Respond to the container, not the viewport: `@container` over `@media` for
  component layout.

## Things not to use

- Raster images, `url()` of any kind, embedded SVG, web fonts, emoji
- `!important`
- Global resets or bare element selectors
- `@property` registrations (they are global and cannot be namespaced safely
  in a host application) unless the name starts with `--fui-`
- IDs, `:has()` as the only way a control works, or browser-prefixed features
  without a standard fallback
