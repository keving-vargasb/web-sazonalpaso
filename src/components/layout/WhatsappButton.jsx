import { useEffect, useRef, useState } from 'react'
import { brand } from '../../content/site'
import { trackEvent } from '../../lib/firebase'

const PEDIDO_MSG = 'Hola, quiero hacer un pedido de Sazón al Paso.'
const waHref = (message) => `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`

// Only auto-opens once per browser session, so returning visitors aren't nagged on every page load.
const SESSION_KEY = 'sap-whatsapp-popup-shown'

/**
 * The floating WhatsApp launcher: a round FAB that opens a chat-preview card (header, greeting,
 * quick replies, CTA) instead of jumping straight to WhatsApp — gives people a reason to tap
 * before leaving the site. Auto-opens once per session after a short delay to invite the click.
 */
export default function WhatsappButton() {
  const [open, setOpen] = useState(false)
  const [everOpened, setEverOpened] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (sessionStorage.getItem(SESSION_KEY)) return

    const timer = window.setTimeout(() => {
      setOpen(true)
      setEverOpened(true)
      sessionStorage.setItem(SESSION_KEY, '1')
    }, 3500)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  const toggle = () => {
    setOpen((o) => !o)
    setEverOpened(true)
  }

  return (
    <div className="fixed bottom-24 right-5 z-50 md:bottom-6 md:right-6">
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Escríbenos por WhatsApp"
          className="absolute bottom-[calc(100%+1rem)] right-0 w-[min(22rem,calc(100vw-2.5rem))] origin-bottom-right animate-[entrar_0.3s_cubic-bezier(0.22,1,0.36,1)_backwards] overflow-hidden rounded-3xl border border-tinta/10 bg-white shadow-[0_28px_60px_-20px_rgba(23,15,9,0.45)]"
        >
          <div className="flex items-center gap-3 bg-whatsapp px-5 py-4 text-white">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20">
              <WhatsappIcon className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold leading-tight">¿Antojo de almuerzo?</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-white [animation:pulse_2s_ease-in-out_infinite]" />
                En línea ahora
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar"
              className="shrink-0 rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="p-5">
            <p className="text-sm leading-relaxed text-tinta/75">
              Escríbenos y te contamos el menú del día, o armamos tu pedido de una vez.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="#tray"
                onClick={() => setOpen(false)}
                className="rounded-full border border-tinta/15 bg-papel px-3.5 py-1.5 text-sm font-medium text-tinta transition-colors hover:border-naranja/50 hover:text-naranja"
              >
                Ver el menú
              </a>
              <a
                href="#companies"
                onClick={() => setOpen(false)}
                className="rounded-full border border-tinta/15 bg-papel px-3.5 py-1.5 text-sm font-medium text-tinta transition-colors hover:border-naranja/50 hover:text-naranja"
              >
                Pedido para mi equipo
              </a>
            </div>

            <a
              href={waHref(PEDIDO_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-display font-semibold text-white transition-transform duration-150 hover:brightness-105 active:scale-[0.97]"
              onClick={() => trackEvent('generate_lead', { method: 'whatsapp', ubicacion: 'popup_flotante' })}
            >
              <WhatsappIcon className="h-5 w-5" />
              Hablar por WhatsApp
            </a>
            <p className="mt-3 text-center text-xs text-tinta/45">Respondemos rápido, de lunes a viernes.</p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={open ? 'Cerrar chat de WhatsApp' : 'Escribir por WhatsApp'}
        aria-expanded={open}
        className="group relative block"
      >
        {!everOpened && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-whatsapp/60 animate-ping [animation-duration:2.4s] group-hover:hidden"
          />
        )}
        {!everOpened && (
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-aji text-[11px] font-bold text-white ring-2 ring-papel"
          >
            1
          </span>
        )}
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_16px_32px_-8px_rgba(37,211,102,0.55)] transition-transform duration-150 group-hover:scale-105 group-active:scale-95">
          {open ? (
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <WhatsappIcon className="h-8 w-8" />
          )}
        </span>
      </button>
    </div>
  )
}

function WhatsappIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.09c-.25.69-1.44 1.32-1.99 1.4-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.68-.63-2.96-1.28-4.89-4.26-5.04-4.46-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .57.01.18.01.42-.07.66.5.25.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.66-.15.27.1 1.71.81 2 .96.3.15.49.22.56.35.07.12.07.71-.18 1.4z" />
    </svg>
  )
}
