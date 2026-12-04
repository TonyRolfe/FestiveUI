import { useMemo } from 'react';
import { useHoliday, useHolidayTheme } from '@festive-ui/react';
import type { HolidayThemeDefinition } from '@festive-ui/themes';

export interface ThemeCopy {
  guestLabel: string;
  guestPlaceholder: string;
  checkbox: string;
  switchLabel: string;
  alertTitle: string;
  alertBody: string;
  progressLabel: string;
  spinnerLabel: string;
  tabMenu: string;
  tabMusic: string;
  cardBody: string;
  greetingBody: string;
}

const DEFAULT_COPY: ThemeCopy = {
  guestLabel: 'Guest name',
  guestPlaceholder: 'Ada',
  checkbox: 'Bring something to share',
  switchLabel: 'Play music',
  alertTitle: 'Guest list saved',
  alertBody: 'Twelve confirmed for the gathering.',
  progressLabel: 'Preparations',
  spinnerLabel: 'Loading',
  tabMenu: 'Seasonal favourites on the table.',
  tabMusic: 'A playlist that fits the evening.',
  cardBody: 'With warmth from our house to yours.',
  greetingBody: 'A season of light, gathering and good company.',
};

const COPY_BY_THEME: Partial<Record<string, Partial<ThemeCopy>>> = {
  'christmas-classic': {
    checkbox: 'Bring a dish',
    switchLabel: 'Play carols',
    progressLabel: 'Wrapping',
    spinnerLabel: 'Loading gifts',
    tabMenu: 'Roast, cookies and cocoa.',
    tabMusic: 'Carols and quiet snowfall.',
    cardBody: 'Merry Christmas from our house to yours.',
  },
  'christmas-traditional': {
    checkbox: 'Attend the service',
    switchLabel: 'Light Advent candles',
    progressLabel: 'Advent weeks',
    tabMenu: 'A quiet feast after the service.',
    tabMusic: 'Hymns and candlelight.',
    cardBody: 'Peace and goodwill this Christmas.',
  },
  hanukkah: {
    guestPlaceholder: 'Miriam',
    checkbox: 'Bring sufganiyot',
    switchLabel: 'Spin the dreidel',
    alertTitle: 'Night planned',
    alertBody: 'Candles, latkes and gelt are ready.',
    progressLabel: 'Nights lit',
    spinnerLabel: 'Kindling',
    tabMenu: 'Latkes, sufganiyot and gelt.',
    tabMusic: 'Nigunim and soft conversation.',
    cardBody: 'Chag Urim Sameach — may your nights be bright.',
  },
  diwali: {
    guestPlaceholder: 'Asha',
    checkbox: 'Bring mithai',
    switchLabel: 'Light the diyas',
    alertTitle: 'Puja time set',
    alertBody: 'Lamps and sweets are ready for Lakshmi Puja.',
    progressLabel: 'Diyas lit',
    spinnerLabel: 'Arranging rangoli',
    tabMenu: 'Mithai, lamps and shared plates.',
    tabMusic: 'Celebration songs and quiet prayer.',
    cardBody: 'Shubh Deepavali — may light fill your home.',
  },
  kwanzaa: {
    guestPlaceholder: 'Imani',
    checkbox: 'Bring fruit for the mkeka',
    switchLabel: 'Share a principle',
    alertTitle: 'Karamu planned',
    alertBody: 'The kinara and unity cup are ready.',
    progressLabel: 'Principles',
    tabMenu: 'Shared harvest dishes.',
    tabMusic: 'Drumming and family stories.',
    cardBody: 'Habari gani — joy and unity this Kwanzaa.',
  },
  'new-year': {
    guestPlaceholder: 'Alex',
    checkbox: 'Bring sparkling wine',
    switchLabel: 'Countdown alerts',
    alertTitle: 'Guest list locked',
    alertBody: 'Midnight toasts are confirmed.',
    progressLabel: 'Hours to midnight',
    spinnerLabel: 'Loading fireworks',
    tabMenu: 'Canapés and midnight cake.',
    tabMusic: 'Dance floor until dawn.',
    cardBody: 'Happy New Year — here is to what comes next.',
  },
  'north-pole': {
    checkbox: 'Leave cookies for Santa',
    switchLabel: 'Workshop radio',
    progressLabel: 'Toys wrapped',
    spinnerLabel: 'Elf loading',
    tabMenu: 'Gingerbread and peppermint.',
    tabMusic: 'Workshop whistles and sleigh bells.',
    cardBody: 'Greetings from the North Pole workshop.',
  },
  'winter-wonderland': {
    checkbox: 'Bring skates',
    switchLabel: 'Aurora watch',
    progressLabel: 'Frost settling',
    tabMenu: 'Hot cocoa by the window.',
    tabMusic: 'Quiet snow and wind chimes.',
    cardBody: 'Stay warm in the wonderland.',
  },
  'winter-solstice': {
    checkbox: 'Bring a candle',
    switchLabel: 'Longest-night vigil',
    progressLabel: 'Toward dawn',
    tabMenu: 'Evergreen and shared bread.',
    tabMusic: 'Low drums and stillness.',
    cardBody: 'Light returns — blessed solstice.',
  },
  velitas: {
    guestPlaceholder: 'Camila',
    checkbox: 'Bring buñuelos',
    switchLabel: 'Light the faroles',
    alertTitle: 'Velitas ready',
    alertBody: 'Candles line the windowsill for tonight.',
    progressLabel: 'Lanterns lit',
    tabMenu: 'Buñuelos and warm drinks.',
    tabMusic: 'Neighbourhood songs at dusk.',
    cardBody: 'Feliz Día de las Velitas.',
  },
  'happy-holidays': {
    checkbox: 'Bring a favourite dish',
    switchLabel: 'Festive playlist',
    progressLabel: 'Getting ready',
    tabMenu: 'Whatever your table holds.',
    tabMusic: 'Whatever makes the room glow.',
    cardBody: 'Happy holidays, however you celebrate.',
  },
};

