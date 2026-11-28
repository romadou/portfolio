import type { NavLink } from '@/types'

export const navigationLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects', disabled: true },
  { label: 'Contact', href: '#contact' },
] as const satisfies readonly NavLink[]

export const resumeLabel = 'Resume'
