import type { Language } from '@/types'

export const LANGUAGE_STORAGE_KEY = 'rm-portfolio-lang'

export function isSupportedLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'es'
}

export function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') {
    return 'en'
  }

  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : navigator.language
        ? [navigator.language]
        : []

  for (const locale of candidates) {
    const normalized = locale.trim().toLowerCase()
    if (normalized === 'es' || normalized.startsWith('es-')) {
      return 'es'
    }
    if (normalized === 'en' || normalized.startsWith('en-')) {
      return 'en'
    }
  }

  return 'en'
}

export function getStoredLanguage(): Language | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return isSupportedLanguage(stored) ? stored : null
  } catch {
    return null
  }
}

export function storeLanguage(language: Language): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // Ignore storage errors (e.g. private browsing or disabled storage)
  }
}

export function resolveInitialLanguage(): Language {
  return getStoredLanguage() ?? detectBrowserLanguage()
}
