import { faq } from '../../content/site'
import { useReveal } from '../../hooks/useReveal'

export default function FAQ() {
  const [ref, visible] = useReveal()

  return (
    <section id="faq" className="bg-papel py-20 sm:py-28">
      <div ref={ref} className={`contenedor revelar ${visible ? 'revelar-visible' : ''}`}>
        <p className="rotulo mb-3 text-naranja">Preguntas frecuentes</p>
        <h2 className="titulo-seccion max-w-xl">Lo que casi todo el mundo pregunta.</h2>

        <div className="mt-10 grid gap-3 sm:gap-4">
          {faq.map((item, i) => (
            <div
              key={item.pregunta}
              style={{ '--retraso': `${i * 70}ms` }}
              className={`revelar overflow-hidden rounded-2xl border-2 border-tinta bg-white transition-colors hover:border-naranja ${
                visible ? 'revelar-visible' : ''
              }`}
            >
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display font-bold marker:content-none">
                  {item.pregunta}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-naranja transition-transform duration-300 group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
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
