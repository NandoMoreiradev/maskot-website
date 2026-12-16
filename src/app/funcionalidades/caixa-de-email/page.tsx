import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import EmailInboxHero from '@/components/features/EmailInboxHero'
import EmailInboxDeepDive from '@/components/features/EmailInboxDeepDive'

export const metadata: Metadata = {
    title: 'E-mail Integrado ao CRM Escolar',
    description: 'E-mail integrado ao CRM escolar: caixas compartilhadas de matrículas, secretaria e financeiro, com histórico do lead e conformidade LGPD.',
    keywords: [
        'caixa de email para escolas',
        'email no CRM escolar',
        'caixa de entrada compartilhada escola',
        'email institucional escola',
        'comunicação por email com pais',
        'atendimento secretaria escolar email',
    ],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/caixa-de-email',
    },
}

const RELATED = [
    { href: '/funcionalidades/whatsapp', label: 'WhatsApp para escolas', text: 'Todos os canais numa fila só.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Cada e-mail vinculado ao lead certo.' },
    { href: '/funcionalidades/drive-de-documentos', label: 'Drive de documentos', text: 'Anexos e contratos em pastas seguras.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'E-mail Integrado ao CRM Escolar', path: '/funcionalidades/caixa-de-email' },
])

export default function EmailInboxPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main>
                <EmailInboxHero />
                <EmailInboxDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}

