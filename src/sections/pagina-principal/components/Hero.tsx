import { ArrowRight, Check } from 'lucide-react'
import type { HeroBlock } from '../types'

export interface HeroProps {
  data: HeroBlock
  onCtaClick?: () => void
}

export function Hero({ data, onCtaClick }: HeroProps) {
  const titleParts = data.titulo.split(/,\s*/)
  const lead = titleParts[0] ?? data.titulo
  const tail = titleParts.slice(1).join(', ')

  const handlePrimary = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onCtaClick) {
      e.preventDefault()
      onCtaClick()
    }
  }

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden border-b border-stone-200/70 bg-stone-50 pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-36 dark:border-stone-800/60 dark:bg-stone-950"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-15%] h-[520px] w-[520px] rounded-full bg-amber-300/30 blur-3xl dark:bg-amber-500/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-[-10%] h-[420px] w-[420px] rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-500/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(closest-side,white,transparent)] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          color: '#78716c',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-700 shadow-sm backdrop-blur dark:border-stone-700/80 dark:bg-stone-900/70 dark:text-stone-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            {data.badge}
          </span>

          <h1 className="mt-8 font-serif text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-stone-900 sm:text-6xl lg:text-7xl dark:text-stone-50">
            <span className="block">{lead},</span>
            {tail ? (
              <span className="block">
                <em className="not-italic font-serif italic text-amber-700 dark:text-amber-300">
                  {tail}
                </em>
                <span aria-hidden>.</span>
              </span>
            ) : null}
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-stone-700 sm:text-lg dark:text-stone-300">
            {data.subtitulo}
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-stone-500 sm:text-[15px] dark:text-stone-400">
            {data.introInstitucional}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={data.ctaPrimario.href}
              onClick={handlePrimary}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-medium text-stone-950 shadow-sm transition-all hover:bg-amber-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 dark:focus-visible:ring-offset-stone-950"
            >
              {data.ctaPrimario.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a
              href={data.ctaSecundario.href}
              className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white/60 px-6 py-3 text-sm font-medium text-stone-800 transition-all hover:border-stone-400 hover:bg-white dark:border-stone-700 dark:bg-stone-900/40 dark:text-stone-100 dark:hover:bg-stone-900"
            >
              {data.ctaSecundario.label}
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-3 text-sm text-stone-700 sm:grid-cols-3 sm:gap-6 dark:text-stone-300">
            {data.viñetas.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-[0_30px_60px_-30px_rgba(120,53,15,0.35)] dark:border-stone-800 dark:bg-stone-900 dark:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <div className="relative h-72 overflow-hidden bg-gradient-to-br from-amber-200 via-amber-100 to-stone-100 sm:h-80 dark:from-amber-900/60 dark:via-amber-950/40 dark:to-stone-900">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.35] mix-blend-multiply dark:opacity-[0.2]"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(120,53,15,0.45) 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-amber-900/80 dark:text-amber-200/80">
                    Desde 1996
                  </span>
                  <span className="mt-2 font-serif text-[7rem] leading-none tracking-tight text-amber-900 sm:text-[8.5rem] dark:text-amber-100">
                    30
                  </span>
                  <span className="mt-1 font-serif text-xl italic text-amber-900/90 dark:text-amber-200/90">
                    años de trayectoria
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-stone-200 dark:divide-stone-800">
                {[
                  { value: '9', label: 'Productos' },
                  { value: '11', label: 'Canales' },
                  { value: '3', label: 'Familias' },
                ].map((stat) => (
                  <div key={stat.label} className="px-3 py-4 text-center">
                    <div className="font-serif text-2xl text-stone-900 dark:text-stone-50">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
