import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import SocialMediaHero from '@/components/features/SocialMediaHero'
import SocialMediaDeepDive from '@/components/features/SocialMediaDeepDive'

export const metadata: Metadata = {
    title: 'Redes Sociais para Escolas com IA',
    description: 'Gestão de redes sociais para escolas: legendas com IA, posts agendados no Instagram e Facebook e a Mia respondendo DMs. Cada contato vira lead no CRM.',
    keywords: ['gestão de redes sociais para escolas', 'agendamento de posts escola', 'instagram para escolas', 'automação de instagram e facebook', 'legenda com IA para escolas', 'responder comentários do instagram com IA', 'marketing escolar redes sociais'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/social-media',
    },
    openGraph: {
        title: 'Redes Sociais para Escolas com IA | Maskot',
        description: 'Gestão de redes sociais para escolas: legendas com IA, posts agendados no Instagram e Facebook e a Mia respondendo DMs. Cada contato vira lead no CRM.',
        url: 'https://www.maskotedu.com.br/funcionalidades/social-media',
        images: ['/og-social-media.png'],
    }
}

const RELATED = [
    { href: '/funcionalidades/campanhas', label: 'Campanhas de matrícula', text: 'Meça o retorno de cada campanha.' },
    { href: '/funcionalidades/whatsapp', label: 'WhatsApp para escolas', text: 'Todos os canais numa fila só.' },
    { href: '/funcionalidades/copilot-mia', label: 'Copilot IA (Mia)', text: 'A IA que sugere respostas e próximos passos.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Redes Sociais para Escolas com IA', path: '/funcionalidades/social-media' },
])

export default function SocialMediaPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main>
                <SocialMediaHero />
                <SocialMediaDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
