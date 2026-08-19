import { brand, combo, trust } from '../../content/site'
import { useReveal } from '../../hooks/useReveal'

const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
  'Hola, quiero hacer un pedido de Sazón al Paso.'
)}`

export default function Contact() {
  const [ref, visible] = useReveal()

  return (
    <section id="order" className="relative overflow-hidden bg-papel py-20 sm:py-28">
      {/* soft warmth behind the CTA — a glow, not a flat tint wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-naranja/[0.08] blur-3xl"
      />
      <div
        ref={ref}
        className={`contenedor revelar text-center ${visible ? 'revelar-visible' : ''}`}
      >
        <p className="rotulo mb-3 text-naranja">Contáctanos</p>
        <h2 className="titulo-seccion">Haz tu pedido por WhatsApp.</h2>
        <p className="mx-auto mt-5 max-w-md text-lg text-tinta/75">
          Por ahora recibimos los pedidos directo por WhatsApp: escríbenos y te confirmamos hora
          y punto de entrega. Pedidos hasta las {brand.pedidosHasta}
        </p>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-8 inline-flex"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-naranja/60 animate-ping [animation-duration:2.2s] group-hover:hidden"
          />
          <span className="boton-primario relative z-10">Quiero hacer un pedido</span>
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

        <div className="mx-auto mt-10 flex max-w-md flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-tinta/15 pt-6">
          <div>
            <p className="rotulo text-tinta/45">WhatsApp</p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-tiquete text-sm underline decoration-naranja decoration-2 underline-offset-4"
            >
              +{brand.whatsapp}
            </a>
          </div>
          <div>
            <p className="rotulo text-tinta/45">Horario</p>
            <p className="font-tiquete text-sm">{brand.horario}</p>
          </div>
          <div>
            <p className="rotulo text-tinta/45">Precio</p>
            <p className="font-tiquete text-sm">
              {combo.nombre} · {combo.precio}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
