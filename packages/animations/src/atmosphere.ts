import type { EffectDefinition } from './types';

const confettiParticles = Array.from({ length: 16 }, () => '<i></i>').join('');
const emberParticles = Array.from({ length: 12 }, () => '<i></i>').join('');
const fireworkParticles = Array.from({ length: 5 }, () => '<i></i>').join('');

/** Effects that fill a space: weather, light and celebration. */
export const atmosphereEffects: EffectDefinition[] = [
  {
    name: 'snow',
    title: 'Falling snow',
    className: 'fui-fx-snow',
    kind: 'overlay',
    description:
      'Two parallax layers of snowflakes drawn with tiled gradients. Only a transform is animated, so it costs almost nothing.',
    decor: 'moderate',
    symbol: 'seasonal',
    animated: true,
    modifiers: [
      { className: 'fui-fx-snow--light', description: 'Fewer, more widely spaced flakes.' },
      { className: 'fui-fx-snow--heavy', description: 'Denser snow with a distant third layer.' },
    ],
    properties: [
      { name: '--fui-snow-color', description: 'Flake colour. Defaults to the theme snow colour.' },
      { name: '--fui-snow-size', description: 'Scale of the whole effect. Defaults to 1rem.' },
    ],
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-snow" aria-hidden="true" data-festive-decor="moderate" data-festive-symbol="seasonal"></div>
  <p>Content stays fully interactive.</p>
</section>`,
  },
  {
    name: 'lights',
    title: 'Twinkling lights',
    className: 'fui-fx-lights',
    kind: 'overlay',
    description:
      'A string of holiday lights along the top edge. Two interleaved bulb sets twinkle out of phase by opacity.',
    decor: 'subtle',
    symbol: 'seasonal',
    animated: true,
    modifiers: [
      { className: 'fui-fx-lights--dense', description: 'Closer bulb spacing.' },
      { className: 'fui-fx-lights--bottom', description: 'Hang the string along the bottom edge.' },
    ],
    properties: [{ name: '--fui-lights-size', description: 'Scale of the string. Defaults to 1rem.' }],
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-lights" aria-hidden="true" data-festive-decor="subtle" data-festive-symbol="seasonal"></div>
  <p>Lights along the top.</p>
</section>`,
  },
  {
    name: 'flame',
    title: 'Candle flame',
    className: 'fui-fx-flame',
    kind: 'element',
    description: 'A standalone teardrop flame with a bright core. Flickers by small transforms from its base.',
    decor: 'subtle',
    animated: true,
    properties: [{ name: '--fui-flame-size', description: 'Height of the flame. Defaults to 1.25rem.' }],
    html: `<span class="fui-fx-flame" aria-hidden="true"></span>`,
  },
  {
    name: 'embers',
    title: 'Fireplace embers',
    className: 'fui-fx-embers',
    kind: 'overlay',
    description: 'Small glowing sparks rising from the bottom edge, drifting and fading. Needs empty <i> children.',
    decor: 'festive',
    animated: true,
    particles: 12,
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-embers" aria-hidden="true" data-festive-decor="festive">${emberParticles}</div>
  <p>Warmth from the hearth.</p>
</section>`,
  },
  {
    name: 'fireworks',
    title: 'Fireworks',
    className: 'fui-fx-fireworks',
    kind: 'overlay',
    description: 'Gentle expanding bursts of rays that fade. Each <i> is one burst, staggered.',
    decor: 'festive',
    animated: true,
    particles: 5,
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-fireworks" aria-hidden="true" data-festive-decor="festive">${fireworkParticles}</div>
  <p>Happy New Year.</p>
</section>`,
  },
  {
    name: 'confetti',
    title: 'Falling confetti',
    className: 'fui-fx-confetti',
    kind: 'overlay',
    description: 'Rectangles, circles and strips tumbling down. Needs empty <i> children as particles.',
    decor: 'festive',
    animated: true,
    particles: 16,
    properties: [{ name: '--fui-confetti-size', description: 'Base particle size. Defaults to 0.55rem.' }],
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-confetti" aria-hidden="true" data-festive-decor="festive">${confettiParticles}</div>
  <p>Celebrate.</p>
</section>`,
  },
  {
    name: 'aurora',
    title: 'Northern lights',
    className: 'fui-fx-aurora',
    kind: 'overlay',
    description: 'Soft translucent curtains of green, teal and violet that slowly sway. Blur is optional.',
    decor: 'festive',
    symbol: 'seasonal',
    animated: true,
    heavy: true,
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-aurora" aria-hidden="true" data-festive-decor="festive" data-festive-symbol="seasonal"></div>
  <p>Under the aurora.</p>
</section>`,
  },
  {
    name: 'stars',
    title: 'Twinkling stars',
    className: 'fui-fx-stars',
    kind: 'overlay',
    description: 'A star field from tiled radial gradients in two layers that twinkle out of phase.',
    decor: 'subtle',
    symbol: 'seasonal',
    animated: true,
    modifiers: [{ className: 'fui-fx-stars--sparse', description: 'Fewer, more widely spaced stars.' }],
    properties: [
      { name: '--fui-stars-color', description: 'Star colour. Defaults to metal in light mode, snow in dark.' },
      { name: '--fui-stars-size', description: 'Scale of the field. Defaults to 1rem.' },
    ],
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-stars" aria-hidden="true" data-festive-decor="subtle" data-festive-symbol="seasonal"></div>
  <p>A quiet night sky.</p>
</section>`,
  },
  {
    name: 'glitter',
    title: 'Glitter',
    className: 'fui-fx-glitter',
    kind: 'overlay',
    description: 'Fine metallic specks in two layers that shimmer alternately without obscuring content.',
    decor: 'festive',
    animated: true,
    properties: [{ name: '--fui-glitter-size', description: 'Scale of the glitter field. Defaults to 1rem.' }],
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-glitter" aria-hidden="true" data-festive-decor="festive"></div>
  <p>A touch of sparkle.</p>
</section>`,
  },
  {
    name: 'garland',
    title: 'Animated garland',
    className: 'fui-fx-garland',
    kind: 'overlay',
    description: 'An evergreen swag across the top edge with berries at the joins. Sways gently.',
    decor: 'moderate',
    symbol: 'seasonal',
    animated: true,
    properties: [{ name: '--fui-garland-size', description: 'Scale of the garland. Defaults to 1rem.' }],
    html: `<section class="fui-fx-host">
  <div class="fui-fx fui-fx-garland" aria-hidden="true" data-festive-decor="moderate" data-festive-symbol="seasonal"></div>
  <p>Festooned for the season.</p>
</section>`,
  },
];
