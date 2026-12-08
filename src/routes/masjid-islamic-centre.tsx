import { createFileRoute } from '@tanstack/react-router'
import { IndustryTemplate, industryHead } from '../components/IndustryTemplate'

export const Route = createFileRoute('/masjid-islamic-centre')({
  head: () => industryHead('masjid'),
  staticData: { lang: 'en-GB' },
  component: () => <IndustryTemplate slug="masjid" />,
})
