import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

export interface NavItem {
  label: string
  href: string
}

export interface MainNavProps {
  items?: NavItem[]
  ctaLabel?: string
  ctaHref?: string
  onCtaClick?: () => void
}

const DEFAULT_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Productos', href: '#productos' },
  { label: 'Calidad', href: '#calidad' },
  { label: 'Clientes empresariales', href: '#clientes-empresariales' },
  { label: 'Contacto', href: '#contacto' },
]

export function MainNav({
  items = DEFAULT_ITEMS,
  ctaLabel = 'Solicitar información comercial',
  ctaHref = '#contacto',
  onCtaClick,
}: MainNavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  const handleCta = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onCtaClick) {
      event.preventDefault()
      onCtaClick()
    }
    setMenuOpen(false)
  }

  return (
    <header
      className={[
        'sticky top-0 z-40 w-full transition-colors duration-300',
        scrolled
          ? 'bg-stone-50/85 backdrop-blur-md border-b border-stone-200/70 dark:bg-stone-950/75 dark:border-stone-800/70'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-8">
        <a
          href="#inicio"
          aria-label="Ir a inicio"
          className="group flex items-center gap-3"
        >
          <span className="font-serif text-xl tracking-tight text-stone-900 lg:text-2xl dark:text-stone-50">
            QKALA<span className="text-amber-600 dark:text-amber-400">&apos;</span>S
          </span>
          <span className="hidden h-5 w-px bg-stone-300 lg:block dark:bg-stone-700" aria-hidden />
          <span className="hidden items-center gap-1.5 rounded-full border border-stone-200 bg-white/70 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-stone-600 lg:inline-flex dark:border-stone-700 dark:bg-stone-900/70 dark:text-stone-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            30 años
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative rounded-md px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 dark:text-stone-300 dark:hover:text-white dark:focus-visible:ring-offset-stone-950"
            >
              <span className="relative inline-block">
                {item.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" aria-hidden />
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={ctaHref}
            onClick={handleCta}
            className="hidden items-center justify-center rounded-full bg-amber-500 px-5 py-2.5 text-sm font-medium text-stone-950 shadow-sm transition-all hover:bg-amber-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 md:inline-flex dark:focus-visible:ring-offset-stone-950"
          >
            {ctaLabel}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-stone-700 transition-colors hover:bg-stone-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 lg:hidden dark:text-stone-200 dark:hover:bg-stone-800/70"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menú principal">
          <div
            className="absolute inset-0 bg-stone-950/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-hidden
          />
          <div className="relative ml-auto flex h-full w-full max-w-sm flex-col bg-stone-50 shadow-xl dark:bg-stone-950">
            <div className="flex h-16 items-center justify-between border-b border-stone-200 px-5 dark:border-stone-800">
              <span className="font-serif text-xl tracking-tight text-stone-900 dark:text-stone-50">
                QKALA<span className="text-amber-600 dark:text-amber-400">&apos;</span>S
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-stone-700 transition-colors hover:bg-stone-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-stone-200 dark:hover:bg-stone-800/70"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Navegación principal móvil">
              <ul className="flex flex-col gap-1">
                {items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-lg px-3 py-3 font-serif text-lg text-stone-900 transition-colors hover:bg-amber-50 hover:text-amber-700 dark:text-stone-100 dark:hover:bg-amber-500/10 dark:hover:text-amber-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-stone-200 px-5 py-5 dark:border-stone-800">
              <a
                href={ctaHref}
                onClick={handleCta}
                className="inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-5 py-3 text-sm font-medium text-stone-950 transition-colors hover:bg-amber-400"
              >
                {ctaLabel}
              </a>
              <p className="mt-3 text-center text-xs text-stone-500 dark:text-stone-400">
                Atención a clientes empresariales en todo el Perú.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default MainNav
