import { lazy, Suspense, useEffect, useState } from 'react'

const SilkCanvas = lazy(() => import('./SilkCanvas'))

// Run the live silk only where it is cheap and welcome: a wide screen with a
// fine pointer, no reduced-motion preference and WebGL available. Everyone
// else sees the still frame that ships in /public.
function useLiveSilk() {
  const [live, setLive] = useState(false)
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const hasWebGL = (() => {
      try {
        return !!document.createElement('canvas').getContext('webgl')
      } catch {
        return false
      }
    })()
    const update = () => setLive(hasWebGL && wide.matches && !reduce.matches)
    update()
    wide.addEventListener('change', update)
    reduce.addEventListener('change', update)
    return () => {
      wide.removeEventListener('change', update)
      reduce.removeEventListener('change', update)
    }
  }, [])
  return live
}

export default function Hero() {
  const live = useLiveSilk()
  const [ready, setReady] = useState(false)

  return (
    <section className="relative flex min-h-[100dvh] w-full items-end overflow-hidden bg-charcoal">
      <img
        src="/silk.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      {live && (
        <div
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${ready ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <SilkCanvas onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
      {/* Soft floor so the words always sit on dark silk */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent" />

      <div className="hero-rise pointer-events-none relative w-full px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto max-w-5xl">
        <img
          src="/logo-white.png"
          alt="Sutera Hijau"
          width={1158}
          height={622}
          className="-ml-[5px] mb-6 h-16 w-auto opacity-90 md:-ml-1.5 md:h-20"
        />
        <h1 className="font-serif text-[2.5rem] leading-[1.05] tracking-[-0.01em] text-white sm:text-6xl md:text-7xl">
          An AI lab in Malaysia.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
          We build AI companions that remember the people they serve, and we train AI models.
          Cyberjaya, since 2017.
        </p>
        </div>
      </div>
    </section>
  )
}
