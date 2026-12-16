import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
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

export default function CrmPage() {
    return (
        <>
            <Header />
            <main >
                <CrmHero />
                <CrmDeepDive />
                <CrmFeatures />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
