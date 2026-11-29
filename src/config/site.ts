import type { ResumeOption } from '@/types'

export const siteName = 'Rocío Madou'
export const navbarBrand = 'ROCÍO MADOU'
export const footerBrand = 'RM.DEV'
export const brandIconSrc = '/images/rm.dev.svg'
export const copyrightYear = new Date().getFullYear()
export const footerText = `© ${copyrightYear} ${siteName} Portfolio.`
export const resumeOptions = [
  { lang: 'EN', label: 'English', href: '/documents/Madou_Rocio-CV-v202611-EN.pdf' },
  { lang: 'ES', label: 'Español', href: '/documents/Madou_Rocio-CV-v202611-ES.pdf' },
] as const satisfies readonly ResumeOption[]
export const navigationLabel = 'Main navigation'
export const openMenuLabel = 'Open navigation menu'
export const closeMenuLabel = 'Close navigation menu'
export const resumeMenuLabel = 'Download resume'
export const languageSwitcherLabel = 'Language'
