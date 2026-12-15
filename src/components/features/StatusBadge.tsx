interface StatusBadgeProps {
  text: string
}

export default function StatusBadge({ text }: StatusBadgeProps) {
  return (
    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-outline-variant/55 bg-surface/70 px-3.5 py-1.5 font-mono text-xs leading-none font-medium tracking-wide text-foreground/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
      <span
        className="size-2 animate-pulse rounded-full bg-rose motion-reduce:animate-none"
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  )
}
