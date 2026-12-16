import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import CampaignHero from '@/components/features/CampaignHero'
import CampaignDeepDive from '@/components/features/CampaignDeepDive'
import CampaignFeatures from '@/components/features/CampaignFeatures'

export const metadata: Metadata = {
    title: 'Campanhas de Matrícula para Escolas',
    description: 'Campanhas de matrícula para escolas: meça o ROI de marketing, crie textos com IA e centralize os materiais de captação em um só lugar.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/campanhas',
    },
}

const RELATED = [
    { href: '/funcionalidades/criador-de-landing-pages', label: 'Landing page para escolas', text: 'Crie páginas de captação conversando com a Mia.' },
    { href: '/funcionalidades/marketing', label: 'E-mail marketing para escolas', text: 'Envie campanhas segmentadas por WhatsApp e e-mail.' },
    { href: '/funcionalidades/analytics', label: 'Relatórios de matrículas', text: 'Veja de onde vêm as matrículas da escola.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Campanhas de Matrícula para Escolas', path: '/funcionalidades/campanhas' },
])

export default function CampaignsPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <CampaignHero />
                <CampaignDeepDive />
                <CampaignFeatures />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
