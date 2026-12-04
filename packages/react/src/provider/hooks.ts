import { useContext, useMemo, useSyncExternalStore } from 'react';
import { decorationAtLeast } from '@festive-ui/core';
import type { DecorationIntensity, SymbolCategory } from '@festive-ui/core';
import { getTheme, subscribeToThemes } from '@festive-ui/themes';
import type { HolidayThemeDefinition } from '@festive-ui/themes';
import { HolidayActionsContext, HolidayStateContext } from './context';
import type { HolidayActions, HolidayState } from './context';

/**
 * The current holiday settings and the actions that change them.
 *
 *   const { theme, mode, setTheme } = useHoliday();
 *
 * A component that calls this re-renders when any setting changes. To change
 * settings without subscribing to them, use `useHolidayActions()`.
 */
export function useHoliday(): HolidayState & HolidayActions {
  const state = useContext(HolidayStateContext);
  const actions = useContext(HolidayActionsContext);
  return useMemo(() => ({ ...state, ...actions }), [state, actions]);
}

/** The current settings only. */
export function useHolidayState(): HolidayState {
  return useContext(HolidayStateContext);
}

/** The setters only. Their identity never changes, so this never causes a re-render. */
export function useHolidayActions(): HolidayActions {
  return useContext(HolidayActionsContext);
}

/**
 * The definition of the active theme (name, greeting, emblem icons, candle
 * arrangement and so on), or `undefined` when no theme is active or the
 * active id has not been registered.
 */
export function useHolidayTheme(): HolidayThemeDefinition | undefined {
  const { theme } = useContext(HolidayStateContext);
  const read = () => getTheme(theme);
  return useSyncExternalStore(subscribeToThemes, read, read);
}

/** True when the given symbol category is allowed in this scope. */
export function useSymbolEnabled(category: SymbolCategory | undefined): boolean {
  const { symbols } = useContext(HolidayStateContext);
  return category === undefined || symbols.includes(category);
}

/** True when the decoration level in effect is at least `minimum`. */
export function useDecorationAtLeast(minimum: DecorationIntensity): boolean {
  const { effectiveDecorations } = useContext(HolidayStateContext);
  return decorationAtLeast(effectiveDecorations, minimum);
}

function subscribeToMedia(query: string) {
  return (onChange: () => void) => {
    if (typeof window === 'undefined' || !window.matchMedia) return () => {};
    const media = window.matchMedia(query);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  };
}

const readMedia = (query: string) => () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(query).matches;

const subscribeReducedMotion = subscribeToMedia('(prefers-reduced-motion: reduce)');
const readReducedMotion = readMedia('(prefers-reduced-motion: reduce)');
const subscribeDark = subscribeToMedia('(prefers-color-scheme: dark)');
const readDark = readMedia('(prefers-color-scheme: dark)');
const serverFalse = () => false;

/**
 * The operating system's reduced-motion preference. `false` on the server
 * and during hydration, then the real value.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, readReducedMotion, serverFalse);
}

export interface MotionState {
  /** Decorative motion (snow, twinkles, flicker) is allowed. */
  decorative: boolean;
  /** Functional motion (transitions, spinners) is allowed. */
  functional: boolean;
  /** Motion has been reduced by the user, the system or the `animations` setting. */
  reduced: boolean;
}

/**
 * Whether motion is allowed in this scope, combining the `animations`
 * setting, enterprise mode, the accessibility preference and the operating
 * system. FestiveUI's own CSS never needs this; it is for your own
 * JavaScript-driven animation, which should stop when `decorative` is false.
 */
export function useMotion(): MotionState {
  const { animations, enterprise, accessibility } = useContext(HolidayStateContext);
  const systemReduced = usePrefersReducedMotion();
  const reduced =
    accessibility.reducedMotion === 'reduce' || (accessibility.reducedMotion === 'system' && systemReduced);
  const decorative = !reduced && !enterprise && (animations === 'enabled' || animations === 'lively');
  return useMemo(
    () => ({ decorative, functional: animations !== 'disabled', reduced: reduced || animations === 'reduced' || animations === 'disabled' }),
    [decorative, animations, reduced],
  );
}

/**
 * The colour mode in effect: `light` or `dark`, with `system` resolved
 * against the operating system. Reports `light` on the server and during
 * hydration when the mode is `system`.
 */
export function useResolvedColorMode(): 'light' | 'dark' {
  const { mode } = useContext(HolidayStateContext);
  const systemDark = useSyncExternalStore(subscribeDark, readDark, serverFalse);
  return mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;
}
