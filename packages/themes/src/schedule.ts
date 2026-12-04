/**
 * Date windows for holidays.
 *
 * Scheduling is always opt-in. Nothing here runs unless an application passes
 * a schedule to the provider or calls these functions itself.
 *
 * Holidays are not all fixed Gregorian dates, so each one has a resolver:
 *
 *   fixed Gregorian   Christmas, New Year, Kwanzaa, Día de las Velitas
 *   Hebrew calendar   Hanukkah (computed with Intl, table as fallback)
 *   Hindu lunisolar   Diwali (table of observed dates; override per region)
 *   astronomical      solstice (computed)
 *   movable Sunday    Advent (computed)
 *
 * All windows are in the local time zone of the environment that evaluates
 * them, because "is it the holiday yet" is a local question.
 */
import type { DateWindow, WindowResolver } from './types';

const DAY = 86_400_000;

/** Local midnight on a calendar date. `month` is 1-12. */
export function localDate(year: number, month: number, day: number): Date {
  return new Date(year, month - 1, day);
}

/** A new date `days` calendar days after `date`, keeping local midnight across DST changes. */
export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function isWithin(window: DateWindow, now: Date): boolean {
  const t = now.getTime();
  return t >= window.start.getTime() && t < window.end.getTime();
}

export interface FixedWindowOptions {
  /** 1-12 */
  startMonth: number;
  startDay: number;
  /** 1-12. May be earlier in the year than the start, meaning the window runs into the next year. */
  endMonth: number;
  /** Last day of the window, inclusive. */
  endDay: number;
}

/** A window between two fixed Gregorian dates, both inclusive. */
export function fixedWindow(options: FixedWindowOptions): WindowResolver {
  const { startMonth, startDay, endMonth, endDay } = options;
  const wraps = endMonth < startMonth || (endMonth === startMonth && endDay < startDay);
  return (year) => ({
    start: localDate(year, startMonth, startDay),
    end: addDays(localDate(wraps ? year + 1 : year, endMonth, endDay), 1),
  });
}

/* ------------------------------------------------------------------------
 * Advent and Christmas
 * ---------------------------------------------------------------------- */

/** The first Sunday of Advent: the fourth Sunday before 25 December. */
export function adventStart(year: number): Date {
  const christmas = localDate(year, 12, 25);
  // Days back to the Sunday before Christmas Day (7 when Christmas is itself a Sunday).
  const toPreviousSunday = christmas.getDay() === 0 ? 7 : christmas.getDay();
  return addDays(christmas, -toPreviousSunday - 21);
}

export interface ChristmasWindowOptions {
  /** Begin at the start of Advent (default) or on a fixed day in December. */
  from?: 'advent' | { month: number; day: number };
  /** Last day, inclusive. Defaults to Epiphany, 6 January. */
  until?: { month: number; day: number };
}

/** Advent through Epiphany by default. Communities that keep other dates can pass their own. */
export function christmasWindow(options: ChristmasWindowOptions = {}): WindowResolver {
  const { from = 'advent', until = { month: 1, day: 6 } } = options;
  return (year) => ({
    start: from === 'advent' ? adventStart(year) : localDate(year, from.month, from.day),
    end: addDays(localDate(until.month < 6 ? year + 1 : year, until.month, until.day), 1),
  });
}

/* ------------------------------------------------------------------------
 * Hanukkah: 25 Kislev for eight days, beginning the evening before
 * ---------------------------------------------------------------------- */

/** Gregorian date of 25 Kislev (the first full day), where it is known ahead of time. */
const HANUKKAH_FIRST_DAY: Readonly<Record<number, string>> = {
  2024: '2024-12-26',
  2025: '2025-12-15',
  2026: '2026-12-05',
  2027: '2027-12-25',
  2028: '2028-12-13',
  2029: '2029-12-02',
  2030: '2030-12-21',
};

let hebrewFormatter: Intl.DateTimeFormat | null | undefined;

function getHebrewFormatter(): Intl.DateTimeFormat | null {
  if (hebrewFormatter !== undefined) return hebrewFormatter;
  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-hebrew', { month: 'long', day: 'numeric' });
    hebrewFormatter = formatter.resolvedOptions().calendar === 'hebrew' ? formatter : null;
  } catch {
    hebrewFormatter = null;
  }
  return hebrewFormatter;
}

