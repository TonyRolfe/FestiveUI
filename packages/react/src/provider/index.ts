export { HolidayProvider } from './HolidayProvider';
export type { HolidayProviderProps } from './HolidayProvider';

export {
  useHoliday,
  useHolidayState,
  useHolidayActions,
  useHolidayTheme,
  useSymbolEnabled,
  useDecorationAtLeast,
  usePrefersReducedMotion,
  useMotion,
  useResolvedColorMode,
} from './hooks';
export type { MotionState } from './hooks';

export type { HolidaySettings, HolidayState, HolidayActions } from './context';
export { DEFAULT_STATE } from './context';
