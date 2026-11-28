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
