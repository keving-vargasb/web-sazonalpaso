import { brand, combo, trust } from '../../content/site'
import { useReveal } from '../../hooks/useReveal'
import { trackEvent } from '../../lib/firebase'

const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
  'Hola, quiero hacer un pedido de Sazón al Paso.'
)}`

export default function Contact() {
  const [ref, visible] = useReveal()

  return (
    <section id="order" className="relative overflow-hidden bg-gradient-to-b from-naranja to-candela py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden opacity-70">
        <div className="mancha left-1/4 -top-28 h-[26rem] w-[26rem] bg-oro/25" />
        <div className="mancha -right-24 bottom-[-6rem] h-[22rem] w-[22rem] bg-carbon/15" style={{ animationDelay: '-9s' }} />
      </div>

      <div ref={ref} className="contenedor relative">
        <div className={`revelar grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] ${visible ? 'revelar-visible' : ''}`}>
          <div className="text-center lg:text-left">
            <p className="rotulo mb-3 text-tinta">Contáctanos</p>
            <h2 className="titulo-seccion text-white">Haz tu pedido por WhatsApp.</h2>
            <p className="mx-auto mt-5 max-w-md text-lg text-tinta/80 lg:mx-0">{brand.datosPedido}</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-tinta/60 lg:mx-0">
              Pedidos hasta las {brand.pedidosHasta}. {brand.horarioNota}
            </p>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-8 inline-flex"
              onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'contacto_cta' })}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-white/50 animate-ping [animation-duration:2.2s] group-hover:hidden"
              />
              <span className="boton-invertido relative z-10 shadow-brillo transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.03]">
                Quiero hacer un pedido
              </span>
            </a>
          </div>

          {/* Illustrative preview of how the real conversation goes — the pitch is "just message us", so show the message. */}
          <div className="mx-auto w-full max-w-sm -rotate-2 rounded-[24px] border border-white/20 bg-white p-4 shadow-[0_30px_60px_-20px_rgba(23,15,9,0.5)] transition-transform duration-500 hover:rotate-0 sm:p-5">
            <div className="flex items-center gap-3 border-b border-tinta/10 pb-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.09c-.25.69-1.44 1.32-1.99 1.4-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.68-.63-2.96-1.28-4.89-4.26-5.04-4.46-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .57.01.18.01.42-.07.66.5.25.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.66-.15.27.1 1.71.81 2 .96.3.15.49.22.56.35.07.12.07.71-.18 1.4z" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold leading-tight text-tinta">Sazón al Paso</p>
                <p className="flex items-center gap-1.5 text-xs text-tinta/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-aji [animation:pulse_2s_ease-in-out_infinite]" />
                  En línea
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 py-4">
              <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-crema px-3.5 py-2.5 text-sm leading-snug text-tinta">
                {brand.datosPedido}
              </p>
              <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#DCF8C6] px-3.5 py-2.5 text-sm leading-snug text-tinta">
                3 almuerzos en la Calle 93, antes de la 1 p. m. 🙌
              </p>
              <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-crema px-3.5 py-2.5 text-sm leading-snug text-tinta">
                ¡Listo! 🍲 Quedan confirmados, te avisamos cuando vamos en camino.
              </p>
            </div>
          </div>
        </div>

        <ul className={`revelar mx-auto mt-14 grid max-w-3xl gap-6 text-left sm:grid-cols-3 ${visible ? 'revelar-visible' : ''}`}>
          {trust.map((item, i) => (
            <li
              key={item.titulo}
              style={{ '--retraso': `${i * 90}ms` }}
              className={`revelar vidrio rounded-2xl p-5 shadow-[0_12px_28px_-16px_rgba(23,15,9,0.35)] transition-transform duration-300 hover:-translate-y-1 ${visible ? 'revelar-visible' : ''}`}
            >
              <p className="font-display text-sm font-bold text-tinta">{item.titulo}</p>
              <p className="mt-1.5 text-sm text-tinta/65">{item.detalle}</p>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 flex max-w-md flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-tinta/20 pt-6">
          <div>
            <p className="rotulo text-tinta/60">WhatsApp</p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-tiquete text-sm text-tinta underline decoration-tinta/50 decoration-2 underline-offset-4"
              onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'contacto_numero' })}
            >
              +{brand.whatsapp}
            </a>
          </div>
          <div>
            <p className="rotulo text-tinta/60">Horario</p>
            <p className="font-tiquete text-sm text-tinta">{brand.horario}</p>
          </div>
          <div>
            <p className="rotulo text-tinta/60">Precio</p>
            <p className="font-tiquete text-sm text-tinta">
              {combo.nombre} · {combo.precio}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
