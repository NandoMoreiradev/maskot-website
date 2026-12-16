import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import CommissionsHero from '@/components/features/CommissionsHero'
import CommissionsDeepDive from '@/components/features/CommissionsDeepDive'

export const metadata: Metadata = {
    title: 'Comissão de Matrículas para Escolas',
    description: 'Comissão de matrículas para escolas e cursos: cálculo automático, recibos e regras de estorno. Elimine as planilhas do financeiro.',
    keywords: ['comissão escolar', 'gestão de comissões', 'vendas escolas', 'cálculo comissão matrícula'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/gestao-comissoes',
    },
}

const RELATED = [
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'De onde vêm as matrículas comissionadas.' },
    { href: '/funcionalidades/analytics', label: 'Relatórios de matrículas', text: 'Desempenho de cada consultor.' },
    { href: '/funcionalidades/gestao-tarefas', label: 'Gestão de tarefas', text: 'Organize a rotina do comercial.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Comissão de Matrículas para Escolas', path: '/funcionalidades/gestao-comissoes' },
])

export default function CommissionsPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <CommissionsHero />
                <CommissionsDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
