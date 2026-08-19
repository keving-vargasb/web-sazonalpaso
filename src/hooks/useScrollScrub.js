import { useEffect, useRef } from 'react'

/**
 * Ties a callback to how far the visitor has scrolled through a tall wrapper element,
 * as a 0..1 progress value — the same "pin the content, scrub through it" mechanic
 * product pages use for a scroll-driven reveal, without pulling in a scroll library.
 * Calls onProgress imperatively (not React state) so this can run every scroll frame
 * without triggering a re-render. Settles at progress 1 (the resting, readable state)
 * under prefers-reduced-motion instead of scrubbing.
 */
export function useScrollScrub(onProgress) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onProgress(1)
      return
    }

    let ticking = false
    const update = () => {
      const rect = node.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0
      onProgress(progress)
      ticking = false
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [onProgress])

  return ref
}
