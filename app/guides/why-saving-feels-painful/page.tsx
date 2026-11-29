import type { Metadata } from 'next'
import SavingPainfulGuideClient from './SavingPainfulGuideClient'

export const metadata: Metadata = {
  alternates: { canonical: "/guides/why-saving-feels-painful" },
  title: 'Why Saving Feels Painful | Gert Fourie',
  description:
    'The neuroscience of instant gratification vs delayed reward — and why your brain is working against your bank account.',
}

export default function SavingPainfulGuide() {
  return <SavingPainfulGuideClient />
}
