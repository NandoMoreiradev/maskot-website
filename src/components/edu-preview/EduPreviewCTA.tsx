'use client'

import React from 'react'
import styled from 'styled-components'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/ui/Container'

const SectionWrapper = styled.section`
  padding: 4.5rem 0 5.5rem;
  background-color: ${props => props.theme.colors.pageBackground};
`

const CTACard = styled.div`
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  background: ${props => props.theme.colors.white};
  border: 1px solid ${props => props.theme.colors.borderLight};
  border-radius: 20px;
  padding: 3.75rem 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: ${props => props.theme.shadows.md};

  @media (max-width: 640px) {
    padding: 2.5rem 1.35rem;
  }

  &:before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at top right, ${props => props.theme.colors.primary}12 0%, transparent 50%),
      radial-gradient(circle at bottom left, ${props => props.theme.colors.accent}12 0%, transparent 50%);
    pointer-events: none;
  }
`

const Content = styled.div`
  position: relative;
  z-index: 1;
`

const CTATitle = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  color: ${props => props.theme.colors.textDark};
  margin: 0 0 0.85rem;
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 1.55rem;
  }
`

const CTASubtitle = styled.p`
  font-size: 1.05rem;
  color: ${props => props.theme.colors.textMedium};
  margin: 0 auto 2rem;
  max-width: 620px;
  line-height: 1.6;
`

const CTAButton = styled.button`
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: ${props => props.theme.gradients.primary};
  color: #ffffff;
  padding: 0.95rem 2rem;
  font-size: 1rem;
  font-weight: 700;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.28);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px rgba(37, 99, 235, 0.35);
  }

  @media (max-width: 540px) {
    width: 100%;
  }
`

const Reassurance = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin: 1.1rem 0 0;
  font-size: 0.86rem;
  color: ${props => props.theme.colors.textMedium};

  svg {
    width: 16px;
    height: 16px;
    color: ${props => props.theme.colors.success};
    flex-shrink: 0;
  }
`

export default function EduPreviewCTA() {
  return (
    <SectionWrapper>
      <Container>
        <CTACard>
          <Content>
            <CTATitle>Pronto para conhecer o Maskot Edu na prática?</CTATitle>
            <CTASubtitle>
              Agende uma demonstração personalizada e veja como unir gestão escolar, comunicação com as famílias e captação em uma única plataforma.
            </CTASubtitle>
            <CTAButton
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-contact-modal'))}
            >
              Agendar demonstração
              <ArrowRight size={17} />
            </CTAButton>
            <Reassurance>
              <ShieldCheck /> Apresentação exclusiva para escolas de Educação Básica.
            </Reassurance>
          </Content>
        </CTACard>
      </Container>
    </SectionWrapper>
  )
}
