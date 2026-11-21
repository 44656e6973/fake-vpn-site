export type NavItem = {
  href: string
  label: string
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '#services', label: 'Направления' },
  { href: '#projects', label: 'Проекты' },
  { href: '#approach', label: 'Процесс' },
  { href: '#stack', label: 'Стек' },
  { href: '#about', label: 'Лаборатория' },
]

export const NAV_SECTION_IDS: readonly string[] = NAV_ITEMS.map(({ href }) => href.slice(1))
