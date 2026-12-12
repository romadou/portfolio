import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext } from '@/context/languageContextValue'
import { siteMetadata } from '@/data/metadata'
import {
  resolveInitialLanguage,
  storeLanguage,
  syncLanguageQueryParam,
} from '@/i18n/language'
import type { Language } from '@/types'

interface LanguageProviderProps {
  children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(resolveInitialLanguage)

  const setLanguage = (next: Language) => {
    setLanguageState(next)
    storeLanguage(next)
    syncLanguageQueryParam(next)
  }

  const toggleLanguage = () => {
    setLanguageState((prev) => {
      const next: Language = prev === 'en' ? 'es' : 'en'
      storeLanguage(next)
      syncLanguageQueryParam(next)
      return next
    })
  }

  useEffect(() => {
    const metadata = siteMetadata[language]
    document.documentElement.lang = language

    const descriptionMeta = document.querySelector('meta[name="description"]')
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', metadata.description)
    }
  }, [language])

  return (
    <LanguageContext value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext>
  )
}
