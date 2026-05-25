import {
  FlaskConical,
  Package,
  ScanLine,
  Sprout,
  type LucideIcon,
} from 'lucide-react'
import type { CalidadBlock } from '../types'

const ICON_MAP: Record<string, LucideIcon> = {
  Sprout,
  FlaskConical,
  Package,
  ScanLine,
}

export interface QualityCertificationsProps {
  data: CalidadBlock
}

export function QualityCertifications({ data }: QualityCertificationsProps) {
  return (
    <section
      id="calidad"
      className="relative isolate overflow-hidden bg-stone-900 py-20 text-stone-100 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-[-10%] h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-300">
              <span className="h-px w-8 bg-amber-300/70" aria-hidden />
              {data.eyebrow}
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-stone-50 sm:text-4xl lg:text-[2.6rem]">
              {data.titulo}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-300 sm:text-lg">
              {data.copy}
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.procesos.map((proceso) => {
                const Icon = ICON_MAP[proceso.icono] ?? Package
                return (
                  <li
                    key={proceso.id}
                    className="group relative overflow-hidden rounded-2xl border border-stone-700/80 bg-stone-950/40 p-5 transition-colors hover:border-amber-400/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300 ring-1 ring-amber-400/25">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="font-serif text-lg text-stone-50">{proceso.titulo}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-stone-400">
                      {proceso.descripcion}
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-stone-800 pt-12">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <h3 className="font-serif text-2xl text-stone-50 sm:text-3xl">
              Procesos avalados por estándares formales.
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-stone-400">
              {data.nota ?? 'Los sellos oficiales se incorporarán en una actualización futura sin afectar el diseño.'}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {data.certificaciones.map((cert) => (
              <li
                key={cert.id}
                className="group relative flex flex-col items-center gap-3 rounded-2xl border border-dashed border-stone-700 bg-stone-950/40 p-5 text-center transition-colors hover:border-amber-400/60"
              >
                <div className="relative flex h-20 w-20 items-center justify-center">
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-amber-400/40"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-2 rounded-full border border-amber-400/25"
                  />
                  <span className="font-serif text-xs uppercase tracking-[0.18em] text-amber-300">
                    Sello
                  </span>
                </div>
                <h4 className="font-serif text-sm text-stone-50">{cert.nombre}</h4>
                <p className="text-xs leading-relaxed text-stone-400">{cert.descripcion}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default QualityCertifications
