interface TerminalBoxProps {
  lines: readonly string[]
  finalText: string
}

export default function TerminalBox({ lines, finalText }: TerminalBoxProps) {
  const hasTrailingCursor = finalText.endsWith('_')
  const finalLabel = hasTrailingCursor ? finalText.slice(0, -1) : finalText

  return (
    <div className="surface-card mb-8 w-full max-w-2xl overflow-hidden rounded-2xl text-left font-mono text-sm leading-relaxed font-medium text-muted">
      <div className="flex items-center justify-between border-b border-outline-variant/25 bg-surface-lowest/60 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-outline-variant/60" />
          <span className="size-2.5 rounded-full bg-outline-variant/60" />
          <span className="size-2.5 rounded-full bg-rose/50" />
        </div>
        <span className="text-[11px] tracking-wide text-muted/60">~/rm.dev</span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1.5 p-5 sm:p-6">
        {lines.map((line) => (
          <p key={line} className="m-0">
            {line}
          </p>
        ))}
        <strong className="mt-2 block font-medium text-rose">
          {finalLabel}
          {hasTrailingCursor && (
            <span className="animate-blink motion-reduce:animate-none" aria-hidden="true">
              _
            </span>
          )}
        </strong>
      </div>
    </div>
  )
}
