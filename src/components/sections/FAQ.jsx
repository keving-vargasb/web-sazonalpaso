import { faq } from '../../content/site'
import { useReveal } from '../../hooks/useReveal'

export default function FAQ() {
  const [ref, visible] = useReveal()

  return (
    <section id="faq" className="bg-papel py-20 sm:py-28">
      <div ref={ref} className={`contenedor revelar ${visible ? 'revelar-visible' : ''}`}>
        <p className="rotulo mb-3 text-naranja">Preguntas frecuentes</p>
        <h2 className="titulo-seccion max-w-xl">
          Lo que casi todo el mundo <span className="texto-degradado">pregunta.</span>
        </h2>

        <div className="mt-10 grid gap-3 sm:gap-4">
          {faq.map((item, i) => (
            <div
              key={item.pregunta}
              style={{ '--retraso': `${i * 70}ms` }}
              className={`revelar overflow-hidden rounded-2xl border-2 border-tinta bg-white transition-all duration-200 hover:border-naranja hover:shadow-brillo ${
                visible ? 'revelar-visible' : ''
              }`}
            >
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display font-bold marker:content-none">
                  {item.pregunta}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-naranja/10 text-naranja transition-transform duration-300 group-open:rotate-45 group-open:bg-naranja group-open:text-white">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="px-6 pb-5 text-tinta/70">{item.respuesta}</p>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
