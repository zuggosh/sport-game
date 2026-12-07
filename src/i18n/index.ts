import { createContext, use } from 'react'
import { readJson, writeJson } from '../services/storage'
import { ru, type Dictionary } from './ru'

/** Новый язык: добавь словарь с теми же ключами, что в ru.ts, и строку сюда. */
export const LANGUAGES = {
  ru: { name: 'Русский', locale: 'ru-RU', dictionary: ru },
} satisfies Record<string, { name: string; locale: string; dictionary: Dictionary }>

export type Language = keyof typeof LANGUAGES

const KEY = 'v-kletku:language'

export function loadLanguage(): Language {
  const saved = readJson(KEY)
  return typeof saved === 'string' && Object.hasOwn(LANGUAGES, saved) ? (saved as Language) : 'ru'
}

export function saveLanguage(language: Language): void {
  writeJson(KEY, language)
}

export const LanguageContext = createContext<Language>('ru')

export function useI18n() {
  const language = use(LanguageContext)
  const { name, locale, dictionary } = LANGUAGES[language]
  return { language, name, locale, t: dictionary }
}
