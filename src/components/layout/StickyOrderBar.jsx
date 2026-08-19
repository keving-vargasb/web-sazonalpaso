import { useEffect, useState } from 'react'
import { brand, combo } from '../../content/site'
import { trackEvent } from '../../lib/firebase'

const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
  'Hola, quiero hacer un pedido de Sazón al Paso.'
)}`

/**
 * Mobile-only conversion bar: appears once the hero's own CTA has scrolled out of
 * reach, and steps aside once the visitor reaches the full order section so there's
 * never two competing WhatsApp buttons on screen at once.
 */
export default function StickyOrderBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('home')
    const order = document.getElementById('order')
    if (!hero || !order) return

    let ticking = false
    const update = () => {
      const heroGone = hero.getBoundingClientRect().bottom < 0
      const orderVisible = order.getBoundingClientRect().top < window.innerHeight * 0.85
      setShow(heroGone && !orderVisible)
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
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t-2 border-tinta bg-papel/95 backdrop-blur transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <p className="rotulo text-tinta/50">{combo.nombre}</p>
          <p className="truncate font-display text-lg font-extrabold">{combo.precio}</p>
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="boton-primario !px-5 !py-3 shrink-0"
          onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'sticky_bar' })}
        >
          Pedir ahora
        </a>
      </div>
    </div>
  )
}
