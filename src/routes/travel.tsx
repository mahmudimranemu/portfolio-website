import { createFileRoute } from '@tanstack/react-router'
import { IndustryTemplate, industryHead } from '../components/IndustryTemplate'

export const Route = createFileRoute('/travel')({
  head: () => industryHead('travel'),
  component: () => <IndustryTemplate slug="travel" />,
})
