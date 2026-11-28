import type { SocialLink } from '@/types'

interface FooterProps {
  links: readonly SocialLink[]
  brand: string
  iconSrc: string
  text: string
}

export default function Footer({ links, brand, iconSrc, text }: FooterProps) {
  return (
    <footer className="relative z-10 mt-auto flex w-full flex-col items-center justify-between gap-4 border-t border-outline-variant/20 bg-surface-lowest px-4 py-5 md:flex-row md:px-16">
      <a className="flex shrink-0 rounded-xl no-underline" href="#top" aria-label={brand}>
        <img className="h-7 w-auto object-contain" src={iconSrc} alt="" decoding="async" />
      </a>
      <p className="m-0 text-center font-mono text-sm leading-[1.4] font-medium text-muted md:text-left">{text}</p>
      <div className="flex gap-6">
        {links.map((link) => {
          const isExternal = link.href.startsWith('http')
          return (
            <a
              className="font-mono text-sm leading-[1.4] font-medium text-muted no-underline transition-colors hover:text-rose"
              key={link.label}
              href={link.href}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link.label}
            </a>
          )
        })}
      </div>
    </footer>
  )
}
