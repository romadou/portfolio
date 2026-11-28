interface TagProps {
  children: string
}

export default function Tag({ children }: TagProps) {
  return (
    <li className="hairline rounded-xl bg-surface-raised px-3 py-1 font-heading text-xs leading-none font-bold tracking-[0.1em] text-rose">
      {children}
    </li>
  )
}
