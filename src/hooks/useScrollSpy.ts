import { useEffect, useRef, useState } from 'react'
import { SECTION_ROUTES } from '@/config/routes'
import type { NavLink } from '@/types'

interface UseScrollSpyOptions {
  enabled?: boolean
  onActiveChange?: (activeHref: string | null) => void
}

export default function useScrollSpy(
  links: readonly NavLink[],
  options: UseScrollSpyOptions = {},
): string | null {
  const { enabled = true, onActiveChange } = options
  const [activeHref, setActiveHref] = useState<string | null>(null)
  const onActiveChangeRef = useRef(onActiveChange)

  useEffect(() => {
    onActiveChangeRef.current = onActiveChange
  }, [onActiveChange])

  useEffect(() => {
    if (!enabled) return

    let frameId = 0

    const updateActiveLink = (notifyUrlSync: boolean) => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(() => {
        const sections = links
          .filter(
            (link) =>
              !link.disabled &&
              Object.prototype.hasOwnProperty.call(SECTION_ROUTES, link.href),
          )
          .map((link) => ({
            href: link.href,
            element: document.getElementById(SECTION_ROUTES[link.href]),
          }))
          .filter(
            (section): section is { href: string; element: HTMLElement } =>
              section.element !== null,
          )

        const isAtBottom =
          window.scrollY > 0 &&
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24

        let nextHref: string | null

        if (isAtBottom && sections.length > 0) {
          nextHref = sections.at(-1)?.href ?? null
        } else {
          const triggerOffset = Math.max(120, window.innerHeight * 0.35)
          const currentSection = sections
            .filter(({ element }) => element.getBoundingClientRect().top <= triggerOffset)
            .at(-1)
          nextHref = currentSection?.href ?? null
        }

        setActiveHref(nextHref)

        if (notifyUrlSync) {
          onActiveChangeRef.current?.(nextHref)
        }
      })
    }

    const handleScroll = () => updateActiveLink(true)
    const handleResize = () => updateActiveLink(false)

    updateActiveLink(false)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [links, enabled])

  return enabled ? activeHref : null
}
