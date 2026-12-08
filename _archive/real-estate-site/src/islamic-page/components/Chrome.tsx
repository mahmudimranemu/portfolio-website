import { islamic, islamicWhatsappUrl } from '../../content/islamic'
import { mailtoUrl, site } from '../../content/site'
import { buttonClass } from '../ui/Button'

/** Header for /islamic: same look as the home header, but no links to the real-estate offer. */
export function IslamicHeader() {
  return (
    <header className="tone-dark fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/90 text-fg backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-10">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          {site.name}
          <span className="ml-2 hidden font-normal text-muted sm:inline">Design · Video · Websites</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {islamic.nav.map((item) => (
            <a key={item.hash} href={`#${item.hash}`} className="label text-muted transition-colors hover:text-fg">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={islamicWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass('primary', 'min-h-10 px-4 py-2 text-[0.8125rem]')}
        >
          {islamic.hero.primaryCta}
        </a>
      </div>
    </header>
  )
}

export function IslamicFooter() {
  return (
    <footer className="tone-dark border-t border-line bg-bg text-fg">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr] md:px-10">
        <div>
          <p className="display text-2xl">{islamic.brand}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            For masjids, Islamic institutions and small to medium charities.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          {islamic.nav.map((item) => (
            <a key={item.hash} href={`#${item.hash}`} className="text-muted transition-colors hover:text-fg">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-3 text-sm">
          <a href={islamicWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-fg">
            WhatsApp
          </a>
          <a href={mailtoUrl()} className="text-muted transition-colors hover:text-fg">
            Email
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="label mx-auto max-w-7xl px-5 py-6 text-muted md:px-10">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  )
}
