import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import AutomationsHero from '@/components/features/AutomationsHero'
import AutomationsDeepDive from '@/components/features/AutomationsDeepDive'

export const metadata: Metadata = {
    title: 'Automação de WhatsApp para Escolas',
    description: 'Automação de WhatsApp, e-mail e tarefas para escolas. Nenhuma família fica sem resposta e a conversão de matrículas aumenta, 24 horas por dia.',
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/automacoes',
    },
    openGraph: {
        title: 'Automação de WhatsApp para Escolas | Maskot',
        description: 'Sua secretaria funcionando 24/7. Automatize o WhatsApp e a captação de alunos da escola.',
        url: 'https://www.maskotedu.com.br/funcionalidades/automacoes',
        images: ['/og-automacoes.png'], // Sugestão para o futuro: criar imagens específicas por feature
    }
}

export default function AutomationsPage() {
    return (
        <>
            <Header />
            <main>
                <AutomationsHero />
                <AutomationsDeepDive />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
