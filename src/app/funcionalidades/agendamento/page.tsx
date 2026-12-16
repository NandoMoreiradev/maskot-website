import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import VisitsHero from '@/components/features/VisitsHero'
import VisitsDeepDive from '@/components/features/VisitsDeepDive'

export const metadata: Metadata = {
    title: 'Agendamento de Visitas Escolares Online',
    description: 'Agendamento de visitas escolares online, integrado ao WhatsApp e ao CRM. Os pais escolhem o horário por link, com lembretes que reduzem faltas.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/agendamento',
    },
}

export default function VisitsPage() {
    return (
        <>
            <Header />
            <main >
                <VisitsHero />
                <VisitsDeepDive />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
