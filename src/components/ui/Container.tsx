import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ContainerProps = {
  children: ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-[min(1190px,calc(100%_-_52px))] max-md:w-[min(1190px,calc(100%_-_38px))] max-sm:w-[calc(100%_-_32px)]',
        className,
      )}
    >
      {children}
    </div>
  )
}
