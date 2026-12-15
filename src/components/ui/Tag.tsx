interface TagProps {
  children: string
}

export default function Tag({ children }: TagProps) {
  return (
    <li className="rounded-full border border-outline-variant/55 bg-surface/80 px-3.5 py-1.5 font-mono text-xs leading-none font-medium tracking-[0.08em] text-foreground/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors duration-200 hover:border-rose/45 hover:bg-rose/10 hover:text-rose">
      {children}
    </li>
  )
}
