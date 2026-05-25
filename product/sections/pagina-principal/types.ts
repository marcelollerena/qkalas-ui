/**
 * QKALA'S — Landing page B2B
 *
 * Tipos TypeScript para los datos y props de la sección `pagina-principal`.
 * Todos los strings que ven los usuarios finales están en español.
 */

// ------------------------------------------------------------------
// Enumeraciones
// ------------------------------------------------------------------

export type CategoriaId = 'mozzarella' | 'quesos-madurados' | 'mantequilla'

export type EstadoFormulario = 'idle' | 'sending' | 'success' | 'error'

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------

export interface CtaLink {
  label: string
  href: string
}

// ------------------------------------------------------------------
// Hero
// ------------------------------------------------------------------

export interface HeroBlock {
  badge: string
  titulo: string
  subtitulo: string
  introInstitucional: string
  ctaPrimario: CtaLink
  ctaSecundario: CtaLink
  viñetas: string[]
}

// ------------------------------------------------------------------
// Experiencia / trayectoria
// ------------------------------------------------------------------

export interface StatItem {
  valor: string
  label: string
  descripcion: string
}

export interface PilarItem {
  titulo: string
  descripcion: string
}

export interface ExperienceBlockData {
  eyebrow: string
  titulo: string
  copy: string
  stats: StatItem[]
  pilares: PilarItem[]
}

// ------------------------------------------------------------------
// Propuesta de valor
// ------------------------------------------------------------------

export interface ValueBlockItem {
  id: string
  /** Nombre de un icono de lucide-react (ej. "ShieldCheck", "BadgeCheck", "Leaf"). */
  icono: string
  titulo: string
  descripcion: string
}

// ------------------------------------------------------------------
// Catálogo de productos
// ------------------------------------------------------------------

export interface Categoria {
  id: CategoriaId
  nombre: string
  descripcion: string
}

export interface Producto {
  id: string
  nombre: string
  categoria: CategoriaId
  categoriaLabel: string
  descripcion: string
  presentaciones: string[]
  empaqueAlVacio: boolean
  /** Posición en el orden comercial (1 = más prioritario). */
  prioridad: number
  destacado?: boolean
}

// ------------------------------------------------------------------
// Clientes empresariales
// ------------------------------------------------------------------

export interface ClienteEmpresarial {
  id: string
  nombre: string
  descripcion: string
  /** Nombre de un icono de lucide-react. */
  icono: string
}

// ------------------------------------------------------------------
// Calidad y certificaciones
// ------------------------------------------------------------------

export interface ProcesoCalidad {
  id: string
  /** Nombre de un icono de lucide-react. */
  icono: string
  titulo: string
  descripcion: string
}

export interface CertificacionPlaceholder {
  id: string
  nombre: string
  descripcion: string
  /** URL o data-uri opcional cuando se incorpore el logo oficial. */
  logo?: string
}

export interface CalidadBlock {
  eyebrow: string
  titulo: string
  copy: string
  procesos: ProcesoCalidad[]
  certificaciones: CertificacionPlaceholder[]
  nota?: string
}

// ------------------------------------------------------------------
// Cobertura nacional
// ------------------------------------------------------------------

export interface RegionCobertura {
  id: string
  nombre: string
  descripcion: string
}

export interface MetricaCobertura {
  valor: string
  label: string
  descripcion: string
}

export interface CoberturaBlock {
  eyebrow: string
  titulo: string
  copy: string
  regiones: RegionCobertura[]
  metricas: MetricaCobertura[]
}

// ------------------------------------------------------------------
// Por qué elegir QKALA'S
// ------------------------------------------------------------------

export interface RazonItem {
  id: string
  indice: string
  titulo: string
  descripcion: string
}

// ------------------------------------------------------------------
// CTA intermedio
// ------------------------------------------------------------------

export interface CtaBannerData {
  eyebrow: string
  titulo: string
  subtitulo: string
  cta: CtaLink
}

// ------------------------------------------------------------------
// Formulario
// ------------------------------------------------------------------

export interface CampoFormulario {
  name: string
  label: string
  placeholder: string
}

export interface FormularioConfig {
  eyebrow: string
  titulo: string
  subtitulo: string
  camposRequeridos: CampoFormulario[]
  mensajePlaceholder: string
  privacyLabel: string
  submitLabel: string
  sendingLabel: string
  successTitle: string
  successMessage: string
  errorTitle: string
  errorMessage: string
}

export interface SolicitudComercial {
  nombreCompleto: string
  empresa: string
  telefono: string
  email: string
  mensaje?: string
  aceptaPolitica: boolean
}

// ------------------------------------------------------------------
// Datos completos de la sección
// ------------------------------------------------------------------

export interface LandingPageData {
  hero: HeroBlock
  experience: ExperienceBlockData
  valueBlocks: ValueBlockItem[]
  categorias: Categoria[]
  productos: Producto[]
  clientes: ClienteEmpresarial[]
  calidad: CalidadBlock
  cobertura: CoberturaBlock
  razones: RazonItem[]
  ctaBanner: CtaBannerData
  formulario: FormularioConfig
}

// ------------------------------------------------------------------
// Props del componente exportable
// ------------------------------------------------------------------

export interface LandingPageProps {
  data: LandingPageData
  /** Callback que se invoca cuando un visitante envía el formulario comercial. */
  onSubmit?: (payload: SolicitudComercial) => Promise<void> | void
  /** Callback opcional para clics en cualquier CTA "Solicitar información comercial". */
  onCtaClick?: () => void
}
