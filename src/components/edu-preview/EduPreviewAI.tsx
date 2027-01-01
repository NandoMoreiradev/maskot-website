'use client'

import React from 'react'
import styled from 'styled-components'
import {
  Bot,
  CalendarRange,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  TrendingUp,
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
  background: #ffffff;
  border-top: 1px solid ${props => props.theme.colors.borderLight};
  border-bottom: 1px solid ${props => props.theme.colors.borderLight};

  @media (max-width: 768px) {
    padding: 3.5rem 0;
  }
`

const AiBadge = styled(Eyebrow)`
  background: ${props => props.theme.colors.mia.tagBg};
  color: #c2410c;
  border: 1px solid ${props => props.theme.colors.mia.tagBorder};
`

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 1.75rem;
  align-items: stretch;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

const Card = styled.div`
  background: #f8fafc;
  border: 1px solid ${props => props.theme.colors.borderLight};
  border-radius: 16px;
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`

const IconBox = styled.div<{ $bg: string; $color: string }>`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${props => props.$bg};
  color: ${props => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
`

const CardTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
`

const CardText = styled.p`
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.55;
  margin: 0;
`

const HighlightPanel = styled.div`
  background: linear-gradient(155deg, #0f172a 0%, #1e293b 100%);
  color: #ffffff;
  border-radius: 20px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.25rem;

  @media (max-width: 640px) {
    padding: 1.5rem 1.25rem;
  }
`

const PanelTag = styled.span`
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 0.4rem;
  background: rgba(249, 115, 22, 0.2);
  border: 1px solid rgba(251, 146, 60, 0.4);
  color: #fed7aa;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.35rem 0.8rem;
  border-radius: 9999px;
`

const PanelTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 800;
  line-height: 1.25;
  margin: 0;
  color: #ffffff;
`

const PanelText = styled.p`
  font-size: 0.94rem;
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0;
`

const SampleBubble = styled.div`
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  padding: 1rem 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  small {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.75rem;
    font-weight: 700;
    color: #fdba74;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  p {
    margin: 0;
    font-size: 0.88rem;
    color: #f8fafc;
    line-height: 1.5;
  }
`

const GuardrailNote = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.84rem;
  color: #bbf7d0;
  line-height: 1.45;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`

const AI_FEATURES = [
  {
    icon: MessageSquareText,
    bg: '#FFF7ED',
    color: '#EA580C',
    title: 'Atendimento mais ágil às famílias',
    text: 'A Mia ajuda no WhatsApp oficial: resume conversas longas, qualifica interessados, agenda visitas e sugere respostas no tom da escola.',
  },
  {
    icon: CalendarRange,
    bg: '#EFF6FF',
    color: '#2563EB',
    title: 'Assistente de grade horária',
    text: 'Sugere encaixes de horários sem conflito de turma, professor ou sala — economizando horas da coordenação no início do ano.',
  },
  {
    icon: TrendingUp,
    bg: '#F0FDF4',
    color: '#16A34A',
    title: 'Captação e rematrícula com foco',
    text: 'Identifica famílias sem resposta, visitas perdidas e matrículas paradas, sugerindo o próximo passo para a equipe agir na hora certa.',
  },
  {
    icon: Sparkles,
    bg: '#F5F3FF',
    color: '#7C3AED',
    title: 'Apoio à gestão e direção',
    text: 'Entrega resumos claros do dia, visão rápida de prioridades e ajuda a redigir comunicados e mensagens personalizadas em segundos.',
  },
]

export default function EduPreviewAI() {
  return (
    <Section id="inteligencia-artificial">
      <Container>
        <SectionHeader $maxWidth="760px">
          <AiBadge>Inteligência Artificial Nativa</AiBadge>
          <SectionTitle>
            Conheça a Mia: a IA que <GradientText>trabalha junto com a sua equipe</GradientText>
          </SectionTitle>
          <SectionSubtitle>
            No Maskot Edu, a inteligência artificial não substitui o olhar humano da escola — ela tira o trabalho repetitivo da frente para a equipe focar nos alunos e nas famílias.
          </SectionSubtitle>
        </SectionHeader>

        <Layout>
          <CardsGrid>
            {AI_FEATURES.map(item => {
              const Icon = item.icon
              return (
                <Card key={item.title}>
                  <IconBox $bg={item.bg} $color={item.color}>
                    <Icon size={18} />
                  </IconBox>
                  <CardTitle>{item.title}</CardTitle>
                  <CardText>{item.text}</CardText>
                </Card>
              )
            })}
          </CardsGrid>

          <HighlightPanel>
            <PanelTag>
              <Bot size={14} /> Copilota Mia • Integrada ao Maskot Edu
            </PanelTag>
            <PanelTitle>Menos tempo digitando, mais tempo acolhendo famílias</PanelTitle>
            <PanelText>
              A Mia entende o contexto da sua escola e já entrega sugestões prontas para o atendimento, a rotina comercial e a organização pedagógica.
            </PanelText>

            <SampleBubble>
              <small>
                <Sparkles size={13} /> Exemplo do dia a dia
              </small>
              <p>
                “Você tem 4 famílias aguardando retorno sobre rematrícula e 2 horários livres para fechar a grade do 6º ano sem conflito de professor. Quer revisar as sugestões?”
              </p>
            </SampleBubble>

            <GuardrailNote>
              <ShieldCheck size={17} />
              <span>
                <strong>Você sempre no controle:</strong> a Mia apenas sugere e resume — cada decisão, envio ou alteração é aprovada pela sua equipe.
              </span>
            </GuardrailNote>
          </HighlightPanel>
        </Layout>
      </Container>
    </Section>
  )
}
