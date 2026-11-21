import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type EyebrowProps = {
  children: ReactNode
  className?: string
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-[11px] font-mono text-[10px] font-semibold uppercase tracking-[0.19em] text-steel-2 before:h-px before:w-6 before:bg-current before:opacity-85 before:content-[""]',
        className,
      )}
    >
      {children}
    </span>
  )
}
