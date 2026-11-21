import { Activity, CodeXml, Network, Terminal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ServiceIconName } from '../../content/services'

const ICONS: Record<ServiceIconName, LucideIcon> = {
  code: CodeXml,
  network: Network,
  terminal: Terminal,
  activity: Activity,
}

type ServiceIconProps = {
  name: ServiceIconName
}

export function ServiceIcon({ name }: ServiceIconProps) {
  const Icon = ICONS[name]
  return <Icon size={21} aria-hidden="true" />
}
