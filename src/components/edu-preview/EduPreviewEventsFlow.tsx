'use client'

import React from 'react'
import styled from 'styled-components'
import {
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Image as ImageIcon,
  Mail,
  MessageSquareText,
  QrCode,
  ReceiptText,
  Smartphone,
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
`

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-bottom: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const StepCard = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.4rem;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`

const StepTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const StepNum = styled.span`
  font-size: 0.75rem;
  font-weight: 800;
  color: ${props => props.theme.colors.primary};
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
`

const StepIcon = styled.div<{ $color: string }>`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: ${props => `${props.$color}14`};
  color: ${props => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
`

const StepTitle = styled.h3`
  font-size: 1.02rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
`

const StepText = styled.p`
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.55;
  margin: 0;
`

const ChannelsBar = styled.div`
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #ffffff;
  border-radius: 18px;
  padding: 1.75rem 2rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;

  @media (max-width: 640px) {
    padding: 1.35rem 1.25rem;
    gap: 1.15rem;
  }
`

const ChannelsText = styled.div`
  max-width: 480px;

  h4 {
    font-size: 1.15rem;
    font-weight: 800;
    margin: 0 0 0.35rem;
    color: #ffffff;
  }

  p {
    font-size: 0.9rem;
    color: #cbd5e1;
    margin: 0;
    line-height: 1.5;
  }
`

const ChannelPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
`

const ChannelPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f8fafc;
  font-size: 0.84rem;
  font-weight: 600;
  padding: 0.5rem 0.9rem;
  border-radius: 9999px;
`

const STEPS = [
  {
    step: '01',
    icon: CalendarCheck,
    color: '#2563EB',
    title: 'Autorização automática',
    text: 'Publique passeios, feiras, reuniões ou formaturas com público-alvo flexível e acoplamento ao Calendário Letivo e às autorizações parentais.',
  },
  {
    step: '02',
    icon: CheckCircle2,
    color: '#16A34A',
    title: 'Confirmação de presença + espera',
    text: 'Famílias confirmam presença pela web ou app — e a secretaria também registra em papel. Controle automático de vagas e espera.',
  },
  {
    step: '03',
    icon: ReceiptText,
    color: '#EA580C',
    title: 'Pagamento pelo Maskot Pay',
    text: 'Para eventos pagos, gere cobrança avulsa integrada ao Maskot Pay com baixa automática, opção de isenção e nota fiscal de serviço.',
  },
  {
    step: '04',
    icon: QrCode,
    color: '#7C3AED',
    title: 'Entrada e saída por QR Code',
    text: 'No dia do evento, faça a leitura do QR Code da carteirinha (ou registro manual) e exporte a lista de presença em planilha.',
  },
  {
    step: '05',
    icon: ImageIcon,
    color: '#DB2777',
    title: 'Álbum no Maskot Drive',
    text: 'As fotos entram no armazenamento da escola no Drive, com controle de liberação para as famílias e aviso LGPD de uso de imagem.',
  },
  {
    step: '06',
    icon: BellRing,
    color: '#0F766E',
    title: 'Avisos configuráveis',
    text: 'Envio automático na publicação, lembretes agendados e disparos manuais configurados de acordo com a rotina de cada escola.',
  },
]

export default function EduPreviewEventsFlow() {
  return (
    <Section>
      <Container>
        <SectionHeader $maxWidth="760px">
          <Eyebrow>Módulo de Eventos</Eyebrow>
          <SectionTitle>
            Eventos escolares de <GradientText>ponta a ponta</GradientText>
          </SectionTitle>
          <SectionSubtitle>
            Chega de grupos soltos, listas impressas perdidas e comprovantes no WhatsApp. Toda a jornada do evento acontece dentro do Maskot Edu.
          </SectionSubtitle>
        </SectionHeader>

        <StepsGrid>
          {STEPS.map(item => {
            const Icon = item.icon
            return (
              <StepCard key={item.step}>
                <StepTop>
                  <StepNum>Etapa {item.step}</StepNum>
                  <StepIcon $color={item.color}>
                    <Icon size={17} />
                  </StepIcon>
                </StepTop>
                <StepTitle>{item.title}</StepTitle>
                <StepText>{item.text}</StepText>
              </StepCard>
            )
          })}
        </StepsGrid>

        <ChannelsBar>
          <ChannelsText>
            <h4>Notificações em 4 canais integrados</h4>
            <p>
              Configuráveis por escola, com mensagens e horários de envio personalizáveis para manter as famílias sempre informadas.
            </p>
          </ChannelsText>
          <ChannelPills>
            <ChannelPill>
              <Smartphone size={15} /> Aviso no App
            </ChannelPill>
            <ChannelPill>
              <MessageSquareText size={15} /> WhatsApp
            </ChannelPill>
            <ChannelPill>
              <Mail size={15} /> E-mail editável
            </ChannelPill>
            <ChannelPill>
              <BellRing size={15} /> Escola ↔ Família
            </ChannelPill>
          </ChannelPills>
        </ChannelsBar>
      </Container>
    </Section>
  )
}
