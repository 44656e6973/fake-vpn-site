import { useReveal } from '../../hooks/useReveal'
import { cn } from '../../lib/cn'
import { revealClasses } from '../../lib/motion'

type FieldNoteProps = {
  label: string
  text: string
  className?: string
}

export function FieldNote({ label, text, className }: FieldNoteProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={cn(
        revealClasses(isVisible),
        'mt-[15px] flex items-start gap-[13px] rounded-[9px] border border-[rgba(189,155,107,0.18)] bg-[rgba(189,155,107,0.045)] px-[17px] py-[14px] text-[11px] leading-[1.75] text-[#b8ac98]',
        className,
      )}
    >
      <strong className="shrink-0 font-mono text-[9px] tracking-[0.12em] text-amber">
        {label}
      </strong>
      <span>{text}</span>
    </div>
  )
}
