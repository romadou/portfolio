import { ROUTES } from '@/config/routes'
import { notFoundContent, notFoundTitleId } from '@/data/notFound'
import { useLanguage } from '@/hooks/useLanguage'
import type { NavigateHandler } from '@/hooks/useNavigation'
import Section from '@/components/layout/Section'
import Button from '@/components/ui/Button'
import { ArrowForwardIcon } from '@/components/ui/Icons'

interface NotFoundProps {
  pathname: string
  onNavigate: NavigateHandler
}

export default function NotFound({ pathname, onNavigate }: NotFoundProps) {
  const { language } = useLanguage()
  const { code, status, heading, description, pathLabel, ctaLabel } = notFoundContent[language]

  return (
    <Section
      className="relative flex min-h-[calc(100svh-6rem)] flex-col items-center justify-center py-12 text-center"
      labelledBy={notFoundTitleId}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[360px] w-[min(680px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/10 blur-[110px]"
      />
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose/30 bg-rose/5 px-3.5 py-1.5 font-mono text-xs tracking-wider text-rose">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-rose" />
        <span>{status}</span>
      </div>
      <p
        aria-hidden="true"
        className="mb-2 font-mono text-6xl leading-none font-bold tracking-tighter text-rose/25 sm:text-8xl"
      >
        {code}
      </p>
      <h1
        id={notFoundTitleId}
        className="mb-5 mt-0 max-w-2xl font-heading text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-foreground sm:text-5xl"
      >
        {heading}
      </h1>
      <p className="mb-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
        {description}
      </p>
      <div className="surface-card mb-8 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs text-muted">
        <span className="text-rose">{pathLabel}:</span>
        <code className="break-all text-foreground">{pathname}</code>
      </div>
      <Button
        variant="solid"
        href={ROUTES.home}
        onClick={(event) => onNavigate(ROUTES.home, event)}
      >
        {ctaLabel} <ArrowForwardIcon />
      </Button>
    </Section>
  )
}
