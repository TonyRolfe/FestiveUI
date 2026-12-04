import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { CSSProperties, ElementType, HTMLAttributes, JSX, ReactNode } from 'react';
import {
  SYMBOL_CATEGORIES,
  cx,
  minDecoration,
  scopeAttributes,
  tokenOverrides,
} from '@festive-ui/core';
import type {
  AccessibilityPreferences,
  AnimationIntensity,
  ColorMode,
  ColorToken,
  DecorationIntensity,
  FestiveScopeConfig,
  SymbolCategory,
} from '@festive-ui/core';
import { nextScheduleChange, resolveScheduledTheme } from '@festive-ui/themes';
import type { HolidayThemeId, ScheduleEntry } from '@festive-ui/themes';
import { HolidayActionsContext, HolidayStateContext } from './context';
import type { HolidayActions, HolidaySettings, HolidayState } from './context';

export interface HolidayProviderProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Theme id such as `christmas-classic`, or `none`. With `activation="scheduled"` this is the fallback. */
  theme?: HolidayThemeId;
  /** Colour mode. A top-level provider defaults to `system`. */
  mode?: ColorMode;
  /** How much decoration to show. Defaults to `moderate`. */
  decorations?: DecorationIntensity;
  /** How much motion to allow. Defaults to `enabled`. The user's reduced-motion preference always applies on top. */
  animations?: AnimationIntensity;
  /** Symbol categories to allow. Omit to allow all; `[]` allows none. */
  symbols?: readonly SymbolCategory[];
  /** Subtle, corporate-friendly presentation: neutral surfaces, the host font, minimal decoration, no decorative motion. */
  enterprise?: boolean;
  accessibility?: AccessibilityPreferences;
  /**
   * `low` switches off expensive effects such as blur. `auto` decides once
   * after mount from the device's reported memory, cores and data-saver
   * setting. The stylesheet already reacts to slow displays on its own.
   */
  performance?: 'auto' | 'low' | 'high';
  /** Colour overrides for this scope: `{ primary: '#603' }`. */
  colors?: Partial<Record<ColorToken, string>>;
  /** Any other token overrides, by name: `{ 'radius-control': '0', 'font-display': 'Georgia' }`. */
  tokens?: Record<string, string>;
  /**
   * `manual` (default) uses the `theme` prop. `scheduled` picks the theme
   * from `schedule` by date and falls back to `theme` outside every window.
   */
  activation?: 'manual' | 'scheduled';
  /**
   * Themes and the windows in which they apply, most specific first. Keep
   * the array identity stable (define it outside the component or memoise it).
   */
  schedule?: readonly ScheduleEntry[];
  /**
   * The date to resolve the schedule against. Without it the schedule is
   * resolved after mount, so server and client markup always agree; pass it
   * to render the scheduled theme on the server or to preview another date.
   */
  now?: Date;
  /**
   * `element` (default) renders a wrapper and scopes the theme to it.
   * `root` renders no wrapper and applies the theme to the `<html>` element.
   */
  target?: 'element' | 'root';
  /** Wrapper element when `target="element"`. Defaults to `div`. */
  as?: ElementType;
  /** Paint the scope with the theme's background, text colour and font. `pattern` adds the theme's background pattern. */
  canvas?: boolean | 'pattern';
  /** Bridge stylesheets to activate, for example `['carbon']`. */
  bridge?: readonly string[];
  /** Called when a setting is changed through `useHoliday()` actions. */
  onSettingsChange?: (settings: HolidaySettings) => void;
  children?: ReactNode;
}

type SettingKey = keyof HolidaySettings;
type Override<K extends SettingKey> = { value: HolidaySettings[K]; basis: string };
type Overrides = { [K in SettingKey]?: Override<K> };

/** True below any HolidayProvider. Lets a nested provider inherit instead of restating defaults. */
const NestedContext = createContext(false);

const useIsomorphicLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/** A comparable form of a prop value, used to notice when a prop changes. */
const fingerprint = (value: unknown): string =>
  value === undefined ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value);

const MAX_TIMEOUT = 2_000_000_000;

function tokenStyle(colors: HolidayProviderProps['colors'], tokens: HolidayProviderProps['tokens']): CSSProperties {
  return { ...tokenOverrides(tokens ?? {}), ...tokenOverrides(colors ?? {}) } as CSSProperties;
}

function detectLowPower(): boolean {
  if (typeof navigator === 'undefined') return false;
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return (
    device.connection?.saveData === true ||
    (typeof device.deviceMemory === 'number' && device.deviceMemory <= 2) ||
    (typeof device.hardwareConcurrency === 'number' && device.hardwareConcurrency <= 2)
  );
}

