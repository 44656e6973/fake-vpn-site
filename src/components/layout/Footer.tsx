import { ArrowUp } from 'lucide-react'
import { SITE } from '../../content/site'
import { Container } from '../ui/Container'

export function Footer() {
  return (
    <footer className="pt-[29px] pb-[25px]">
      <Container className="flex flex-wrap items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
        <div className="text-[10px] [font-weight:650] tracking-[0.11em] text-[#bacbd6]">
          {SITE.brand}{' '}
          <span className="[font-weight:450] text-steel-2">{SITE.brandAccent}</span>{' '}
          <span className="[font-weight:450] text-steel-2">{SITE.footerNote}</span>
        </div>
        <div className="font-mono text-[8px] tracking-[0.11em] text-[#647d8e]">
          {SITE.footerMeta}
        </div>
        <a
          className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.08em] uppercase text-muted no-underline hover:text-steel-bright"
          href="#top"
        >
          {SITE.backToTop} <ArrowUp size={12} aria-hidden="true" />
        </a>
      </Container>
    </footer>
  )
}
