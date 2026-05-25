import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

export interface FooterLink {
  label: string
  href: string
}

export interface FooterProps {
  navLinks?: FooterLink[]
  contactEmail?: string
  contactPhone?: string
  contactAddress?: string
  socials?: Array<{ name: 'facebook' | 'instagram' | 'linkedin'; href: string }>
  legalName?: string
  brandName?: string
  year?: number
}

const DEFAULT_NAV: FooterLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Productos', href: '#productos' },
  { label: 'Clientes empresariales', href: '#clientes-empresariales' },
  { label: 'Calidad', href: '#calidad' },
  { label: 'Contacto', href: '#contacto' },
]

const DEFAULT_SOCIALS: FooterProps['socials'] = [
  { name: 'facebook', href: '#' },
  { name: 'instagram', href: '#' },
  { name: 'linkedin', href: '#' },
]

const SOCIAL_ICONS = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
}

const SOCIAL_LABELS = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
}

export function Footer({
  navLinks = DEFAULT_NAV,
  contactEmail = 'ventas@qkalas.com.pe',
  contactPhone = '+51 000 000 000',
  contactAddress = 'Sur del Perú',
  socials = DEFAULT_SOCIALS,
  legalName = 'L C CHEESE KALAS E.I.R.L.',
  brandName = 'QKALA’S',
  year = new Date().getFullYear(),
}: FooterProps) {
  return (
    <footer className="bg-stone-950 text-stone-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-serif text-3xl tracking-tight text-stone-50">
                QKALA<span className="text-amber-400">&apos;</span>S
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-700/80 bg-stone-900/60 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-stone-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                30 años
              </span>
            </div>
            <p className="mt-5 max-w-md font-serif text-xl leading-snug text-stone-100">
              Quesos QKALA&apos;S, tradición en cada bocado.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-400">
              Proveedor lácteo B2B con tres décadas de trayectoria. Productos naturales, estandarizados y certificados para empresas, distribuidores e instituciones a nivel nacional.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300/90">
              Navegación
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-stone-300 transition-colors hover:text-amber-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300/90">
              Contacto comercial
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3 text-stone-300">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/80" aria-hidden />
                <a
                  href={`mailto:${contactEmail}`}
                  className="break-all transition-colors hover:text-amber-300"
                >
                  {contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-3 text-stone-300">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/80" aria-hidden />
                <a
                  href={`tel:${contactPhone.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-amber-300"
                >
                  {contactPhone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-stone-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/80" aria-hidden />
                <span>{contactAddress}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300/90">
              Síguenos
            </h3>
            <ul className="mt-5 flex items-center gap-2">
              {socials?.map((social) => {
                const Icon = SOCIAL_ICONS[social.name]
                const label = SOCIAL_LABELS[social.name]
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      aria-label={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-800 bg-stone-900/60 text-stone-300 transition-colors hover:border-amber-400/60 hover:bg-stone-900 hover:text-amber-300"
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                    </a>
                  </li>
                )
              })}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-stone-500">
              Atención comercial de lunes a sábado para clientes empresariales.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-xs text-stone-500">
            © {year} {legalName} — {brandName}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-5 text-xs">
            <a href="#" className="text-stone-400 transition-colors hover:text-amber-300">
              Política de privacidad
            </a>
            <span className="h-3 w-px bg-stone-800" aria-hidden />
            <a href="#" className="text-stone-400 transition-colors hover:text-amber-300">
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
