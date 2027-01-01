import type { Metadata } from 'next'
import EduPreviewHero from '@/components/edu-preview/EduPreviewHero'
import EduPreviewHighlights from '@/components/edu-preview/EduPreviewHighlights'
import EduPreviewModules from '@/components/edu-preview/EduPreviewModules'
import EduPreviewAI from '@/components/edu-preview/EduPreviewAI'
import EduPreviewFamilyAndStudent from '@/components/edu-preview/EduPreviewFamilyAndStudent'
import EduPreviewEventsFlow from '@/components/edu-preview/EduPreviewEventsFlow'
import EduPreviewSecurity from '@/components/edu-preview/EduPreviewSecurity'
import EduPreviewPricing from '@/components/edu-preview/EduPreviewPricing'
import EduPreviewFaq from '@/components/edu-preview/EduPreviewFaq'
import EduPreviewCTA from '@/components/edu-preview/EduPreviewCTA'

const DESCRIPTION =
  'Gestão escolar completa com a família no centro: acadêmico, secretaria, portaria por QR Code, eventos, financeiro, comunicação e captação/rematrícula no mesmo sistema.'

export const metadata: Metadata = {
  title: 'Maskot Edu — Preview Exclusivo',
  description: DESCRIPTION,
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
    },
  },
  openGraph: {
    title: 'Maskot Edu — Preview Exclusivo',
    description: DESCRIPTION,
    type: 'website',
  },
}

export default function EduPreviewPage() {
  return (
    <>
      <EduPreviewHero />
      <EduPreviewHighlights />
      <EduPreviewModules />
      <EduPreviewAI />
      <EduPreviewFamilyAndStudent />
      <EduPreviewEventsFlow />
      <EduPreviewSecurity />
      <EduPreviewPricing />
      <EduPreviewFaq />
      <EduPreviewCTA />
    </>
  )
}
