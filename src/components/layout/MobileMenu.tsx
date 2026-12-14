import type { MouseEvent } from 'react'
import LanguageSwitcher from '@/components/features/LanguageSwitcher'
import { siteLabels } from '@/config/site'
import { useLanguage } from '@/hooks/useLanguage'
import type { NavigateHandler } from '@/hooks/useNavigation'
import type { NavLink } from '@/types'
import { cn } from '@/utils/cn'

interface MobileMenuProps {
  links: readonly NavLink[]
  isOpen: boolean
  activeHref: string | null
  onNavigate: NavigateHandler
  onCloseMenu: () => void
  ariaLabel: string
}

export default function MobileMenu({
  links,
  isOpen,
  activeHref,
  onNavigate,
  onCloseMenu,
  ariaLabel,
}: MobileMenuProps) {
  const { language } = useLanguage()
  const { comingSoonLabel, languageSwitcherLabel } = siteLabels[language]

  const handleLinkClick = (href: string, event: MouseEvent<HTMLAnchorElement>) => {
    onCloseMenu()
    onNavigate(href, event)
  }

  return (
    <nav
      className={cn(
        'flex items-center gap-7 max-md:surface-card max-md:absolute max-md:inset-x-0 max-md:top-[calc(100%+8px)] max-md:flex-col max-md:items-stretch max-md:gap-1 max-md:rounded-2xl max-md:bg-surface-lowest/95 max-md:p-4',
        isOpen ? 'max-md:flex' : 'max-md:hidden',
      )}
      aria-label={ariaLabel}
    >
      {links.map((link) => {
        if (link.disabled) {
          return (
            <span
              key={link.label}
              className="cursor-not-allowed py-1 text-sm font-medium text-muted/45 select-none max-md:px-3 max-md:py-2.5"
              aria-disabled="true"
              title={comingSoonLabel}
            >
              {link.label}
            </span>
          )
        }

        const isActive = activeHref === link.href

        return (
          <a
            key={link.href}
            aria-current={isActive ? 'location' : undefined}
            className={cn(
              'relative py-1 text-sm font-medium no-underline transition-colors duration-200 hover:text-rose max-md:rounded-xl max-md:px-3 max-md:py-2.5',
              isActive
                ? 'text-rose max-md:bg-rose/10'
                : 'text-muted',
            )}
            href={link.href}
            onClick={(event) => handleLinkClick(link.href, event)}
          >
            {link.label}
          </a>
        )
      })}
      <div className="mt-1 hidden items-center justify-between border-t border-outline-variant/25 px-1 pt-3 max-md:flex">
        <span className="font-mono text-xs text-muted">{languageSwitcherLabel}</span>
        <LanguageSwitcher onSelect={onCloseMenu} />
      </div>
    </nav>
  )
}
