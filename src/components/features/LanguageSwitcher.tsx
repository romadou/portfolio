import { useEffect, useRef, useState } from 'react'
import { ChevronDownIcon } from '@/components/ui/Icons'
import { siteLabels } from '@/config/site'
import { useLanguage } from '@/hooks/useLanguage'
import type { Language } from '@/types'
import { cn } from '@/utils/cn'

interface LanguageOption {
  code: Language
  shortLabel: string
  label: string
}

const languageOptions: readonly LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', label: 'English' },
  { code: 'es', shortLabel: 'ES', label: 'Español' },
]

interface LanguageSwitcherProps {
  className?: string
  onSelect?: () => void
}

export default function LanguageSwitcher({ className, onSelect }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage()
  const { languageSwitcherLabel } = siteLabels[language]
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const activeOption = languageOptions.find((option) => option.code === language) ?? languageOptions[0]

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleSelect = (next: Language) => {
    setLanguage(next)
    setOpen(false)
    onSelect?.()
  }

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${languageSwitcherLabel}: ${activeOption.label}`}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'inline-flex cursor-pointer items-center gap-1 rounded-lg border-0 bg-transparent px-2.5 py-1.5 font-mono text-xs font-medium tracking-wide transition-colors duration-200 hover:bg-rose/10 hover:text-rose',
          open ? 'bg-rose/10 text-rose' : 'text-muted',
        )}
      >
        <span>{activeOption.shortLabel}</span>
        <ChevronDownIcon className={cn('transition-transform duration-200', open && 'rotate-180')} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={languageSwitcherLabel}
          className="surface-card absolute right-0 top-[calc(100%+8px)] min-w-[152px] rounded-xl bg-surface-lowest/95 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
        >
          {languageOptions.map((option) => {
            const isActive = language === option.code
            return (
              <button
                key={option.code}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                onClick={() => handleSelect(option.code)}
                className={cn(
                  'flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border-0 px-3 py-2 text-left font-mono text-xs transition-colors',
                  isActive
                    ? 'bg-rose/15 font-semibold text-rose'
                    : 'bg-transparent text-muted hover:bg-rose/10 hover:text-rose',
                )}
              >
                <span>{option.label}</span>
                <span className="text-[10px] font-semibold text-rose">{option.shortLabel}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
