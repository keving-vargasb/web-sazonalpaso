import Pot from '../Pot'
import { brand, combo } from '../../content/site'

export default function Footer() {
  return (
    <footer className="bg-tinta py-14 text-crema">
      <div className="contenedor grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Pot className="h-12 w-12" />
            <p className="font-display text-xl font-extrabold leading-none">
              Sazón <span className="text-naranja">al Paso</span>
            </p>
          </div>
          <p className="mt-4 max-w-xs text-crema/60">{brand.eslogan}. Almuerzos caseros en {brand.ciudad}.</p>
        </div>

        <div>
          <p className="rotulo mb-4 text-crema/40">Menú del día</p>
          <ul className="space-y-2 text-crema/75">
            {combo.divisiones.map((d) => (
              <li key={d.titulo} className="text-sm">
                {d.titulo}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="rotulo mb-4 text-crema/40">Contacto</p>
          <ul className="space-y-2 text-sm text-crema/75">
            <li>
              <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-naranja">
                WhatsApp +{brand.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.correo}`} className="hover:text-naranja">
                {brand.correo}
              </a>
            </li>
            <li>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-naranja">
                Instagram
              </a>
            </li>
            <li className="font-tiquete text-crema/45">{brand.horario}</li>
          </ul>
        </div>
      </div>

      <div className="contenedor mt-12 border-t border-crema/15 pt-6">
        <p className="rotulo text-crema/35">
          © {new Date().getFullYear()} {brand.nombre} · {brand.ciudad}, Colombia
        </p>
      </div>
    </footer>
  )
}
