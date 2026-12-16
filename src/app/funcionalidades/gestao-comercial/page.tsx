import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import CrmHero from '@/components/features/CrmHero'
import CrmDeepDive from '@/components/features/CrmDeepDive'
import CrmFeatures from '@/components/features/CrmFeatures'

export const metadata: Metadata = {
    title: 'Funil de Matrículas Escolar: CRM Kanban para Escolas',
    description: 'Organize o funil de matrículas da escola com Kanban, listas inteligentes e automação. CRM para escolas que acaba com as planilhas de Excel.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/gestao-comercial',
    },
}

const RELATED = [
    { href: '/funcionalidades/whatsapp', label: 'WhatsApp para escolas', text: 'Atenda todos os canais numa fila só, com a Mia respondendo na hora.' },
    { href: '/funcionalidades/agendamento', label: 'Agendamento de visitas', text: 'Os pais escolhem o horário por link e o lead já entra no funil.' },
    { href: '/funcionalidades/automacoes', label: 'Automação de WhatsApp', text: 'Mensagens e tarefas automáticas para nenhuma família ficar sem resposta.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Funil de Matrículas Escolar', path: '/funcionalidades/gestao-comercial' },
])

export default function CrmPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <CrmHero />
                <CrmDeepDive />
                <CrmFeatures />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
