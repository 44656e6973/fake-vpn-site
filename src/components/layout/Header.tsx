import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS, NAV_SECTION_IDS } from '../../content/navigation'
import { SITE } from '../../content/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { cn } from '../../lib/cn'
import { BrandMark } from '../ui/BrandMark'
import { Container } from '../ui/Container'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(NAV_SECTION_IDS)
  const progressRef = useScrollProgress()

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className="sticky top-0 z-30 border-b border-line bg-[rgba(11,19,27,0.86)] backdrop-blur-[20px]"
      id="top"
    >
      <Container className="flex min-h-[78px] items-center justify-between gap-7 max-md:min-h-[70px]">
        <a
          className="inline-flex min-w-0 items-center gap-[13px] no-underline"
          href="#top"
          aria-label={`${SITE.brand} ${SITE.brandAccent} — на главную`}
        >
          <BrandMark className="size-[42px] shrink-0 drop-shadow-[0_0_15px_rgba(100,137,163,0.17)] max-sm:size-[38px]" />
          <span>
            <span className="block whitespace-nowrap text-[15px] [font-weight:720] tracking-[0.095em] text-ice max-sm:text-[13px]">
              {SITE.brand}{' '}
              <span className="font-medium text-steel-bright">
                {SITE.brandAccent}
              </span>
            </span>
            <span className="mt-[-3px] block font-mono text-[8px] leading-[1.5] tracking-[0.16em] uppercase text-quiet max-sm:text-[7px]">
              {SITE.brandSub}
            </span>
          </span>
        </a>

        <button
          className="hidden size-[42px] cursor-pointer items-center justify-center rounded-[9px] border border-line-strong bg-surface text-body max-md:inline-flex"
          type="button"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={19} aria-hidden="true" />
          ) : (
            <Menu size={19} aria-hidden="true" />
          )}
        </button>

        <nav
          className={cn(
            'flex items-center gap-[5px] max-md:absolute max-md:inset-x-0 max-md:top-[calc(100%_+_1px)] max-md:flex-col max-md:items-stretch max-md:border-b max-md:border-line max-md:bg-[rgba(11,19,27,0.98)] max-md:px-[19px] max-md:pt-[10px] max-md:pb-4 max-md:backdrop-blur-[18px]',
            menuOpen ? 'max-md:flex' : 'max-md:hidden',
          )}
          id="main-nav"
          aria-label="Основная навигация"
        >
          {NAV_ITEMS.map((item) => {
            const sectionId = item.href.slice(1)

            return (
              <a
                key={item.href}
                className="rounded-[7px] px-[11px] py-[10px] text-[12px] text-muted no-underline transition-colors duration-200 hover:bg-[rgba(100,137,163,0.12)] hover:text-ice aria-[current=location]:bg-[rgba(100,137,163,0.12)] aria-[current=location]:text-ice max-lg:px-2 max-lg:text-[11px] max-md:px-[9px] max-md:py-3 max-md:text-[13px]"
                href={item.href}
                aria-current={activeId === sectionId ? 'location' : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <a
          className="inline-flex items-center gap-[9px] rounded-lg border border-line-strong px-[13px] py-[10px] font-mono text-[10px] tracking-[0.08em] uppercase text-steel-bright no-underline transition-[background,border-color] duration-200 hover:border-[rgba(171,198,216,0.48)] hover:bg-[rgba(100,137,163,0.13)] max-lg:hidden"
          href="#contact"
        >
          Связаться <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </Container>

      <div className="absolute inset-x-0 -bottom-px h-0.5 bg-transparent">
        <span
          ref={progressRef}
          className="block h-full w-0 bg-[linear-gradient(90deg,var(--color-steel),var(--color-steel-bright))] shadow-[0_0_12px_rgba(127,162,187,0.45)]"
        />
      </div>
    </header>
  )
}
