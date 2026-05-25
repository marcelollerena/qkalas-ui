import type { Producto } from '../types'

export interface ProductCardProps {
  product: Producto
}

const CATEGORY_VISUAL: Record<
  Producto['categoria'],
  { gradient: string; mark: string }
> = {
  mozzarella: {
    gradient: 'from-stone-100 via-stone-50 to-amber-50',
    mark: 'M',
  },
  'quesos-madurados': {
    gradient: 'from-amber-100 via-amber-50 to-stone-50',
    mark: 'Q',
  },
  mantequilla: {
    gradient: 'from-yellow-100 via-amber-50 to-stone-50',
    mark: 'B',
  },
}

const CATEGORY_VISUAL_DARK: Record<Producto['categoria'], string> = {
  mozzarella: 'dark:from-stone-800 dark:via-stone-900 dark:to-amber-950/60',
  'quesos-madurados': 'dark:from-amber-900/40 dark:via-amber-950/60 dark:to-stone-900',
  mantequilla: 'dark:from-yellow-900/30 dark:via-amber-950/60 dark:to-stone-900',
}

export function ProductCard({ product }: ProductCardProps) {
  const visual = CATEGORY_VISUAL[product.categoria]
  const visualDark = CATEGORY_VISUAL_DARK[product.categoria]

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-[0_24px_48px_-24px_rgba(120,53,15,0.22)] dark:border-stone-800 dark:bg-stone-950/60 dark:hover:border-amber-500/40">
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${visual.gradient} ${visualDark}`}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.35] mix-blend-multiply dark:opacity-[0.2]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(120,53,15,0.4) 1px, transparent 1px)',
            backgroundSize: '10px 10px',
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-stone-700 backdrop-blur dark:bg-stone-900/70 dark:text-stone-200">
              {product.categoriaLabel}
            </span>
            {product.destacado ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-stone-950">
                Destacado
              </span>
            ) : null}
          </div>
          <div>
            <span className="font-serif text-[2rem] leading-none text-amber-900/30 sm:text-[2.5rem] dark:text-amber-100/20">
              {visual.mark}
            </span>
            <div className="mt-1 font-serif text-xl tracking-tight text-stone-900 sm:text-2xl dark:text-stone-50">
              {product.nombre}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {product.descripcion}
        </p>
        <div className="mt-5">
          <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-500">
            Presentaciones
          </div>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {product.presentaciones.map((p) => (
              <li
                key={p}
                className="inline-flex items-center rounded-md border border-stone-200 bg-stone-50 px-2 py-1 font-mono text-[11px] text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          {product.empaqueAlVacio ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              Empaque al vacío
            </span>
          ) : <span />}
          <a
            href="#contacto"
            className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 transition-colors hover:text-amber-700 dark:text-stone-300 dark:hover:text-amber-300"
          >
            Solicitar info
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
