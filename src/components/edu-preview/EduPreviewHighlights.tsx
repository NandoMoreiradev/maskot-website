'use client'

import React from 'react'
import styled from 'styled-components'
import { Layers, Heart, Clock, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/ui/Container'

const Section = styled.section`
  padding: 2rem 0 4.5rem;
  background: ${props => props.theme.colors.pageBackground};
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

const Card = styled.div`
  background: ${props => props.theme.colors.white};
  border: 1px solid ${props => props.theme.colors.borderLight};
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: ${props => props.theme.shadows.sm};
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.md};
  }
`

const IconWrap = styled.div<{ $color: string }>`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: ${props => `${props.$color}14`};
  color: ${props => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
`

const Title = styled.h3`
  font-size: 1.05rem;
  font-weight: 800;
  color: ${props => props.theme.colors.textDark};
  margin: 0 0 0.45rem;
`

const Description = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.colors.textMedium};
  line-height: 1.55;
  margin: 0;
`

const HIGHLIGHTS = [
  {
    icon: Layers,
    color: '#2563EB',
    title: 'Tudo em um só lugar',
    description:
      'Acadêmico, secretaria, financeiro, eventos, comunicação e CRM/rematrícula integrados na mesma base.',
  },
  {
    icon: Heart,
    color: '#EA580C',
    title: 'Família no centro',
    description:
      'Transparência no app e na web com chat por setor, notificações configuráveis e acesso claro às informações.',
  },
  {
    icon: Clock,
    color: '#16A34A',
    title: 'Menos retrabalho na secretaria',
    description:
      'Documentos com código de verificação, portaria por QR Code, autorizações digitais e cobrança automatizada.',
  },
  {
    icon: ShieldCheck,
    color: '#0F766E',
    title: 'Segurança e conformidade',
    description:
      'Isolamento multi-escola (RLS), dados sensíveis criptografados, LGPD e conformidade com o ECA Digital.',
  },
]

export default function EduPreviewHighlights() {
  return (
    <Section>
      <Container>
        <Grid>
          {HIGHLIGHTS.map(item => {
            const Icon = item.icon
            return (
              <Card key={item.title}>
                <IconWrap $color={item.color}>
                  <Icon size={22} />
                </IconWrap>
                <Title>{item.title}</Title>
                <Description>{item.description}</Description>
              </Card>
            )
          })}
        </Grid>
      </Container>
    </Section>
  )
}
