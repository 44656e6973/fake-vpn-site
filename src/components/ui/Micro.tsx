import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type MicroProps = {
  children: ReactNode
  className?: string
}

export function Micro({ children, className }: MicroProps) {
  return (
    <span
      className={cn(
        'font-mono text-[9px] leading-[1.6] tracking-[0.14em] uppercase text-quiet',
        className,
      )}
    >
      {children}
    </span>
  )
}
