interface StatusBadgeProps {
  text: string
}

export default function StatusBadge({ text }: StatusBadgeProps) {
  return (
    <div className="mb-8 inline-flex items-center gap-2 rounded-xl border border-rose/30 bg-surface-variant/30 px-3 py-1 font-mono text-sm leading-[1.4] font-medium text-rose backdrop-blur-sm">
      <span className="size-2 animate-pulse rounded-full bg-rose" />
      <span>{text}</span>
    </div>
  )
}
