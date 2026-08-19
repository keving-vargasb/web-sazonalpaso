import { companies, brand } from '../../content/site'
import { useReveal } from '../../hooks/useReveal'
import { trackEvent } from '../../lib/firebase'

export default function Companies() {
  const [ref, visible] = useReveal()

  return (
    <section id="companies" className="bg-papel py-20 sm:py-28">
      <div
        ref={ref}
        className={`contenedor revelar ${visible ? 'revelar-visible' : ''}`}
      >
        <div className="relative overflow-hidden rounded-[28px] border-2 border-tinta bg-white p-8 sm:p-12">
          <div aria-hidden="true" className="mancha -right-24 -top-24 h-80 w-80 bg-naranja/10" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="rotulo mb-3 text-naranja">Pedidos por cantidad</p>
              <h2 className="titulo-seccion">
                Almuerzos para tu <span className="texto-degradado">equipo</span> o evento
              </h2>
              <p className="mt-5 text-lg text-tinta/75">{companies.texto}</p>
              <a
                href="#order"
                className="boton-primario mt-8 shadow-brillo transition-transform hover:-translate-y-0.5 hover:scale-[1.03]"
                onClick={() => trackEvent('cta_click', { ubicacion: 'companies_cta' })}
              >
                Cotizar para mi equipo
              </a>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-2xl border-2 border-naranja bg-naranja">
              {companies.puntos.map((point, i) => (
                <li
                  key={point}
                  style={{ '--retraso': `${i * 90}ms` }}
                  className={`revelar group flex items-center gap-3 bg-papel px-5 py-4 transition-colors duration-200 hover:bg-crema ${visible ? 'revelar-visible' : ''}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-naranja transition-transform duration-300 group-hover:scale-125"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                  <span className="font-display font-semibold">{point}</span>
                </li>
              ))}
              <li className="bg-papel px-5 py-4">
                <p className="rotulo text-tinta/45">Escríbenos</p>
                <a
                  href={`https://wa.me/${brand.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-tiquete text-sm text-tinta underline decoration-naranja decoration-2 underline-offset-4"
                  onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'companies' })}
                >
                  WhatsApp +{brand.whatsapp}
                </a>
              </li>
            </ul>

            <p className="lg:col-span-2 border-t border-tinta/10 pt-6 text-sm text-tinta/60">{companies.pago}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
