import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import VoiceDeepDive from '@/components/features/VoiceDeepDive'
import VoiceHero from '@/components/features/VoiceHero'

export const metadata: Metadata = {
    title: 'Telefone no CRM para Escolas com IA',
    description: 'Telefone no CRM para escolas: ligue e receba chamadas pelo navegador com a ficha do lead na tela, gravação e a Mia atendendo quando a equipe não puder.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/ligacao-de-voz',
    },
}

const RELATED = [
    { href: '/funcionalidades/whatsapp', label: 'WhatsApp para escolas', text: 'Todos os canais numa fila só.' },
    { href: '/funcionalidades/copilot-mia', label: 'Copilot IA (Mia)', text: 'A IA que apoia a equipe comercial.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Cada ligação registrada no lead.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Telefone no CRM para Escolas com IA', path: '/funcionalidades/ligacao-de-voz' },
])

export default function VoicePage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main>
                <VoiceHero />
                <VoiceDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
