import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import DriveDeepDive from '@/components/features/DriveDeepDive'
import DriveHero from '@/components/features/DriveHero'

export const metadata: Metadata = {
    title: 'Drive de Documentos para Escolas',
    description: 'Drive de documentos para escolas: pastas com acesso por cargo, edição de Word e Excel no navegador e links seguros com senha e validade.',
    keywords: ['drive para escolas', 'gestão de documentos escolares', 'arquivos da secretaria escolar', 'compartilhar documentos escola', 'armazenamento de documentos de alunos'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/drive-de-documentos',
    },
}

const RELATED = [
    { href: '/funcionalidades/onboarding', label: 'Onboarding de alunos', text: 'Checklists de documentos na entrada.' },
    { href: '/funcionalidades/caixa-de-email', label: 'E-mail integrado ao CRM', text: 'Anexos e histórico do lead.' },
    { href: '/funcionalidades/gestao-tarefas', label: 'Gestão de tarefas', text: 'Organize a rotina da secretaria.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Drive de Documentos para Escolas', path: '/funcionalidades/drive-de-documentos' },
])

export default function DrivePage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main>
                <DriveHero />
                <DriveDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
