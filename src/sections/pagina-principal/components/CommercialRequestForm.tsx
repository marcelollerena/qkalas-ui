import { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import type { EstadoFormulario, FormularioConfig, SolicitudComercial } from '../types'

export interface CommercialRequestFormProps {
  config: FormularioConfig
  onSubmit?: (payload: SolicitudComercial) => Promise<void> | void
}

const EMPTY: SolicitudComercial = {
  nombreCompleto: '',
  empresa: '',
  telefono: '',
  email: '',
  mensaje: '',
  aceptaPolitica: false,
}

export function CommercialRequestForm({ config, onSubmit }: CommercialRequestFormProps) {
  const [form, setForm] = useState<SolicitudComercial>(EMPTY)
  const [state, setState] = useState<EstadoFormulario>('idle')

  const update = <K extends keyof SolicitudComercial>(key: K, value: SolicitudComercial[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('sending')
    try {
      if (onSubmit) {
        await onSubmit(form)
      } else {
        await new Promise((r) => setTimeout(r, 700))
      }
      setState('success')
    } catch {
      setState('error')
    }
  }

  const required = (label: string) => (
    <>
      {label} <span className="text-amber-600 dark:text-amber-400">*</span>
    </>
  )

  return (
    <section
      id="contacto"
      className="relative bg-gradient-to-b from-stone-100 via-stone-50 to-white py-20 sm:py-24 lg:py-28 dark:from-stone-900 dark:via-stone-950 dark:to-stone-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-700 dark:text-amber-300">
              <span className="h-px w-8 bg-amber-500/70" aria-hidden />
              {config.eyebrow}
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-stone-900 sm:text-4xl lg:text-[2.6rem] dark:text-stone-50">
              {config.titulo}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
              {config.subtitulo}
            </p>

            <div className="mt-10 space-y-5 border-t border-stone-200 pt-8 text-sm dark:border-stone-800">
              <FactRow eyebrow="Atención" value="Lunes a sábado · horario comercial" />
              <FactRow eyebrow="Cobertura" value="Atención coordinada a nivel nacional" />
              <FactRow
                eyebrow="Foco"
                value="Distribuidores, HORECA, retail moderno e instituciones"
              />
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-[0_30px_80px_-40px_rgba(120,53,15,0.35)] dark:border-stone-800 dark:bg-stone-950">
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500"
              />
              <form onSubmit={handleSubmit} className="space-y-8 p-7 sm:p-10">
                <fieldset disabled={state === 'sending'} className="contents">
                  <div>
                    <Legend>Datos de contacto</Legend>
                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field label={required('Nombre completo')}>
                        <input
                          required
                          value={form.nombreCompleto}
                          onChange={(e) => update('nombreCompleto', e.target.value)}
                          placeholder="Ej. María Fernández"
                          className={inputClass}
                        />
                      </Field>
                      <Field label={required('Empresa')}>
                        <input
                          required
                          value={form.empresa}
                          onChange={(e) => update('empresa', e.target.value)}
                          placeholder="Razón social o nombre comercial"
                          className={inputClass}
                        />
                      </Field>
                      <Field label={required('Teléfono / WhatsApp')}>
                        <input
                          required
                          value={form.telefono}
                          onChange={(e) => update('telefono', e.target.value)}
                          placeholder="+51 999 999 999"
                          className={inputClass}
                        />
                      </Field>
                      <Field label={required('Correo electrónico')}>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          placeholder="nombre@empresa.com"
                          className={inputClass}
                        />
                      </Field>
                    </div>
                  </div>

                  <div>
                    <Legend>Mensaje (opcional)</Legend>
                    <Field label="Comparte cualquier detalle relevante" hideLabel>
                      <textarea
                        value={form.mensaje ?? ''}
                        onChange={(e) => update('mensaje', e.target.value)}
                        placeholder={config.mensajePlaceholder}
                        rows={4}
                        className={textareaClass}
                      />
                    </Field>
                  </div>

                  <label className="flex items-start gap-3 text-sm text-stone-600 dark:text-stone-400">
                    <input
                      type="checkbox"
                      required
                      checked={form.aceptaPolitica}
                      onChange={(e) => update('aceptaPolitica', e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-stone-300 text-amber-600 accent-amber-500 focus-visible:ring-amber-500 dark:border-stone-700 dark:bg-stone-900"
                    />
                    <span>{config.privacyLabel}</span>
                  </label>

                  <div className="flex flex-col items-stretch justify-between gap-4 border-t border-stone-200 pt-6 sm:flex-row sm:items-center dark:border-stone-800">
                    <p className="text-xs text-stone-500 dark:text-stone-500">
                      Los campos marcados con <span className="text-amber-600 dark:text-amber-400">*</span> son obligatorios.
                    </p>
                    <button
                      type="submit"
                      disabled={state === 'sending'}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-7 py-3 text-sm font-medium text-stone-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {state === 'sending' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                          {config.sendingLabel}
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden />
                          {config.submitLabel}
                        </>
                      )}
                    </button>
                  </div>
                </fieldset>

                {state === 'success' ? (
                  <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm dark:border-emerald-500/30 dark:bg-emerald-500/10">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
                    <div>
                      <div className="font-serif text-base text-emerald-900 dark:text-emerald-100">
                        {config.successTitle}
                      </div>
                      <p className="mt-1 text-emerald-800 dark:text-emerald-200">{config.successMessage}</p>
                    </div>
                  </div>
                ) : null}

                {state === 'error' ? (
                  <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm dark:border-red-500/30 dark:bg-red-500/10">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden />
                    <div>
                      <div className="font-serif text-base text-red-900 dark:text-red-100">
                        {config.errorTitle}
                      </div>
                      <p className="mt-1 text-red-800 dark:text-red-200">{config.errorMessage}</p>
                    </div>
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

interface FieldProps {
  label: React.ReactNode
  children: React.ReactNode
  hideLabel?: boolean
}

function Field({ label, children, hideLabel }: FieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span
        className={[
          'text-[11px] font-medium uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400',
          hideLabel ? 'sr-only' : '',
        ].join(' ')}
      >
        {label}
      </span>
      {children}
    </label>
  )
}

interface LegendProps {
  children: React.ReactNode
}

function Legend({ children }: LegendProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-serif text-lg text-stone-900 dark:text-stone-50">{children}</span>
      <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" aria-hidden />
    </div>
  )
}

interface FactRowProps {
  eyebrow: string
  value: string
}

function FactRow({ eyebrow, value }: FactRowProps) {
  return (
    <div>
      <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
        {eyebrow}
      </div>
      <div className="mt-1 font-serif text-base text-stone-900 dark:text-stone-100">{value}</div>
    </div>
  )
}

const inputClass =
  'block w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-400'

const textareaClass =
  'block w-full resize-y rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-400'

export default CommercialRequestForm
