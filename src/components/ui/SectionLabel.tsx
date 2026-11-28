interface SectionLabelProps {
  children: string
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="mb-4 font-heading text-xs leading-none font-bold tracking-[0.1em] text-rose">
      {children}
    </p>
  )
}
