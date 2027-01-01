'use client'

import React from 'react'
import styled from 'styled-components'
import {
  Database,
  FileSpreadsheet,
  KeyRound,
  Lock,
  Scale,
  ShieldCheck,
} from 'lucide-react'
import { Container } from '@/components/ui/Container'
import {
  Eyebrow,
  GradientText,
  SectionHeader,
  SectionSubtitle,
  SectionTitle,
} from '@/components/ui/SectionHeading'

const Section = styled.section`
  padding: 4.5rem 0;
  background: ${props => props.theme.colors.pageBackground};
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const Card = styled.div`
  background: #ffffff;
  border: 1px solid ${props => props.theme.colors.borderLight};
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: ${props => props.theme.shadows.sm};
`

const IconWrap = styled.div<{ $color: string }>`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: ${props => `${props.$color}14`};
  color: ${props => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.9rem;
`

const CardTitle = styled.h3`
  font-size: 1.02rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.4rem;
`

const CardText = styled.p`
  font-size: 0.89rem;
  color: #475569;
  line-height: 1.55;
  margin: 0;
`

const ITEMS = [
  {
    icon: Database,
    color: '#2563EB',
    title: 'Isolamento total entre escolas',
    text: 'Cada escola opera em seu próprio ambiente protegido, garantindo que nenhuma informação seja misturada ou acessada por outra instituição.',
  },
  {
    icon: Lock,
    color: '#0F766E',
    title: 'Criptografia de dados sensíveis',
    text: 'Informações críticas como CPF e ficha de saúde do aluno contam com proteção criptográfica dedicada.',
  },
  {
    icon: KeyRound,
    color: '#7C3AED',
    title: 'Acesso por cargo e setor',
    text: 'Permissões granulares garantem que secretaria, financeiro, coordenação, professores e portaria vejam apenas o necessário.',
  },
  {
    icon: Scale,
    color: '#16A34A',
    title: 'LGPD na prática',
    text: 'Ferramentas de exportação e exclusão de dados, aviso de uso de imagem em álbuns de eventos e trilha de consentimento.',
  },
  {
    icon: ShieldCheck,
    color: '#EA580C',
    title: 'ECA Digital (Lei 15.211/2025)',
    text: 'Portal do Aluno isolado com autorização parental obrigatória e sem exposição a financeiro, contratos ou chat aberto.',
  },
  {
    icon: FileSpreadsheet,
    color: '#0284C7',
    title: 'Importação e base Educacenso',
    text: 'Importação de dados escolares e preparação em evolução para exportação do Educacenso (identificação, infraestrutura e cadastros).',
  },
]

export default function EduPreviewSecurity() {
  return (
    <Section>
      <Container>
        <SectionHeader $maxWidth="760px">
          <Eyebrow>Segurança & Conformidade</Eyebrow>
          <SectionTitle>
            Proteção real para os dados de <GradientText>alunos e famílias</GradientText>
          </SectionTitle>
          <SectionSubtitle>
            Construído com rigor técnico para dar tranquilidade à direção, à mantenedora e aos responsáveis.
          </SectionSubtitle>
        </SectionHeader>

        <Grid>
          {ITEMS.map(item => {
            const Icon = item.icon
            return (
              <Card key={item.title}>
                <IconWrap $color={item.color}>
                  <Icon size={20} />
                </IconWrap>
                <CardTitle>{item.title}</CardTitle>
                <CardText>{item.text}</CardText>
              </Card>
            )
          })}
        </Grid>
      </Container>
    </Section>
  )
}
