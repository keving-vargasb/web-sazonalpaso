import { useEffect, useRef, useState } from 'react'

/** Returns [ref, visible] to animate a section into view on scroll. */
export function useReveal(margin = '0px 0px -12% 0px') {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: margin, threshold: 0.08 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [margin])

  return [ref, visible]
}
