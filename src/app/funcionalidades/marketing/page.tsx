import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import MarketingHero from '@/components/features/MarketingHero'
import MarketingDeepDive from '@/components/features/MarketingDeepDive'

export const metadata: Metadata = {
    title: 'E-mail Marketing para Escolas',
    description: 'E-mail marketing e campanhas de WhatsApp para escolas, segmentadas pela base de leads do CRM. Capte mais alunos e automatize a régua de relacionamento.',
    keywords: ['marketing escolar', 'campanha whatsapp escola', 'captação de alunos', 'plataforma para escolas', 'disparo email marketing'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/marketing',
    },
}

const RELATED = [
    { href: '/funcionalidades/marketing-journeys', label: 'Régua de relacionamento', text: 'Jornadas automáticas que nutrem leads até a matrícula.' },
    { href: '/funcionalidades/campanhas', label: 'Campanhas de matrícula', text: 'Meça o ROI de cada campanha de captação.' },
    { href: '/funcionalidades/social-media', label: 'Redes sociais para escolas', text: 'Do post ao lead, sem sair do CRM.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'E-mail Marketing para Escolas', path: '/funcionalidades/marketing' },
])

export default function MarketingPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <MarketingHero />
                <MarketingDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
