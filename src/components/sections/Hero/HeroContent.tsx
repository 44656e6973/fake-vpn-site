import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { HERO, HERO_FACTS } from '../../../content/hero'
import { Button } from '../../ui/Button'
import { Eyebrow } from '../../ui/Eyebrow'
import { Micro } from '../../ui/Micro'

export function HeroContent() {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <Eyebrow>{HERO.eyebrow}</Eyebrow>
        <span className="size-[3px] rounded-full bg-quiet" aria-hidden="true" />
        <Micro>{HERO.micro}</Micro>
      </div>

      <h1
        id="hero-title"
        className="mt-6 mb-[22px] max-w-[680px] text-[clamp(48px,6.4vw,82px)] [font-weight:630] leading-[0.99] tracking-[-0.072em] text-ice max-lg:text-[clamp(46px,6vw,68px)] max-sm:text-[clamp(44px,13vw,62px)]"
      >
        Создаём
        <br />
        системы.
        <br />
        <span className="text-steel-bright">Исследуем</span> границы.
      </h1>

      <p className="m-0 max-w-[580px] text-[clamp(15px,1.55vw,17px)] leading-[1.9] text-[#a9bac5]">
        {HERO.copy}
      </p>

      <div className="mt-8 flex flex-wrap gap-[11px]">
        <Button
          href="#projects"
          variant="primary"
          icon={<ArrowUpRight size={14} aria-hidden="true" />}
        >
          Изучить проекты
        </Button>
        <Button href="#about" icon={<ArrowRight size={14} aria-hidden="true" />}>
          О лаборатории
        </Button>
      </div>

      <div
        className="mt-[43px] flex flex-wrap gap-x-[30px] gap-y-[22px] border-t border-line pt-[22px] max-sm:gap-x-[19px] max-sm:gap-y-[14px]"
        aria-label="Области работы"
      >
        {HERO_FACTS.map((fact) => (
          <div className="flex flex-col gap-1" key={fact.code}>
            <strong className="font-mono text-[11px] tracking-[0.08em] text-[#d3e0e8] max-sm:text-[9px]">
              {fact.code}
            </strong>
            <span className="text-[10px] text-quiet max-sm:text-[9px]">
              {fact.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
