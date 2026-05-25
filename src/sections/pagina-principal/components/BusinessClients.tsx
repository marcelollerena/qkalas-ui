import {
  BedDouble,
  Building2,
  ChefHat,
  Coffee,
  Landmark,
  Network,
  ShoppingCart,
  Store,
  Truck,
  Utensils,
  Wheat,
  type LucideIcon,
} from 'lucide-react'
import type { ClienteEmpresarial } from '../types'

const ICON_MAP: Record<string, LucideIcon> = {
  Building2,
  Truck,
  Landmark,
  BedDouble,
  Utensils,
  Coffee,
  ShoppingCart,
  Store,
  Wheat,
  ChefHat,
  Network,
}

export interface BusinessClientsProps {
  items: ClienteEmpresarial[]
}

export function BusinessClients({ items }: BusinessClientsProps) {
  return (
    <section
      id="clientes-empresariales"
      className="relative bg-stone-50 py-20 sm:py-24 lg:py-28 dark:bg-stone-900/40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18] dark:opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(120,53,15,0.18) 1px, transparent 1px)',
          backgroundSize: '90px 100%',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700 dark:text-amber-300">
              <span className="h-px w-8 bg-amber-500/70" aria-hidden />
              Canales atendidos
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-stone-900 sm:text-4xl lg:text-[2.6rem] dark:text-stone-50">
              Atendemos empresas, distribuidores e instituciones.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
              Trabajamos con empresas que necesitan productos lácteos confiables, de calidad constante y con capacidad de abastecimiento. Nuestra experiencia nos permite atender diversos canales comerciales con una propuesta segura, formal y orientada al volumen.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm text-stone-600 dark:text-stone-400">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/15 font-serif text-sm text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                11
              </span>
              <span>Canales de cliente cubiertos hoy.</span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 lg:gap-4">
              {items.map((item, idx) => {
                const Icon = ICON_MAP[item.icono] ?? Building2
                return (
                  <li key={item.id}>
                    <article className="group relative flex h-full flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-[0_18px_36px_-24px_rgba(120,53,15,0.25)] dark:border-stone-800 dark:bg-stone-950/60 dark:hover:border-amber-500/40">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100 text-stone-700 transition-colors group-hover:bg-amber-500/10 group-hover:text-amber-700 dark:bg-stone-900 dark:text-stone-300 dark:group-hover:bg-amber-400/15 dark:group-hover:text-amber-300">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400 dark:text-stone-600">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-serif text-base text-stone-900 dark:text-stone-50">
                          {item.nombre}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                          {item.descripcion}
                        </p>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BusinessClients
