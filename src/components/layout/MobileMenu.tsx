import LanguageSwitcher from '@/components/features/LanguageSwitcher'
import { siteLabels } from '@/config/site'
import { useLanguage } from '@/hooks/useLanguage'
import type { NavLink } from '@/types'
import { cn } from '@/utils/cn'

interface MobileMenuProps {
  links: readonly NavLink[]
  isOpen: boolean
  activeHref: string | null
  onNavigate: () => void
  ariaLabel: string
}

export default function MobileMenu({
  links,
  isOpen,
  activeHref,
  onNavigate,
  ariaLabel,
}: MobileMenuProps) {
  const { language } = useLanguage()
  const { comingSoonLabel, languageSwitcherLabel } = siteLabels[language]

  return (
    <nav
      className={cn(
        'flex items-center gap-8 max-md:absolute max-md:inset-x-0 max-md:top-full max-md:flex-col max-md:items-stretch max-md:gap-0 max-md:border-b max-md:border-line max-md:bg-background/97 max-md:px-4 max-md:pb-4 max-md:pt-2',
        isOpen ? 'max-md:flex' : 'max-md:hidden',
      )}
      aria-label={ariaLabel}
    >
      {links.map((link) => {
        if (link.disabled) {
          return (
            <span
              key={link.label}
              className="cursor-not-allowed border-b border-transparent text-base text-muted/45 select-none max-md:border-0 max-md:py-[13px]"
              aria-disabled="true"
              title={comingSoonLabel}
            >
              {link.label}
            </span>
          )
        }

        return (
          <a
            key={link.href}
            className={cn(
              'border-b text-base no-underline transition-colors duration-300 hover:text-rose max-md:border-0 max-md:py-[13px]',
              activeHref === link.href
                ? 'border-rose font-bold text-rose opacity-80'
                : 'border-transparent text-muted',
            )}
            href={link.href}
            onClick={onNavigate}
          >
            {link.label}
          </a>
        )
      })}
      <div className="mt-1 hidden items-center justify-between border-t border-outline-variant/20 pt-3 max-md:flex">
        <span className="font-mono text-xs text-muted">{languageSwitcherLabel}</span>
        <LanguageSwitcher onSelect={onNavigate} />
      </div>
    </nav>
  )
}
