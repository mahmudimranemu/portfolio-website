/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { HeadContent, Link, Outlet, Scripts, createRootRoute, useMatches } from '@tanstack/react-router'
import { AskEmu } from '../components/AskEmu'
import { Footer, FloatingWhatsApp, Header } from '../components/Chrome'
import { SmoothScroll } from '../components/SmoothScroll'
import { buttonClass } from '../components/ui/Button'
import { site } from '../content/site'
import { motionBootScript } from '../lib/motion'
import { seo } from '../lib/seo'
import appCss from '../styles/app.css?url'

export const Route = createRootRoute({
  head: () => {
    const base = seo({ title: `${site.name} | ${site.tagline}`, description: site.description, path: '/' })
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#FAFAFA' },
        ...base.meta,
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      ],
      scripts: [{ children: motionBootScript }],
    }
  },
  component: RootComponent,
  notFoundComponent: NotFound,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  // UK-market pages set `staticData: { lang: 'en-GB' }` on their route.
  const lang = useMatches({ select: (matches) => [...matches].reverse().find((m) => m.staticData?.lang)?.staticData.lang ?? 'en' })

  return (
    // The head script adds a class to <html> before hydration.
    <html lang={lang} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="tone-light">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <AskEmu />
        <Scripts />
      </body>
    </html>
  )
}

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    lang?: 'en-GB'
  }
}

function NotFound() {
  return (
    <div className="mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-5 md:px-10">
      <p className="label text-muted">404</p>
      <h1 className="display mt-5 text-[clamp(2.125rem,5.6vw,4.75rem)]">This page does not exist.</h1>
      <div className="mt-9">
        <Link to="/" className={buttonClass('primary')}>
          Back to the home page
        </Link>
      </div>
    </div>
  )
}
