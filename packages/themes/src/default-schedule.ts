import type { HolidayThemeDefinition } from './types';
import type { ScheduleEntry } from './schedule';

/**
 * Build a schedule from themes' suggested windows. Order is priority: when
 * windows overlap, the first listed theme wins, so pass the holidays your
 * application observes in the order you want them to take precedence.
 *
 *   scheduleFromThemes([hanukkah, christmasClassic, newYear])
 */
export function scheduleFromThemes(themes: readonly HolidayThemeDefinition[]): ScheduleEntry[] {
  const entries: ScheduleEntry[] = [];
  for (const theme of themes) {
    if (theme.schedule) entries.push({ theme: theme.id, window: theme.schedule });
  }
  return entries;
}
