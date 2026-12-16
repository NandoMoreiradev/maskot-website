import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import MarketingJourneysHero from '@/components/features/MarketingJourneysHero'
import MarketingJourneysDeepDive from '@/components/features/MarketingJourneysDeepDive'
import MarketingJourneysFeatures from '@/components/features/MarketingJourneysFeatures'

export const metadata: Metadata = {
    title: 'Régua de Relacionamento para Escolas',
    description: 'Régua de relacionamento para escolas: jornadas automáticas com WhatsApp e e-mail que nutrem leads e aumentam a conversão de matrículas.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/marketing-journeys',
    },
}

const RELATED = [
    { href: '/funcionalidades/marketing', label: 'E-mail marketing para escolas', text: 'Campanhas segmentadas pela base de leads.' },
    { href: '/funcionalidades/automacoes', label: 'Automação de WhatsApp', text: 'Mensagens e tarefas automáticas, 24 horas por dia.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Acompanhe cada lead até a matrícula.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Régua de Relacionamento para Escolas', path: '/funcionalidades/marketing-journeys' },
])

export default function MarketingJourneysPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <MarketingJourneysHero />
                <MarketingJourneysDeepDive />
                <MarketingJourneysFeatures />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
