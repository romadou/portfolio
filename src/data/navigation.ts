import type { Localized, NavLink } from '@/types'

export interface NavigationContent {
  links: readonly NavLink[]
  resumeLabel: string
}

export const navigationContent: Localized<NavigationContent> = {
  en: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects', disabled: true },
      { label: 'Contact', href: '#contact' },
    ],
    resumeLabel: 'Resume',
  },
  es: {
    links: [
      { label: 'Sobre mí', href: '#about' },
      { label: 'Proyectos', href: '#projects', disabled: true },
      { label: 'Contacto', href: '#contact' },
    ],
    resumeLabel: 'CV',
  },
}
