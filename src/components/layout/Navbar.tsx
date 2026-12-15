import { useEffect, useRef, useState } from 'react'
import { CloseIcon, MenuIcon } from '@/components/ui/Icons'
import type { NavLink } from '@/types'
import { ROUTES } from '@/config/routes'
import { resumeOptions, siteLabels } from '@/config/site'
import Button from '@/components/ui/Button'
import LanguageSwitcher from '@/components/features/LanguageSwitcher'
import MobileMenu from '@/components/layout/MobileMenu'
import { useLanguage } from '@/hooks/useLanguage'
import type { NavigateHandler } from '@/hooks/useNavigation'
import useScrollSpy from '@/hooks/useScrollSpy'

interface NavbarProps {
  links: readonly NavLink[]
  brand: string
  resumeText: string
  onNavigate: NavigateHandler
  onActiveHrefChange?: (activeHref: string | null) => void
  scrollSpyEnabled?: boolean
  activeHref?: string | null
}

export default function Navbar({
  links,
  brand,
  resumeText,
  onNavigate,
  onActiveHrefChange,
  scrollSpyEnabled = true,
  activeHref: activeHrefOverride,
}: NavbarProps) {
  const { language } = useLanguage()
  const { closeMenuLabel, navigationLabel, openMenuLabel, resumeMenuLabel } = siteLabels[language]
  const [menuOpen, setMenuOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const resumeRef = useRef<HTMLDivElement>(null)
  const scrollSpyHref = useScrollSpy(links, {
    enabled: scrollSpyEnabled,
    onActiveChange: onActiveHrefChange,
  })
  const activeHref = activeHrefOverride !== undefined ? activeHrefOverride : scrollSpyHref
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!resumeOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (resumeRef.current && !resumeRef.current.contains(event.target as Node)) {
        setResumeOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResumeOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [resumeOpen])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 md:px-8 md:pt-4">
      <div className="surface-card pointer-events-auto relative mx-auto flex w-full max-w-5xl items-center justify-between rounded-xl px-4 py-2.5 md:px-6 md:py-2.5">
        <a
          className="whitespace-nowrap font-heading text-2xl leading-[1.2] font-semibold tracking-tighter text-rose no-underline md:text-[32px]"
          href={ROUTES.home}
          onClick={(event) => {
            closeMenu()
            onNavigate(ROUTES.home, event)
          }}
        >
          {brand}
        </a>
        <MobileMenu
          links={links}
          isOpen={menuOpen}
          activeHref={activeHref}
          onNavigate={onNavigate}
          onCloseMenu={closeMenu}
          ariaLabel={navigationLabel}
        />
        <div className="flex items-center gap-2.5 max-md:ml-auto">
          <LanguageSwitcher className="max-md:hidden" />
          <div ref={resumeRef} className="relative">
            <Button
              variant="outline"
              aria-haspopup="menu"
              aria-expanded={resumeOpen}
              aria-label={resumeMenuLabel}
              onClick={() => setResumeOpen((open) => !open)}
            >
              {resumeText}
            </Button>
            {resumeOpen && (
              <div
                role="menu"
                aria-label={resumeMenuLabel}
                className="surface-card absolute right-0 top-[calc(100%+8px)] min-w-[156px] rounded-xl bg-surface-lowest/95 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
              >
                {resumeOptions[language].map((option) => (
                  <a
                    key={option.lang}
                    role="menuitem"
                    href={option.href}
                    download
                    onClick={() => setResumeOpen(false)}
                    className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 font-mono text-xs text-muted no-underline transition-colors hover:bg-rose/10 hover:text-rose"
                  >
                    <span>{option.label}</span>
                    <span className="text-[10px] font-semibold text-rose">{option.lang}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        <button
          className="-mr-1 hidden size-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-rose transition-colors hover:bg-rose/10 max-md:ml-1 max-md:flex"
          type="button"
          aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  )
}
