import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import RelatedFeatures from '@/components/RelatedFeatures'
import { breadcrumbJsonLd } from '@/lib/seo'
import MultiSchoolHero from '@/components/features/MultiSchoolHero'
import MultiSchoolDeepDive from '@/components/features/MultiSchoolDeepDive'

export const metadata: Metadata = {
    title: 'Sistema para Redes de Escolas e Franquias',
    description: 'Sistema para redes de escolas e franquias: gerencie várias unidades num só lugar, com painel consolidado, um login e acesso por unidade.',
    keywords: ['gestão rede escolas', 'sistema franquia educacional', 'multi-unidades', 'sistema para grupo educacional', 'erp escolar multi-escola'],
    alternates: {
        canonical: 'https://www.maskotedu.com.br/funcionalidades/multi-escolas',
    },
}

const RELATED = [
    { href: '/funcionalidades/analytics', label: 'Relatórios de matrículas', text: 'Indicadores consolidados por unidade.' },
    { href: '/funcionalidades/gestao-comercial', label: 'Funil de matrículas', text: 'Um funil para cada unidade.' },
    { href: '/funcionalidades/gestao-tarefas', label: 'Gestão de tarefas', text: 'Rotina organizada em cada setor.' },
]

const BREADCRUMB = breadcrumbJsonLd([
    { name: 'Início', path: '/' },
    { name: 'Sistema para Redes de Escolas e Franquias', path: '/funcionalidades/multi-escolas' },
])

export default function MultiSchoolPage() {
    return (
        <>
            <JsonLd data={BREADCRUMB} />
            <Header />
            <main >
                <MultiSchoolHero />
                <MultiSchoolDeepDive />
                <RelatedFeatures links={RELATED} />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}
