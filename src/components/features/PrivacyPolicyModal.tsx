import { useEffect, useId } from 'react'
import { CloseIcon } from '@/components/ui/Icons'
import SectionLabel from '@/components/ui/SectionLabel'
import { privacyPolicyContent } from '@/data/privacy'
import { useLanguage } from '@/hooks/useLanguage'

interface PrivacyPolicyModalProps {
  open: boolean
  onClose: () => void
}

export default function PrivacyPolicyModal({ open, onClose }: PrivacyPolicyModalProps) {
  const titleId = useId()
  const { language } = useLanguage()
  const { title, label, lastUpdated, closeLabel, sections } = privacyPolicyContent[language]

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className="hairline relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-sm border border-outline-variant/30 bg-surface-lowest shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/20 px-6 py-5">
          <div>
            <SectionLabel>{label}</SectionLabel>
            <h2
              id={titleId}
              className="m-0 font-heading text-xl leading-[1.2] font-semibold text-foreground md:text-2xl"
            >
              {title}
            </h2>
            <p className="mb-0 mt-1 font-mono text-xs text-muted">{lastUpdated}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xs border border-outline-variant/30 bg-surface-raised/60 text-muted transition-colors hover:border-rose/50 hover:text-rose"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-5 overflow-y-auto px-6 py-5">
          {sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-1.5">
              <h3 className="m-0 font-mono text-xs font-semibold tracking-wide text-rose uppercase">
                {section.title}
              </h3>
              <p className="m-0 text-sm leading-relaxed text-muted">
                {section.body}
                {section.link && (
                  <>
                    {' '}
                    <a
                      href={section.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground underline decoration-rose/60 underline-offset-2 transition-colors hover:text-rose"
                    >
                      {section.link.label}
                    </a>
                    .
                  </>
                )}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
