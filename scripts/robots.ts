// Writes public/robots.txt from the domain in src/content/site.ts. Runs before every build.
import { writeFileSync } from 'node:fs'
import { site } from '../src/content/site.ts'

const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site.url)}\n`
writeFileSync(new URL('../public/robots.txt', import.meta.url), body)
