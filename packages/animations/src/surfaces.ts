import type { EffectDefinition } from './types';

/** Effects applied to an element: borders, patterns, finishes and small ornaments. */
export const surfaceEffects: EffectDefinition[] = [
  {
    name: 'snowcap',
    title: 'Accumulating snow',
    className: 'fui-fx-snowcap',
    kind: 'surface',
    description: 'Snow resting along the top edge, growing on first paint. Does not affect layout.',
    decor: 'moderate',
    symbol: 'seasonal',
    animated: true,
    modifiers: [{ className: 'fui-fx-snowcap--deep', description: 'A thicker drift.' }],
    html: `<div class="fui-card fui-fx-snowcap">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Season's greetings</h3>
    <p class="fui-text">Snow settles along the top edge.</p>
  </div>
</div>`,
  },
  {
    name: 'frost',
    title: 'Frosted glass',
    className: 'fui-fx-frost',
    kind: 'surface',
    description: 'A translucent icy panel. Backdrop blur is optional and gated behind the heavy-effects toggle.',
    decor: 'subtle',
    animated: false,
    heavy: true,
    html: `<div class="fui-card fui-fx-frost">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Frosted glass</h3>
    <p class="fui-text">Readable with or without blur.</p>
  </div>
</div>`,
  },
  {
    name: 'ice-border',
    title: 'Ice crystal border',
    className: 'fui-fx-ice-border',
    kind: 'surface',
    description: 'A faceted icy border with crystal shards at opposite corners and a soft glint.',
    decor: 'moderate',
    symbol: 'seasonal',
    animated: true,
    html: `<div class="fui-card fui-fx-ice-border">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Ice crystal</h3>
    <p class="fui-text">A frosty frame.</p>
  </div>
</div>`,
  },
  {
    name: 'shimmer',
    title: 'Shimmering ornament',
    className: 'fui-fx-shimmer',
    kind: 'surface',
    description: 'A soft band of light that sweeps diagonally across the element every few seconds.',
    decor: 'subtle',
    animated: true,
    modifiers: [{ className: 'fui-fx-shimmer--metal', description: 'A metallic bauble finish.' }],
    html: `<div class="fui-card fui-fx-shimmer">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Shimmer</h3>
    <p class="fui-text">A passing highlight.</p>
  </div>
</div>`,
  },
  {
    name: 'ribbon',
    title: 'Gift ribbon',
    className: 'fui-fx-ribbon',
    kind: 'surface',
    description: 'Satin ribbon bands behind the content with a bow at their crossing. Draws in on first paint.',
    decor: 'moderate',
    animated: true,
    properties: [{ name: '--fui-ribbon-color', description: 'Ribbon colour. Defaults to the theme accent.' }],
    html: `<div class="fui-card fui-fx-ribbon">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Wrapped</h3>
    <p class="fui-text">Tied with a bow.</p>
  </div>
</div>`,
  },
  {
    name: 'candy-border',
    title: 'Candy cane border',
    className: 'fui-fx-candy-border',
    kind: 'surface',
    description: 'A diagonal stripe border using the theme stripe colours.',
    decor: 'moderate',
    symbol: 'commercial',
    animated: false,
    modifiers: [{ className: 'fui-fx-candy-border--animated', description: 'Stripes travel slowly around the border.' }],
    html: `<div class="fui-card fui-fx-candy-border">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Candy cane</h3>
    <p class="fui-text">A striped frame.</p>
  </div>
</div>`,
  },
  {
    name: 'snowflake-spinner',
    title: 'Snowflake spinner',
    className: 'fui-fx-snowflake-spinner',
    kind: 'element',
    description:
      'An ornate six-armed snowflake that rotates. Use with role="status" and a visually hidden label.',
    decor: 'subtle',
    symbol: 'seasonal',
    animated: true,
    properties: [
      { name: '--fui-spinner-size', description: 'Size of the flake. Defaults to 3rem.' },
      { name: '--fui-spinner-color', description: 'Colour. Defaults to the theme primary.' },
    ],
    html: `<span class="fui-fx-snowflake-spinner" role="status"><span class="fui-sr-only">Loading</span></span>`,
  },
  {
    name: 'wrap',
    title: 'Wrapping paper',
    className: 'fui-fx-wrap',
    kind: 'surface',
    description: 'Wrapping-paper patterns for decorative blocks. Not intended for long body text.',
    decor: 'moderate',
    animated: false,
    modifiers: [
      { className: 'fui-fx-wrap--dots', description: 'Polka dots.' },
      { className: 'fui-fx-wrap--plaid', description: 'Tartan plaid.' },
      { className: 'fui-fx-wrap--trees', description: 'Rows of small trees.' },
      { className: 'fui-fx-wrap--diamonds', description: 'Harlequin diamonds.' },
    ],
    properties: [
      { name: '--fui-wrap-a', description: 'Primary paper colour.' },
      { name: '--fui-wrap-b', description: 'Secondary paper colour.' },
      { name: '--fui-wrap-c', description: 'Accent paper colour.' },
    ],
    html: `<div class="fui-card fui-fx-wrap fui-fx-wrap--dots">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Wrapped</h3>
    <p>A decorative block.</p>
  </div>
</div>`,
  },
  {
    name: 'gingerbread-border',
    title: 'Gingerbread border',
    className: 'fui-fx-gingerbread-border',
    kind: 'surface',
    description: 'A gingerbread-brown frame with white icing scallops and candy dots at the corners.',
    decor: 'moderate',
    symbol: 'commercial',
    animated: false,
    properties: [
      { name: '--fui-gingerbread', description: 'Frame colour.' },
      { name: '--fui-icing', description: 'Icing colour.' },
    ],
    html: `<div class="fui-card fui-fx-gingerbread-border">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Gingerbread</h3>
    <p class="fui-text">Iced and dotted.</p>
  </div>
</div>`,
  },
  {
    name: 'knit',
    title: 'Knitted sweater',
    className: 'fui-fx-knit',
    kind: 'surface',
    description: 'A knitted V-stitch texture. Optional Fair Isle band across the top.',
    decor: 'moderate',
    symbol: 'seasonal',
    animated: false,
    modifiers: [{ className: 'fui-fx-knit--fair-isle', description: 'A Fair Isle pattern band.' }],
    properties: [
      { name: '--fui-knit-color', description: 'Yarn colour. Defaults to the theme primary.' },
      { name: '--fui-knit-accent', description: 'Fair Isle accent colour.' },
    ],
    html: `<div class="fui-card fui-fx-knit fui-fx-knit--fair-isle">
  <div class="fui-card__body">
    <h3 class="fui-card__title">Cosy knit</h3>
    <p>Stay warm.</p>
  </div>
</div>`,
  },
];
