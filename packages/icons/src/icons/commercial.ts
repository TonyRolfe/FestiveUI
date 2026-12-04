import { createIcon } from '../create-icon';

/*
 * Commercial Christmas icons. See winter-weather.ts for the authoring rules.
 */

export const Santa = /*#__PURE__*/ createIcon({
  name: 'santa',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['santa', 'claus', 'face', 'beard', 'christmas'],
  animation: 'bounce',
  colors: { a: '#c81e3a', b: '#ffffff', d: '#f1c7a5' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M6.5 4.5c0-1.5 2-2.8 5.5-2.8s5.5 1.3 5.5 2.8c0 2.2-1.8 3.2-5.5 5.2-3.7-2-5.5-3-5.5-5.2z'],
    ['b', 'M5.5 7.2c1.2 1.4 3.4 2.3 6.5 2.3s5.3-.9 6.5-2.3c.4.6.5 1.2.5 1.8 0 1.4-1.4 2.4-3.2 2.4H8.2C6.4 11.4 5 10.4 5 9c0-.6.1-1.2.5-1.8z'],
    ['b', 'c', 17.2, 4.8, 1.55],
    ['d', 'e', 12, 13.2, 5.2, 4.4],
    ['b', 'M5.2 13.8c1.4 5.4 4.2 8 6.8 8s5.4-2.6 6.8-8c-1.6 1.8-4 2.8-6.8 2.8s-5.2-1-6.8-2.8z'],
    ['l', 'M8.2 13.2c1.2.9 2.4 1.3 3.8 1.3s2.6-.4 3.8-1.3'],
    ['l', 'M9.6 12.2h.01'],
    ['l', 'M14.4 12.2h.01'],
  ],
});

export const SantaHat = /*#__PURE__*/ createIcon({
  name: 'santa-hat',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['hat', 'santa', 'cap', 'christmas', 'red'],
  animation: 'sway',
  colors: { a: '#c81e3a', b: '#ffffff' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M5.5 14.5C6 7.5 9.5 3.5 14 3.5c2.8 0 4.2 2.2 5.2 4.8.4 1.1-1.2 1.6-2 .9-1.2-1-2.4-.7-3.6.4C11.2 11.5 8.5 13.5 5.5 14.5z'],
    ['b', 'M3.5 14.2h17c.6 0 1.1.5 1.1 1.1v1.4c0 .6-.5 1.1-1.1 1.1h-17c-.6 0-1.1-.5-1.1-1.1v-1.4c0-.6.5-1.1 1.1-1.1z'],
    ['b', 'c', 18.5, 7.2, 1.7],
  ],
});

export const Reindeer = /*#__PURE__*/ createIcon({
  name: 'reindeer',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['reindeer', 'rudolph', 'antlers', 'deer', 'christmas'],
  animation: 'bounce',
  colors: { a: '#a8642a', b: '#e3c79a', c: '#e23a50' },
  ink: '#5e3a1e',
  shapes: [
    ['l', 'M7.5 8.5V4.5l-2-2'],
    ['l', 'M7.5 5.5l-2.2-.8'],
    ['l', 'M7.5 6.8l-1.8.8'],
    ['l', 'M16.5 8.5V4.5l2-2'],
    ['l', 'M16.5 5.5l2.2-.8'],
    ['l', 'M16.5 6.8l1.8.8'],
    ['a', 'M7.2 9.2c0-3.4 2.2-5.4 4.8-5.4s4.8 2 4.8 5.4c0 2.4-1.2 4.2-2.4 5.4l-.4 2.6c0 .8-.9 1.4-2 1.4s-2-.6-2-1.4l-.4-2.6c-1.2-1.2-2.4-3-2.4-5.4z'],
    ['b', 'e', 12, 16.2, 2.6, 2.1],
    ['a', 'e', 7.8, 9.6, 1.3, 1.8],
    ['a', 'e', 16.2, 9.6, 1.3, 1.8],
    ['c', 'c', 12, 17.4, 1.15],
    ['l', 'M9.8 13.2h.01'],
    ['l', 'M14.2 13.2h.01'],
  ],
});

