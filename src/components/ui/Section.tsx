import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Container } from './Container'

type SectionProps = {
  id: string
  labelledBy: string
  children: ReactNode
  className?: string
}

export function Section({ id, labelledBy, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('border-b border-line py-[clamp(72px,8vw,105px)]', className)}
    >
      <Container>{children}</Container>
    </section>
  )
}
