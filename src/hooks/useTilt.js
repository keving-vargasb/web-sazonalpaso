import { useCallback, useRef } from 'react'

/**
 * Pointer-tracked 3D tilt for cards — mutates the element's transform directly via
 * the ref instead of React state, so the card tracks the cursor at full frame rate
 * with no re-renders. Skipped under prefers-reduced-motion.
 */
export function useTilt(strength = 8) {
  const ref = useRef(null)

  const onPointerMove = useCallback(
    (e) => {
      const node = ref.current
      if (!node || e.pointerType === 'touch') return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const rect = node.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      node.style.transform = `perspective(900px) rotateX(${(-py * strength).toFixed(2)}deg) rotateY(${(px * strength).toFixed(2)}deg) translateY(-4px)`
    },
    [strength]
  )

  const onPointerLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = ''
  }, [])

  return { ref, onPointerMove, onPointerLeave }
}
