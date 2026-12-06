/**
 * How a locale numbers its weeks: the day a week starts on and how many days
 * of a new year its first week must hold. Week 1 of 2027 starts on Sunday 27
 * December 2026 in the United States (one day of 2027 is enough) and on Monday
 * 4 January 2027 in Germany (four are needed, the ISO 8601 rule).
 */
export interface WeekRules {
  /** `0` is Sunday, the numbering `dayOfWeek` uses. */
  readonly firstDay: number;
  /** Days of the new year the first week must hold, 1 to 7. */
  readonly minimalDays: number;
}

interface EngineWeekInfo {
  readonly firstDay: number;
  readonly minimalDays?: number;
}

/* CLDR's regions where the week starts on Sunday or Saturday, and where the first week needs four days. */
const SUNDAY = new Set(
  'AG AS AU BD BR BS BT BW BZ CA CN CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW'.split(
    ' ',
  ),
);
const SATURDAY = new Set('AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY'.split(' '));
const FOUR_DAYS = new Set(
  'AD AN AT AX BE BG CH CZ DE DK EE ES FI FJ FO FR GB GF GG GI GP GR HU IE IM IS IT JE LI LT LU MC MQ NL NO PL RE RU SE SJ SK SM VA'.split(
    ' ',
  ),
);

/** The week rules of a locale: the engine's own (`getWeekInfo`), else CLDR's table by region. */
export function weekRulesOf(locale: string, firstDay?: number | undefined): WeekRules {
  const rules = localeRules(locale);

  /* A product that fixes the first day keeps the locale's count of days for week one. */
  return firstDay === undefined ? rules : { ...rules, firstDay };
}

function localeRules(locale: string): WeekRules {
  let region: string | undefined;

  try {
    const tag = new Intl.Locale(locale) as Intl.Locale & {
      getWeekInfo?: () => EngineWeekInfo;
      weekInfo?: EngineWeekInfo;
    };
    const info = tag.getWeekInfo?.() ?? tag.weekInfo;

    if (info?.minimalDays !== undefined) {
      return { firstDay: info.firstDay % 7, minimalDays: info.minimalDays };
    }

    region = tag.maximize().region;
  } catch {
    region = undefined;
  }

  return tableRules(region);
}

function tableRules(region: string | undefined): WeekRules {
  if (region === undefined) return { firstDay: 1, minimalDays: 1 };

  const firstDay = SUNDAY.has(region) ? 0 : SATURDAY.has(region) ? 6 : 1;

  return { firstDay, minimalDays: FOUR_DAYS.has(region) ? 4 : 1 };
}
