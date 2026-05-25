import type { LandingPageProps } from '../types'
import { Hero } from './Hero'
import { ExperienceBlock } from './ExperienceBlock'
import { ValueProposition } from './ValueProposition'
import { ProductCatalog } from './ProductCatalog'
import { BusinessClients } from './BusinessClients'
import { QualityCertifications } from './QualityCertifications'
import { NationalCoverage } from './NationalCoverage'
import { WhyChooseUs } from './WhyChooseUs'
import { CtaBanner } from './CtaBanner'
import { CommercialRequestForm } from './CommercialRequestForm'

export function LandingPage({ data, onSubmit, onCtaClick }: LandingPageProps) {
  const handleCta = () => {
    if (onCtaClick) {
      onCtaClick()
      return
    }
    if (typeof window !== 'undefined') {
      const target = document.getElementById('contacto')
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="font-sans text-stone-900 dark:text-stone-100">
      <Hero data={data.hero} onCtaClick={handleCta} />
      <ExperienceBlock data={data.experience} />
      <ValueProposition items={data.valueBlocks} />
      <ProductCatalog
        productos={data.productos}
        categorias={data.categorias}
        onCtaClick={handleCta}
      />
      <BusinessClients items={data.clientes} />
      <QualityCertifications data={data.calidad} />
      <NationalCoverage data={data.cobertura} />
      <WhyChooseUs items={data.razones} />
      <CtaBanner data={data.ctaBanner} onCtaClick={handleCta} />
      <CommercialRequestForm config={data.formulario} onSubmit={onSubmit} />
    </div>
  )
}

export default LandingPage
