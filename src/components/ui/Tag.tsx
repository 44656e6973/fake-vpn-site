import { cn } from '../../lib/cn'

type TagProps = {
  children: string
  className?: string
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'rounded-[5px] border border-[rgba(139,173,195,0.16)] bg-[rgba(8,19,27,0.2)] px-2 py-[5px] font-mono text-[8px] tracking-[0.075em] text-[#9fb4c2]',
        className,
      )}
    >
      {children}
    </span>
  )
}
