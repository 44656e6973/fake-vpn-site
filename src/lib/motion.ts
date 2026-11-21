import { cn } from './cn'

/**
 * Shared reveal transition. The `useReveal` hook decides when the element
 * becomes visible; these are the Tailwind classes for both states.
 */
export function revealClasses(isVisible: boolean) {
  return cn(
    'transition-[opacity,transform] duration-[550ms] ease-out motion-reduce:transition-none',
    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
  )
}
