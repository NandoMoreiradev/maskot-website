import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import AnalyticsHero from '@/components/features/AnalyticsHero'
import AnalyticsDeepDive from '@/components/features/AnalyticsDeepDive'

export const metadata: Metadata = {
    title: 'Relatórios de Matrículas e BI para Escolas',
    description: 'Relatórios de matrículas e BI para escolas: acompanhe funil, desempenho da equipe e indicadores em tempo real. Pare de achar, comece a saber.',
    keywords: ['analytics escolar', 'bi educacional', 'indicadores gestão escolar', 'funil de matrículas', 'relatórios escola'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/analytics',
    },
}

const RELATED = [
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'O funil que alimenta os relatórios.' },
    { href: '/funcionalidades/campanhas', label: 'Campanhas de matrícula', text: 'Meça o ROI de marketing da escola.' },
    { href: '/funcionalidades/multi-escolas', label: 'Redes de escolas', text: 'Painel consolidado de todas as unidades.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Relatórios de Matrículas e BI para Escolas', path: '/funcionalidades/analytics' },
])

export default function AnalyticsPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <AnalyticsHero />
                <AnalyticsDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
