/**
 * @festive-ui/core
 *
 * The framework-agnostic contract between FestiveUI's CSS and anything that
 * drives it: the names of the scope attributes, the allowed values, and a
 * helper that turns a configuration object into those attributes. The React
 * provider is a thin layer over this module, and a server template or another
 * framework can use it directly.
 */

/** Decoration levels, from none to most. Order matters. */
export const DECORATION_LEVELS = ['none', 'subtle', 'moderate', 'festive', 'extravagant'] as const;
export type DecorationIntensity = (typeof DECORATION_LEVELS)[number];

/** The value of `--festive-decoration-intensity` at each level. */
export const DECORATION_INTENSITY: Readonly<Record<DecorationIntensity, number>> = {
  none: 0,
  subtle: 0.25,
  moderate: 0.5,
  festive: 0.75,
  extravagant: 1,
};

/** Animation levels, from none to most. Order matters. */
export const ANIMATION_LEVELS = ['disabled', 'reduced', 'enabled', 'lively'] as const;
export type AnimationIntensity = (typeof ANIMATION_LEVELS)[number];

/** Categories a symbol can belong to. Applications can filter by category. */
export const SYMBOL_CATEGORIES = ['religious', 'cultural', 'commercial', 'seasonal'] as const;
export type SymbolCategory = (typeof SYMBOL_CATEGORIES)[number];

export const COLOR_MODES = ['light', 'dark', 'system'] as const;
export type ColorMode = (typeof COLOR_MODES)[number];

/** Theme colour tokens that an application may override per scope. */
export const COLOR_TOKENS = [
  'primary',
  'on-primary',
  'secondary',
  'on-secondary',
  'accent',
  'on-accent',
  'bg',
  'bg-subtle',
  'surface',
  'surface-raised',
  'surface-sunken',
  'text',
  'text-muted',
  'link',
  'border',
  'border-strong',
  'success',
  'warning',
  'danger',
  'info',
  'deco-1',
  'deco-2',
  'deco-3',
  'deco-4',
  'deco-5',
  'glow',
  'focus-color',
] as const;
export type ColorToken = (typeof COLOR_TOKENS)[number];

/** A FestiveUI custom property name, for example `--festive-primary`. */
export type FestiveProperty = `--festive-${string}`;

export interface AccessibilityPreferences {
  /**
   * `system` follows the operating system (default). `reduce` always turns
   * decorative motion off. `allow` keeps motion on even when the system asks
   * for less; only use it behind an explicit user choice in your own UI.
   */
  reducedMotion?: 'system' | 'reduce' | 'allow';
  /** `system` follows the operating system (default). `more` forces stronger contrast. `normal` opts out. */
  contrast?: 'system' | 'more' | 'normal';
}

/** Everything that can be configured on a FestiveUI scope. */
export interface FestiveScopeConfig {
  theme?: string;
  mode?: ColorMode;
  decorations?: DecorationIntensity;
  animations?: AnimationIntensity;
  /** Allowed symbol categories. Omit to allow all; pass `[]` to allow none. */
  symbols?: readonly SymbolCategory[];
  enterprise?: boolean;
  accessibility?: AccessibilityPreferences;
  /** `low` switches off expensive effects such as blur. */
  performance?: 'low' | 'high';
  /** Names of bridge stylesheets to activate, for example `carbon`. */
  bridge?: readonly string[];
}

export type FestiveScopeAttributes = Partial<
  Record<
    | 'data-festive-theme'
    | 'data-festive-mode'
    | 'data-festive-decorations'
    | 'data-festive-animations'
    | 'data-festive-symbols'
    | 'data-festive-enterprise'
    | 'data-festive-reduced-motion'
    | 'data-festive-contrast'
    | 'data-festive-perf'
    | 'data-festive-bridge',
    string
  >
>;

/** True when `level` is at least `minimum`. */
export function decorationAtLeast(level: DecorationIntensity, minimum: DecorationIntensity): boolean {
  return DECORATION_LEVELS.indexOf(level) >= DECORATION_LEVELS.indexOf(minimum);
}

/** The lower of two decoration levels. */
export function minDecoration(a: DecorationIntensity, b: DecorationIntensity): DecorationIntensity {
  return DECORATION_LEVELS.indexOf(a) <= DECORATION_LEVELS.indexOf(b) ? a : b;
}

/** The lower of two animation levels. */
export function minAnimation(a: AnimationIntensity, b: AnimationIntensity): AnimationIntensity {
  return ANIMATION_LEVELS.indexOf(a) <= ANIMATION_LEVELS.indexOf(b) ? a : b;
}

/**
 * Turn a scope configuration into the data attributes the CSS reads.
 * Undefined options produce no attribute, so the value is inherited from an
 * enclosing scope. The result is stable for a given input, which makes it
 * safe to render on a server.
 */
export function scopeAttributes(config: FestiveScopeConfig): FestiveScopeAttributes {
  const attrs: FestiveScopeAttributes = {};
  if (config.theme !== undefined) attrs['data-festive-theme'] = config.theme;
  if (config.mode !== undefined) attrs['data-festive-mode'] = config.mode;
  if (config.decorations !== undefined) attrs['data-festive-decorations'] = config.decorations;
  if (config.animations !== undefined) attrs['data-festive-animations'] = config.animations;
  if (config.symbols !== undefined) {
    attrs['data-festive-symbols'] = SYMBOL_CATEGORIES.filter((c) => config.symbols?.includes(c)).join(' ');
  }
  if (config.enterprise) attrs['data-festive-enterprise'] = '';
  const motion = config.accessibility?.reducedMotion;
  if (motion && motion !== 'system') attrs['data-festive-reduced-motion'] = motion;
  const contrast = config.accessibility?.contrast;
  if (contrast && contrast !== 'system') attrs['data-festive-contrast'] = contrast;
  if (config.performance !== undefined) attrs['data-festive-perf'] = config.performance;
  if (config.bridge?.length) attrs['data-festive-bridge'] = config.bridge.join(' ');
  return attrs;
}

/**
 * Turn colour overrides into custom property declarations for a `style`
 * attribute: `{ primary: '#603' }` becomes `{ '--festive-primary': '#603' }`.
 * Keys that already start with `--festive-` are passed through.
 */
export function tokenOverrides(
  overrides: Partial<Record<ColorToken, string>> & Record<string, string | undefined>,
): Record<FestiveProperty, string> {
  const style: Record<FestiveProperty, string> = {};
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined || value === '') continue;
    const name = (key.startsWith('--festive-') ? key : `--festive-${key}`) as FestiveProperty;
    style[name] = value;
  }
  return style;
}

/** `var(--festive-<name>)`, optionally with a fallback. */
export function tokenVar(name: string, fallback?: string): string {
  return fallback === undefined ? `var(--festive-${name})` : `var(--festive-${name}, ${fallback})`;
}

type ClassValue = string | false | null | undefined | 0;

/** Join class names, skipping falsy values. */
export function cx(...values: ClassValue[]): string {
  let out = '';
  for (const value of values) {
    if (value) out = out ? `${out} ${value}` : value;
  }
  return out;
}
