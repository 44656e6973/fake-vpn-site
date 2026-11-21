import { ABOUT, PRINCIPLES } from '../../../content/about'
import { useReveal } from '../../../hooks/useReveal'
import { cn } from '../../../lib/cn'
import { revealClasses } from '../../../lib/motion'
import { Eyebrow } from '../../ui/Eyebrow'
import { Section } from '../../ui/Section'
import { LabSeal } from './LabSeal'

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid grid-cols-[0.78fr_1.22fr] items-center gap-[clamp(32px,6vw,76px)] max-md:grid-cols-[0.75fr_1.25fr] max-md:gap-[25px] max-sm:grid-cols-1">
        <LabSeal />

        <div
          ref={ref}
          className={cn(revealClasses(isVisible), 'min-w-0')}
        >
          <Eyebrow>{ABOUT.eyebrow}</Eyebrow>
          <h2
            id="about-title"
            className="mt-3 mb-0 text-[clamp(30px,4vw,46px)] [font-weight:610] leading-[1.12] tracking-[-0.052em] text-ice"
          >
            {ABOUT.title}
            <br />
            {ABOUT.titleAccent}
          </h2>

          {ABOUT.paragraphs.map((paragraph) => (
            <p
              className="mt-[15px] text-[13px] leading-[1.95] text-muted"
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-6 grid grid-cols-3 gap-[9px] max-md:grid-cols-1 max-sm:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <div
                className="border-t border-[rgba(127,162,187,0.32)] bg-[rgba(100,137,163,0.055)] px-[13px] py-3 max-sm:px-2 max-sm:py-[10px]"
                key={principle.title}
              >
                <strong className="block font-mono text-[9px] tracking-[0.09em] text-[#c5d5df] max-sm:text-[8px]">
                  {principle.title}
                </strong>
                <span className="mt-[5px] block text-[9px] text-quiet max-sm:text-[8px]">
                  {principle.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