/**
 * Sets the holiday theme and its options for everything inside it.
 *
 *   <HolidayProvider theme="christmas-classic" mode="dark" decorations="moderate" animations="enabled">
 *     <App />
 *   </HolidayProvider>
 *
 * The provider only writes `data-festive-*` attributes and custom properties;
 * the stylesheet does the rest, so nothing below it re-renders when the theme
 * changes unless it reads the theme with a hook. Providers nest: an inner
 * provider inherits every option it does not set.
 */
export function HolidayProvider(props: HolidayProviderProps): JSX.Element {
  const {
    theme,
    mode,
    decorations,
    animations,
    symbols,
    enterprise,
    accessibility,
    performance,
    colors,
    tokens,
    activation = 'manual',
    schedule,
    now,
    target = 'element',
    as: Wrapper = 'div',
    canvas = false,
    bridge,
    onSettingsChange,
    children,
    className,
    style,
    ...rest
  } = props;

  const parent = useContext(HolidayStateContext);
  const nested = useContext(NestedContext);

  /* ---- Scheduled theme ------------------------------------------------ */
  const useSchedule = activation === 'scheduled' && !!schedule?.length;
  const [clockTheme, setClockTheme] = useState<string | null>(null);

  useEffect(() => {
    if (!useSchedule || !schedule || now) return undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = () => {
      const current = new Date();
      setClockTheme(resolveScheduledTheme(schedule, current));
      // One timer at the next window boundary. No polling.
      const next = nextScheduleChange(schedule, current);
      if (next) timer = setTimeout(tick, Math.min(next.getTime() - current.getTime() + 1000, MAX_TIMEOUT));
    };
    tick();
    return () => clearTimeout(timer);
  }, [useSchedule, schedule, now]);

  const scheduledTheme = !useSchedule || !schedule ? null : now ? resolveScheduledTheme(schedule, now) : clockTheme;

  /* ---- Settings: action overrides, then props, then the parent -------- */
  const [overrides, setOverrides] = useState<Overrides>({});

  const propValues: { [K in SettingKey]: HolidaySettings[K] | undefined } = {
    theme: scheduledTheme ?? theme,
    mode,
    decorations,
    animations,
    symbols,
    enterprise,
    accessibility: accessibility ? { ...parent.accessibility, ...accessibility } : undefined,
  };

  const pick = <K extends SettingKey>(key: K): { value: HolidaySettings[K]; own: boolean } => {
    const override = overrides[key] as Override<K> | undefined;
    // An override made through an action lasts until the matching prop changes.
    if (override && override.basis === fingerprint(propValues[key])) return { value: override.value, own: true };
    const fromProp = propValues[key];
    if (fromProp !== undefined) return { value: fromProp, own: true };
    return { value: parent[key], own: false };
  };

  const picked = {
    theme: pick('theme'),
    mode: pick('mode'),
    decorations: pick('decorations'),
    animations: pick('animations'),
    symbols: pick('symbols'),
    enterprise: pick('enterprise'),
    accessibility: pick('accessibility'),
  };

  // Enterprise mode cannot be switched off from inside an enterprise scope,
  // because the stylesheet applies it to the whole subtree.
  const isEnterprise = parent.enterprise || picked.enterprise.value;
  const symbolsKey = picked.symbols.value.join(' ');
  const { reducedMotion, contrast } = picked.accessibility.value;
  const scheduled = scheduledTheme !== null && picked.theme.value === scheduledTheme;

  const state = useMemo<HolidayState>(
    () => ({
      theme: picked.theme.value,
      mode: picked.mode.value,
      decorations: picked.decorations.value,
      animations: picked.animations.value,
      symbols: SYMBOL_CATEGORIES.filter((category) => symbolsKey.split(' ').includes(category)),
      enterprise: isEnterprise,
      accessibility: { reducedMotion, contrast },
      effectiveDecorations: isEnterprise ? minDecoration(picked.decorations.value, 'subtle') : picked.decorations.value,
      scheduled,
    }),
    // The picked values are primitives (or reduced to primitives above).
    [
      picked.theme.value,
      picked.mode.value,
      picked.decorations.value,
      picked.animations.value,
      symbolsKey,
      isEnterprise,
      reducedMotion,
      contrast,
      scheduled,
    ],
  );

  /* ---- Actions: created once ------------------------------------------ */
  const latest = useRef({ state, propValues, onSettingsChange });
  // Keep a mutable snapshot for stable action identities (React "latest ref" pattern).
  latest.current = { state, propValues, onSettingsChange };

  const actions = useMemo<HolidayActions>(() => {
    const update = (settings: Partial<HolidaySettings>) => {
      const { state: current, propValues: currentProps, onSettingsChange: notify } = latest.current;
      const merged: Partial<HolidaySettings> = { ...settings };
      if (settings.accessibility) merged.accessibility = { ...current.accessibility, ...settings.accessibility };
      setOverrides((previous) => {
        const next: Overrides = { ...previous };
        for (const key of Object.keys(merged) as SettingKey[]) {
          if (merged[key] === undefined) continue;
          (next as Record<SettingKey, unknown>)[key] = {
            value: merged[key],
            basis: fingerprint(currentProps[key]),
          };
        }
        return next;
      });
      if (notify) {
        const { effectiveDecorations: _effective, scheduled: _scheduled, ...currentSettings } = current;
        notify({ ...currentSettings, ...merged } as HolidaySettings);
      }
    };
    return {
      update,
      setTheme: (value) => update({ theme: value }),
      setMode: (value) => update({ mode: value }),
      setDecorations: (value) => update({ decorations: value }),
      setAnimations: (value) => update({ animations: value }),
      setSymbols: (value) => update({ symbols: value }),
      toggleSymbol: (category, enabled) => {
        const current = latest.current.state.symbols;
        const on = enabled ?? !current.includes(category);
        update({
          symbols: SYMBOL_CATEGORIES.filter((c) => (c === category ? on : current.includes(c))),
        });
      },
      setEnterprise: (value) => update({ enterprise: value }),
      setAccessibility: (value) =>
        update({ accessibility: { ...latest.current.state.accessibility, ...value } }),
      reset: () => setOverrides({}),
    };
  }, []);

  /* ---- Performance tier ------------------------------------------------ */
  const autoLow = useSyncExternalStore(
    () => () => {},
    () => (performance === 'auto' ? detectLowPower() : false),
    () => false,
  );
  const perf = performance === 'auto' ? (autoLow ? 'low' : undefined) : performance;

  /* ---- Attributes ------------------------------------------------------ */
  // A top-level provider states every option; a nested one states only what it sets.
  const explicit = !nested;
  const config: FestiveScopeConfig = {
    theme: explicit || picked.theme.own ? state.theme : undefined,
    mode: explicit || picked.mode.own ? state.mode : undefined,
    decorations: explicit || picked.decorations.own ? state.decorations : undefined,
    animations: explicit || picked.animations.own ? state.animations : undefined,
    symbols: picked.symbols.own ? state.symbols : undefined,
    enterprise: state.enterprise && (explicit || picked.enterprise.own),
    accessibility: picked.accessibility.own ? state.accessibility : undefined,
    performance: perf,
    bridge,
  };
  const attributes: Record<string, string> = { 'data-festive-scope': '', ...scopeAttributes(config) };
  const attributeKey = JSON.stringify(attributes);
  const tokenStyles = tokenStyle(colors, tokens);
  const tokenKey = JSON.stringify(tokenStyles);
  const canvasClass = canvas ? cx('fui-canvas', canvas === 'pattern' && 'fui-canvas--pattern') : '';

  useIsomorphicLayoutEffect(() => {
    if (target !== 'root') return undefined;
    const root = document.documentElement;
    const applied = JSON.parse(attributeKey) as Record<string, string>;
    const styles = JSON.parse(tokenKey) as Record<string, string>;
    const classes = canvasClass ? canvasClass.split(' ') : [];
    const previous = new Map<string, string | null>();
    for (const [name, value] of Object.entries(applied)) {
      previous.set(name, root.getAttribute(name));
      root.setAttribute(name, value);
    }
    for (const [name, value] of Object.entries(styles)) root.style.setProperty(name, value);
    const addedClasses = classes.filter((name) => !root.classList.contains(name));
    root.classList.add(...addedClasses);
    return () => {
      for (const [name, value] of previous) {
        if (value === null) root.removeAttribute(name);
        else root.setAttribute(name, value);
      }
      for (const name of Object.keys(styles)) root.style.removeProperty(name);
      root.classList.remove(...addedClasses);
    };
  }, [target, attributeKey, tokenKey, canvasClass]);

  const content =
    target === 'root'
      ? children
      : createElement(
          Wrapper,
          {
            ...rest,
            ...attributes,
            className: cx(canvasClass, className) || undefined,
            style: { ...tokenStyles, ...style },
          },
          children,
        );

  return (
    <NestedContext.Provider value={true}>
      <HolidayActionsContext.Provider value={actions}>
        <HolidayStateContext.Provider value={state}>{content}</HolidayStateContext.Provider>
      </HolidayActionsContext.Provider>
    </NestedContext.Provider>
  );
}
