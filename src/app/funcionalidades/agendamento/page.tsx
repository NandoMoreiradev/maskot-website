import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import VisitsHero from '@/components/features/VisitsHero'
import VisitsDeepDive from '@/components/features/VisitsDeepDive'

export const metadata: Metadata = {
    title: 'Agendamento de Visitas Escolares Online',
    description: 'Agendamento de visitas escolares online, integrado ao WhatsApp e ao CRM. Os pais escolhem o horário por link, com lembretes que reduzem faltas.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/agendamento',
    },
}

const RELATED = [
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Veja a visita agendada dentro do funil de cada lead.' },
    { href: '/funcionalidades/whatsapp', label: 'WhatsApp para escolas', text: 'Confirme e lembre as visitas direto no WhatsApp.' },
    { href: '/funcionalidades/automacoes', label: 'Automação de WhatsApp', text: 'Lembretes automáticos que reduzem as faltas.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Agendamento de Visitas Escolares', path: '/funcionalidades/agendamento' },
])

export default function VisitsPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <VisitsHero />
                <VisitsDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
