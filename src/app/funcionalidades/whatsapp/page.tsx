import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import WhatsAppDeepDive from '@/components/features/WhatsAppDeepDive'
import WhatsAppHero from '@/components/features/WhatsAppHero'

export const metadata: Metadata = {
    title: 'WhatsApp para Escolas: CRM com Atendimento por IA',
    description: 'CRM com WhatsApp para escolas: atenda WhatsApp, Instagram, Messenger e o chat do site numa fila só, com a IA Mia respondendo os pais na hora.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/whatsapp',
    },
}

const RELATED = [
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Kanban e listas inteligentes para acompanhar cada interessado.' },
    { href: '/funcionalidades/automacoes', label: 'Automação de WhatsApp', text: 'Respostas e follow-ups automáticos, 24 horas por dia.' },
    { href: '/funcionalidades/copilot-mia', label: 'Copilot IA (Mia)', text: 'A IA que resume conversas e sugere o próximo passo.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'WhatsApp para Escolas', path: '/funcionalidades/whatsapp' },
])

export default function WhatsAppPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main>
                <WhatsAppHero />
                <WhatsAppDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
