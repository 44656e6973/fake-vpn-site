import { cn } from '../../lib/cn'

type StatusBadgeProps = {
  children: string
  className?: string
}

export function StatusBadge({ children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'rounded-[5px] border border-[rgba(127,162,187,0.22)] bg-[rgba(100,137,163,0.08)] px-2 py-[5px] font-mono text-[8px] uppercase tracking-[0.08em] text-[#a8c2d3]',
        className,
      )}
    >
      {children}
    </span>
  )
}
