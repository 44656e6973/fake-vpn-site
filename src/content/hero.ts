export const HERO = {
  eyebrow: 'Software engineering',
  micro: 'Networks / Systems / Research',
  copy: 'SHITDEALER LAB — независимая инженерная лаборатория. Разрабатываем программные инструменты, исследуем сетевые технологии и собираем инфраструктуру, которой можно управлять и которую можно понять.',
} as const

export const HERO_FACTS = [
  { code: '01 / SOFTWARE', label: 'Приложения и API' },
  { code: '02 / NETWORKS', label: 'Сети и соединения' },
  { code: '03 / SYSTEMS', label: 'Linux и инфраструктура' },
] as const

export const LAB_METRICS = [
  { value: 'MODULAR', label: 'Architecture' },
  { value: 'OBSERVABLE', label: 'Diagnostics' },
  { value: 'REPRODUCIBLE', label: 'Workflow' },
] as const

export const LAB_PANEL = {
  code: 'SYSTEMS / ARCHITECTURE',
  index: 'FIG. 01 — STACK MAP',
  foot: 'REFERENCE ARCHITECTURE / ILLUSTRATIVE',
  revision: 'REV. 02 / 2026',
} as const
