import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import AgenteComercialHero from '@/components/features/AgenteComercialHero'
import AgenteComercialDeepDive from '@/components/features/AgenteComercialDeepDive'

export const metadata: Metadata = {
    title: 'Agente Comercial com IA para Escolas',
    description: 'A Mia vigia o funil da escola e avisa quem precisa agir: lead sem resposta, falta na visita, matrícula parada. A sua equipe decide.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/agente-comercial',
    },
}

const RELATED = [
    { href: '/funcionalidades/copilot-mia', label: 'Copilot IA (Mia)', text: 'Resuma conversas e receba sugestões de resposta.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Kanban e listas inteligentes para cada interessado.' },
    { href: '/funcionalidades/agendamento', label: 'Agendamento de visitas', text: 'Evite faltas com lembretes automáticos.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Agente Comercial com IA para Escolas', path: '/funcionalidades/agente-comercial' },
])

export default function AgenteComercialPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <AgenteComercialHero />
                <AgenteComercialDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
