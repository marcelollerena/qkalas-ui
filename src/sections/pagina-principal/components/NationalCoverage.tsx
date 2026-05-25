import { MapPin } from 'lucide-react'
import type { CoberturaBlock } from '../types'

export interface NationalCoverageProps {
  data: CoberturaBlock
}

export function NationalCoverage({ data }: NationalCoverageProps) {
  return (
    <section
      id="abastecimiento"
      className="border-b border-stone-200 bg-white py-20 sm:py-24 lg:py-28 dark:border-stone-800 dark:bg-stone-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700 dark:text-amber-300">
              <span className="h-px w-8 bg-amber-500/70" aria-hidden />
              {data.eyebrow}
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-stone-900 sm:text-4xl lg:text-[2.6rem] dark:text-stone-50">
              {data.titulo}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
              {data.copy}
            </p>

            <dl className="mt-10 space-y-5">
              {data.metricas.map((m) => (
                <div
                  key={m.label}
                  className="flex items-start gap-5 border-l-2 border-amber-500 pl-5"
                >
                  <dt className="min-w-[5rem] font-serif text-3xl text-stone-900 dark:text-stone-50">
                    {m.valor}
                  </dt>
                  <dd>
                    <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                      {m.label}
                    </div>
                    <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                      {m.descripcion}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-gradient-to-br from-stone-50 via-white to-amber-50/60 p-7 sm:p-10 dark:border-stone-800 dark:from-stone-900 dark:via-stone-950 dark:to-amber-950/40">
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.25] dark:opacity-[0.1]"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(120,53,15,0.45) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              />

              <div className="relative flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                    Mapa comercial
                  </div>
                  <h3 className="mt-1 font-serif text-2xl text-stone-900 dark:text-stone-50">
                    Zonas de influencia
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-700 dark:border-stone-700 dark:bg-stone-950/70 dark:text-stone-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden />
                  Activo
                </span>
              </div>

              <div className="relative mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {data.regiones.map((region, idx) => (
                  <article
                    key={region.id}
                    className="group relative flex items-start gap-3 rounded-2xl border border-stone-200/80 bg-white/70 p-4 backdrop-blur transition-colors hover:border-amber-300 dark:border-stone-800/80 dark:bg-stone-900/70 dark:hover:border-amber-500/40"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 ring-1 ring-amber-500/20 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/25">
                      <MapPin className="h-4 w-4" aria-hidden />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-base text-stone-900 dark:text-stone-50">
                          {region.nombre}
                        </h4>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400 dark:text-stone-600">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                        {region.descripcion}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="relative mt-7 flex items-center justify-between rounded-2xl border border-amber-500/30 bg-amber-500/5 px-5 py-4 text-sm dark:bg-amber-400/5">
                <span className="font-serif text-base text-stone-900 dark:text-stone-50">
                  Atención coordinada con clientes empresariales.
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-amber-700 sm:inline dark:text-amber-300">
                  Pedidos recurrentes
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NationalCoverage
