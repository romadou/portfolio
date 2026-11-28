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

        const isAtBottom =
          window.scrollY > 0 &&
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24

        if (isAtBottom && sections.length > 0) {
          setActiveHref(sections.at(-1)?.href ?? null)
          return
        }

        const triggerOffset = Math.max(120, window.innerHeight * 0.35)
        const currentSection = sections
          .filter(({ element }) => element.getBoundingClientRect().top <= triggerOffset)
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
