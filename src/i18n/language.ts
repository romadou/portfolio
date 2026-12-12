import type { Language } from '@/types'

export const LANGUAGE_STORAGE_KEY = 'rm-portfolio-lang'
export const LANGUAGE_QUERY_PARAM = 'lang'

export function isSupportedLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'es'
}

export function getQueryLanguage(): Language | null {
  if (typeof window === 'undefined') {
    return null
  }

  const raw = new URLSearchParams(window.location.search).get(LANGUAGE_QUERY_PARAM)
  const normalized = raw?.trim().toLowerCase()
  return isSupportedLanguage(normalized) ? normalized : null
}

export function syncLanguageQueryParam(language: Language): void {
  if (typeof window === 'undefined') {
    return
  }

  const params = new URLSearchParams(window.location.search)
  if (!params.has(LANGUAGE_QUERY_PARAM)) {
    return
  }

  params.set(LANGUAGE_QUERY_PARAM, language)
  const nextSearch = params.toString()
  const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
  window.history.replaceState(null, '', nextUrl)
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
  return getQueryLanguage() ?? getStoredLanguage() ?? detectBrowserLanguage()
}
