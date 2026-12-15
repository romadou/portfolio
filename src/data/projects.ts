import type { Localized, Project } from '@/types'

export interface ProjectsContent {
  pageTitle: string
  label: string
  heading: string
  description: string
  interfacesLabel: string
  techStackLabel: string
  projects: readonly Project[]
}

export const projectsTitleId = 'projects-title'

export const projectsContent: Localized<ProjectsContent> = {
  en: {
    pageTitle: 'Projects — Rocío Madou',
    label: '/// SELECTED WORK',
    heading: 'Systems built with purpose.',
    description:
      'Production-minded architectures, AI pipelines, and full-stack tools designed for reliability, clarity, and real-world constraints.',
    interfacesLabel: 'Interfaces',
    techStackLabel: 'Technologies',
    projects: [],
  },
  es: {
    pageTitle: 'Proyectos — Rocío Madou',
    label: '/// PROYECTOS DESTACADOS',
    heading: 'Sistemas construidos con propósito.',
    description:
      'Arquitecturas pensadas para producción, pipelines de IA y herramientas full-stack diseñadas con foco en confiabilidad, claridad y restricciones reales.',
    interfacesLabel: 'Interfaces',
    techStackLabel: 'Tecnologías',
    projects: [],
  },
}
