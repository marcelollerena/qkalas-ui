import type { ReactNode } from 'react'
import { MainNav, type MainNavProps } from './MainNav'
import { Footer, type FooterProps } from './Footer'

export interface AppShellProps {
  children?: ReactNode
  nav?: MainNavProps
  footer?: FooterProps
  onCtaClick?: () => void
}

export function AppShell({ children, nav, footer, onCtaClick }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased dark:bg-stone-950 dark:text-stone-100">
      <MainNav {...nav} onCtaClick={onCtaClick ?? nav?.onCtaClick} />
      <main className="flex-1">{children}</main>
      <Footer {...footer} />
    </div>
  )
}

export default AppShell
