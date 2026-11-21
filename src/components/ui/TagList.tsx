import { cn } from '../../lib/cn'
import { Tag } from './Tag'

type TagListProps = {
  items: readonly string[]
  className?: string
}

export function TagList({ items, className }: TagListProps) {
  return (
    <div className={cn('relative z-[1] flex flex-wrap gap-[7px]', className)}>
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </div>
  )
}
