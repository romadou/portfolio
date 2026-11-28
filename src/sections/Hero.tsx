import {
  heroButtonText,
  heroStatus,
  heroTitleId,
  heroTitleLines,
  terminalFinalText,
  terminalLines,
} from '@/data/hero'
import Button from '@/components/ui/Button'
import { ArrowForwardIcon } from '@/components/ui/Icons'
import Section from '@/components/layout/Section'
import StatusBadge from '@/components/features/StatusBadge'
import TerminalBox from '@/components/features/TerminalBox'

export default function Hero() {
  return (
    <Section
      className="flex min-h-[716px] flex-col items-center justify-center text-center"
      labelledBy={heroTitleId}
    >
      <StatusBadge text={heroStatus} />
      <h1
        className="mb-6 mt-0 flex max-w-4xl flex-col font-heading text-5xl leading-[1.1] font-bold tracking-[-0.02em] text-foreground"
        id={heroTitleId}
      >
        {heroTitleLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>
      <TerminalBox lines={terminalLines} finalText={terminalFinalText} />
      <div className="mt-8 flex flex-col items-center gap-4 md:flex-row">
        <Button variant="solid" href="#about">
          {heroButtonText} <ArrowForwardIcon />
        </Button>
      </div>
    </Section>
  )
}
