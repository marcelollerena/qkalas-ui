import { BadgeCheck, Leaf, ShieldCheck, type LucideIcon } from 'lucide-react'
import type { ValueBlockItem } from '../types'

const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  BadgeCheck,
  Leaf,
}

export interface ValuePropositionProps {
  items: ValueBlockItem[]
  titulo?: string
  subtitulo?: string
}

export function ValueProposition({
  items,
  titulo = 'Un proveedor seguro para empresas que buscan calidad y continuidad',
  subtitulo = 'Tres pilares que sostienen nuestra propuesta comercial para clientes empresariales.',
}: ValuePropositionProps) {
  return (
    <section className="bg-stone-50 py-20 sm:py-24 lg:py-28 dark:bg-stone-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700 dark:text-amber-300">
            <span className="h-px w-8 bg-amber-500/70" aria-hidden />
            Propuesta de valor
          </span>
          <h2 className="mt-5 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-stone-900 sm:text-4xl lg:text-[2.6rem] dark:text-stone-50">
            {titulo}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {subtitulo}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {items.map((item, idx) => {
            const Icon = ICON_MAP[item.icono] ?? ShieldCheck
            return (
              <article
                key={item.id}
                className="group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-stone-200 bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-[0_24px_48px_-24px_rgba(120,53,15,0.25)] dark:border-stone-800 dark:bg-stone-950/60 dark:hover:border-amber-500/40 dark:hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)]"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-1 w-12 bg-amber-500 transition-all duration-300 group-hover:w-20"
                />
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-700 ring-1 ring-amber-500/20 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/25">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="font-serif text-sm italic text-stone-400 dark:text-stone-600">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-xl leading-tight text-stone-900 sm:text-2xl dark:text-stone-50">
                    {item.titulo}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.descripcion}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ValueProposition
