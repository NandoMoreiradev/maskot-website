import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import SurveysHero from '@/components/features/SurveysHero'
import SurveysDeepDive from '@/components/features/SurveysDeepDive'

export const metadata: Metadata = {
    title: 'Pesquisa de Satisfação e NPS para Escolas',
    description: 'Pesquisa de satisfação para escolas: NPS e CSAT por WhatsApp, e-mail ou link. Antecipe cancelamentos e aumente a retenção de alunos.',
    keywords: ['pesquisa de satisfação escolar', 'nps para escolas', 'pesquisa nps', 'retenção de alunos', 'pesquisa pós-matrícula'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/pesquisas',
    },
    openGraph: {
        title: 'Pesquisa de Satisfação e NPS para Escolas | Maskot',
        description: 'Pesquisa de satisfação para escolas: NPS e CSAT por WhatsApp, e-mail ou link. Antecipe cancelamentos e aumente a retenção de alunos.',
        url: 'https://www.maskotedu.com.br/funcionalidades/pesquisas',
        images: ['/og-pesquisas.png'], // Sugestão para o futuro: criar imagens específicas por feature
    }
}

const RELATED = [
    { href: '/funcionalidades/onboarding', label: 'Onboarding de alunos', text: 'Padronize a entrada de novas famílias.' },
    { href: '/funcionalidades/analytics', label: 'Relatórios de matrículas', text: 'Indicadores da escola em tempo real.' },
    { href: '/funcionalidades/whatsapp', label: 'WhatsApp para escolas', text: 'Envie pesquisas pelo canal que os pais já usam.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Pesquisa de Satisfação e NPS para Escolas', path: '/funcionalidades/pesquisas' },
])

export default function SurveysPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <SurveysHero />
                <SurveysDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
