import { ROUTES } from '@/config/routes'
import { heroContent, heroTitleId } from '@/data/hero'
import { useLanguage } from '@/hooks/useLanguage'
import type { NavigateHandler } from '@/hooks/useNavigation'
import Button from '@/components/ui/Button'
import { ArrowForwardIcon } from '@/components/ui/Icons'
import Section from '@/components/layout/Section'
import StatusBadge from '@/components/features/StatusBadge'
import TerminalBox from '@/components/features/TerminalBox'

interface HeroProps {
  onNavigate: NavigateHandler
}

export default function Hero({ onNavigate }: HeroProps) {
  const { language } = useLanguage()
  const { status, titleLines, terminalLines, terminalFinalText, buttonText } = heroContent[language]

  return (
    <Section
      className="relative flex min-h-[calc(100svh-6rem)] flex-col items-center justify-center py-12 text-center"
      labelledBy={heroTitleId}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[360px] w-[min(680px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/10 blur-[110px]"
      />
      <StatusBadge text={status} />
      <h1
        className="mb-8 mt-0 flex max-w-4xl flex-col gap-1 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-foreground sm:text-6xl lg:text-7xl"
        id={heroTitleId}
      >
        {titleLines.map((line, index) => (
          <span
            key={line}
            className={
              index === titleLines.length - 1
                ? 'bg-gradient-to-r from-rose-light via-rose to-rose/80 bg-clip-text text-transparent'
                : undefined
            }
          >
            {line}
          </span>
        ))}
      </h1>
      <TerminalBox lines={terminalLines} finalText={terminalFinalText} />
      <div className="mt-8 flex flex-col items-center gap-4 md:flex-row">
        <Button
          variant="solid"
          href={ROUTES.about}
          onClick={(event) => onNavigate(ROUTES.about, event)}
        >
          {buttonText} <ArrowForwardIcon />
        </Button>
      </div>
    </Section>
  )
}
