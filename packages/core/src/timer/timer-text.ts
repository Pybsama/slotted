import type { FamilyTranslator } from '../i18n/translator';
import type { TimerMessages } from '../i18n/messages/timer';
import { formatTimer, formatTimerWords } from './timer';
import type { TimerFormat, TimerReading } from './timer';

export type TimerTranslate = FamilyTranslator<TimerMessages>;

/** The minus sign, not the hyphen: a late deadline in digits reads −12:05. */
const MINUS = '−';

/**
 * The text of the value: digits, a minus before a late deadline; or words,
 * "4 min 12 sec left", "12 min overdue", "Time is up".
 */
export function timerText(
  reading: TimerReading,
  format: TimerFormat,
  locale: string,
  t: TimerTranslate,
): string {
  const shown = formatTimer(reading.shown, reading.direction, format, locale);

  if (format === 'digital') return reading.overdue ? `${MINUS}${shown}` : shown;

  return wordsStatus(reading, shown, t);
}

/** What a screen reader hears at a threshold or at the end, always in words. */
export function timerAnnouncement(
  reading: TimerReading,
  label: string | undefined,
  locale: string,
  t: TimerTranslate,
): string {
  const status = wordsStatus(
    reading,
    formatTimerWords(reading.shown, reading.direction, locale),
    t,
  );

  return label === undefined ? status : t('announcement', { label, status });
}

function wordsStatus(reading: TimerReading, words: string, t: TimerTranslate): string {
  if (reading.overdue) return t('overdue', { duration: words });
  if (reading.complete) return t('ended');

  return reading.direction === 'down' ? t('left', { duration: words }) : words;
}