export const Sleigh = /*#__PURE__*/ createIcon({
  name: 'sleigh',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['sleigh', 'sled', 'santa', 'ride', 'christmas'],
  animation: 'float',
  colors: { a: '#c81e3a', b: '#e2b93b' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M4.5 9.5c0-1.2 1-2.2 2.2-2.2h8.6c1.4 0 2.6.8 3.2 2.1l1.5 3.4c.3.7-.2 1.5-1 1.5H6.8c-1.3 0-2.3-1-2.3-2.3z'],
    ['b', 'M4.8 8.2h3.2c.5 0 .9.4.9.9v1.1H5.7c-.5 0-.9-.4-.9-.9z'],
    ['l', 'M3.5 18.5c0-2.5 1.5-3.5 3.2-3.5h11.5c1.8 0 3.3 1.2 3.3 3'],
    ['l', 'M8.2 14.3v3.5'],
    ['l', 'M15.5 14.3v3.5'],
  ],
});

export const ElfHat = /*#__PURE__*/ createIcon({
  name: 'elf-hat',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['elf', 'hat', 'pointed', 'christmas', 'workshop'],
  animation: 'sway',
  colors: { a: '#1f7a45', b: '#c81e3a', d: '#e2b93b' },
  ink: '#0f3d24',
  shapes: [
    ['a', 'M6.5 16.5c1.5-6.5 4.2-11.5 8.8-13.2 1.6-.6 3.4.8 2.6 2.4-.8 1.6-1.4 2.6-.6 4.2.6 1.2.4 2.4-.8 3.2-2.2 1.5-5.4 2.6-10 3.4z'],
    ['b', 'M3.8 16.2l2.2-2.4 2.2 2.2 2.2-2.2 2.2 2.2 2.2-2.2 2.2 2.2 2.2-2.2.8 1.6c0 .8-.6 1.4-1.4 1.4H5c-.8 0-1.4-.5-1.2-1.2z'],
    ['d', 'c', 16.8, 5.2, 1.4],
  ],
});

export const Stocking = /*#__PURE__*/ createIcon({
  name: 'stocking',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['stocking', 'sock', 'hanging', 'christmas', 'gift'],
  animation: 'sway',
  colors: { a: '#c81e3a', b: '#ffffff' },
  ink: '#5e1a1a',
  shapes: [
    ['b', 'M9.2 2.8h7.2c.7 0 1.2.5 1.2 1.2v2.6c0 .7-.5 1.2-1.2 1.2H9.2c-.7 0-1.2-.5-1.2-1.2V4c0-.7.5-1.2 1.2-1.2z'],
    ['a', 'M9.5 7.6h6.6v5.8c0 1.1.4 2.2 1.6 3.1 1.4 1 2.1 2 2.1 3.2 0 1.2-1 2.1-2.5 2.1H8.8c-1.6 0-2.9-1.2-2.9-2.9 0-2 1.3-3.2 3.1-4.1.5-.3.6-.9.6-1.4z'],
    ['l', 'M10.2 3.5V2.2'],
    ['k', 'M10.5 13.8h4.5'],
    ['k', 'M8.5 18.5h5.8'],
  ],
});

export const Gift = /*#__PURE__*/ createIcon({
  name: 'gift',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['gift', 'present', 'box', 'bow', 'wrapped'],
  animation: 'bounce',
  colors: { a: '#c81e3a', b: '#e23a50', d: '#e2b93b' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M4.5 11.2h15v9.2c0 .8-.6 1.4-1.4 1.4H5.9c-.8 0-1.4-.6-1.4-1.4z'],
    ['b', 'M3.8 7.8h16.4c.6 0 1 .4 1 1v2.4H2.8V8.8c0-.6.4-1 1-1z'],
    ['d', 'M11.1 7.8h1.8v13.8h-1.8z'],
    ['d', 'M3.8 10.2h16.4v1.6H3.8z'],
    ['d', 'M8.2 4.2c0-1.4 1.2-2.4 2.6-2.4 1.2 0 2 .6 2.2 1.6.2-1 1-1.6 2.2-1.6 1.4 0 2.6 1 2.6 2.4 0 1.6-2.4 3.2-4.8 4.4C10.6 7.4 8.2 5.8 8.2 4.2z'],
  ],
});

