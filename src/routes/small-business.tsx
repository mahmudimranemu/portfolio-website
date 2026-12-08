import { createFileRoute } from '@tanstack/react-router'
import { IndustryTemplate, industryHead } from '../components/IndustryTemplate'

export const Route = createFileRoute('/small-business')({
  head: () => industryHead('small-business'),
  component: () => <IndustryTemplate slug="small-business" />,
})
