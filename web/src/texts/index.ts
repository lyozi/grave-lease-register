import { de } from './de'
import { en } from './en'
import { hu } from './hu'
import { ro } from './ro'
import { sk } from './sk'

export type { Texts } from './en'

export const languages = { hu, en, ro, de, sk }

export type Language = keyof typeof languages

/** The language chosen last time, or Hungarian. */
export function readLanguage(): Language {
  const saved = localStorage.getItem('language') ?? ''
  return Object.hasOwn(languages, saved) ? (saved as Language) : 'hu'
}

/** Writes "2051-12-01" the way the reader's language does. Both time zones are UTC, so the day cannot shift. */
export function formatDate(date: string, locale: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' })
}
