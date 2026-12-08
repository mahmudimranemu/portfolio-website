import { useEffect, useId, useRef, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { publishedIndustries } from '../content/industries'
import { MQ, gsap } from '../lib/motion'
import { mailtoUrl, site, whatsappUrl } from '../content/site'
import { IndustryTile, tileProps } from './blocks/IndustryTile'
import { buttonClass, openBookCall } from './ui/Button'
import { Media } from './ui/Media'
import { PathLink } from './ui/PathLink'
import { media, pageFolder } from '../lib/media'
import { cx } from './ui/cx'

type Open = 'none' | 'industries' | 'mobile'

// Items inside the black pill: white text, the active one becomes a white pill with dark text.
const pillItem =
  'inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-paper/80 transition-colors duration-300 not-aria-[current=page]:not-aria-expanded:hover:text-paper aria-[current=page]:bg-paper aria-[current=page]:text-ink aria-expanded:bg-paper aria-expanded:text-ink'
const mobileItem = 'display block border-b border-line py-5 text-3xl'

/**
 * Header: IMRAN on the left, a black pill menu in the middle (Home, Work, Industry, About)
 * and a Start a project button on the right that stays visible on every screen size.
 * Desktop: the Industry mega menu opens on click and closes on Escape, a click outside or navigation.
 * Phones: a menu button opens a full-width list; industries are listed with a small tile, one tap each.
 */
export function Header() {
  const [open, setOpen] = useState<Open>('none')
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const mobileId = useId()
  const location = useRouterState({ select: (s) => `${s.location.pathname}${s.location.hash}` })

  // Close on navigation.
  useEffect(() => setOpen('none'), [location])

  useEffect(() => {
    if (open === 'none') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen('none')
      trigger.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen('none')
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  // Tiles rise in when the mega menu opens.
  useEffect(() => {
    if (open !== 'industries' || !panel.current || !window.matchMedia(MQ.motion).matches) return
    gsap.fromTo(panel.current.querySelectorAll('li'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' })
  }, [open])

  const close = () => setOpen('none')

  return (
    <header ref={header} className="tone-light fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 text-fg backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 md:px-10 lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" aria-label={`${site.nav.logo}, ${site.nav.tagline}`} className="grid w-max justify-self-start">
          <span className="text-[2rem] leading-none font-semibold tracking-tight">{site.nav.logo}</span>
          {/* One span per character, spread edge to edge so the line is exactly as wide as the name. */}
          <span className="mt-1 flex justify-between text-[0.5rem] leading-none font-medium text-muted" aria-hidden="true">
            {[...site.nav.tagline].map((char, i) => (
              <span key={i}>{char === ' ' ? '\u00a0' : char}</span>
            ))}
          </span>
        </Link>

        <nav aria-label="Main" className="tone-dark hidden items-center gap-1 rounded-full bg-ink p-1 lg:flex">
          <Link to="/" aria-label={site.nav.home} className={pillItem} activeOptions={{ exact: true, includeHash: false }}>
            <HomeIcon />
          </Link>
          <Link to="/work" className={pillItem}>
            {site.nav.work}
          </Link>
          <button
            ref={trigger}
            type="button"
            aria-expanded={open === 'industries'}
            aria-controls={panelId}
            onClick={() => setOpen((o) => (o === 'industries' ? 'none' : 'industries'))}
            className={cx(pillItem, 'cursor-pointer')}
          >
            {site.nav.industries}
            <Chevron open={open === 'industries'} />
          </button>
          <Link to="/about" className={pillItem}>
            {site.nav.about}
          </Link>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <Link to="/contact" onClick={openBookCall(site.nav.cta)} className={buttonClass('primary', 'min-h-10 px-5 py-2 text-[0.8125rem]')}>
            {site.nav.cta}
          </Link>
          <button
            type="button"
            aria-expanded={open === 'mobile'}
            aria-controls={mobileId}
            aria-label={open === 'mobile' ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => (o === 'mobile' ? 'none' : 'mobile'))}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line lg:hidden"
          >
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span className={cx('absolute left-0 h-px w-4 bg-fg transition-transform duration-300', open === 'mobile' ? 'top-1.5 rotate-45' : 'top-0.5')} />
              <span className={cx('absolute left-0 h-px w-4 bg-fg transition-transform duration-300', open === 'mobile' ? 'top-1.5 -rotate-45' : 'top-2.5')} />
            </span>
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      {open === 'industries' && (
      <div ref={panel} id={panelId} className="tone-light absolute inset-x-0 top-full border-b border-line bg-paper shadow-[0_24px_60px_rgb(0_0_0/0.08)] max-lg:hidden">
        <div className="mx-auto max-w-7xl px-10 py-10">
          <p className="label text-muted">{site.nav.industries}</p>
          <ul className="mt-6 grid grid-cols-4 gap-6">
            {publishedIndustries.map((industry, i) => (
              <li key={industry.slug}>
                <IndustryTile {...tileProps(industry, i)} line={industry.tile} onNavigate={close} />
              </li>
            ))}
          </ul>
          <Link to="/contact" onClick={close} className="label mt-8 inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
            {site.nav.notSure} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      )}

      {/* Phone menu. Positioned against the header: its backdrop blur makes it the containing block. */}
      {open === 'mobile' && (
      <div id={mobileId} data-lenis-prevent className="tone-light absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-y-auto bg-paper lg:hidden">
        <nav aria-label="Mobile" className="px-5 pb-16">
          <Link to="/" onClick={close} className={mobileItem}>
            {site.nav.home}
          </Link>
          <Link to="/work" onClick={close} className={mobileItem}>
            {site.nav.work}
          </Link>
          <div className="border-b border-line py-5">
            <p className="label text-muted">{site.nav.industries}</p>
            <ul className="mt-4 space-y-1">
              {publishedIndustries.map((industry) => (
                <li key={industry.slug}>
                  <PathLink to={industry.path} onClick={close} className="flex items-center gap-4 py-2.5">
                    {media(`${pageFolder(industry.path)}/tile`) ? (
                      <Media slot={`${pageFolder(industry.path)}/tile`} label="" className="size-12 shrink-0 border border-line" />
                    ) : (
                      <span className="grid size-12 shrink-0 place-items-center border border-line bg-fg/[0.06] font-mono text-xs text-muted" aria-hidden="true">
                        {industry.name.slice(0, 2)}
                      </span>
                    )}
                    <span>
                      <span className="block text-lg font-medium">
                        {industry.name}
                        {industry.tag && <span className="label ml-2 border border-current px-1 py-0.5 text-[0.625rem] text-muted">{industry.tag}</span>}
                      </span>
                      <span className="block text-sm text-muted">{industry.tile}</span>
                    </span>
                  </PathLink>
                </li>
              ))}
            </ul>
            <Link to="/contact" onClick={close} className="mt-3 block text-sm text-muted underline underline-offset-4">
              {site.nav.notSure}
            </Link>
          </div>
          <Link to="/about" onClick={close} className={mobileItem}>
            {site.nav.about}
          </Link>
        </nav>
      </div>
      )}
    </header>
  )
}

function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9v11h4.5v-6h4v6h4.5V9" />
    </svg>
  )
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true" className={cx('transition-transform duration-300', open && 'rotate-180')}>
      <path d="m2 3.5 3 3 3-3" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="tone-light border-t border-line bg-bg text-fg">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr] md:px-10">
        <div>
          <p className="display text-2xl">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{site.tagline}.</p>
        </div>
        <nav aria-label="Industries" className="flex flex-col gap-3 text-sm">
          <p className="label text-muted">Industries</p>
          {publishedIndustries.map((industry) => (
            <PathLink key={industry.slug} to={industry.path} className="text-muted transition-colors hover:text-fg">
              {industry.name}
            </PathLink>
          ))}
        </nav>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          <p className="label text-muted">Site</p>
          <Link to="/work" className="text-muted transition-colors hover:text-fg">
            Work
          </Link>
          <Link to="/about" className="text-muted transition-colors hover:text-fg">
            About
          </Link>
          <Link to="/bd" className="text-muted transition-colors hover:text-fg">
            Bangladesh
          </Link>
          <Link to="/contact" className="text-muted transition-colors hover:text-fg">
            Contact
          </Link>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-fg">
            WhatsApp
          </a>
          <a href={mailtoUrl()} className="text-muted transition-colors hover:text-fg">
            Email
          </a>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="label mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 py-6 text-muted md:px-10">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <Link to="/privacy" className="transition-colors hover:text-fg">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp({ href = whatsappUrl() }: { href?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-ink text-paper shadow-[0_8px_30px_rgb(0_0_0/0.18)] transition-transform duration-300 hover:scale-105 md:bottom-8 md:right-8"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.85L3.5 20.5l4.3-1.13A8.5 8.5 0 1 0 12 3.5Z" />
        <path d="M9 8.6c-.5 2.9 3.1 6.6 6.3 6.3l.7-1.5-1.9-1-.8.8c-1-.4-2-1.4-2.4-2.4l.8-.8-1-1.9-1.7.5Z" fill="currentColor" stroke="none" />
      </svg>
    </a>
  )
}
