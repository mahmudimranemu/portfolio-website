import { createFileRoute } from '@tanstack/react-router'
import { IndustryTemplate, industryHead } from '../components/IndustryTemplate'

export const Route = createFileRoute('/corporate-consumer-brands')({
  head: () => industryHead('corporate'),
  component: () => <IndustryTemplate slug="corporate" />,
})
