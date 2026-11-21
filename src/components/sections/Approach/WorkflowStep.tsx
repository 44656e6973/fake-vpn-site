import type { WorkflowStep as WorkflowStepData } from '../../../content/workflow'

type WorkflowStepProps = {
  step: WorkflowStepData
}

export function WorkflowStep({ step }: WorkflowStepProps) {
  return (
    <article className="relative min-h-[184px] border-r border-line px-[21px] py-[23px] after:absolute after:top-[35px] after:right-0 after:h-px after:w-[25px] after:bg-steel after:opacity-70 after:content-[''] last:border-r-0 last:after:hidden max-lg:px-4 max-md:min-h-[162px] max-md:border-b max-md:border-line max-md:[&:nth-child(2)]:border-r-0 max-md:[&:nth-child(n+3)]:border-b-0 max-md:after:hidden max-sm:min-h-0 max-sm:border-r-0 max-sm:border-b! max-sm:px-5 max-sm:py-[18px] max-sm:last:border-b-0!">
      <span className="mb-[26px] flex items-center gap-[9px] font-mono text-[9px] tracking-[0.12em] text-steel-2 after:size-[5px] after:rounded-full after:border after:border-steel-2 after:content-[''] max-sm:mb-[13px]">
        {step.stage}
      </span>
      <h3 className="mt-0 mb-[9px] text-[17px] [font-weight:610] tracking-[-0.025em] text-[#e0eaf0]">
        {step.title}
      </h3>
      <p className="m-0 text-[11px] leading-[1.8] text-muted">{step.description}</p>
    </article>
  )
}
