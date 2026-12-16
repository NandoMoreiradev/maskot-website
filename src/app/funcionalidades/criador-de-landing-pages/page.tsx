import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import LandingPagesHero from '@/components/features/LandingPagesHero'
import LandingPagesMiaDeepDive from '@/components/features/LandingPagesMiaDeepDive'
import LandingPagesDeepDive from '@/components/features/LandingPagesDeepDive'
import LandingPagesFaq from '@/components/features/LandingPagesFaq'

const DESCRIPTION = 'Crie landing pages para escolas conversando com a Mia, a IA do Maskot Edu. Prévia ao vivo, agenda de visitas, formulários e leads direto no CRM.'

export const metadata: Metadata = {
    title: 'Landing Page para Escolas com IA',
    description: DESCRIPTION,
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/criador-de-landing-pages',
    },
    openGraph: {
        title: 'Landing Page para Escolas com IA | Maskot Edu',
        description: DESCRIPTION,
        url: 'https://www.maskotedu.com.br/funcionalidades/criador-de-landing-pages',
        type: 'website',
    },
}

const RELATED = [
    { href: '/funcionalidades/campanhas', label: 'Campanhas de matrícula', text: 'Meça o retorno de cada campanha de captação.' },
    { href: '/funcionalidades/agendamento', label: 'Agendamento de visitas', text: 'Agenda real de visitas dentro da página.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Cada contato da página cai direto no CRM.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Landing Page para Escolas', path: '/funcionalidades/criador-de-landing-pages' },
])

export default function LandingPagesPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <LandingPagesHero />
                <LandingPagesMiaDeepDive />
                <LandingPagesDeepDive />
                <LandingPagesFaq />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
