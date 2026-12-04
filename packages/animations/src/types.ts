import type { DecorationIntensity, SymbolCategory } from '@festive-ui/core';

/**
 * How an effect is applied.
 *
 *   overlay   an empty element that fills its `.fui-fx-host` and sits over
 *             (or behind) the content: snow, confetti, aurora
 *   surface   a class added to an element that already has content: a
 *             border, a pattern, a frosted panel
 *   element   a small standalone decoration with its own size: a flame, a
 *             spinner
 */
export type EffectKind = 'overlay' | 'surface' | 'element';

export interface EffectModifier {
  /** Full class name, for example `fui-fx-snow--heavy`. */
  className: string;
  description: string;
}

export interface EffectProperty {
  /** Custom property name, for example `--fui-snow-size`. */
  name: string;
  description: string;
}

export interface EffectDefinition {
  /** Short name used by the React `Effect` component, for example `snow`. */
  name: string;
  title: string;
  /** The effect's class, for example `fui-fx-snow`. */
  className: string;
  kind: EffectKind;
  description: string;
  /** The lowest decoration level at which the effect is suggested. */
  decor: Exclude<DecorationIntensity, 'none'>;
  /** Set when the effect depicts a symbol that applications may want to filter. */
  symbol?: SymbolCategory;
  /** True when the effect moves. Every moving effect has a designed still frame. */
  animated: boolean;
  /** True when part of the effect is skipped on low-power devices. */
  heavy?: boolean;
  /**
   * Number of empty `<i>` children the effect needs as particles. Zero or
   * absent for effects drawn entirely with pseudo-elements.
   */
  particles?: number;
  modifiers?: EffectModifier[];
  properties?: EffectProperty[];
  /** A complete, copyable HTML example. */
  html: string;
}
