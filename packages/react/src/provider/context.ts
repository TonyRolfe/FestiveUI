import { createContext } from 'react';
import type {
  AccessibilityPreferences,
  AnimationIntensity,
  ColorMode,
  DecorationIntensity,
  SymbolCategory,
} from '@festive-ui/core';
import { SYMBOL_CATEGORIES } from '@festive-ui/core';
import type { HolidayThemeId } from '@festive-ui/themes';

/** The settings a provider can change, and that `useHoliday()` setters accept. */
export interface HolidaySettings {
  /** A theme id, or `none` for the neutral default tokens. */
  theme: HolidayThemeId;
  mode: ColorMode;
  decorations: DecorationIntensity;
  animations: AnimationIntensity;
  /** Allowed symbol categories. */
  symbols: readonly SymbolCategory[];
  /** Subtle, corporate-friendly presentation. */
  enterprise: boolean;
  accessibility: Required<AccessibilityPreferences>;
}

/** What a scope resolves to after inheritance, scheduling and enterprise limits. */
export interface HolidayState extends HolidaySettings {
  /**
   * The decoration level actually in effect. Enterprise mode caps it at
   * `subtle`, exactly as the stylesheet does.
   */
  effectiveDecorations: DecorationIntensity;
  /** True when the theme came from the schedule rather than the `theme` prop. */
  scheduled: boolean;
}

export interface HolidayActions {
  setTheme: (theme: HolidayThemeId) => void;
  setMode: (mode: ColorMode) => void;
  setDecorations: (decorations: DecorationIntensity) => void;
  setAnimations: (animations: AnimationIntensity) => void;
  setSymbols: (symbols: readonly SymbolCategory[]) => void;
  /** Allow or filter out one symbol category. */
  toggleSymbol: (category: SymbolCategory, enabled?: boolean) => void;
  setEnterprise: (enterprise: boolean) => void;
  setAccessibility: (preferences: AccessibilityPreferences) => void;
  /** Change several settings at once. */
  update: (settings: Partial<HolidaySettings>) => void;
  /** Drop every change made through these actions and return to the provider's props. */
  reset: () => void;
}

/** Used when there is no provider, and as the root of inheritance. */
export const DEFAULT_STATE: HolidayState = {
  theme: 'none',
  mode: 'system',
  decorations: 'moderate',
  animations: 'enabled',
  symbols: SYMBOL_CATEGORIES,
  enterprise: false,
  accessibility: { reducedMotion: 'system', contrast: 'system' },
  effectiveDecorations: 'moderate',
  scheduled: false,
};

const noop = () => {};

export const NOOP_ACTIONS: HolidayActions = {
  setTheme: noop,
  setMode: noop,
  setDecorations: noop,
  setAnimations: noop,
  setSymbols: noop,
  toggleSymbol: noop,
  setEnterprise: noop,
  setAccessibility: noop,
  update: noop,
  reset: noop,
};

/*
 * State and actions are separate contexts. Actions never change identity, so
 * a component that only needs `setTheme` does not re-render when the theme
 * changes.
 */
export const HolidayStateContext = createContext<HolidayState>(DEFAULT_STATE);
export const HolidayActionsContext = createContext<HolidayActions>(NOOP_ACTIONS);
