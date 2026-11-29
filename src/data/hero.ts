import type { Localized } from '@/types'

export interface HeroContent {
  status: string
  titleLines: readonly string[]
  terminalLines: readonly string[]
  terminalFinalText: string
  buttonText: string
}

export const heroTitleId = 'hero-title'

export const heroContent: Localized<HeroContent> = {
  en: {
    status: 'SYSTEM.STATUS = BUILDING',
    titleLines: ['Complex systems.', 'Thoughtful solutions.'],
    terminalLines: [
      '> Designing robust systems...',
      '> Building full-stack applications...',
      '> Leading Agile Delivery...',
    ],
    terminalFinalText: 'Senior Full-Stack Engineer_',
    buttonText: 'A closer look',
  },
  es: {
    status: 'SISTEMA.ESTADO = EN_CONSTRUCCIÓN',
    titleLines: ['Sistemas complejos.', 'Soluciones precisas.'],
    terminalLines: [
      '> Diseñando sistemas robustos...',
      '> Desarrollando aplicaciones full-stack...',
      '> Liderando entregas ágiles...',
    ],
    terminalFinalText: 'Ingeniera Full-Stack Senior_',
    buttonText: 'Más detalle',
  },
}
