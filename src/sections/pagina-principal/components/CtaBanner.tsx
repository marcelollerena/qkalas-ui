import { ArrowRight } from 'lucide-react'
import type { CtaBannerData } from '../types'

export interface CtaBannerProps {
  data: CtaBannerData
  onCtaClick?: () => void
}

export function CtaBanner({ data, onCtaClick }: CtaBannerProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onCtaClick) {
      e.preventDefault()
      onCtaClick()
    }
  }

  return (
    <section className="relative isolate overflow-hidden bg-amber-500 py-16 sm:py-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(41,17,2,0.55) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden
        className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-950/80">
            <span className="h-px w-8 bg-amber-950/40" aria-hidden />
            {data.eyebrow}
          </span>
          <h2 className="mt-5 font-serif text-3xl leading-[1.05] tracking-[-0.02em] text-amber-950 sm:text-4xl lg:text-[2.6rem]">
            {data.titulo}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-amber-950/85 sm:text-lg">
            {data.subtitulo}
          </p>
        </div>
        <a
          href={data.cta.href}
          onClick={handleClick}
          className="group inline-flex items-center gap-2 rounded-full bg-stone-950 px-7 py-3.5 text-sm font-medium text-amber-50 transition-colors hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-500"
        >
          {data.cta.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </a>
      </div>
    </section>
  )
}

export default CtaBanner
