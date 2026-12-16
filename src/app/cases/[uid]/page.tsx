import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrismicRichText, SliceZone } from '@prismicio/react';
import { PrismicNextImage } from '@prismicio/next';
import { asText } from '@prismicio/client';
import { createPrismicClient } from '@/prismicio';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import CaseMetrics from '@/components/CaseMetrics';
import { components } from '@/slices';
import { ArrowLeft } from 'lucide-react';
import {
  PageWrapper,
  Container,
  CaseDetailHeader,
  BackLink,
  ClientBadge,
  CaseTitle,
  Section,
  RichTextContainer,
  TestimonialBox,
  TestimonialAuthor,
} from '../styles';

const richTextComponents = {
  hyperlink: ({ children, node }: { children: React.ReactNode; node: { data: { url?: string } } }) => (
    <a
      href={node.data.url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: '#2563EB', fontWeight: 600, textDecoration: 'underline' }}
    >
      {children}
    </a>
  ),
};

export const revalidate = 60;

export async function generateStaticParams(): Promise<{ uid: string }[]> {
  const client = createPrismicClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cases = await client.getAllByType('success_case' as any);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return cases.map((c: any) => ({ uid: c.uid }));
}

export async function generateMetadata(
  props: { params: Promise<{ uid: string }> }
): Promise<Metadata> {
  const params = await props.params;
  const client = createPrismicClient();
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const page: any = await client.getByUID('success_case' as any, params.uid);
    return {
      title: `${asText(page.data.title)} | Cases`,
      description: asText(page.data.challenge)?.substring(0, 160) || 'Case de sucesso de escola parceira do Maskot Edu',
      alternates: { canonical: `https://www.maskotedu.com.br/cases/${params.uid}` },
    };
  } catch {
    return {
      title: 'Case de Sucesso',
    };
  }
}

export default async function CasePage(props: { params: Promise<{ uid: string }> }) {
  const params = await props.params;
  const client = createPrismicClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let page: any;

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    page = await client.getByUID('success_case' as any, params.uid);
  } catch {
    notFound();
  }

  const { data } = page;
  const titleText = asText(data.title) || '';
  const clientName = data.client_name || 
    (titleText.match(/col[eé]gio\s+[\w\u00C0-\u00FF]+/i)?.[0] || 'Escola Parceira');
  const hasLogo = Boolean(data.client_logo && data.client_logo.url);

  // Format metrics from Prismic group
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const metrics = data.metrics?.map((m: any) => ({
    value: m.metric_value,
    label: m.metric_label,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  })).filter((m: any) => m.value && m.label) || [];

  return (
    <>
      <Header />
      <PageWrapper>
        <Container>
          <CaseDetailHeader>
            <BackLink href="/cases">
              <ArrowLeft size={16} /> Voltar para todos os cases
            </BackLink>
            
            <ClientBadge>
              {hasLogo && (
                <PrismicNextImage field={data.client_logo} fallbackAlt="" />
              )}
              <span>{clientName}</span>
            </ClientBadge>
            
            <CaseTitle>
              <PrismicRichText field={data.title} components={{
                heading1: ({ children }) => <>{children}</>
              }} />
            </CaseTitle>
          </CaseDetailHeader>

          {metrics.length > 0 && <CaseMetrics metrics={metrics} />}

          {data.challenge && data.challenge.length > 0 && (
            <Section>
              <h2>O Desafio</h2>
              <RichTextContainer>
                <PrismicRichText field={data.challenge} components={richTextComponents} />
              </RichTextContainer>
            </Section>
          )}

          {data.solution && data.solution.length > 0 && (
            <Section>
              <h2>A Solução</h2>
              <RichTextContainer>
                <PrismicRichText field={data.solution} components={richTextComponents} />
              </RichTextContainer>
            </Section>
          )}

          {data.result && data.result.length > 0 && (
            <Section>
              <h2>Os Resultados</h2>
              <RichTextContainer>
                <PrismicRichText field={data.result} components={richTextComponents} />
              </RichTextContainer>
            </Section>
          )}

          {data.testimonial_text && data.testimonial_text.length > 0 && (
            <TestimonialBox>
              <PrismicRichText field={data.testimonial_text} components={richTextComponents} />
              {(data.testimonial_author || data.testimonial_avatar?.url) && (
                <TestimonialAuthor>
                  {data.testimonial_avatar?.url && (
                    <PrismicNextImage field={data.testimonial_avatar} fallbackAlt="" />
                  )}
                  <div className="author-info">
                    <span className="name">{data.testimonial_author}</span>
                    <span className="role">{clientName}</span>
                  </div>
                </TestimonialAuthor>
              )}
            </TestimonialBox>
          )}

          {data.slices && data.slices.length > 0 && (
            <div style={{ marginTop: '4rem' }}>
              <SliceZone slices={data.slices} components={components} />
            </div>
          )}

        </Container>
      </PageWrapper>
      
      <CTASection />
      <Footer />
    </>
  );
}
