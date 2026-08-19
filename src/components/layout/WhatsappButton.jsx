import { brand } from '../../content/site'

export default function WhatsappButton() {
  return (
    <a
      href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
        'Hola, quiero pedir almuerzo de Sazón al Paso.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="group fixed bottom-24 right-5 z-50 md:bottom-6 md:right-6"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-whatsapp/60 animate-ping [animation-duration:2.4s] group-hover:hidden"
      />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-whatsapp/30 transition-transform duration-150 group-hover:scale-105 group-active:scale-95">
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.09c-.25.69-1.44 1.32-1.99 1.4-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.68-.63-2.96-1.28-4.89-4.26-5.04-4.46-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .57.01.18.01.42-.07.66.5.25.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.66-.15.27.1 1.71.81 2 .96.3.15.49.22.56.35.07.12.07.71-.18 1.4z" />
        </svg>
      </span>
    </a>
  )
}
