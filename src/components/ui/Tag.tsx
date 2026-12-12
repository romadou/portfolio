interface TagProps {
  children: string
}

export default function Tag({ children }: TagProps) {
  return (
    <li className="rounded-full border border-rose/25 bg-surface/80 px-3.5 py-1.5 font-mono text-xs leading-none font-medium tracking-[0.08em] text-rose shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors duration-200 hover:border-rose/50 hover:bg-rose/10">
      {children}
    </li>
  )
}
