import type { StackCategory as StackCategoryData } from '../../../content/stack'
import { TagList } from '../../ui/TagList'

type StackCategoryProps = {
  category: StackCategoryData
}

export function StackCategory({ category }: StackCategoryProps) {
  return (
    <div className="rounded-[11px] border border-line bg-[rgba(22,40,54,0.68)] p-[18px]">
      <span className="mb-3 block font-mono text-[9px] leading-[1.6] tracking-[0.14em] uppercase text-steel-2">
        {category.index}
      </span>
      <TagList items={category.tags} />
    </div>
  )
}
