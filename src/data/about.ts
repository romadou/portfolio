import type { Localized } from '@/types'

export interface AboutContent {
  label: string
  heading: string
  headingAccent: string
  biography: string
  portraitAlt: string
}

export const aboutTitleId = 'about-title'

export const aboutContent: Localized<AboutContent> = {
  en: {
    label: '/// BEHIND THE WORK',
    heading: 'Engineering reliable systems across the stack',
    headingAccent: '.',
    biography:
      'With a background in Computer Engineering and 6+ years of experience in software development, I build cloud-based applications that balance solid architecture with practical, user-focused design. My work spans backend services, frontend development, cloud infrastructure, and technical project coordination, with a focus on creating software that is clear, maintainable, and built to evolve. I approach each project as a whole system—understanding the technical foundations while keeping sight of the people and problems it is meant to serve.',
    portraitAlt: 'Portrait of Rocío Madou',
  },
  es: {
    label: '/// DETRÁS DEL TRABAJO',
    heading: 'Construyendo sistemas confiables en todo el stack',
    headingAccent: '.',
    biography:
      'Con un título en Ingeniería en Computación y más de 6 años de experiencia en desarrollo de software, creo aplicaciones en la nube que equilibran una arquitectura sólida con un diseño práctico centrado en las personas. Mi trabajo abarca servicios backend, desarrollo frontend, infraestructura cloud y coordinación técnica de proyectos, con foco en entregar software claro, mantenible y preparado para evolucionar. Abordo cada proyecto como un sistema integral: entendiendo sus fundamentos técnicos sin perder de vista a las personas y los problemas que busca resolver.',
    portraitAlt: 'Retrato de Rocío Madou',
  },
}