const EVERGREEN_ICON_HINTS = new Set([
  'christmas-tree',
  'wreath',
  'ornament',
  'garland',
  'evergreen-tree',
  'evergreen-branch',
  'holly',
  'stocking',
  'santa',
  'reindeer',
  'gingerbread-house',
  'gingerbread-man',
  'candy-cane',
  'peppermint',
]);

export interface ThemeDemo {
  theme: HolidayThemeDefinition | undefined;
  themeId: string;
  remountKey: string;
  icons: readonly string[];
  art: readonly string[];
  ambient: readonly string[];
  hasCandles: boolean;
  hasCalendar: boolean;
  hasCountdown: boolean;
  showEvergreenDecor: boolean;
  copy: ThemeCopy;
  calendarToday: number;
}

export function useThemeDemo(): ThemeDemo {
  const definition = useHolidayTheme();
  const { theme: themeId, decorations, animations } = useHoliday();

  return useMemo(() => {
    const icons = definition?.icons ?? [];
    const art = definition?.art ?? [];
    const ambient = definition?.ambient ?? [];
    const overrides = COPY_BY_THEME[themeId] ?? {};
    const copy: ThemeCopy = { ...DEFAULT_COPY, ...overrides };

    const dayCount = definition?.calendar
      ? Array.isArray(definition.calendar.days)
        ? definition.calendar.days.length
        : definition.calendar.days
      : 0;

    return {
      theme: definition,
      themeId,
      remountKey: `${themeId}-${decorations}-${animations}`,
      icons,
      art,
      ambient,
      hasCandles: Boolean(definition?.candles),
      hasCalendar: Boolean(definition?.calendar),
      hasCountdown: Boolean(definition?.countdown),
      showEvergreenDecor: icons.some((name) => EVERGREEN_ICON_HINTS.has(name)),
      copy,
      calendarToday: dayCount > 0 ? Math.min(5, Math.max(1, Math.ceil(dayCount / 2))) : 1,
    };
  }, [definition, themeId, decorations, animations]);
}
