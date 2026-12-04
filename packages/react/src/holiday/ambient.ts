import type { AmbientEffect } from '@festive-ui/themes';

/** Map theme ambient ids onto catalogue effect names. */
export const AMBIENT_TO_EFFECT: Record<AmbientEffect, string> = {
  snow: 'snow',
  stars: 'stars',
  lights: 'lights',
  confetti: 'confetti',
  fireworks: 'fireworks',
  embers: 'embers',
  aurora: 'aurora',
  glitter: 'glitter',
  'candle-glow': 'flame',
};

export function resolveAmbientEffect(name: AmbientEffect | string): string {
  return (AMBIENT_TO_EFFECT as Record<string, string>)[name] ?? name;
}
