# Security boundaries and secure use

## Trusted and untrusted configuration

Built-in themes, package CSS, and developer-authored stylesheets are trusted source code. Values received from users, APIs, databases, CMS records, or URL parameters are untrusted even when TypeScript describes them as strings.

`createThemeCss()`, `tokenOverrides()`, and `tokenVar()` validate their runtime inputs. Custom theme generation accepts known color tokens and lower-case custom properties in the `--festive-` namespace. Values must be one CSS declaration value. Function calls must be on the allowlist, which includes `var()`, `calc()`, `color-mix()`, and gradients. The validator rejects rules, at-rules, comments, resource-loading functions, and HTML `</style` end tags. Put trusted asset URLs and advanced CSS in a reviewed stylesheet.

`renderArtHtml()` returns an HTML string for non-React consumers. It attribute-encodes dynamic values and validates art and part identifiers. Insert only the complete returned string; do not concatenate untrusted HTML around it. Prefer the React renderer when using React. Both renderers accept lengths, percentages, and supported combinations of `calc()`, `min()`, `max()`, `clamp()`, and `var()`. Calculations support arithmetic, `e`, `pi`, and nested `pow()`. Use a reviewed stylesheet for other CSS sizing syntax.

## Content Security Policy

FestiveUI does not execute dynamic JavaScript, call `eval()`, or make network requests. The distributed CSS and SVG-based React icons work with restrictive script policies. Applications that place generated CSS in an inline `<style>` element still need a CSP nonce or hash; an external generated stylesheet avoids `'unsafe-inline'`. React `style` props also count as inline styles for CSP purposes.

The framework's CSS art and icons do not require remote resources. Consumers should keep `img-src`, `font-src`, and `connect-src` narrow and explicitly authorize any assets they add. Do not weaken `script-src` for FestiveUI.

The showcase application currently loads Google Fonts and therefore needs explicit `style-src` and `font-src` allowances for those origins. This is a demo-site choice, not a runtime requirement of the published packages; self-host the fonts when deploying under a stricter policy.

## Dependency and test expectations

Changes should run `npm ci`, both full and runtime-only audits, signature verification, type checking, JavaScript and CSS linting, unit/security tests, builds, export verification, and available end-to-end tests. New GitHub Actions must be pinned to verified full commit SHAs and receive only required permissions. Runtime dependencies require particular scrutiny because all six packages are intended to remain small.

The secret scan checks incoming commits on PRs and pushes. Weekly and manually dispatched runs scan the checked-out repository history. Secret-scan findings must never be copied into issues or logs. Rotate a confirmed credential before removing it from the current tree; rewriting history requires explicit maintainer approval.
