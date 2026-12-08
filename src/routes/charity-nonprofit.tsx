import { createFileRoute } from '@tanstack/react-router'
import { IndustryTemplate, industryHead } from '../components/IndustryTemplate'

export const Route = createFileRoute('/charity-nonprofit')({
  head: () => industryHead('charity'),
  staticData: { lang: 'en-GB' },
  component: () => <IndustryTemplate slug="charity" />,
})
