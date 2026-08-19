import { howItWorks, combo } from '../../content/site'
import { useReveal } from '../../hooks/useReveal'

export default function HowItWorks() {
  const [ref, visible] = useReveal()

  return (
    <section className="overflow-hidden bg-tinta py-20 text-crema sm:py-28">
      <div ref={ref} className="contenedor grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className={`revelar ${visible ? 'revelar-visible' : ''}`}>
          <p className="rotulo mb-3 text-naranja">{howItWorks.eyebrow}</p>
          <h2 className="titulo-seccion text-crema">{howItWorks.titulo}</h2>
          <p className="mt-5 max-w-sm text-lg text-crema/65">
            Nada de formularios largos ni menús que llenar: le escribes a una persona y una
            persona te responde.
          </p>
        </div>

        {/* the order ticket, printing in as it scrolls into view */}
        <div className={`boleta imprimir mx-auto w-full max-w-sm -rotate-1 ${visible ? 'imprimir-visible' : ''}`}>
          <div className="rounded-t-lg border-2 border-b-0 border-tinta bg-papel px-6 pb-8 pt-6 font-tiquete text-tinta shadow-olla">
            <div className="flex items-baseline justify-between border-b-2 border-dashed border-tinta/25 pb-4">
              <span className="text-sm font-bold uppercase tracking-[0.14em]">Sazón al Paso</span>
              <span className="text-xs text-tinta/50">N.° 001</span>
            </div>

            <ol className="divide-y divide-dashed divide-tinta/20">
              {howItWorks.steps.map((step, i) => (
                <li key={step.label} className="py-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-bold uppercase tracking-[0.1em] text-naranja">
                      {String(i + 1).padStart(2, '0')} · {step.label}
                    </span>
                    <span className="shrink-0 text-xs text-tinta/50">{step.time}</span>
                  </div>
                  <p className="mt-1.5 font-sans text-sm leading-snug text-tinta/70">{step.detail}</p>
                </li>
              ))}
            </ol>

            <div className="flex items-baseline justify-between border-t-2 border-dashed border-tinta/25 pt-4">
              <span className="text-sm font-bold uppercase tracking-[0.1em]">Total</span>
              <span className="text-lg font-bold">{combo.precio}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
