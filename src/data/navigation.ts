import { ROUTES } from '@/config/routes'
import type { Localized, NavLink } from '@/types'

export interface NavigationContent {
  links: readonly NavLink[]
  resumeLabel: string
}

export const navigationContent: Localized<NavigationContent> = {
  en: {
    links: [
      { label: 'About', href: ROUTES.about },
      { label: 'Projects', href: ROUTES.projects, disabled: true },
      { label: 'Contact', href: ROUTES.contact },
    ],
    resumeLabel: 'CV',
  },
  es: {
    links: [
      { label: 'Sobre mí', href: ROUTES.about },
      { label: 'Proyectos', href: ROUTES.projects, disabled: true },
      { label: 'Contacto', href: ROUTES.contact },
    ],
    resumeLabel: 'CV',
  },
}
