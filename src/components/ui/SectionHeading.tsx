import { useReveal } from '../../hooks/useReveal'
import { cn } from '../../lib/cn'
import { revealClasses } from '../../lib/motion'
import { Eyebrow } from './Eyebrow'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  titleAccent?: string
  intro: string
  titleId: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  intro,
  titleId,
  className,
}: SectionHeadingProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={cn(
        revealClasses(isVisible),
        'mb-[34px] flex items-end justify-between gap-[30px] max-md:mb-[26px] max-md:flex-col max-md:items-start max-md:gap-[13px]',
        className,
      )}
    >
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id={titleId}
          className="mt-3 mb-0 text-[clamp(30px,4vw,46px)] [font-weight:610] leading-[1.12] tracking-[-0.052em] text-ice"
        >
          {title}
          {titleAccent ? (
            <>
              <br />
              {titleAccent}
            </>
          ) : null}
        </h2>
      </div>
      <p className="m-0 max-w-[465px] text-[13px] leading-[1.9] text-muted">{intro}</p>
    </div>
  )
}
