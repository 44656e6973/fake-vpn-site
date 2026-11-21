import type { Service } from '../../../content/services'
import { useReveal } from '../../../hooks/useReveal'
import { cn } from '../../../lib/cn'
import { revealClasses } from '../../../lib/motion'
import { ServiceIcon } from '../../ui/ServiceIcon'
import { TagList } from '../../ui/TagList'

type ServiceCardProps = {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <article
      ref={ref}
      className={cn(
        revealClasses(isVisible),
        'relative min-h-[236px] overflow-hidden rounded-[13px] border border-line bg-[linear-gradient(145deg,rgba(24,42,56,0.82),rgba(17,31,43,0.9))] px-[26px] pt-[25px] pb-6 transition-[transform,border-color,background] duration-[220ms] after:pointer-events-none after:absolute after:-right-[60px] after:-bottom-[95px] after:size-[190px] after:rounded-full after:border after:border-[rgba(127,162,187,0.08)] after:shadow-[0_0_0_22px_rgba(127,162,187,0.018),0_0_0_45px_rgba(127,162,187,0.012)] after:content-[""] hover:-translate-y-[3px] hover:border-[rgba(127,162,187,0.36)] hover:bg-[linear-gradient(145deg,rgba(29,52,69,0.95),rgba(18,34,47,0.96))] max-sm:min-h-0 max-sm:p-[22px]',
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-[14px]">
        <span className="grid size-[42px] place-items-center rounded-[10px] border border-[rgba(127,162,187,0.23)] bg-[rgba(100,137,163,0.1)] text-steel-bright">
          <ServiceIcon name={service.icon} />
        </span>
        <span className="font-mono text-[9px] tracking-[0.14em] text-[#7591a5]">
          {service.serial}
        </span>
      </div>

      <h3 className="mt-0 mb-[9px] text-[17px] [font-weight:610] tracking-[-0.025em] text-[#e0eaf0]">
        {service.title}
      </h3>
      <p className="relative z-[1] m-0 max-w-[520px] text-[12px] leading-[1.85] text-muted">
        {service.description}
      </p>

      <TagList items={service.tags} className="mt-[19px]" />
    </article>
  )
}
