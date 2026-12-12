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
