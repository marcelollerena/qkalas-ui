import type { RazonItem } from '../types'

export interface WhyChooseUsProps {
  items: RazonItem[]
}

export function WhyChooseUs({ items }: WhyChooseUsProps) {
  return (
    <section className="bg-stone-50 py-20 sm:py-24 lg:py-28 dark:bg-stone-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700 dark:text-amber-300">
              <span className="h-px w-8 bg-amber-500/70" aria-hidden />
              Razones
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-stone-900 sm:text-4xl lg:text-[2.75rem] dark:text-stone-50">
              ¿Por qué elegir QKALA&apos;S como proveedor?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
              Cuatro razones concretas para considerar a QKALA&apos;S como un socio comercial estable, formal y orientado al volumen empresarial.
            </p>
          </div>

          <ol className="relative lg:col-span-7">
            <span
              aria-hidden
              className="absolute left-0 top-2 hidden h-[calc(100%-1rem)] w-px bg-stone-200 sm:block dark:bg-stone-800"
            />
            {items.map((item) => (
              <li
                key={item.id}
                className="relative grid grid-cols-1 gap-2 border-b border-stone-200 py-7 first:pt-0 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-8 dark:border-stone-800"
              >
                <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
                  <span className="font-serif text-5xl italic text-amber-600 tabular-nums dark:text-amber-400">
                    {item.indice}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                    Razón
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl leading-snug text-stone-900 sm:text-[1.75rem] dark:text-stone-50">
                    {item.titulo}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.descripcion}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
