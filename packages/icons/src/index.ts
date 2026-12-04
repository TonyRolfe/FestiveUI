/**
 * @festive-ui/icons
 *
 * Import icons by name to ship only what you use:
 *
 *   import { Snowflake, Hanukkiah } from '@festive-ui/icons';
 *
 * or render by name with HolidayIcon, which includes the whole set.
 */
export * from './types';
export { createIcon } from './create-icon';
export { HolidayIcon, type HolidayIconProps } from './HolidayIcon';
export { iconRegistry, iconNames, iconCatalog, getIcon, getIconsByCategory, searchIcons } from './registry';

export * from './icons/religious';
export * from './icons/cultural';
export * from './icons/commercial';
export * from './icons/seasonal';
export * from './icons/food';
export * from './icons/decorations';
export * from './icons/celebration';
export * from './icons/winter-weather';
