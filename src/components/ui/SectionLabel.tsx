interface SectionLabelProps {
  children: string
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="mb-3 font-mono text-xs leading-none font-semibold tracking-[0.14em] text-rose/90 uppercase">
      {children}
    </p>
  )
}
