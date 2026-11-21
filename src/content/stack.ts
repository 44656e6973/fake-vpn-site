export type StackCategory = {
  index: string
  title: string
  tags: readonly string[]
}

export const STACK_INTRO = {
  eyebrow: '04 / Toolbox',
  title: 'Инструменты и технологии',
  titleAccent: '',
  intro:
    'Стек отражает направления текущих разработок и практический инструментарий. Выбор конкретной технологии зависит от задачи.',
} as const

export const STACK_COPY = {
  micro: 'Engineering principle / 04',
  title: 'Инструмент — следствие задачи',
  text: 'Предпочтение отдаётся понятным, поддерживаемым решениям с ясными границами ответственности и предсказуемым поведением.',
} as const

export const STACK_CATEGORIES: readonly StackCategory[] = [
  {
    index: '01 / DEVELOPMENT',
    title: 'Development',
    tags: ['PYTHON', 'DJANGO REST', 'REACT', 'TYPESCRIPT'],
  },
  {
    index: '02 / DATA & TASKS',
    title: 'Data & tasks',
    tags: ['POSTGRESQL', 'REDIS', 'CELERY'],
  },
  {
    index: '03 / INFRASTRUCTURE',
    title: 'Infrastructure',
    tags: ['LINUX', 'DOCKER', 'GIT'],
  },
  {
    index: '04 / SYSTEMS',
    title: 'Systems',
    tags: ['C / C++', 'NETWORKING', 'SHELL'],
  },
]
