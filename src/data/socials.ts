import type { SocialLink } from '@/types'

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rociomadou' },
  { label: 'GitHub', href: 'https://github.com/romadou' },
] as const satisfies readonly SocialLink[]
