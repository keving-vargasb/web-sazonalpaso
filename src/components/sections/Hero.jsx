import { useCallback, useRef } from 'react'
import Pot from '../Pot'
import { brand, combo } from '../../content/site'
import { trackEvent } from '../../lib/firebase'
import { useCountdown } from '../../hooks/useCountdown'

const entrar = 'animate-[entrar_0.8s_cubic-bezier(0.22,1,0.36,1)_backwards]'

const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
  'Hola, quiero hacer un pedido de Sazón al Paso.'
)}`

function formatMinutes(total) {
  const h = Math.floor(total / 60)
  const m = total % 60
  return h > 0 ? `${h} h ${m} min` : `${m} min`
}

function UrgencyChip() {
  const minutesLeft = useCountdown(brand.pedidosHasta)

  return (
    <div className={`vidrio inline-flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 shadow-tarjeta ${entrar}`}>
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aji opacity-75 [animation-duration:2s]" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-aji" />
      </span>
      {minutesLeft !== null ? (
        <span className="rotulo normal-case tracking-normal text-tinta/80">
          Quedan <strong className="font-display text-tinta">{formatMinutes(minutesLeft)}</strong> para pedir hoy
        </span>
      ) : (
        <span className="rotulo normal-case tracking-normal text-tinta/80">
          Pedidos de lunes a viernes, hasta las {brand.pedidosHasta}
        </span>
      )}
    </div>
  )
}

function IntroContent() {
  return (
    <>
      <UrgencyChip />

      <h1
        className={`mt-5 font-display text-[clamp(2.75rem,8vw,5.5rem)] font-extrabold leading-[0.88] tracking-[-0.045em] ${entrar}`}
        style={{ animationDelay: '0.05s' }}
      >
        Como en casa,
        <br />
        <span className="texto-degradado">pero al paso.</span>
      </h1>

      <p className={`mt-6 max-w-md text-lg leading-relaxed text-tinta/75 ${entrar}`} style={{ animationDelay: '0.14s' }}>
        Almuerzo casero completo en {brand.ciudad}: plato fuerte, sopa o arroz con leche, jugo
        natural y gelatina. Escríbenos por WhatsApp y te confirmamos la entrega.
      </p>

      <div className={`mt-8 flex flex-wrap items-center gap-3 ${entrar}`} style={{ animationDelay: '0.22s' }}>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="boton-primario shadow-brillo transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.03]"
          onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'hero' })}
        >
          Quiero hacer un pedido
        </a>
        <a href="#tray" className="boton-secundario transition-transform duration-200 hover:-translate-y-0.5">
          Ver el menú
        </a>
      </div>

      <dl className={`mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-tinta/10 pt-6 ${entrar}`} style={{ animationDelay: '0.3s' }}>
        <div>
          <dt className="rotulo text-tinta/50">Precio</dt>
          <dd className="font-display text-2xl font-extrabold">{combo.precio}</dd>
        </div>
        <div>
          <dt className="rotulo text-tinta/50">Sin apps</dt>
          <dd className="font-display text-2xl font-extrabold">Solo WhatsApp</dd>
        </div>
      </dl>
    </>
  )
}

export default function Hero() {
  const parallaxRef = useRef(null)

  const onPointerMove = useCallback((e) => {
    const node = parallaxRef.current
    if (!node || e.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    node.style.transform = `translate(${(px * -18).toFixed(1)}px, ${(py * -14).toFixed(1)}px)`
  }, [])

  const onPointerLeave = useCallback(() => {
    if (parallaxRef.current) parallaxRef.current.style.transform = ''
  }, [])

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-papel"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="mancha -left-24 -top-32 h-[26rem] w-[26rem] bg-naranja/25" />
        <div className="mancha -right-16 top-10 h-[22rem] w-[22rem] bg-oro/25" style={{ animationDelay: '-6s' }} />
        <div className="mancha bottom-[-8rem] left-1/3 h-[20rem] w-[20rem] bg-aji/10" style={{ animationDelay: '-11s' }} />
      </div>

      <div className="contenedor relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <IntroContent />
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div ref={parallaxRef} className="transition-transform duration-300 ease-out will-change-transform">
            <Pot className="w-full animate-flotar drop-shadow-[0_24px_40px_rgba(34,25,19,0.22)]" animated />
          </div>

          <p className="rotulo absolute -bottom-2 right-2 -rotate-3 rounded-lg bg-tinta px-3 py-2 text-crema shadow-tarjeta sm:right-8">
            {combo.nombre} · {combo.precio}
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-papel to-transparent"
      />
    </section>
  )
}
