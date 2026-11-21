import { Container } from '../../ui/Container'
import { HeroContent } from './HeroContent'
import { LabPanel } from './LabPanel'

export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-line pt-[clamp(74px,9vw,120px)] pb-[58px] after:pointer-events-none after:absolute after:-top-[310px] after:-right-[210px] after:size-[730px] after:rounded-full after:border after:border-[rgba(127,162,187,0.1)] after:shadow-[0_0_0_56px_rgba(127,162,187,0.022),0_0_0_112px_rgba(127,162,187,0.016),0_0_0_168px_rgba(127,162,187,0.011)] after:content-[''] max-md:pt-[67px]"
      aria-labelledby="hero-title"
    >
      <Container className="relative z-[1] grid grid-cols-[minmax(0,1.02fr)_minmax(360px,0.98fr)] items-center gap-[clamp(38px,6vw,82px)] max-lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)] max-lg:gap-7 max-md:grid-cols-1 max-md:gap-9">
        <HeroContent />
        <LabPanel />
      </Container>
    </section>
  )
}
