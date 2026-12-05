/**
 * Name-based access to every icon.
 *
 * Importing this module pulls in the whole library, which is the right
 * trade for catalogues, search and `HolidayIcon`. Applications that use a
 * handful of icons should import them by name from the package root instead,
 * so the rest is tree-shaken.
 */
import type { IconCategory, IconComponent, IconMeta } from './types';
import * as religious from './icons/religious';
import * as cultural from './icons/cultural';
import * as commercial from './icons/commercial';
import * as seasonal from './icons/seasonal';
import * as food from './icons/food';
import * as decorations from './icons/decorations';
import * as celebration from './icons/celebration';
import * as winterWeather from './icons/winter-weather';

function isIcon(value: unknown): value is IconComponent {
  return typeof value === 'function' && typeof (value as IconComponent).meta?.name === 'string';
}

function buildRegistry(modules: readonly object[]): Record<string, IconComponent> {
  const registry = Object.create(null) as Record<string, IconComponent>;
  for (const module of modules) {
    for (const value of Object.values(module)) {
      if (isIcon(value)) registry[value.meta.name] = value;
    }
  }
  return registry;
}

/** Every icon component, keyed by name. */
export const iconRegistry: Readonly<Record<string, IconComponent>> = /*#__PURE__*/ buildRegistry([
  religious,
  cultural,
  commercial,
  seasonal,
  food,
  decorations,
  celebration,
  winterWeather,
]);

/** Every icon name, in catalogue order. */
export const iconNames: readonly string[] = /*#__PURE__*/ Object.keys(iconRegistry);

/** Metadata for every icon, in catalogue order. */
export const iconCatalog: readonly IconMeta[] = /*#__PURE__*/ Object.values(iconRegistry).map((icon) => icon.meta);

export function getIcon(name: string): IconComponent | undefined {
  return Object.hasOwn(iconRegistry, name) ? iconRegistry[name] : undefined;
}

export function getIconsByCategory(category: IconCategory): IconMeta[] {
  return iconCatalog.filter((meta) => meta.category === category);
}

/** Case-insensitive search across names and tags. An empty query returns everything. */
export function searchIcons(query: string, category?: IconCategory): IconMeta[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return iconCatalog.filter((meta) => {
    if (category && meta.category !== category) return false;
    if (terms.length === 0) return true;
    const haystack = `${meta.name} ${meta.tags.join(' ')} ${meta.category} ${meta.symbol}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
