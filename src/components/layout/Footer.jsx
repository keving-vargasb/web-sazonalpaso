import Pot from '../Pot'
import { brand, combo } from '../../content/site'
import { trackEvent } from '../../lib/firebase'

export default function Footer() {
  return (
    <footer className="border-t-2 border-tinta bg-papel py-14 text-tinta">
      <div className="contenedor grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Pot className="h-12 w-12" />
            <p className="font-display text-xl font-extrabold leading-none">
              Sazón <span className="text-naranja">al Paso</span>
            </p>
          </div>
          <p className="mt-4 max-w-xs text-tinta/60">{brand.eslogan}. Almuerzos caseros en {brand.ciudad}.</p>
        </div>

        <div>
          <p className="rotulo mb-4 text-naranja">Menú del día</p>
          <ul className="space-y-2 text-tinta/70">
            {combo.divisiones.map((d) => (
              <li key={d.titulo} className="text-sm">
                {d.titulo}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="rotulo mb-4 text-naranja">Contacto</p>
          <ul className="space-y-2 text-sm text-tinta/70">
            <li>
              <a
                href={`https://wa.me/${brand.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-naranja"
                onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'footer' })}
              >
                WhatsApp +{brand.whatsapp}
              </a>
            </li>
            <li>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-naranja">
                Instagram
              </a>
            </li>
            <li className="font-tiquete text-tinta/50">{brand.horario}</li>
          </ul>
        </div>
      </div>

      <div className="contenedor mt-12 border-t border-tinta/10 pt-6">
        <p className="rotulo text-tinta/40">
          © {new Date().getFullYear()} {brand.nombre} · {brand.ciudad}, Colombia
        </p>
      </div>
    </footer>
  )
}
