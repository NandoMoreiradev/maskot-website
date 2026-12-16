import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import WhatsAppDeepDive from '@/components/features/WhatsAppDeepDive'
import WhatsAppHero from '@/components/features/WhatsAppHero'

export const metadata: Metadata = {
    title: 'WhatsApp para Escolas: CRM com Atendimento por IA',
    description: 'CRM com WhatsApp para escolas: atenda WhatsApp, Instagram, Messenger e o chat do site numa fila só, com a IA Mia respondendo os pais na hora.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/whatsapp',
    },
}

export default function WhatsAppPage() {
    return (
        <>
            <Header />
            <main>
                <WhatsAppHero />
                <WhatsAppDeepDive />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