export const GiftBag = /*#__PURE__*/ createIcon({
  name: 'gift-bag',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['bag', 'gift', 'shopping', 'present', 'handles'],
  animation: 'bounce',
  colors: { a: '#1f7a45', b: '#e2b93b' },
  ink: '#0f3d24',
  shapes: [
    ['a', 'M5.5 8.5h13v11.2c0 .9-.7 1.6-1.6 1.6H7.1c-.9 0-1.6-.7-1.6-1.6z'],
    ['l', 'M8.5 8.5c0-3.2 1.4-5.2 3.5-5.2s3.5 2 3.5 5.2'],
    ['b', 'M12 12.2l1.4 2.8 3.1.4-2.2 2.2.6 3.1L12 19.2l-2.9 1.5.6-3.1-2.2-2.2 3.1-.4z'],
  ],
});

export const ToyTrain = /*#__PURE__*/ createIcon({
  name: 'toy-train',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['train', 'toy', 'locomotive', 'engine', 'christmas'],
  animation: 'bounce',
  colors: { a: '#c81e3a', b: '#1f7a45', d: '#e2b93b' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M3.5 11.5h10.5v5.2H3.5z'],
    ['b', 'M13.5 7.5h6.2c.6 0 1.1.5 1.1 1.1v8.1h-7.3z'],
    ['a', 'M5.2 7.8h2.2v3.7H5.2z'],
    ['d', 'c', 7, 18.4, 2],
    ['d', 'c', 16.2, 18.4, 2],
    ['l', 'M7 16.4v1'],
    ['l', 'M16.2 16.4v1'],
    ['l', 'M15.5 5.2c.8-.6 1.8-1 2.8-1'],
    ['l', 'M18.5 3.5h.01'],
    ['l', 'M20.2 4.8h.01'],
  ],
});

export const TeddyBear = /*#__PURE__*/ createIcon({
  name: 'teddy-bear',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['teddy', 'bear', 'toy', 'stuffed', 'cute'],
  animation: 'bounce',
  colors: { a: '#a8642a', b: '#e3c79a' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'c', 6.2, 7.2, 2.4],
    ['a', 'c', 17.8, 7.2, 2.4],
    ['b', 'c', 6.2, 7.2, 1.2],
    ['b', 'c', 17.8, 7.2, 1.2],
    ['a', 'c', 12, 12.5, 6.2],
    ['b', 'e', 12, 14.5, 3.2, 2.6],
    ['l', 'M12 13.4h.01'],
    ['l', 'M9.4 11.2h.01'],
    ['l', 'M14.6 11.2h.01'],
  ],
});

export const RockingHorse = /*#__PURE__*/ createIcon({
  name: 'rocking-horse',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['horse', 'rocking', 'toy', 'wood', 'christmas'],
  animation: 'sway',
  colors: { a: '#e3c79a', b: '#c81e3a', d: '#a8642a' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M5.5 11.5c0-1.5 1.2-2.8 2.8-2.8h5.4c1.2 0 2.2.6 2.8 1.6L18 13.5c.4.7-.1 1.5-.9 1.5H7.2c-.9 0-1.7-.8-1.7-1.7z'],
    ['a', 'M15.5 7.2c0-1.6 1-2.8 2.2-3.2.6-.2 1.2.3 1.2.9v3.6c0 .6-.5 1-1.1 1h-1.5c-.5 0-.8-.5-.8-.9z'],
    ['b', 'M9.5 10.2h4.2c.4 0 .7.3.7.7v1.4H8.8v-1.4c0-.4.3-.7.7-.7z'],
    ['l', 'M8.2 15v2.5'],
    ['l', 'M15.5 15v2.5'],
    ['d', 'M3.5 19.5c2.2-2.2 5.2-3.4 8.5-3.4s6.3 1.2 8.5 3.4c.4.4.2 1.1-.4 1.1H3.9c-.6 0-.8-.7-.4-1.1z'],
    ['l', 'M17.2 5.2c.6-.8 1.4-1.2 2.2-1.2'],
  ],
});

