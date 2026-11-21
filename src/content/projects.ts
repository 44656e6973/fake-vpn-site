export type ProjectVisual = 'idea-board' | 'aether-wave'

export type Project = {
  code: string
  status: string
  title: string
  id: string
  description: string
  tags: readonly string[]
  visual: ProjectVisual
}

export const PROJECTS_INTRO = {
  eyebrow: '03 / Selected work',
  title: 'Проекты лаборатории',
  titleAccent: '',
  intro:
    'Практические разработки и концепты, над которыми ведётся работа. Статусы обозначают текущую стадию, а не готовые коммерческие релизы.',
} as const

export const PROJECTS: readonly Project[] = [
  {
    code: 'PROJECT / 001',
    status: 'В разработке',
    title: 'IdeaBoard',
    id: 'IB—01',
    description:
      'Веб-платформа для публикации, структурирования и обсуждения идей. Проектируется как отдельное приложение с API и современной клиентской частью.',
    tags: ['DJANGO REST', 'REACT', 'TYPESCRIPT', 'POSTGRESQL'],
    visual: 'idea-board',
  },
  {
    code: 'PROJECT / 002',
    status: 'Прототипирование',
    title: 'Aether Monitor',
    id: 'AM—02',
    description:
      'Концепция настольного инструмента для локального наблюдения за сетевым трафиком, сбора показателей и последующего анализа соединений.',
    tags: ['WINDOWS', 'DESKTOP', 'NETWORK ANALYSIS'],
    visual: 'aether-wave',
  },
]
