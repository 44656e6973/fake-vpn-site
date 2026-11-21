import { useEffect, useRef } from 'react'

/**
 * Writes the page scroll progress directly to the progress bar element so
 * scrolling does not trigger React re-renders.
 */
export function useScrollProgress<T extends HTMLElement = HTMLSpanElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const bar = ref.current
    if (!bar) return

    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return ref
}
