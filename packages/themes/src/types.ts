import type { SymbolCategory } from '@festive-ui/core';

/** How the brief groups holidays. Used to organise pickers and documentation. */
export type ThemeGroup = 'faith' | 'secular' | 'cultural';

/** Ambient effects a theme suggests for immersive use. Names match @festive-ui/animations. */
export type AmbientEffect =
  | 'snow'
  | 'stars'
  | 'lights'
  | 'confetti'
  | 'fireworks'
  | 'embers'
  | 'aurora'
  | 'glitter'
  | 'candle-glow';

/** A half-open span of time: active when `start <= now < end`. */
export interface DateWindow {
  start: Date;
  end: Date;
}

/**
 * Returns the window that begins in the given Gregorian year, or `null` when
 * it cannot be determined (for example a lookup table that does not cover the
 * year). Resolvers exist because many holidays are not fixed Gregorian dates.
 */
export type WindowResolver = (year: number) => DateWindow | null;

export interface CandleSpec {
  /** Any CSS colour, including `var(--festive-…)`. */
  color: string;
  /** Rendered taller or set apart, such as the shamash. */
  raised?: boolean;
  /** Meaning of this candle, announced to assistive technology. */
  label?: string;
}

/** How a tradition arranges and lights its candles. Drives `CandleDisplay`. */
export interface CandleArrangement {
  /** Visual form of the holder. */
  kind: 'hanukkiah' | 'kinara' | 'advent' | 'diyas' | 'row';
  /** Name of the arrangement, used as its accessible label. */
  label: string;
  /** Candles from left to right as the viewer faces them. */
  candles: CandleSpec[];
  /** Indexes into `candles` in the order they are lit, one per day or night. */
  lightingOrder: number[];
  /** Indexes that burn regardless of the day, such as the shamash. */
  alwaysLit?: number[];
  /**
   * `absent`: a candle is only placed once its day arrives (Hanukkah).
   * `unlit`: every candle is present from the start (Kwanzaa, Advent).
   */
  unlit: 'absent' | 'unlit';
  /** Word for one step of the count. */
  unit: 'day' | 'night' | 'week';
}

/** A dated or counted sequence shown by `AdventCalendar`. */
export interface CalendarSpec {
  /** Title of the calendar. */
  label: string;
  unit: 'day' | 'night';
  /** Number of doors, or a name for each one. */
  days: number | string[];
}

export interface HolidayThemeDefinition {
  /** Value of `data-festive-theme`. Lower-case, hyphenated. */
  id: string;
  /** Display name. */
  name: string;
  group: ThemeGroup;
  /** Short description for pickers and documentation. */
  description: string;
  /** Symbol categories this theme draws on, most characteristic first. */
  symbols: SymbolCategory[];
  /** Default greeting. */
  greeting: string;
  /** Alternative greetings, the default first. */
  greetings: string[];
  /** Emblem icon names from @festive-ui/icons, most characteristic first. */
  icons: string[];
  /** Four representative colours for pickers: primary, secondary, accent, surface. */
  swatches: [string, string, string, string];
  /** Suggested ambient effects, most characteristic first. */
  ambient: AmbientEffect[];
  /** CSS illustrations from @festive-ui/css-art that suit this theme. */
  art: string[];
  candles?: CandleArrangement;
  calendar?: CalendarSpec;
  /** Label and target for a countdown, given the year the countdown starts in. */
  countdown?: { label: string; target: (year: number) => Date | null };
  /** Suggested activation window. Only used when an application opts in to scheduling. */
  schedule?: WindowResolver;
  /** A note on respectful use, surfaced in the documentation and showcase. */
  note?: string;
}

/** Helper that gives type checking and inference when authoring a theme. */
export function defineTheme<T extends HolidayThemeDefinition>(definition: T): T {
  return definition;
}
