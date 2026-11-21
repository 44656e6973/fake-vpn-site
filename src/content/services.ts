export type ServiceIconName = 'code' | 'network' | 'terminal' | 'activity'

export type Service = {
  serial: string
  title: string
  description: string
  tags: readonly string[]
  icon: ServiceIconName
}

export const SERVICES_INTRO = {
  eyebrow: '01 / Capabilities',
  title: 'Направления',
  titleAccent: 'инженерной работы',
  intro:
    'Лаборатория объединяет прикладную разработку и системное мышление: от интерфейса и серверной логики до сетевого окружения, в котором всё работает.',
} as const

export const SERVICES: readonly Service[] = [
  {
    serial: 'FIELD / 01',
    title: 'Software development',
    description:
      'Веб-приложения, интерфейсы и API. Проектирование архитектуры, серверная логика, интеграции и работа с данными.',
    tags: ['WEB APPS', 'REST API', 'BACKEND'],
    icon: 'code',
  },
  {
    serial: 'FIELD / 02',
    title: 'Network engineering',
    description:
      'Настройка личной VPN-инфраструктуры, защищённых соединений, маршрутизации и диагностики сетевых сценариев.',
    tags: ['NETWORKING', 'VPN', 'VDS'],
    icon: 'network',
  },
  {
    serial: 'FIELD / 03',
    title: 'Linux & automation',
    description:
      'Развёртывание сервисов, контейнеризация, автоматизация обслуживания, резервное копирование и системные сценарии.',
    tags: ['LINUX', 'DOCKER', 'AUTOMATION'],
    icon: 'terminal',
  },
  {
    serial: 'FIELD / 04',
    title: 'Monitoring & research',
    description:
      'Сбор метрик, наблюдаемость, анализ соединений и исследовательские инструменты для понимания поведения систем.',
    tags: ['OBSERVABILITY', 'DIAGNOSTICS', 'RESEARCH'],
    icon: 'activity',
  },
]

export const SERVICES_NOTE = {
  label: 'LAB NOTE / 01',
  text: 'Каждая задача начинается с определения ограничений и ожидаемого результата. Решения подбираются под конкретный сценарий, а не под заранее выбранный набор технологий.',
} as const
