import { combo, armaTuMenu } from '../../content/site'
import { useReveal } from '../../hooks/useReveal'
import { useTilt } from '../../hooks/useTilt'

export default function Tray() {
  const [ref, visible] = useReveal()
  const [big, ...smalls] = combo.divisiones

  return (
    <section id="tray" className="border-y border-tinta/10 bg-papel py-20 sm:py-28">
      <div ref={ref} className={`contenedor revelar ${visible ? 'revelar-visible' : ''}`}>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="rotulo mb-3 text-naranja">Qué te llevas</p>
            <h2 className="titulo-seccion max-w-xl">
              Una bandeja completa,
              <br />
              no medio <span className="texto-degradado">almuerzo.</span>
            </h2>
          </div>
          <p className="max-w-xs text-tinta/70">
            {combo.nota} El menú cambia todos los días y se publica cada mañana por WhatsApp.
          </p>
        </div>

        {/* The tray: one big compartment and three small ones, molded like the real styrofoam one.
            Each card tilts toward the cursor — like it's balanced in your hand. */}
        <div className="rounded-[28px] border-2 border-tinta bg-white p-3 shadow-olla sm:p-4">
          <div className="grid gap-3 sm:gap-4 lg:grid-cols-2 [perspective:1400px]">
            <Compartment {...big} index={0} visible={visible} icon={IconPlato} acento="bg-naranja/10" />
            <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Compartment {...smalls[0]} index={1} visible={visible} icon={IconSopa} acento="bg-aji/10" />
              <Compartment {...smalls[1]} index={2} visible={visible} icon={IconJugo} acento="bg-naranja/10" />
              <Compartment {...smalls[2]} index={3} visible={visible} icon={IconGelatina} acento="bg-candela/10" />
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-lg text-sm text-tinta/60">{combo.bajoDemanda}</p>

        <div className="mt-16 overflow-hidden rounded-[28px] border-2 border-naranja/25 bg-white p-6 sm:p-10">
          <p className="rotulo mb-3 text-naranja">{armaTuMenu.rotulo}</p>
          <h3 className="font-display max-w-lg text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl">
            {armaTuMenu.titulo}
          </h3>
          <p className="mt-3 max-w-lg text-tinta/70">{armaTuMenu.texto}</p>

          {/* Dish ticker: the full spread scrolls past on its own, pauses the moment you look at it. */}
          <div className="marquee-grupo relative mt-7 -mx-6 overflow-hidden py-1 sm:-mx-10 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="marquee-pista animate-marquee">
              {[...armaTuMenu.platos, ...armaTuMenu.platos].map((plato, i) => (
                <span
                  key={`${plato}-${i}`}
                  className="shrink-0 rounded-full border border-tinta/15 bg-papel px-4 py-2 text-sm font-medium text-tinta/80 transition-colors hover:border-naranja/40 hover:bg-naranja/5 hover:text-tinta"
                >
                  {plato}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm text-tinta/60">{armaTuMenu.nota}</p>
        </div>
      </div>
    </section>
  )
}

function Compartment({ titulo, detalle, etiqueta, grande = false, index = 0, visible = false, icon: Icon, acento }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt(grande ? 5 : 9)

  return (
    <article
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ '--retraso': `${index * 90}ms`, transformStyle: 'preserve-3d' }}
      className={`group revelar relative flex flex-col justify-between rounded-2xl border border-tinta/10 bg-white p-6 shadow-molde transition-[transform,box-shadow] duration-150 ease-out hover:shadow-brillo ${
        visible ? 'revelar-visible' : ''
      } ${grande ? 'lg:min-h-[19rem]' : ''}`}
    >
      <div>
        <div className="mb-4 flex items-start justify-between gap-3">
          <span className={`inline-flex rounded-xl p-2.5 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${acento}`}>
            <Icon className={grande ? 'h-11 w-11' : 'h-8 w-8'} />
          </span>
          <p className="rotulo pt-1 text-right text-tinta/40">{etiqueta}</p>
        </div>
        <h3
          className={`font-display font-extrabold leading-tight tracking-[-0.02em] ${
            grande ? 'text-4xl sm:text-5xl' : 'text-2xl'
          }`}
        >
          {titulo}
        </h3>
      </div>
      <p className={`mt-4 text-tinta/70 ${grande ? 'text-lg max-w-sm' : 'text-[15px]'}`}>
        {detalle}
      </p>
    </article>
  )
}

/* Hand-drawn food icons, same thick-stroke line style as the pot mark. */

function IconPlato({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="18" stroke="#221913" strokeWidth="4" />
      <circle cx="24" cy="24" r="10.5" fill="#F5821F" />
      <path d="M18 22c1.5-2.5 4-3.5 6-3.5s4.5 1 6 3.5" stroke="#221913" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function IconSopa({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <g stroke="#3F7D4C" strokeWidth="3" strokeLinecap="round" opacity="0.7">
        <path d="M19 10c-3-3 2-5 0-9" className="animate-vapor" />
        <path d="M29 10c-3-3 2-5 0-9" className="animate-vapor" style={{ animationDelay: '0.9s' }} />
      </g>
      <path
        d="M8 21h32c0 9-6 16-16 16S8 30 8 21z"
        fill="#FFF4E6"
        stroke="#221913"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M6 21h36" stroke="#221913" strokeWidth="4" strokeLinecap="round" />
      <path d="M4 15c3-2 4 2 7 0s4-2 7 0 4 2 7 0 4-2 7 0" stroke="#221913" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function IconJugo({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path
        d="M14 8h20l-2.5 32a2 2 0 0 1-2 1.8H18.5a2 2 0 0 1-2-1.8L14 8z"
        fill="#FFF4E6"
        stroke="#221913"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M15.2 20h17.6l-1.7 15.8a2 2 0 0 1-2 1.8H18.9a2 2 0 0 1-2-1.8L15.2 20z" fill="#F5821F" />
      <path d="M13.3 8h21.4" stroke="#221913" strokeWidth="4" strokeLinecap="round" />
      <path d="M30 5l2 5" stroke="#221913" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function IconGelatina({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path
        d="M11 18h26l-3.2 19.5A3 3 0 0 1 30.8 40H17.2a3 3 0 0 1-3-2.5L11 18z"
        fill="#E2641B"
        stroke="#221913"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M9 18c2.5 2 5 2 7.5 0s5-2 7.5 0 5 2 7.5 0 5-2 7.5 0"
        stroke="#221913"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
