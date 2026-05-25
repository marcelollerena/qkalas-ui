import { useEffect } from 'react'
import data from '../../../product/sections/pagina-principal/data.json'
import type { LandingPageData, SolicitudComercial } from './types'
import { LandingPage } from './components'

const FONT_LINKS: { id: string; href: string }[] = [
  {
    id: 'qkalas-fonts-inter',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
  },
  {
    id: 'qkalas-fonts-fraunces',
    href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400;1,9..144,500;1,9..144,600&display=swap',
  },
  {
    id: 'qkalas-fonts-mono',
    href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap',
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

export default function PaginaPrincipal() {
  useGoogleFonts()

  const handleSubmit = async (payload: SolicitudComercial) => {
    // Demo handler — in production this would call the commercial backend
    // (email, CRM, WhatsApp integration). Here we just simulate a delay.
    // eslint-disable-next-line no-console
    console.log('[QKALA\'S] Solicitud comercial recibida:', payload)
    await new Promise((r) => setTimeout(r, 800))
  }

  return (
    <div
      style={{
        ['--font-sans' as string]: '"Inter", system-ui, sans-serif',
        ['--font-serif' as string]: '"Fraunces", "Iowan Old Style", "Georgia", serif',
        ['--font-mono' as string]: '"JetBrains Mono", "ui-monospace", monospace',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <style>{`
        .font-sans { font-family: var(--font-sans); }
        .font-serif { font-family: var(--font-serif); font-feature-settings: "ss01"; letter-spacing: -0.01em; }
        .font-mono { font-family: var(--font-mono); }
      `}</style>
      <LandingPage
        data={data as unknown as LandingPageData}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
