import type { ExperienceBlockData } from '../types'

export interface ExperienceBlockProps {
  data: ExperienceBlockData
}

export function ExperienceBlock({ data }: ExperienceBlockProps) {
  return (
    <section
      id="nosotros"
      className="border-b border-stone-200 bg-white py-20 sm:py-24 lg:py-28 dark:border-stone-800 dark:bg-stone-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700 dark:text-amber-300">
              <span className="h-px w-8 bg-amber-500/70" aria-hidden />
              {data.eyebrow}
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-stone-900 sm:text-4xl lg:text-[2.75rem] dark:text-stone-50">
              {data.titulo}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="font-serif text-xl leading-relaxed text-stone-700 sm:text-[1.4rem] dark:text-stone-200">
              {data.copy}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
              {data.stats.map((stat) => (
                <div key={stat.label} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-3 top-1 h-full w-px bg-stone-200 dark:bg-stone-800"
                  />
                  <dt className="font-serif text-3xl text-stone-900 tabular-nums sm:text-4xl dark:text-stone-50">
                    {stat.valor}
                  </dt>
                  <dd className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                    {stat.label}
                  </dd>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                    {stat.descripcion}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-stone-200 pt-12 sm:grid-cols-2 lg:grid-cols-4 dark:border-stone-800">
          {data.pilares.map((pilar, idx) => (
            <div key={pilar.titulo} className="relative">
              <span className="font-serif text-xs italic text-amber-700 dark:text-amber-300">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-1 font-serif text-lg text-stone-900 dark:text-stone-50">
                {pilar.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                {pilar.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperienceBlock
