interface TerminalBoxProps {
  lines: readonly string[]
  finalText: string
}

export default function TerminalBox({ lines, finalText }: TerminalBoxProps) {
  return (
    <div className="hairline mb-12 w-full max-w-2xl rounded-sm bg-background/50 p-6 text-center font-mono text-sm leading-[1.4] font-medium text-muted backdrop-blur-md">
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <strong className="mt-2 block font-medium text-rose">{finalText}</strong>
    </div>
  )
}
