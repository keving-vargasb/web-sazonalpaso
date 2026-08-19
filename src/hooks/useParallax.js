import { useEffect, useRef } from 'react'

/**
 * Shifts an element on top of its normal document-flow scroll, at `speed` extra px per
 * page px scrolled. Positive lags behind the page (recedes, background layer). Negative
 * leads ahead of it (pops forward, foreground layer). No-ops under prefers-reduced-motion.
 */
export function useParallax(speed = 0.15) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let ticking = false
    const update = () => {
      node.style.transform = `translate3d(0, ${(window.scrollY * speed).toFixed(1)}px, 0)`
      ticking = false
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])

  return ref
}
