import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import AutomationsHero from '@/components/features/AutomationsHero'
import AutomationsDeepDive from '@/components/features/AutomationsDeepDive'

export const metadata: Metadata = {
    title: 'Automação de WhatsApp para Escolas',
    description: 'Automação de WhatsApp, e-mail e tarefas para escolas. Nenhuma família fica sem resposta e a conversão de matrículas aumenta, 24 horas por dia.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/automacoes',
    },
    openGraph: {
        title: 'Automação de WhatsApp para Escolas | Maskot',
        description: 'Sua secretaria funcionando 24/7. Automatize o WhatsApp e a captação de alunos da escola.',
        url: 'https://www.maskotedu.com.br/funcionalidades/automacoes',
        images: ['/og-automacoes.png'], // Sugestão para o futuro: criar imagens específicas por feature
    }
}

const RELATED = [
    { href: '/funcionalidades/whatsapp', label: 'WhatsApp para escolas', text: 'Todos os canais numa fila só, com atendimento por IA.' },
    { href: '/funcionalidades/marketing-journeys', label: 'Jornadas de marketing', text: 'Régua de relacionamento para nutrir leads até a matrícula.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Acompanhe o resultado das automações no funil.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Automação de WhatsApp para Escolas', path: '/funcionalidades/automacoes' },
])

export default function AutomationsPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main>
                <AutomationsHero />
                <AutomationsDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
