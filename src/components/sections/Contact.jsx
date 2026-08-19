import { brand, combo, trust } from '../../content/site'
import { useReveal } from '../../hooks/useReveal'
import { trackEvent } from '../../lib/firebase'

const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
  'Hola, quiero hacer un pedido de Sazón al Paso.'
)}`

export default function Contact() {
  const [ref, visible] = useReveal()

  return (
    <section id="order" className="bg-naranja py-20 sm:py-28">
      <div
        ref={ref}
        className={`contenedor revelar text-center ${visible ? 'revelar-visible' : ''}`}
      >
        <p className="rotulo mb-3 text-tinta">Contáctanos</p>
        <h2 className="titulo-seccion text-white">Haz tu pedido por WhatsApp.</h2>
        <p className="mx-auto mt-5 max-w-md text-lg text-tinta/80">
          Por ahora recibimos los pedidos directo por WhatsApp: escríbenos y te confirmamos hora
          y punto de entrega. Pedidos hasta las {brand.pedidosHasta}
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
          <span className="boton-invertido relative z-10">Quiero hacer un pedido</span>
        </a>

        <ul className="mx-auto mt-12 grid max-w-2xl gap-6 text-left sm:grid-cols-3">
          {trust.map((item, i) => (
            <li
              key={item.titulo}
              style={{ '--retraso': `${i * 90}ms` }}
              className={`revelar rounded-2xl border border-tinta/10 bg-white shadow-[0_12px_28px_-16px_rgba(34,25,19,0.35)] p-5 transition-transform duration-300 hover:-translate-y-1 ${visible ? 'revelar-visible' : ''}`}
            >
              <p className="font-display text-sm font-bold">{item.titulo}</p>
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