export const NorthPoleSign = /*#__PURE__*/ createIcon({
  name: 'north-pole-sign',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['north', 'pole', 'sign', 'striped', 'workshop'],
  animation: 'pulse',
  colors: { a: '#ffffff', b: '#a8642a', d: '#c81e3a' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M11.1 4.5h1.8v16.5h-1.8z'],
    ['k', 'M11.1 6.5l1.8 1.2'],
    ['k', 'M11.1 9.2l1.8 1.2'],
    ['k', 'M11.1 11.9l1.8 1.2'],
    ['k', 'M11.1 14.6l1.8 1.2'],
    ['k', 'M11.1 17.3l1.8 1.2'],
    ['b', 'M12.9 8.2h6.8c.6 0 1 .5.8 1.1l-1 2.4c-.1.3-.4.5-.7.5h-5.9z'],
    ['d', 'c', 12, 3.6, 1.5],
  ],
});

export const Workshop = /*#__PURE__*/ createIcon({
  name: 'workshop',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['workshop', 'building', 'santa', 'elf', 'house'],
  animation: 'pulse',
  colors: { a: '#a8642a', b: '#ffffff', d: '#c81e3a' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M4.5 12.5h15v8.2c0 .7-.5 1.2-1.2 1.2H5.7c-.7 0-1.2-.5-1.2-1.2z'],
    ['b', 'M3.2 12.8 12 4.5l8.8 8.3z'],
    ['a', 'M16.5 5.2h2.4v4.2h-2.4z'],
    ['d', 'M9.2 15.2h5.6v5.5H9.2z'],
    ['k', 'M12 15.2v5.5'],
    ['b', 'c', 7.2, 15.8, 1.4],
  ],
});

export const Chimney = /*#__PURE__*/ createIcon({
  name: 'chimney',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['chimney', 'brick', 'smoke', 'roof', 'santa'],
  animation: 'float',
  colors: { a: '#b5482f', b: '#ffffff' },
  ink: '#5e1a1a',
  shapes: [
    ['a', 'M7.5 8.5h9v12.2c0 .7-.5 1.2-1.2 1.2H8.7c-.7 0-1.2-.5-1.2-1.2z'],
    ['b', 'M6.2 7.2h11.6c.5 0 .9.4.9.9v1.4H5.3V8.1c0-.5.4-.9.9-.9z'],
    ['k', 'M7.5 12.5h9'],
    ['k', 'M7.5 16.5h9'],
    ['k', 'M12 8.5v12.2'],
    ['l', 'M10.5 5.5c1-.8 2.2-1.2 3.5-1'],
    ['l', 'M15.2 3.5h.01'],
    ['l', 'M17.5 4.8h.01'],
  ],
});

export const WishList = /*#__PURE__*/ createIcon({
  name: 'wish-list',
  category: 'commercial',
  symbol: 'commercial',
  tags: ['list', 'scroll', 'wishlist', 'paper', 'notes'],
  animation: 'pulse',
  colors: { a: '#fff3cf', b: '#c81e3a' },
  ink: '#5e3a1e',
  shapes: [
    ['a', 'M6.5 5.5c0-1.2.9-2 2-2h9.2c.8 0 1.4.6 1.4 1.4v14.2c0 .8-.6 1.4-1.4 1.4H8.5c-1.1 0-2-.8-2-2z'],
    ['l', 'M6.5 5.5c0 1.1.9 1.8 2 1.8h9.5'],
    ['l', 'M6.5 18.5c0-1.1.9-1.8 2-1.8h9.5'],
    ['l', 'M9.5 10.2h7'],
    ['l', 'M9.5 13h7'],
    ['l', 'M9.5 15.8h5'],
    ['b', 'M16.2 14.8l1.1 2.2 2.4.3-1.7 1.7.4 2.4-2.2-1.2-2.2 1.2.4-2.4-1.7-1.7 2.4-.3z'],
  ],
});
