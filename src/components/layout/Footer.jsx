import Pot from '../Pot'
import { brand, combo } from '../../content/site'
import { trackEvent } from '../../lib/firebase'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-carbon py-14 text-crema">
      <div aria-hidden="true" className="mancha -left-24 -top-24 h-80 w-80 bg-naranja/15" />

      <div className="contenedor relative grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Pot className="h-12 w-12" />
            <p className="font-display text-xl font-extrabold leading-none text-white">
              Sazón <span className="texto-degradado">al Paso</span>
            </p>
          </div>
          <p className="mt-4 max-w-xs text-crema/60">{brand.eslogan}. Almuerzos caseros en {brand.ciudad}.</p>
        </div>

        <div>
          <p className="rotulo mb-4 text-oro">Menú del día</p>
          <ul className="space-y-2 text-crema/70">
            {combo.divisiones.map((d) => (
              <li key={d.titulo} className="text-sm">
                {d.titulo}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="rotulo mb-4 text-oro">Contacto</p>
          <ul className="space-y-2 text-sm text-crema/70">
            <li>
              <a
                href={`https://wa.me/${brand.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-naranja"
                onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'footer' })}
              >
                WhatsApp +{brand.whatsapp}
              </a>
            </li>
            <li>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-naranja">
                Instagram
              </a>
            </li>
            <li className="font-tiquete text-crema/50">{brand.horario}</li>
          </ul>
        </div>
      </div>

      <div className="contenedor relative mt-12 border-t border-crema/10 pt-6">
        <p className="rotulo text-crema/35">
          © {new Date().getFullYear()} {brand.nombre} · {brand.ciudad}, Colombia
        </p>
      </div>
    </footer>
  )
}
