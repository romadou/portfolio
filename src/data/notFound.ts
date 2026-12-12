import type { Localized } from '@/types'

export const notFoundTitleId = 'not-found-title'

export interface NotFoundContent {
  code: string
  status: string
  heading: string
  description: string
  pathLabel: string
  ctaLabel: string
  pageTitle: string
}

export const notFoundContent: Localized<NotFoundContent> = {
  en: {
    code: '404',
    status: 'ERROR 404 // NOT FOUND',
    heading: 'Page not found',
    description:
      'The page you are looking for does not exist or may have been moved. You can head back to the portfolio below.',
    pathLabel: 'Requested path',
    ctaLabel: 'Back to home',
    pageTitle: '404 — Page not found | Rocío Madou',
  },
  es: {
    code: '404',
    status: 'ERROR 404 // NO ENCONTRADO',
    heading: 'Página no encontrada',
    description:
      'La página que buscas no existe o fue movida. Puedes volver al inicio del portfolio a continuación.',
    pathLabel: 'Ruta solicitada',
    ctaLabel: 'Volver al inicio',
    pageTitle: '404 — Página no encontrada | Rocío Madou',
  },
}
