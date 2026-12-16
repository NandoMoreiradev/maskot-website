import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import OnboardingHero from '@/components/features/OnboardingHero'
import OnboardingDeepDive from '@/components/features/OnboardingDeepDive'

export const metadata: Metadata = {
    title: 'Onboarding de Alunos para Escolas',
    description: 'Onboarding de alunos para escolas: padronize a entrada de novas famílias, automatize checklists de documentos e organize a secretaria.',
    keywords: ['onboarding alunos', 'retenção escolar', 'gestão de documentos escolares', 'secretaria digital', 'sucesso do aluno'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/onboarding',
    },
}

const RELATED = [
    { href: '/funcionalidades/pesquisas', label: 'Pesquisa de satisfação', text: 'Meça a satisfação de pais e alunos.' },
    { href: '/funcionalidades/drive-de-documentos', label: 'Drive de documentos', text: 'Contratos e documentos em pastas seguras.' },
    { href: '/funcionalidades/gestao-tarefas', label: 'Gestão de tarefas', text: 'Checklists e tarefas recorrentes.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Onboarding de Alunos para Escolas', path: '/funcionalidades/onboarding' },
])

export default function OnboardingPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <OnboardingHero />
                <OnboardingDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
