import type { Localized } from '@/types'

export const skills = ['PYTHON', 'REACT.JS', '.NET', 'ANGULAR', 'AZURE'] as const

export const skillsLabel: Localized<string> = {
  en: 'Technologies',
  es: 'Tecnologías',
}
