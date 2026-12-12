# FestiveUI

**One application. Endless celebrations. Powered by CSS.**

FestiveUI is an open-source holiday CSS framework for React: design tokens, 11 holiday themes, accessible components, 100+ original SVG icons, CSS visual effects and pure-CSS illustrations. Native CSS only — no Tailwind, Bootstrap or Material UI.

> Status: **v0.1.0 beta** — packages build and the live showcase runs. Publish to npm / GitHub Pages when you are ready.

## Packages

| Package | What it is |
| --- | --- |
| `@festive-ui/core` | Tokens, cascade layers, component + holiday CSS |
| `@festive-ui/themes` | 11 holiday themes (metadata + CSS) |
| `@festive-ui/icons` | Original SVG icons (outline / filled / multicolour) |
| `@festive-ui/animations` | 20 reusable CSS effects |
| `@festive-ui/css-art` | 11 pure-CSS illustrations |
| `@festive-ui/react` | `HolidayProvider`, hooks and React components |

## Quick start

```bash
npm install @festive-ui/react
```

```tsx
import '@festive-ui/react/styles.css';
import { HolidayProvider, Button, Countdown } from '@festive-ui/react';

export function App() {
  return (
    <HolidayProvider theme="christmas-classic" canvas>
      <Button variant="festive">Season's greetings</Button>
      <Countdown />
    </HolidayProvider>
  );
}
```

Scope is driven by data attributes (`data-festive-theme`, `data-festive-mode`, …). Nest providers to theme a region without touching the rest of the page.

## Live demo

```bash
npm install
npm run dev
```

Opens the CyberCore-style showcase: hero, install snippet, live components with copyable markup, theme switcher, icon grid and CSS art.

```bash
npm run build          # packages + showcase
npm run typecheck
npm run lint
npm run test:build     # after build: export-map sanity
```

## Themes

`christmas-traditional`, `hanukkah`, `diwali`, `christmas-classic`, `north-pole`, `winter-wonderland`, `new-year`, `kwanzaa`, `winter-solstice`, `velitas`, `happy-holidays`.

Each theme ships light + dark tokens, emblem icons, ambient effects, optional candle / calendar / countdown metadata, and a respectful-use note where it matters.

## Architecture

See [docs/architecture.md](./docs/architecture.md) and [docs/css-conventions.md](./docs/css-conventions.md). Cascade layers keep host CSS in charge; decoration and motion are gated by tokens and `prefers-reduced-motion`.

Security boundaries, CSP guidance, and safe custom-theme/HTML generation are documented in [docs/security.md](./docs/security.md). Report vulnerabilities privately as described in [SECURITY.md](./SECURITY.md).

## Known gaps (beta)

- Storybook app scaffolded but not fully authored
- Broader component, schedule and visual regression coverage is planned
- Examples under `examples/` are stubs
- Contrast automation and visual regression still planned

## License

[MIT](./LICENSE)
