import { useCallback, useRef } from 'react'
import Pot from '../Pot'
import { brand, combo } from '../../content/site'
import { useParallax } from '../../hooks/useParallax'
import { useScrollScrub } from '../../hooks/useScrollScrub'

const entrar = 'animate-[entrar_0.8s_cubic-bezier(0.22,1,0.36,1)_backwards]'

const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
  'Hola, quiero hacer un pedido de Sazón al Paso.'
)}`

/** The headline/copy/CTAs block. Rendered once, static, on mobile; once, scroll-scrubbed, on desktop. */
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
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="boton-primario">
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

/**
 * A pinned, scroll-scrubbed "cinema stage": the pot grows into a big centered moment with a
 * caption line as you scroll through it, then settles back down before handing off to the
 * rest of the page. On desktop the intro copy lives inside the stage and fades for the
 * moment; on mobile the intro is normal static content above a shorter, pot-only stage,
 * since stacked intro+pot don't fit inside one pinned screen the way a side-by-side layout does.
 */
export default function Hero() {
  const linesRef = useParallax(0.3)

  const introRef = useRef(null)
  const captionRef = useRef(null)
  const captionMobileRef = useRef(null)
  const potWrapRef = useRef(null)
  const glowRef = useRef(null)
  const tagRef = useRef(null)
  const vignetteRef = useRef(null)
  const cueRef = useRef(null)

  const onProgress = useCallback((p) => {
    // Ramps up, holds at full peak for a stretch, ramps back down — a longer "moment" than a bare tent curve.
    const rampIn = 0.12
    const holdStart = 0.38
    const holdEnd = 0.62
    const rampOutEnd = 0.88
    let peak = 0
    if (p > rampIn && p < rampOutEnd) {
      if (p < holdStart) peak = (p - rampIn) / (holdStart - rampIn)
      else if (p <= holdEnd) peak = 1
      else peak = 1 - (p - holdEnd) / (rampOutEnd - holdEnd)
    }
    const caption = Math.max(0, (peak - 0.6) / 0.4)

    if (introRef.current) {
      introRef.current.style.opacity = String(1 - peak)
      introRef.current.style.transform = `translateY(${-28 * peak}px)`
    }
    if (captionRef.current) {
      captionRef.current.style.opacity = String(caption)
      captionRef.current.style.transform = `translateY(${10 - 10 * caption}px)`
    }
    if (captionMobileRef.current) {
      captionMobileRef.current.style.opacity = String(caption)
      captionMobileRef.current.style.transform = `translateY(${10 - 10 * caption}px)`
    }
    if (potWrapRef.current) {
      potWrapRef.current.style.transform = `scale(${1 + 0.6 * peak})`
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = String(0.5 + 0.4 * peak)
    }
    if (tagRef.current) {
      tagRef.current.style.opacity = String(1 - peak)
    }
    if (vignetteRef.current) {
      vignetteRef.current.style.opacity = String(0.5 * peak)
    }
    if (cueRef.current) {
      cueRef.current.style.opacity = String(1 - peak)
    }
  }, [])

  const scrubRef = useScrollScrub(onProgress)

  return (
    <section id="home" className="relative bg-papel">
      {/* mobile: plain, static intro — the cinema stage below is pot-only there */}
      <div className="contenedor pb-10 pt-10 lg:hidden">
        <IntroContent />
      </div>

      {/* the cinema stage: pinned while you scroll through it, longer on desktop where the
          side-by-side layout can carry the full intro fade + zoom, shorter on mobile where
          it's just the pot's moment */}
      <div ref={scrubRef} className="relative h-[130vh] lg:h-[320vh]">
        <div className="sticky top-0 flex h-dvh items-center overflow-hidden pb-20 pt-10 sm:pt-16 lg:pt-0">
          {/* deepens at the peak of the scroll-in moment, for a cinematic spotlight feel */}
          <div
            ref={vignetteRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(34,25,19,0.4)_100%)]"
          />

          {/* texture: faint speed lines, drifting slower than the page as you scroll —
              desktop-only, since it's a background flourish that isn't worth a second
              scroll listener on mobile */}
          <div
            ref={linesRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden opacity-[0.1] will-change-transform lg:block"
          >
            <div className="absolute left-0 top-[15%] h-2 w-48 rounded-full bg-tinta" />
            <div className="absolute left-8 top-1/3 h-2 w-28 rounded-full bg-naranja" />
            <div className="absolute right-0 top-1/2 h-2 w-40 rounded-full bg-tinta" />
            <div className="absolute left-16 top-[68%] h-2 w-24 rounded-full bg-naranja" />
            <div className="absolute right-10 top-[82%] h-2 w-36 rounded-full bg-tinta" />
          </div>

          <div className="contenedor relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            {/* desktop-only: the same intro, this time scroll-scrubbed, with the caption taking its place at the peak */}
            <div className="relative hidden lg:block">
              <div ref={introRef} className="will-change-transform">
                <IntroContent />
              </div>
              <div
                ref={captionRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 flex items-center will-change-transform"
              >
                <p className="font-display text-[clamp(2.25rem,5.5vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
                  {combo.momento}
                </p>
              </div>
            </div>

            {/* the pot, the star of the show */}
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div
                ref={glowRef}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-naranja/20 blur-3xl animate-pulse [animation-duration:4s]"
              />
              <div ref={potWrapRef} className="will-change-transform">
                <Pot className="w-full animate-flotar drop-shadow-[0_18px_28px_rgba(34,25,19,0.18)]" animated />
              </div>

              <p
                ref={tagRef}
                className="rotulo absolute -bottom-2 right-2 -rotate-3 rounded-lg bg-tinta px-3 py-2 text-crema will-change-[opacity] sm:right-8"
              >
                {combo.nombre} · {combo.precio}
              </p>

              {/* mobile-only: the caption overlays the pot's own stage, since there's no intro column here to replace */}
              <div
                ref={captionMobileRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-x-0 -top-16 text-center will-change-transform lg:hidden"
              >
                <p className="font-display text-[clamp(1.75rem,8vw,2.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
                  {combo.momento}
                </p>
              </div>
            </div>
          </div>

          <a
            ref={cueRef}
            href="#tray"
            aria-label="Ver el menú del día"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-tinta/30 transition-colors hover:text-naranja"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