function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return localDate(y ?? 1970, m ?? 1, d ?? 1);
}

/**
 * The Gregorian date of 25 Kislev that falls in the given Gregorian year
 * (occasionally the festival starts in late November). Uses the platform's
 * Hebrew calendar; falls back to a table where that is unavailable.
 */
export function hanukkahFirstDay(year: number): Date | null {
  const formatter = getHebrewFormatter();
  if (formatter) {
    // 25 Kislev always lands between late November and late December.
    for (let offset = 0; offset < 45; offset++) {
      const candidate = addDays(localDate(year, 11, 20), offset);
      // Noon avoids any ambiguity at day boundaries.
      const parts = formatter.formatToParts(
        new Date(candidate.getFullYear(), candidate.getMonth(), candidate.getDate(), 12),
      );
      const month = parts.find((p) => p.type === 'month')?.value;
      const day = parts.find((p) => p.type === 'day')?.value;
      if (month === 'Kislev' && day === '25') return candidate;
    }
  }
  const known = HANUKKAH_FIRST_DAY[year];
  return known ? parseIsoDate(known) : null;
}

/**
 * From the day of the first candle (lit the evening before 25 Kislev)
 * through the eighth day.
 */
export const hanukkahWindow: WindowResolver = (year) => {
  const first = hanukkahFirstDay(year);
  if (!first) return null;
  return { start: addDays(first, -1), end: addDays(first, 8) };
};

/* ------------------------------------------------------------------------
 * Diwali: the new moon of Kartika, with the five-day festival around it
 * ---------------------------------------------------------------------- */

/**
 * Main day of Diwali (Lakshmi Puja), reckoned for New Delhi. Observance can
 * differ by a day between regions and communities; pass `dates` to
 * `diwaliWindow` to supply your own.
 */
export const DIWALI_MAIN_DAY: Readonly<Record<number, string>> = {
  2024: '2024-10-31',
  2025: '2025-10-20',
  2026: '2026-11-08',
  2027: '2027-10-29',
  2028: '2028-10-17',
  2029: '2029-11-05',
  2030: '2030-10-26',
  2031: '2031-11-14',
  2032: '2032-11-02',
  2033: '2033-10-22',
  2034: '2034-11-10',
  2035: '2035-10-30',
  2036: '2036-10-18',
};

export interface DiwaliWindowOptions {
  /** ISO dates of the main day by year. Merged over the built-in table. */
  dates?: Readonly<Record<number, string>>;
  /** Days before the main day to begin. Default 2 (Dhanteras). */
  daysBefore?: number;
  /** Days after the main day to end, inclusive. Default 2 (Bhai Dooj). */
  daysAfter?: number;
}

export function diwaliMainDay(year: number, dates?: Readonly<Record<number, string>>): Date | null {
  const iso = dates?.[year] ?? DIWALI_MAIN_DAY[year];
  return iso ? parseIsoDate(iso) : null;
}

export function diwaliWindow(options: DiwaliWindowOptions = {}): WindowResolver {
  const { dates, daysBefore = 2, daysAfter = 2 } = options;
  return (year) => {
    const main = diwaliMainDay(year, dates);
    if (!main) return null;
    return { start: addDays(main, -daysBefore), end: addDays(main, daysAfter + 1) };
  };
}

/* ------------------------------------------------------------------------
 * Solstice: computed from the mean solstice (Meeus, Astronomical Algorithms)
 * ---------------------------------------------------------------------- */

/**
 * The instant of the December or June solstice. Accurate to within about a
 * quarter of an hour, which is ample for choosing a day.
 */
export function solsticeInstant(year: number, which: 'december' | 'june' = 'december'): Date {
  const y = (year - 2000) / 1000;
  const jde =
    which === 'december'
      ? 2451900.05952 + 365242.74049 * y - 0.06223 * y ** 2 - 0.00823 * y ** 3 + 0.00032 * y ** 4
      : 2451716.56767 + 365241.62603 * y + 0.00325 * y ** 2 + 0.00888 * y ** 3 - 0.0003 * y ** 4;
  return new Date((jde - 2440587.5) * DAY);
}

