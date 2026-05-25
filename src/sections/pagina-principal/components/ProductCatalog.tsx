import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { Categoria, CategoriaId, Producto } from '../types'
import { ProductCard } from './ProductCard'

type Filter = 'todos' | CategoriaId

export interface ProductCatalogProps {
  productos: Producto[]
  categorias: Categoria[]
  onCtaClick?: () => void
}

export function ProductCatalog({ productos, categorias, onCtaClick }: ProductCatalogProps) {
  const [filter, setFilter] = useState<Filter>('todos')

  const sorted = useMemo(
    () => [...productos].sort((a, b) => a.prioridad - b.prioridad),
    [productos],
  )

  const visible = useMemo(() => {
    if (filter === 'todos') return sorted
    return sorted.filter((p) => p.categoria === filter)
  }, [sorted, filter])

  const handleCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onCtaClick) {
      e.preventDefault()
      onCtaClick()
    }
  }

  return (
    <section
      id="productos"
      className="border-y border-stone-200 bg-white py-20 sm:py-24 lg:py-28 dark:border-stone-800 dark:bg-stone-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700 dark:text-amber-300">
              <span className="h-px w-8 bg-amber-500/70" aria-hidden />
              Catálogo
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-stone-900 sm:text-4xl lg:text-[2.6rem] dark:text-stone-50">
              Productos lácteos para empresas y canales de distribución.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
              Ofrecemos quesos madurados, mozzarella y mantequilla en presentaciones pensadas para empresas, distribuidores y canales de venta. Todas las presentaciones se entregan empacadas al vacío.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <FilterChip
              label="Todos"
              count={sorted.length}
              active={filter === 'todos'}
              onClick={() => setFilter('todos')}
            />
            {categorias.map((cat) => {
              const count = sorted.filter((p) => p.categoria === cat.id).length
              return (
                <FilterChip
                  key={cat.id}
                  label={cat.nombre}
                  count={count}
                  active={filter === cat.id}
                  onClick={() => setFilter(cat.id)}
                />
              )
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-stone-200 bg-stone-50 px-7 py-7 sm:flex-row sm:items-center dark:border-stone-800 dark:bg-stone-900/60">
          <div>
            <h3 className="font-serif text-xl text-stone-900 sm:text-2xl dark:text-stone-50">
              ¿Necesitas detalles técnicos del catálogo?
            </h3>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
              Comparte tu canal y volumen estimado. Nuestro equipo te envía las fichas de presentación.
            </p>
          </div>
          <a
            href="#contacto"
            onClick={handleCta}
            className="group inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-stone-50 transition-colors hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
          >
            Solicitar información comercial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}

interface FilterChipProps {
  label: string
  count: number
  active: boolean
  onClick: () => void
}

function FilterChip({ label, count, active, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors',
        active
          ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-amber-500 dark:bg-amber-500 dark:text-stone-950'
          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300 dark:hover:border-stone-700',
      ].join(' ')}
    >
      <span>{label}</span>
      <span
        className={[
          'inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1 font-mono text-[10px]',
          active
            ? 'bg-stone-50/20 text-stone-50 dark:bg-stone-950/20 dark:text-stone-950'
            : 'bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400',
        ].join(' ')}
      >
        {count}
      </span>
    </button>
  )
}

export default ProductCatalog
