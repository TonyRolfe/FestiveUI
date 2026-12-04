/**
 * @festive-ui/animations
 *
 * The effects themselves are plain CSS (`@festive-ui/animations/animations.css`,
 * or one file per effect). This module is the catalogue: names, classes,
 * modifiers and example markup, for documentation and tooling.
 */
import { atmosphereEffects } from './atmosphere';
import { surfaceEffects } from './surfaces';
import type { EffectDefinition } from './types';

export type { EffectDefinition, EffectKind, EffectModifier, EffectProperty } from './types';
export { atmosphereEffects, surfaceEffects };

/** Every effect, atmosphere first. */
export const effects: readonly EffectDefinition[] = [...atmosphereEffects, ...surfaceEffects];

const EFFECT_ALIASES: Record<string, string> = {
  'candle-glow': 'flame',
};

export function getEffect(name: string): EffectDefinition | undefined {
  const resolved = EFFECT_ALIASES[name] ?? name;
  return effects.find((effect) => effect.name === resolved);
}
