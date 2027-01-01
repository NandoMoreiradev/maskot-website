'use client'

import React from 'react'
import styled from 'styled-components'
import {
  Ban,
  CheckCircle2,
  Lock,
  MessageSquareText,
  ShieldCheck,
  Smartphone,
  UserRoundCheck,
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
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

const PortalCard = styled.div<{ $variant: 'family' | 'student' }>`
  background: #ffffff;
  border: 1px solid
    ${props => (props.$variant === 'student' ? '#BBF7D0' : '#BFDBFE')};
  border-radius: 20px;
  padding: 2rem;
  box-shadow: ${props => props.theme.shadows.sm};
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  @media (max-width: 640px) {
    padding: 1.4rem 1.25rem;
  }
`

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`

const Badge = styled.span<{ $bg: string; $color: string }>`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: ${props => props.$bg};
  color: ${props => props.$color};
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.35rem 0.8rem;
  border-radius: 9999px;
`

const CardTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
`

const CardDesc = styled.p`
  font-size: 0.95rem;
  color: #475569;
  line-height: 1.6;
  margin: 0;
`

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`

const ListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.92rem;
  color: #334155;
  line-height: 1.45;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`

const ComplianceBox = styled.div`
  margin-top: auto;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 12px;
  padding: 0.9rem 1rem;
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.84rem;
  color: #166534;
  line-height: 1.5;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`

const ChannelBox = styled.div`
  margin-top: auto;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 12px;
  padding: 0.9rem 1rem;
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.84rem;
  color: #1e3a8a;
  line-height: 1.5;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`

export default function EduPreviewFamilyAndStudent() {
  return (
    <Section>
      <Container>
        <SectionHeader $maxWidth="760px">
          <Eyebrow>Experiência pensada para pessoas</Eyebrow>
          <SectionTitle>
            Família no centro e <GradientText>Portal do Aluno seguro</GradientText>
          </SectionTitle>
          <SectionSubtitle>
            Cada perfil acessa exatamente o que precisa: autonomia e praticidade para os responsáveis, com um ambiente protegido e adequado para os estudantes.
          </SectionSubtitle>
        </SectionHeader>

        <Grid>
          <PortalCard $variant="family">
            <CardTop>
              <Badge $bg="#EFF6FF" $color="#1D4ED8">
                <Smartphone size={14} /> Web + App Mobile
              </Badge>
              <Badge $bg="#F8FAFC" $color="#475569">
                Responsáveis
              </Badge>
            </CardTop>
            <div>
              <CardTitle>Portal e App da Família</CardTitle>
              <CardDesc>
                A vida escolar do filho na palma da mão, com transparência no dia a dia e atendimento organizado.
              </CardDesc>
            </div>
            <List>
              <ListItem>
                <CheckCircle2 size={16} color="#2563EB" />
                <span>Boletim, frequência, agenda, tarefas e grade de horários.</span>
              </ListItem>
              <ListItem>
                <CheckCircle2 size={16} color="#2563EB" />
                <span>Comunicados, pedidos à secretaria, autorizações e eventos.</span>
              </ListItem>
              <ListItem>
                <CheckCircle2 size={16} color="#2563EB" />
                <span>Ocorrências compartilhadas (apenas o que a escola liberar, com recado próprio).</span>
              </ListItem>
              <ListItem>
                <CheckCircle2 size={16} color="#2563EB" />
                <span>Financeiro, contratos digitais e carteirinha escolar com QR Code.</span>
              </ListItem>
            </List>
            <ChannelBox>
              <MessageSquareText size={17} />
              <span>
                <strong>Chat Escola ↔ Família por setor:</strong> conversas separadas entre Secretaria, Financeiro, Coordenação e Direção.
              </span>
            </ChannelBox>
          </PortalCard>

          <PortalCard $variant="student">
            <CardTop>
              <Badge $bg="#F0FDF4" $color="#15803D">
                <Lock size={14} /> Ambiente exclusivo do aluno
              </Badge>
              <Badge $bg="#F8FAFC" $color="#475569">
                Estudantes
              </Badge>
            </CardTop>
            <div>
              <CardTitle>Portal do Aluno seguro</CardTitle>
              <CardDesc>
                Ambiente exclusivo de consulta pedagógica — desenhado para respeitar a idade do aluno e a responsabilidade parental.
              </CardDesc>
            </div>
            <List>
              <ListItem>
                <CheckCircle2 size={16} color="#16A34A" />
                <span>Acesso a boletim, agenda, comunicados e carteirinha escolar.</span>
              </ListItem>
              <ListItem>
                <CheckCircle2 size={16} color="#16A34A" />
                <span>Consulta de eventos e álbuns de fotos liberados pela escola.</span>
              </ListItem>
              <ListItem>
                <Ban size={16} color="#DC2626" />
                <span>
                  <strong>Sem acesso</strong> a financeiro, contratos ou chat.
                </span>
              </ListItem>
              <ListItem>
                <UserRoundCheck size={16} color="#16A34A" />
                <span>
                  Ativação mediante <strong>autorização parental obrigatória</strong> e trilha de consentimento.
                </span>
              </ListItem>
            </List>
            <ComplianceBox>
              <ShieldCheck size={17} />
              <span>
                <strong>Conformidade legal desde o desenho:</strong> estruturado para atender ao art. 14 da LGPD e ao <strong>ECA Digital (Lei 15.211/2025)</strong>.
              </span>
            </ComplianceBox>
          </PortalCard>
        </Grid>
      </Container>
    </Section>
  )
}
