import { useEffect, useRef, useState } from 'react'
import { CloseIcon, MenuIcon } from '@/components/ui/Icons'
import type { NavLink } from '@/types'
import { resumeOptions, siteLabels } from '@/config/site'
import Button from '@/components/ui/Button'
import LanguageSwitcher from '@/components/features/LanguageSwitcher'
import MobileMenu from '@/components/layout/MobileMenu'
import { useLanguage } from '@/hooks/useLanguage'
import useScrollSpy from '@/hooks/useScrollSpy'

interface NavbarProps {
  links: readonly NavLink[]
  brand: string
  resumeText: string
}

export default function Navbar({ links, brand, resumeText }: NavbarProps) {
  const { language } = useLanguage()
  const { closeMenuLabel, navigationLabel, openMenuLabel, resumeMenuLabel } = siteLabels[language]
  const [menuOpen, setMenuOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const resumeRef = useRef<HTMLDivElement>(null)
  const activeHref = useScrollSpy(links)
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
    <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between border-b border-outline-variant/20 bg-background/80 px-4 py-4 backdrop-blur-md md:px-16">
      <a
        className="whitespace-nowrap font-heading text-2xl leading-[1.2] font-semibold tracking-tighter text-rose no-underline md:text-[32px]"
        href="#top"
        onClick={closeMenu}
      >
        {brand}
      </a>
      <MobileMenu
        links={links}
        isOpen={menuOpen}
        activeHref={activeHref}
        onNavigate={closeMenu}
        ariaLabel={navigationLabel}
      />
      <div className="flex items-center gap-3 max-md:ml-auto">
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
              className="hairline absolute right-0 top-[calc(100%)] min-w-[148px] rounded-sm bg-surface-lowest/95 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md"
            >
              {resumeOptions[language].map((option) => (
                <a
                  key={option.lang}
                  role="menuitem"
                  href={option.href}
                  download
                  onClick={() => setResumeOpen(false)}
                  className="flex items-center justify-between gap-3 rounded-xs px-3 py-2 font-mono text-xs text-muted no-underline transition-colors hover:bg-rose/10 hover:text-rose"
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
        className="-my-2 -mr-2 hidden size-10 cursor-pointer items-center justify-center border-0 bg-transparent text-rose max-md:ml-1 max-md:flex"
        type="button"
        aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>
    </header>
  )
}
