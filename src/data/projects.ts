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
    projects: [
      {
        id: 'rm-dev-portfolio',
        name: 'RM.DEV',
        tagline: 'Personal Engineering Portfolio',
        category: 'Frontend / WebGL',
        logo: '/images/rm.dev.png',
        logoAlt: 'RM.DEV brand logo',
        description:
          'RM.DEV is a bilingual, dark-glass engineering portfolio featuring a custom WebGL GLSL shader background, zero-dependency EN/ES internationalization, History API routing with scroll-spy, and a Turnstile-protected contact pipeline.',
        interfacesLabel: 'Highlights',
        interfaces: ['WebGL Shaders', 'EN / ES i18n', 'Scroll-Spy Routing', 'Turnstile Contact'],
        techStack: ['REACT 19', 'TYPESCRIPT', 'TAILWIND CSS', 'VITE', 'WEBGL / GLSL', 'CLOUDFLARE'],
        links: [
          {
            label: 'GitHub',
            href: 'https://github.com/romadou/portfolio',
            kind: 'github',
          },
          {
            label: 'Live Site',
            href: 'https://rociomadou.com.ar',
            kind: 'demo',
          },
        ],
      },
    ],
  },
  es: {
    pageTitle: 'Proyectos — Rocío Madou',
    label: '/// PROYECTOS DESTACADOS',
    heading: 'Sistemas construidos con propósito.',
    description:
      'Arquitecturas pensadas para producción, pipelines de IA y herramientas full-stack diseñadas con foco en confiabilidad, claridad y restricciones reales.',
    interfacesLabel: 'Interfaces',
    techStackLabel: 'Tecnologías',
    projects: [
      {
        id: 'rm-dev-portfolio',
        name: 'RM.DEV',
        tagline: 'Portfolio Personal de Ingeniería',
        category: 'Frontend / WebGL',
        logo: '/images/rm.dev.png',
        logoAlt: 'Logo de RM.DEV',
        description:
          'RM.DEV es un portfolio de ingeniería bilingüe con estética dark-glass, fondo animado con shaders WebGL GLSL, internacionalización EN/ES sin dependencias, navegación con History API y scroll-spy, y formulario de contacto protegido con Turnstile.',
        interfacesLabel: 'Destacados',
        interfaces: ['Shaders WebGL', 'i18n EN / ES', 'Rutas + Scroll-Spy', 'Contacto Turnstile'],
        techStack: ['REACT 19', 'TYPESCRIPT', 'TAILWIND CSS', 'VITE', 'WEBGL / GLSL', 'CLOUDFLARE'],
        links: [
          {
            label: 'GitHub',
            href: 'https://github.com/romadou/portfolio',
            kind: 'github',
          },
          {
            label: 'Sitio en vivo',
            href: 'https://rociomadou.com.ar',
            kind: 'demo',
          },
        ],
      },
    ],
  },
}