export interface SolsticeWindowOptions {
  /** The winter solstice is in December in the north and June in the south. Default `north`. */
  hemisphere?: 'north' | 'south';
  /** Days before the solstice to begin. Default 3. */
  daysBefore?: number;
  /** Days after the solstice to end, inclusive. Default 3. */
  daysAfter?: number;
}

export function winterSolsticeWindow(options: SolsticeWindowOptions = {}): WindowResolver {
  const { hemisphere = 'north', daysBefore = 3, daysAfter = 3 } = options;
  return (year) => {
    const instant = solsticeInstant(year, hemisphere === 'north' ? 'december' : 'june');
    const day = new Date(instant.getFullYear(), instant.getMonth(), instant.getDate());
    return { start: addDays(day, -daysBefore), end: addDays(day, daysAfter + 1) };
  };
}

/* ------------------------------------------------------------------------
 * Fixed Gregorian holidays
 * ---------------------------------------------------------------------- */

/** 26 December to 1 January. */
export const kwanzaaWindow: WindowResolver = fixedWindow({ startMonth: 12, startDay: 26, endMonth: 1, endDay: 1 });

/** Día de las Velitas: the evening of 7 December into 8 December. */
export const velitasWindow: WindowResolver = fixedWindow({ startMonth: 12, startDay: 7, endMonth: 12, endDay: 8 });

/** 29 December to 2 January. */
export const newYearWindow: WindowResolver = fixedWindow({ startMonth: 12, startDay: 29, endMonth: 1, endDay: 2 });

/** 1 December to 28 February: meteorological winter in the northern hemisphere. */
export const northernWinterWindow: WindowResolver = fixedWindow({
  startMonth: 12,
  startDay: 1,
  endMonth: 2,
  endDay: 28,
});

/* ------------------------------------------------------------------------
 * Resolving a schedule
 * ---------------------------------------------------------------------- */

export interface ScheduleEntry {
  /** Theme to activate. */
  theme: string;
  /** A resolver, or one fixed window given as dates or ISO strings. */
  window: WindowResolver | { start: Date | string; end: Date | string };
}

function toDate(value: Date | string): Date {
  return value instanceof Date ? value : new Date(value);
}

/**
 * The first entry whose window contains `now`, or `null`. Entries are tried
 * in order, so list the more specific holidays first.
 */
export function resolveSchedule(schedule: readonly ScheduleEntry[], now: Date): ScheduleEntry | null {
  const year = now.getFullYear();
  for (const entry of schedule) {
    if (typeof entry.window === 'function') {
      // A window may have started last year (New Year) or start this year.
      for (const y of [year, year - 1]) {
        const window = entry.window(y);
        if (window && isWithin(window, now)) return entry;
      }
    } else if (isWithin({ start: toDate(entry.window.start), end: toDate(entry.window.end) }, now)) {
      return entry;
    }
  }
  return null;
}

/** The theme id scheduled for `now`, or `null` when nothing is scheduled. */
export function resolveScheduledTheme(schedule: readonly ScheduleEntry[], now: Date): string | null {
  return resolveSchedule(schedule, now)?.theme ?? null;
}

/**
 * The next time the scheduled theme could change after `now`: the nearest
 * window boundary. Lets a provider set one timer instead of polling.
 */
export function nextScheduleChange(schedule: readonly ScheduleEntry[], now: Date): Date | null {
  const year = now.getFullYear();
  let next: number | null = null;
  const consider = (date: Date) => {
    const t = date.getTime();
    if (t > now.getTime() && (next === null || t < next)) next = t;
  };
  for (const entry of schedule) {
    if (typeof entry.window === 'function') {
      for (const y of [year - 1, year, year + 1]) {
        const window = entry.window(y);
        if (window) {
          consider(window.start);
          consider(window.end);
        }
      }
    } else {
      consider(toDate(entry.window.start));
      consider(toDate(entry.window.end));
    }
  }
  return next === null ? null : new Date(next);
}
