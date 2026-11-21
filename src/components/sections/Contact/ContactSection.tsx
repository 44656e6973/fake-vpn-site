import { CONTACT } from '../../../content/contact'
import { useReveal } from '../../../hooks/useReveal'
import { cn } from '../../../lib/cn'
import { revealClasses } from '../../../lib/motion'
import { Eyebrow } from '../../ui/Eyebrow'
import { Section } from '../../ui/Section'

export function ContactSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <Section id="contact" labelledBy="contact-title">
      <div
        ref={ref}
        className={cn(
          revealClasses(isVisible),
          'relative grid grid-cols-[1fr_auto] items-center gap-7 overflow-hidden rounded-[14px] border border-[rgba(127,162,187,0.3)] bg-[radial-gradient(ellipse_at_90%_10%,rgba(100,137,163,0.2),transparent_43%),linear-gradient(120deg,rgba(24,45,61,0.92),rgba(16,30,42,0.92))] p-[clamp(27px,5vw,46px)] after:pointer-events-none after:absolute after:right-[19%] after:-bottom-[39px] after:font-mono after:text-[105px] after:font-bold after:leading-none after:tracking-[-0.1em] after:text-[rgba(157,188,208,0.035)] after:content-["SD_/_LAB"] max-sm:grid-cols-1 max-sm:gap-[18px]',
        )}
      >
        <div>
          <Eyebrow>{CONTACT.eyebrow}</Eyebrow>
          <h2
            id="contact-title"
            className="relative z-[1] mt-3 text-[clamp(30px,4vw,46px)] [font-weight:610] leading-[1.12] tracking-[-0.052em] text-ice"
          >
            {CONTACT.title}
            <br />
            {CONTACT.titleAccent}
          </h2>
          <p className="relative z-[1] mt-3 max-w-[580px] text-[12px] leading-[1.85] text-muted">
            {CONTACT.text}
          </p>
          <div className="relative z-[1] mt-[13px] font-mono text-[8px] tracking-[0.1em] text-quiet">
            {CONTACT.caption}
          </div>
        </div>

        <div className="relative z-[1] flex items-center gap-[9px] whitespace-nowrap rounded-[7px] border border-[rgba(127,162,187,0.24)] bg-[rgba(8,19,27,0.25)] px-[14px] py-3 font-mono text-[9px] uppercase tracking-[0.09em] text-[#a5bfce] before:size-1.5 before:rounded-full before:bg-amber before:shadow-[0_0_8px_rgba(189,155,107,0.35)] before:content-[''] max-sm:justify-self-start">
          {CONTACT.state}
        </div>
      </div>
    </Section>
  )
}
