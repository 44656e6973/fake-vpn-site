import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary'
  icon?: ReactNode
  className?: string
}

export function Button({
  children,
  href,
  variant = 'secondary',
  icon,
  className,
}: ButtonProps) {
  const classes = cn(
    'inline-flex min-h-[47px] cursor-pointer items-center justify-center gap-[13px] rounded-lg border border-line-strong px-[18px] text-[12px] [font-weight:640] text-body no-underline transition-[transform,background,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[rgba(171,198,216,0.52)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)]',
    variant === 'primary'
      ? 'border-transparent bg-[linear-gradient(135deg,#a7c3d5,#7196b0)] text-[#0b1720] shadow-[0_7px_24px_rgba(73,112,140,0.17)] hover:bg-[linear-gradient(135deg,#bad0de,#86a8bf)]'
      : 'bg-[rgba(25,43,58,0.55)]',
    className,
  )

  const content = (
    <>
      {children}
      {icon}
    </>
  )

  if (href) {
    return (
      <a className={classes} href={href}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} type="button">
      {content}
    </button>
  )
}
