import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import TasksHero from '@/components/features/TasksHero'
import TasksDeepDive from '@/components/features/TasksDeepDive'

export const metadata: Metadata = {
    title: 'Gestão de Tarefas para Escolas',
    description: 'Gestão de tarefas para escolas: Kanban, checklists, tarefas recorrentes e automação para a secretaria e todos os setores.',
    keywords: ['gestão de tarefas escolar', 'kanban para escolas', 'organização escolar', 'produtividade secretaria escolar'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/gestao-tarefas',
    },
}

const RELATED = [
    { href: '/funcionalidades/automacoes', label: 'Automação de WhatsApp', text: 'Tarefas criadas automaticamente.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Tarefas ligadas a cada lead.' },
    { href: '/funcionalidades/onboarding', label: 'Onboarding de alunos', text: 'Checklists para novas famílias.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Gestão de Tarefas para Escolas', path: '/funcionalidades/gestao-tarefas' },
])

export default function TasksPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <TasksHero />
                <TasksDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
