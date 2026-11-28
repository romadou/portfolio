import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface SectionProps {
  children: ReactNode
  id?: string
  className?: string
  labelledBy?: string
}

export default function Section({ children, id, className, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('relative z-10 mx-auto w-full max-w-[1200px] px-4 md:px-16', className)}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  )
}
