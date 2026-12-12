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

const FESTIVE_PROPERTY = /^--festive-[a-z0-9][a-z0-9-]*$/;

/** True for a lower-case custom property in FestiveUI's reserved namespace. */
export function isFestiveProperty(value: string): value is FestiveProperty {
  return typeof value === 'string' && FESTIVE_PROPERTY.test(value);
}

const safeCssFunctions = new Set([
  'var', 'calc', 'min', 'max', 'clamp', 'round', 'mod', 'rem', 'abs', 'sign',
  'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'atan2', 'pow', 'sqrt', 'hypot', 'log', 'exp',
  'rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch',
  'color', 'color-mix', 'light-dark',
  'linear-gradient', 'radial-gradient', 'conic-gradient',
  'repeating-linear-gradient', 'repeating-radial-gradient', 'repeating-conic-gradient',
  'cubic-bezier', 'steps', 'linear',
  'translate', 'translatex', 'translatey', 'translatez', 'translate3d',
  'scale', 'scalex', 'scaley', 'scalez', 'scale3d',
  'rotate', 'rotatex', 'rotatey', 'rotatez', 'rotate3d',
  'skew', 'skewx', 'skewy', 'matrix', 'matrix3d', 'perspective',
  'blur', 'brightness', 'contrast', 'drop-shadow', 'grayscale', 'hue-rotate',
  'invert', 'opacity', 'saturate', 'sepia',
  'repeat', 'minmax', 'fit-content', 'inset', 'circle', 'ellipse', 'polygon',
]);

/**
 * Validate an untrusted CSS custom-property value as one declaration value.
 * This deliberately rejects resource-loading functions; trusted, hand-written
 * stylesheets remain the escape hatch for assets and advanced CSS.
 */
export function assertSafeCssValue(value: string, context = 'CSS value'): void {
  if (typeof value !== 'string') throw new Error(`FestiveUI: ${context} must be a string.`);
  if (value.length > 4096 || value.trim().length === 0) throw new Error(`FestiveUI: ${context} must not be empty or exceed 4096 characters.`);
  if ([...value].some((char) => {
    const code = char.charCodeAt(0);
    return (code < 32 && char !== '\t' && char !== '\n' && char !== '\r') || code === 127;
  })) throw new Error(`FestiveUI: ${context} contains a control character.`);
  if (/<\/style/i.test(value)) throw new Error(`FestiveUI: ${context} cannot contain an HTML style end tag.`);
  if (value.includes('/*') || value.includes('*/')) throw new Error(`FestiveUI: ${context} cannot contain CSS comments.`);

  let quote = '';
  let escaped = false;
  const closingDelimiters: string[] = [];
  let identifier = '';
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index]!;
    if (quote) {
      if (char === '\r' || char === '\n') throw new Error(`FestiveUI: ${context} cannot contain a line break in a string.`);
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      identifier = '';
      continue;
    }
    if (char === ';' || char === '{' || char === '}') throw new Error(`FestiveUI: ${context} must be a single declaration value.`);
    if (char === '@') throw new Error(`FestiveUI: ${context} cannot contain an at-rule.`);
    if (char === '!') throw new Error(`FestiveUI: ${context} cannot set declaration priority.`);
    if (/[\w\u0080-\uffff-]/.test(char)) {
      identifier += char.toLowerCase();
      continue;
    }
    if (char === '\\') throw new Error(`FestiveUI: ${context} cannot contain escaped identifiers.`);
    if (char === '(') {
      if (identifier && !safeCssFunctions.has(identifier)) {
        throw new Error(`FestiveUI: ${context} contains an unsupported CSS function.`);
      }
      closingDelimiters.push(')');
    } else if (char === '[') {
      closingDelimiters.push(']');
    } else if ((char === ')' || char === ']') && closingDelimiters.pop() !== char) {
      throw new Error(`FestiveUI: ${context} has unbalanced delimiters.`);
    }
    identifier = '';
  }
  if (quote || closingDelimiters.length !== 0) throw new Error(`FestiveUI: ${context} has an unterminated string or group.`);
}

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

function normalizeTokenName(name: string): FestiveProperty {
  if (typeof name !== 'string') throw new Error('FestiveUI: invalid token name.');
  const property = name.startsWith('--') ? name : `--festive-${name}`;
  if (!isFestiveProperty(property)) throw new Error(`FestiveUI: invalid token name "${name}".`);
  return property;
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
    const name = normalizeTokenName(key);
    assertSafeCssValue(value, `token "${name}"`);
    style[name] = value;
  }
  return style;
}

/** `var(--festive-<name>)`, optionally with a fallback. */
export function tokenVar(name: string, fallback?: string): string {
  const property = normalizeTokenName(name);
  if (fallback === undefined) return `var(${property})`;
  if (typeof fallback !== 'string' || !/^[\t\n\r ]*$/.test(fallback)) {
    assertSafeCssValue(fallback, `fallback for "${property}"`);
  }
  return `var(${property}, ${fallback})`;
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
