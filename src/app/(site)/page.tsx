import fs from 'node:fs'
import path from 'node:path'
import Hero from '@/components/Hero'
import SchoolsSection, { SchoolLogo } from '@/components/SchoolsSection'
import ProblemSection from '@/components/ProblemSection'
import HowItWorksSection from '@/components/HowItWorksSection'
import TeamsPanel from '@/components/teams/TeamsPanel'
import FeaturesSection from '@/components/FeaturesSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import SecuritySection from '@/components/SecuritySection'
import PricingSection from '@/components/PricingSection'
import FaqSection from '@/components/FaqSection'
import CTASection from '@/components/CTASection'
import RecentPostsSection from '@/components/RecentPostsSection'
import PartnersTeaser from '@/components/PartnersTeaser'
import VideoTeaser from '@/components/VideoTeaser'
import JsonLd from '@/components/JsonLd'
import { faqs } from '@/lib/faqs'
import { SITE_URL } from '@/lib/seo'

const LOGOS_DIR = 'logos-escolas'
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.svg', '.webp'])

function getSchoolLogos(): SchoolLogo[] {
    const dir = path.join(process.cwd(), 'public', LOGOS_DIR)
    if (!fs.existsSync(dir)) {
        return []
    }

    return fs.readdirSync(dir)
        .filter(file => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
        .sort()
        .map(file => ({
            src: `/${LOGOS_DIR}/${file}`,
            alt: path.parse(file).name
                .replace(/[-_]+/g, ' ')
                .replace(/\b\w/g, char => char.toUpperCase()),
        }))
}

const HOME_JSON_LD = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: 'Maskot Edu',
            url: SITE_URL,
            logo: `${SITE_URL}/logo_maskot_website.png`,
            email: 'contato@maskotedu.com.br',
            sameAs: ['https://instagram.com/maskotedu', 'https://facebook.com/maskotedu'],
        },
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: SITE_URL,
            name: 'Maskot Edu',
            inLanguage: 'pt-BR',
            publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
            '@type': 'SoftwareApplication',
            name: 'Maskot Edu: CRM para escolas particulares',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            inLanguage: 'pt-BR',
            description: 'CRM para escolas particulares com IA: funil de matrículas, WhatsApp, agendamento de visitas e automações para captar mais alunos.',
            url: SITE_URL,
            publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
        },
    ],
}

export default function Home() {
    const schoolLogos = getSchoolLogos()

    return (
        <>
            <JsonLd data={HOME_JSON_LD} />
            <Hero />
            <SchoolsSection logos={schoolLogos} />
            <ProblemSection />
            <HowItWorksSection />
            <TeamsPanel />
            <FeaturesSection />
            <TestimonialsSection />
            <SecuritySection />
            <PricingSection />
            <FaqSection />
            <RecentPostsSection />
            <PartnersTeaser />
            <CTASection />
            <VideoTeaser />
        </>
    )
}
