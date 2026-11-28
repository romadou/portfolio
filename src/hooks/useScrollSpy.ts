import { useEffect, useState } from 'react'
import type { NavLink } from '@/types'

export default function useScrollSpy(links: readonly NavLink[]): string | null {
  const [activeHref, setActiveHref] = useState<string | null>(null)

  useEffect(() => {
    let frameId = 0

    const updateActiveLink = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(() => {
        const sections = links
          .filter((link) => !link.disabled && link.href.startsWith('#') && link.href.length > 1)
          .map((link) => ({
            href: link.href,
            element: document.getElementById(link.href.slice(1)),
          }))
          .filter(
            (section): section is { href: string; element: HTMLElement } =>
              section.element !== null,
          )

        const currentSection = sections
          .filter(({ element }) => element.getBoundingClientRect().top <= 120)
          .at(-1)

        setActiveHref(currentSection?.href ?? null)
      })
    }

    updateActiveLink()
    window.addEventListener('scroll', updateActiveLink, { passive: true })
    window.addEventListener('resize', updateActiveLink)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateActiveLink)
      window.removeEventListener('resize', updateActiveLink)
    }
  }, [links])

  return activeHref
}
