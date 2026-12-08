import { createFileRoute } from '@tanstack/react-router'
import { IndustryTemplate, industryHead } from '../components/IndustryTemplate'

export const Route = createFileRoute('/consultancy')({
  head: () => industryHead('consultancy'),
  component: () => <IndustryTemplate slug="consultancy" />,
})
