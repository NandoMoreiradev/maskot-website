import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import CopilotMiaHero from '@/components/features/CopilotMiaHero'
import CopilotMiaDeepDive from '@/components/features/CopilotMiaDeepDive'

export const metadata: Metadata = {
    title: 'IA para Escolas: Copilot Mia no CRM',
    description: 'IA para escolas dentro do CRM: a Mia analisa leads, resume conversas e sugere o próximo passo com base nos dados da sua escola.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/copilot-mia',
    },
}

const RELATED = [
    { href: '/funcionalidades/agente-comercial', label: 'Agente Comercial com IA', text: 'A Mia avisa quem precisa de atenção no funil.' },
    { href: '/funcionalidades/whatsapp', label: 'WhatsApp para escolas', text: 'Atendimento com IA em todos os canais.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Onde a Mia acompanha cada lead.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'IA para Escolas: Copilot Mia no CRM', path: '/funcionalidades/copilot-mia' },
])

export default function CopilotMiaPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <CopilotMiaHero />
                <CopilotMiaDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
