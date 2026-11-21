export type WorkflowStep = {
  stage: string
  title: string
  description: string
}

export const APPROACH_INTRO = {
  eyebrow: '02 / Method',
  title: 'От гипотезы',
  titleAccent: 'к работающей системе',
  intro:
    'Инженерный процесс без лишней магии: прозрачные этапы, проверяемые решения и документация, к которой можно вернуться.',
} as const

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    stage: 'STAGE / 01',
    title: 'Исследование',
    description: 'Формулируем задачу, собираем вводные и определяем технические ограничения.',
  },
  {
    stage: 'STAGE / 02',
    title: 'Архитектура',
    description: 'Выбираем компоненты, описываем взаимодействия и оцениваем риски.',
  },
  {
    stage: 'STAGE / 03',
    title: 'Реализация',
    description: 'Создаём прототип, проверяем сценарии и последовательно улучшаем решение.',
  },
  {
    stage: 'STAGE / 04',
    title: 'Верификация',
    description: 'Тестируем результат, фиксируем настройки и документируем ограничения.',
  },
]
