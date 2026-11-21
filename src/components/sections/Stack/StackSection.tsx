import { STACK_CATEGORIES, STACK_COPY, STACK_INTRO } from '../../../content/stack'
import { useReveal } from '../../../hooks/useReveal'
import { cn } from '../../../lib/cn'
import { revealClasses } from '../../../lib/motion'
import { Section } from '../../ui/Section'
import { SectionHeading } from '../../ui/SectionHeading'
import { StackCategory } from './StackCategory'

export function StackSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <Section id="stack" labelledBy="stack-title">
      <SectionHeading
        eyebrow={STACK_INTRO.eyebrow}
        title={STACK_INTRO.title}
        intro={STACK_INTRO.intro}
        titleId="stack-title"
      />

      <div
        ref={ref}
        className={cn(
          revealClasses(isVisible),
          'grid grid-cols-[0.72fr_1.28fr] gap-[15px] max-md:grid-cols-1',
        )}
      >
        <div className="rounded-xl border border-line bg-[rgba(18,34,47,0.72)] p-6">
          <span className="block font-mono text-[9px] leading-[1.6] tracking-[0.14em] uppercase text-quiet">
            {STACK_COPY.micro}
          </span>
          <h3 className="mt-0 mb-[10px] text-[17px] [font-weight:610] tracking-[-0.025em] text-[#e0eaf0]">
            {STACK_COPY.title}
          </h3>
          <p className="m-0 text-[12px] leading-[1.85] text-muted">{STACK_COPY.text}</p>
        </div>

        <div className="grid grid-cols-2 gap-[10px] max-sm:grid-cols-1">
          {STACK_CATEGORIES.map((category) => (
            <StackCategory key={category.index} category={category} />
          ))}
        </div>
      </div>
    </Section>
  )
}
