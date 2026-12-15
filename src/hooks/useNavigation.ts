import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { PAGE_ROUTES, ROUTES, SECTION_ROUTES } from '@/config/routes'

const PROGRAMMATIC_SCROLL_FALLBACK_MS = 750

export function normalizePathname(rawPathname: string): string {
  const withLeadingSlash = rawPathname.startsWith('/') ? rawPathname : `/${rawPathname}`
  if (withLeadingSlash.length > 1) {
    const trimmed = withLeadingSlash.replace(/\/+$/, '')
    return trimmed || '/'
  }
  return withLeadingSlash
}

export function isValidSectionRoute(pathname: string): boolean {
  return Object.prototype.hasOwnProperty.call(SECTION_ROUTES, pathname)
}

export function isValidPageRoute(pathname: string): boolean {
  return PAGE_ROUTES.includes(pathname)
}

export function isValidRoute(pathname: string): boolean {
  return isValidSectionRoute(pathname) || isValidPageRoute(pathname)
}

function resolveRouteFromLocation(): string {
  if (typeof window === 'undefined') return ROUTES.home
  return normalizePathname(window.location.pathname)
}

function isModifiedClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0
}

function getScrollBehavior(instant: boolean): ScrollBehavior {
  if (instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'auto'
  }
  return 'smooth'
}

function scrollToSectionRoute(path: string, behavior: ScrollBehavior): void {
  if (path === ROUTES.home) {
    window.scrollTo({ top: 0, behavior })
    return
  }

  const sectionId = SECTION_ROUTES[path]
  if (!sectionId) return

  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior, block: 'start' })
  }
}

export type NavigateHandler = (href: string, event?: MouseEvent<HTMLAnchorElement>) => void

interface ScrollTrigger {
  path: string
  instant: boolean
  nonce: number
}

export default function useNavigation() {
  const [pathname, setPathname] = useState<string>(resolveRouteFromLocation)
  const [scrollTrigger, setScrollTrigger] = useState<ScrollTrigger | null>(() =>
    pathname !== ROUTES.home && isValidSectionRoute(pathname)
      ? { path: pathname, instant: true, nonce: 0 }
      : null,
  )

  const pathnameRef = useRef(pathname)
  const isProgrammaticScrollRef = useRef(
    pathname !== ROUTES.home && isValidSectionRoute(pathname),
  )
  const scrollLockTimerRef = useRef<number | null>(null)
  const scrollEndCleanupRef = useRef<(() => void) | null>(null)

  const clearProgrammaticScrollLock = useCallback(() => {
    if (scrollLockTimerRef.current !== null) {
      window.clearTimeout(scrollLockTimerRef.current)
      scrollLockTimerRef.current = null
    }
    if (scrollEndCleanupRef.current) {
      scrollEndCleanupRef.current()
      scrollEndCleanupRef.current = null
    }
    isProgrammaticScrollRef.current = false
  }, [])

  const beginProgrammaticScroll = useCallback(() => {
    clearProgrammaticScrollLock()
    isProgrammaticScrollRef.current = true

    const handleScrollEnd = () => {
      clearProgrammaticScrollLock()
    }

    window.addEventListener('scrollend', handleScrollEnd, { once: true })
    scrollEndCleanupRef.current = () => {
      window.removeEventListener('scrollend', handleScrollEnd)
    }
    scrollLockTimerRef.current = window.setTimeout(
      clearProgrammaticScrollLock,
      PROGRAMMATIC_SCROLL_FALLBACK_MS,
    )
  }, [clearProgrammaticScrollLock])

  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  // Normalize trailing slashes on initial load
  useEffect(() => {
    if (window.location.pathname !== pathname) {
      window.history.replaceState(null, '', `${pathname}${window.location.search}`)
    }
    // Run once on mount to normalize initial location
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Perform scrolling after React renders the target route
  useEffect(() => {
    if (!scrollTrigger) return

    if (isValidPageRoute(scrollTrigger.path)) {
      const frameId = requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'auto' })
      })
      return () => cancelAnimationFrame(frameId)
    }

    if (!isValidSectionRoute(scrollTrigger.path)) return

    beginProgrammaticScroll()
    const behavior = getScrollBehavior(scrollTrigger.instant)
    const frameId = requestAnimationFrame(() => {
      scrollToSectionRoute(scrollTrigger.path, behavior)
    })

    return () => {
      cancelAnimationFrame(frameId)
    }
  }, [scrollTrigger, beginProgrammaticScroll])

  // Cleanup any active scroll lock timers/listeners on unmount
  useEffect(() => clearProgrammaticScrollLock, [clearProgrammaticScrollLock])

  // Handle browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = resolveRouteFromLocation()
      pathnameRef.current = nextPath
      setPathname(nextPath)

      if (isValidRoute(nextPath)) {
        setScrollTrigger((prev) => ({
          path: nextPath,
          instant: false,
          nonce: (prev?.nonce ?? 0) + 1,
        }))
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate: NavigateHandler = useCallback((href, event) => {
    if (event) {
      if (isModifiedClick(event)) return
      event.preventDefault()
    }

    const normalized = normalizePathname(href)
    if (normalized !== pathnameRef.current || window.location.hash) {
      window.history.pushState(null, '', `${normalized}${window.location.search}`)
      pathnameRef.current = normalized
      setPathname(normalized)
    }

    if (isValidRoute(normalized)) {
      setScrollTrigger((prev) => ({
        path: normalized,
        instant: false,
        nonce: (prev?.nonce ?? 0) + 1,
      }))
    }
  }, [])

  const syncPathnameFromScroll = useCallback((nextPath: string) => {
    if (isProgrammaticScrollRef.current) return
    if (!isValidSectionRoute(pathnameRef.current)) return

    const normalized = normalizePathname(nextPath)
    if (normalized === pathnameRef.current) return

    window.history.replaceState(null, '', `${normalized}${window.location.search}`)
    pathnameRef.current = normalized
    setPathname(normalized)
  }, [])

  return {
    pathname,
    isNotFound: !isValidRoute(pathname),
    navigate,
    syncPathnameFromScroll,
  }
}
