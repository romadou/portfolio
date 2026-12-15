export const ROUTES = {
  home: '/',
  about: '/about',
  projects: '/projects',
  contact: '/contact',
} as const

export const SECTION_ROUTES: Record<string, string> = {
  [ROUTES.home]: 'top',
  [ROUTES.about]: 'about',
  [ROUTES.contact]: 'contact',
}

export const PAGE_ROUTES: readonly string[] = [ROUTES.projects]
