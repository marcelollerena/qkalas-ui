import { useEffect } from 'react'
import { AppShell } from './components/AppShell'

const FONT_LINKS: { id: string; href: string }[] = [
  {
    id: 'qkalas-fonts-inter',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
  },
  {
    id: 'qkalas-fonts-fraunces',
    href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&display=swap',
  },
]

function useGoogleFonts() {
  useEffect(() => {
    const preconnect1 = document.createElement('link')
    preconnect1.rel = 'preconnect'
    preconnect1.href = 'https://fonts.googleapis.com'
    const preconnect2 = document.createElement('link')
    preconnect2.rel = 'preconnect'
    preconnect2.href = 'https://fonts.gstatic.com'
    preconnect2.crossOrigin = 'anonymous'
    document.head.appendChild(preconnect1)
    document.head.appendChild(preconnect2)

    const added = FONT_LINKS.filter((f) => !document.getElementById(f.id)).map((f) => {
      const link = document.createElement('link')
      link.id = f.id
      link.rel = 'stylesheet'
      link.href = f.href
      document.head.appendChild(link)
      return link
    })

    return () => {
      preconnect1.remove()
      preconnect2.remove()
      added.forEach((l) => l.remove())
    }
  }, [])
}

export default function ShellPreview() {
  useGoogleFonts()

  return (
    <div
      style={{
        ['--font-sans' as string]: '"Inter", system-ui, sans-serif',
        ['--font-serif' as string]: '"Fraunces", "Georgia", serif',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <style>{`
        .font-sans { font-family: var(--font-sans); }
        .font-serif { font-family: var(--font-serif); font-feature-settings: "ss01"; letter-spacing: -0.01em; }
      `}</style>
      <AppShell
        onCtaClick={() => {
          // In a real app this would scroll to or open the lead form.
          // eslint-disable-next-line no-console
          console.log('CTA clicked: Solicitar información comercial')
        }}
      >
        <section
          id="inicio"
          className="mx-auto flex max-w-5xl flex-col items-start gap-8 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-3 py-1 text-xs uppercase tracking-[0.18em] text-stone-600 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            Proveedor B2B con 30 años de trayectoria
          </span>
          <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-stone-50">
            Quesos QKALA<span className="text-amber-600 dark:text-amber-400">&apos;</span>S,
            <br />
            tradición en cada bocado.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
            Productos lácteos naturales, estandarizados y certificados para empresas que buscan calidad, confianza y abastecimiento seguro. Esta vista previa muestra solo el header y el footer institucional — el contenido de la página vive dentro del shell.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-medium text-stone-950 transition-colors hover:bg-amber-400"
            >
              Solicitar información comercial
            </a>
            <a
              href="#productos"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white/60 px-6 py-3 text-sm font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-white dark:border-stone-700 dark:bg-stone-900/40 dark:text-stone-100 dark:hover:bg-stone-900"
            >
              Ver productos
            </a>
          </div>
        </section>
      </AppShell>
    </div>
  )
}
