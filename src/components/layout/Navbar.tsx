import { useState } from 'react'
import { CloseIcon, MenuIcon } from '@/components/ui/Icons'
import type { NavLink } from '@/types'
import { closeMenuLabel, navigationLabel, openMenuLabel } from '@/config/site'
import Button from '@/components/ui/Button'
import MobileMenu from '@/components/layout/MobileMenu'
import useScrollSpy from '@/hooks/useScrollSpy'

interface NavbarProps {
  links: readonly NavLink[]
  brand: string
  resumeText: string
}

export default function Navbar({ links, brand, resumeText }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeHref = useScrollSpy(links)
  const closeMenu = () => setMenuOpen(false)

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
      <div className="relative max-md:ml-auto">
        <Button variant="outline" disabled>
          {resumeText}
        </Button>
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
