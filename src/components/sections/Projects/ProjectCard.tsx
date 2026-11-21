import type { Project } from '../../../content/projects'
import { useReveal } from '../../../hooks/useReveal'
import { cn } from '../../../lib/cn'
import { revealClasses } from '../../../lib/motion'
import { StatusBadge } from '../../ui/StatusBadge'
import { TagList } from '../../ui/TagList'
import { AetherWaveVisual } from './AetherWaveVisual'
import { IdeaBoardVisual } from './IdeaBoardVisual'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <article
      ref={ref}
      className={cn(
        revealClasses(isVisible),
        'flex min-h-[335px] flex-col overflow-hidden rounded-[13px] border border-line bg-[linear-gradient(145deg,rgba(24,42,56,0.9),rgba(15,28,39,0.95))] transition-[transform,border-color] duration-[220ms] hover:-translate-y-[3px] hover:border-[rgba(127,162,187,0.36)]',
      )}
    >
      <div
        className="relative h-[132px] overflow-hidden border-b border-line bg-[linear-gradient(135deg,rgba(64,100,127,0.18),rgba(12,25,36,0.12))] before:absolute before:inset-0 before:opacity-[0.42] before:[background-image:linear-gradient(rgba(139,173,195,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(139,173,195,0.08)_1px,transparent_1px)] before:[background-size:22px_22px] before:content-['']"
        aria-hidden="true"
      >
        {project.visual === 'idea-board' ? <IdeaBoardVisual /> : <AetherWaveVisual />}
      </div>

      <div className="flex flex-1 flex-col px-[22px] pt-5 pb-[22px]">
        <div className="mb-[15px] flex items-center justify-between gap-[14px]">
          <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#7893a6]">
            {project.code}
          </span>
          <StatusBadge>{project.status}</StatusBadge>
        </div>

        <div className="flex items-baseline justify-between gap-[14px]">
          <h3 className="mt-0 mb-2 text-[19px] [font-weight:610] tracking-[-0.025em] text-[#e0eaf0]">
            {project.title}
          </h3>
          <span className="font-mono text-[9px] text-[#637d90]">{project.id}</span>
        </div>

        <p className="relative z-[1] m-0 max-w-[520px] text-[12px] leading-[1.85] text-muted">
          {project.description}
        </p>

        <TagList items={project.tags} className="mt-auto pt-5" />
      </div>
    </article>
  )
}
