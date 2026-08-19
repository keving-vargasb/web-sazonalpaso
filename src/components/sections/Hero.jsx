import Pot from '../Pot'
import { brand, combo } from '../../content/site'
import { trackEvent } from '../../lib/firebase'

const entrar = 'animate-[entrar_0.8s_cubic-bezier(0.22,1,0.36,1)_backwards]'

const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
  'Hola, quiero hacer un pedido de Sazón al Paso.'
)}`

function IntroContent() {
  return (
    <>
      <h1 className={`font-display text-[clamp(2.75rem,8vw,5.25rem)] font-extrabold leading-[0.88] tracking-[-0.045em] ${entrar}`}>
        Como en casa,
        <br />
        <span className="text-naranja">pero al paso.</span>
      </h1>

      <p className={`mt-6 max-w-md text-lg leading-relaxed text-tinta/75 ${entrar}`} style={{ animationDelay: '0.08s' }}>
        Almuerzo casero completo en {brand.ciudad}: plato fuerte, sopa o arroz con leche, jugo
        natural y gelatina. Escríbenos por WhatsApp y te confirmamos la entrega.
      </p>

      <div className={`mt-8 flex flex-wrap items-center gap-3 ${entrar}`} style={{ animationDelay: '0.16s' }}>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="boton-primario"
          onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'hero' })}
        >
          Quiero hacer un pedido
        </a>
        <a href="#tray" className="boton-secundario">
          Ver el menú
        </a>
      </div>

      <dl className={`mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-tinta/10 pt-6 ${entrar}`} style={{ animationDelay: '0.24s' }}>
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
  return (
    <section id="home" className="relative bg-papel">
      <div className="contenedor grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <IntroContent />
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <Pot className="w-full animate-flotar drop-shadow-[0_18px_28px_rgba(34,25,19,0.18)]" animated />

          <p className="rotulo absolute -bottom-2 right-2 -rotate-3 rounded-lg bg-tinta px-3 py-2 text-crema sm:right-8">
            {combo.nombre} · {combo.precio}
          </p>
        </div>
      </div>
    </section>
  )
}
