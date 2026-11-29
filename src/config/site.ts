import type { Localized, ResumeOption } from '@/types'

export interface SiteLabels {
  navigationLabel: string
  openMenuLabel: string
  closeMenuLabel: string
  resumeMenuLabel: string
  languageSwitcherLabel: string
  comingSoonLabel: string
}

export const siteName = 'Rocío Madou'
export const navbarBrand = 'ROCÍO MADOU'
export const footerBrand = 'RM.DEV'
export const brandIconSrc = '/images/rm.dev.svg'
export const copyrightYear = new Date().getFullYear()
export const footerText = `© ${copyrightYear} ${siteName} Portfolio.`
export const resumeOptions: Localized<readonly ResumeOption[]> = {
  en: [
    { lang: 'EN', label: 'English', href: '/documents/Madou_Rocio-CV-v202611-EN.pdf' },
    { lang: 'ES', label: 'Spanish', href: '/documents/Madou_Rocio-CV-v202611-ES.pdf' },
  ],
  es: [
    { lang: 'EN', label: 'Inglés', href: '/documents/Madou_Rocio-CV-v202611-EN.pdf' },
    { lang: 'ES', label: 'Español', href: '/documents/Madou_Rocio-CV-v202611-ES.pdf' },
  ],
}

export const siteLabels: Localized<SiteLabels> = {
  en: {
    navigationLabel: 'Main navigation',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    resumeMenuLabel: 'Download resume',
    languageSwitcherLabel: 'Language',
    comingSoonLabel: 'Coming soon',
  },
  es: {
    navigationLabel: 'Navegación principal',
    openMenuLabel: 'Abrir menú de navegación',
    closeMenuLabel: 'Cerrar menú de navegación',
    resumeMenuLabel: 'Descargar CV',
    languageSwitcherLabel: 'Idioma',
    comingSoonLabel: 'Próximamente',
  },
}
