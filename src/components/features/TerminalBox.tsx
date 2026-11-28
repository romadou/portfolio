interface TerminalBoxProps {
  lines: readonly string[]
  finalText: string
}

export default function TerminalBox({ lines, finalText }: TerminalBoxProps) {
  const hasTrailingCursor = finalText.endsWith('_')
  const finalLabel = hasTrailingCursor ? finalText.slice(0, -1) : finalText

  return (
    <div className="hairline mb-12 w-full max-w-2xl rounded-sm bg-background/50 p-6 text-left font-mono text-sm leading-[1.4] font-medium text-muted backdrop-blur-md">
      {lines.map((line) => (
        <p key={line}>{line}</p>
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
  )
}
