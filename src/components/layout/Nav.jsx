import { useEffect, useState } from 'react'
import Pot from '../Pot'
import { brand } from '../../content/site'
import { trackEvent } from '../../lib/firebase'

const links = [
  { href: '#tray', label: 'La bandeja' },
  { href: '#companies', label: 'Empresas' },
  { href: '#faq', label: 'Preguntas' },
]

export default function Nav() {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 24)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        stuck ? 'vidrio shadow-[0_1px_0_0_rgba(34,25,19,0.08)]' : 'bg-transparent'
      }`}
    >
      <div className="contenedor flex items-center justify-between py-3">
        <a href="#home" className="group flex items-center gap-2.5">
          <Pot className="h-10 w-10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" animated={false} />
          <span className="font-display text-lg font-extrabold leading-none tracking-[-0.02em]">
            Sazón <span className="texto-degradado">al Paso</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-display text-sm font-semibold text-tinta/70 transition-colors hover:text-naranja"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#order"
            className="boton-primario !px-5 !py-2.5 !text-sm shadow-brillo transition-transform hover:scale-[1.04]"
            onClick={() => trackEvent('cta_click', { ubicacion: 'nav_desktop' })}
          >
            Pedir almuerzo
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Abrir menú"
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-tinta transition-transform active:scale-90 md:hidden"
        >
          <span className="sr-only">Menú</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      <div
        className={`grid overflow-hidden border-t border-tinta/10 bg-papel transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] border-t-0'
        }`}
      >
        <div className="min-h-0">
          <div className="contenedor flex flex-col gap-1 py-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 font-display font-semibold"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#order"
              onClick={() => {
                setOpen(false)
                trackEvent('cta_click', { ubicacion: 'nav_mobile' })
              }}
              className="boton-primario mt-1 w-full"
            >
              Pedir almuerzo
            </a>
            <p className="rotulo px-2 pt-2 text-tinta/50">{brand.horario}</p>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-[3px] bg-gradient-to-r from-naranja via-candela to-oro transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </header>
  )
}
