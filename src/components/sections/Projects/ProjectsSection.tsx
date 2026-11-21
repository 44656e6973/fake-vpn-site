import { PROJECTS, PROJECTS_INTRO } from '../../../content/projects'
import { Section } from '../../ui/Section'
import { SectionHeading } from '../../ui/SectionHeading'
import { ProjectCard } from './ProjectCard'

export function ProjectsSection() {
  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeading
        eyebrow={PROJECTS_INTRO.eyebrow}
        title={PROJECTS_INTRO.title}
        intro={PROJECTS_INTRO.intro}
        titleId="projects-title"
      />

      <div className="grid grid-cols-2 gap-[15px] max-sm:grid-cols-1">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
