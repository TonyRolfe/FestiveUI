import type { HolidayThemeDefinition } from './types';
import { christmasTraditional } from './christmas-traditional';
import { hanukkah } from './hanukkah';
import { diwali } from './diwali';
import { christmasClassic } from './christmas-classic';
import { northPole } from './north-pole';
import { winterWonderland } from './winter-wonderland';
import { newYear } from './new-year';
import { kwanzaa } from './kwanzaa';
import { winterSolstice } from './winter-solstice';
import { velitas } from './velitas';
import { happyHolidays } from './happy-holidays';

/** The themes that ship with FestiveUI, in the order the documentation presents them. */
export const builtInThemes: readonly HolidayThemeDefinition[] = [
  christmasTraditional,
  hanukkah,
  diwali,
  christmasClassic,
  northPole,
  winterWonderland,
  newYear,
  kwanzaa,
  winterSolstice,
  velitas,
  happyHolidays,
];

export type BuiltInThemeId =
  | 'christmas-traditional'
  | 'hanukkah'
  | 'diwali'
  | 'christmas-classic'
  | 'north-pole'
  | 'winter-wonderland'
  | 'new-year'
  | 'kwanzaa'
  | 'winter-solstice'
  | 'velitas'
  | 'happy-holidays';

/**
 * Any theme id. Built-in ids autocomplete; any other string is accepted so
 * that applications can add holidays without changing FestiveUI.
 */
export type HolidayThemeId = BuiltInThemeId | 'none' | (string & {});

const registry = new Map<string, HolidayThemeDefinition>(builtInThemes.map((theme) => [theme.id, theme]));
const listeners = new Set<() => void>();
let snapshot: readonly HolidayThemeDefinition[] = builtInThemes;

/**
 * Add a theme, or replace one with the same id. The theme's CSS is separate:
 * provide a `[data-festive-theme="<id>"]` block, by hand or with `createThemeCss`.
 */
export function registerTheme(definition: HolidayThemeDefinition): void {
  registry.set(definition.id, definition);
  snapshot = Array.from(registry.values());
  listeners.forEach((listener) => listener());
}

export function getTheme(id: string | undefined | null): HolidayThemeDefinition | undefined {
  return id ? registry.get(id) : undefined;
}

export function hasTheme(id: string): boolean {
  return registry.has(id);
}

/** Every registered theme. The array identity only changes when the registry does. */
export function listThemes(): readonly HolidayThemeDefinition[] {
  return snapshot;
}

/** Subscribe to registry changes. Returns an unsubscribe function. */
export function subscribeToThemes(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
