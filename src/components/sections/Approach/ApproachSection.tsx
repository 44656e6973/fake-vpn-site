import { APPROACH_INTRO, WORKFLOW_STEPS } from '../../../content/workflow'
import { useReveal } from '../../../hooks/useReveal'
import { cn } from '../../../lib/cn'
import { revealClasses } from '../../../lib/motion'
import { Section } from '../../ui/Section'
import { SectionHeading } from '../../ui/SectionHeading'
import { WorkflowStep } from './WorkflowStep'

export function ApproachSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <Section id="approach" labelledBy="approach-title">
      <SectionHeading
        eyebrow={APPROACH_INTRO.eyebrow}
        title={APPROACH_INTRO.title}
        titleAccent={APPROACH_INTRO.titleAccent}
        intro={APPROACH_INTRO.intro}
        titleId="approach-title"
      />

      <div
        ref={ref}
        className={cn(
          revealClasses(isVisible),
          'grid grid-cols-4 overflow-hidden rounded-[13px] border border-line bg-[rgba(17,31,43,0.65)] max-md:grid-cols-2 max-sm:grid-cols-1',
        )}
      >
        {WORKFLOW_STEPS.map((step) => (
          <WorkflowStep key={step.stage} step={step} />
        ))}
      </div>
    </Section>
  )
}
