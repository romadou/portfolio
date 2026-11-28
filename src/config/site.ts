import type { ResumeOption } from '@/types'

export const siteName = 'Rocío Madou'
export const navbarBrand = 'ROCÍO MADOU'
export const footerBrand = 'RM.DEV'
export const brandIconSrc = '/images/rm.dev.svg'
export const copyrightYear = new Date().getFullYear()
export const footerText = `© ${copyrightYear} ${siteName} Portfolio.`
export const resumeHref = '/documents/Madou_Rocio-CV-v202608-EN.pdf'
export const resumeOptions = [
  { lang: 'EN', label: 'English (EN)', href: '/documents/Madou_Rocio-CV-v202608-EN.pdf' },
  { lang: 'ES', label: 'Español (ES)', href: '/documents/Madou_Rocio-CV-v202608-ES.pdf' },
] as const satisfies readonly ResumeOption[]
export const navigationLabel = 'Main navigation'
export const openMenuLabel = 'Open navigation menu'
export const closeMenuLabel = 'Close navigation menu'
export const resumeMenuLabel = 'Download resume'
