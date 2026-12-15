export interface NavLink {
  label: string
  href: string
  disabled?: boolean
}

export interface SocialLink {
  label: string
  href: string
}

export interface ResumeOption {
  lang: 'EN' | 'ES'
  label: string
  href: string
}

export type Language = 'en' | 'es'

export type Localized<T> = Record<Language, T>

export interface SiteMetadata {
  title: string
  description: string
}

export interface ContactChannel {
  label: string
  handle: string
  description: string
  href: string
  icon: 'linkedin' | 'github'
}

export interface ProjectLink {
  label: string
  href: string
  kind: 'github' | 'demo'
}

export interface Project {
  id: string
  name: string
  tagline: string
  category: string
  logo?: string
  logoAlt?: string
  status?: string
  description: string
  interfacesLabel?: string
  interfaces: readonly string[]
  techStack: readonly string[]
  links?: readonly ProjectLink[]
}
