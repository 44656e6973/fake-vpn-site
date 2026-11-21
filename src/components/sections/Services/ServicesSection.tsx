import { SERVICES, SERVICES_INTRO, SERVICES_NOTE } from '../../../content/services'
import { FieldNote } from '../../ui/FieldNote'
import { Section } from '../../ui/Section'
import { SectionHeading } from '../../ui/SectionHeading'
import { ServiceCard } from './ServiceCard'

export function ServicesSection() {
  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeading
        eyebrow={SERVICES_INTRO.eyebrow}
        title={SERVICES_INTRO.title}
        titleAccent={SERVICES_INTRO.titleAccent}
        intro={SERVICES_INTRO.intro}
        titleId="services-title"
      />

      <div className="grid grid-cols-2 gap-[13px] max-sm:grid-cols-1">
        {SERVICES.map((service) => (
          <ServiceCard key={service.serial} service={service} />
        ))}
      </div>

      <FieldNote label={SERVICES_NOTE.label} text={SERVICES_NOTE.text} />
    </Section>
  )
}
