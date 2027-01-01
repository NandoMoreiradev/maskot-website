'use client'

import React, { useState } from 'react'
import styled, { css } from 'styled-components'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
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

  @media (max-width: 768px) {
    padding: 3.5rem 0;
  }
`

const ToggleRow = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2.25rem;
`

const ToggleTrack = styled.div`
  display: inline-flex;
  background: #e2e8f0;
  padding: 0.3rem;
  border-radius: 9999px;
  gap: 0.25rem;
`

const ToggleBtn = styled.button<{ $active: boolean }>`
  border: none;
  border-radius: 9999px;
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  background: ${props => (props.$active ? '#FFFFFF' : 'transparent')};
  color: ${props =>
    props.$active ? props.theme.colors.textDark : props.theme.colors.textMedium};
  box-shadow: ${props => (props.$active ? props.theme.shadows.sm : 'none')};
`

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.1rem;
  align-items: stretch;

  @media (max-width: 1080px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`

const Card = styled.div<{ $popular?: boolean }>`
  background: ${props => props.theme.colors.white};
  border-radius: 18px;
  padding: 1.6rem 1.25rem;
  border: ${props =>
    props.$popular
      ? `2px solid ${props.theme.colors.primary}`
      : `1px solid ${props.theme.colors.borderLight}`};
  box-shadow: ${props =>
    props.$popular
      ? '0 14px 30px -12px rgba(37, 99, 235, 0.22)'
      : props.theme.shadows.sm};
  position: relative;
  display: flex;
  flex-direction: column;
  text-align: center;

  ${props =>
    props.$popular &&
    css`
      background: linear-gradient(180deg, #f4faff 0%, #ffffff 30%);
    `}
`

const PopularTag = styled.span`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: ${props => props.theme.gradients.primary};
  color: #ffffff;
  font-size: 0.66rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.26rem 0.85rem;
  border-radius: 9999px;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
`

const TierLabel = styled.span`
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${props => props.theme.colors.textMedium};
  margin-bottom: 0.35rem;
`

const TierName = styled.h3`
  font-size: 1.18rem;
  font-weight: 800;
  color: ${props => props.theme.colors.textDark};
  margin: 0 0 1rem;
`

const PriceValue = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: ${props => props.theme.colors.textDark};
  letter-spacing: -0.03em;
  line-height: 1.1;

  span {
    font-size: 0.9rem;
    font-weight: 600;
    color: ${props => props.theme.colors.textMedium};
    margin-left: 0.15rem;
  }
`

const MiaPill = styled.div<{ $active: boolean }>`
  margin: 1rem auto 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.38rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 700;
  background: ${props => (props.$active ? '#FFF7ED' : '#F1F5F9')};
  color: ${props => (props.$active ? '#C2410C' : '#64748B')};
  border: 1px solid ${props => (props.$active ? '#FFEDD5' : '#E2E8F0')};
`

const CTA = styled.button<{ $primary?: boolean }>`
  margin-top: auto;
  width: 100%;
  padding: 0.82rem 1rem;
  border-radius: 10px;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

  ${props =>
    props.$primary
      ? css`
          background: ${props.theme.gradients.primary};
          color: #ffffff;
          border: none;
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25);

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 22px rgba(37, 99, 235, 0.32);
          }
        `
      : css`
          background: #ffffff;
          color: ${props.theme.colors.textDark};
          border: 1px solid ${props.theme.colors.borderMedium};

          &:hover {
            border-color: ${props.theme.colors.primary};
            color: ${props.theme.colors.primary};
          }
        `}
`

const TableCard = styled.div`
  margin-top: 2rem;
  background: #ffffff;
  border: 1px solid ${props => props.theme.colors.borderLight};
  border-radius: 18px;
  overflow: hidden;
  box-shadow: ${props => props.theme.shadows.sm};
`

const TableHeader = styled.div`
  padding: 1.15rem 1.4rem;
  border-bottom: 1px solid ${props => props.theme.colors.borderLight};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;

  h4 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 800;
    color: ${props => props.theme.colors.textDark};
  }

  span {
    font-size: 0.82rem;
    color: ${props => props.theme.colors.textMedium};
    font-weight: 500;
  }
`

const TableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`

const Table = styled.table`
  width: 100%;
  min-width: 520px;
  border-collapse: collapse;

  th,
  td {
    padding: 0.9rem 1.2rem;
    text-align: left;
    border-bottom: 1px solid #f1f5f9;
    font-size: 0.92rem;
  }

  th {
    background: #f8fafc;
    font-size: 0.78rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${props => props.theme.colors.textMedium};
  }

  td strong {
    color: ${props => props.theme.colors.textDark};
  }

  tr:last-child td {
    border-bottom: none;
  }

  .mia-col {
    color: #c2410c;
    font-weight: 700;
  }

  .with-ai-col {
    background: #f4faff;
    font-weight: 700;
    color: ${props => props.theme.colors.primaryDark};
  }
`

const IncludedStrip = styled.div`
  margin-top: 1.25rem;
  padding: 1rem 1.25rem;
  background: #ffffff;
  border: 1px solid ${props => props.theme.colors.borderLight};
  border-radius: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem 1.15rem;
`

const StripLabel = styled.span`
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${props => props.theme.colors.textMedium};
`

const StripItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.88rem;
  color: ${props => props.theme.colors.text};

  svg {
    width: 15px;
    height: 15px;
    color: ${props => props.theme.colors.success};
    flex-shrink: 0;
  }
`

const MultiUnitBanner = styled.div`
  margin-top: 1rem;
  padding: 1.15rem 1.35rem;
  background: #ffffff;
  border: 1px dashed ${props => props.theme.colors.primary}66;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;

  strong {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 1rem;
    color: ${props => props.theme.colors.textDark};
  }

  p {
    margin: 0.2rem 0 0;
    font-size: 0.88rem;
    color: ${props => props.theme.colors.textMedium};
  }
`

const SmallOutlineBtn = styled.button`
  padding: 0.68rem 1.2rem;
  border-radius: 10px;
  background: transparent;
  border: 1px solid ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.primary};
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${props => props.theme.colors.primary};
    color: #ffffff;
  }

  @media (max-width: 540px) {
    width: 100%;
  }
`

const Disclaimer = styled.p`
  text-align: center;
  color: ${props => props.theme.colors.textMedium};
  font-size: 0.82rem;
  line-height: 1.55;
  margin: 1.25rem auto 0;
  max-width: 720px;
`

const TIERS = [
  {
    alunos: 'Até 100',
    withoutAi: 'R$ 990',
    withAi: 'R$ 1.390',
    miaReplies: '500',
    popular: false,
  },
  {
    alunos: '101 a 200',
    withoutAi: 'R$ 1.690',
    withAi: 'R$ 2.390',
    miaReplies: '1.000',
    popular: false,
  },
  {
    alunos: '201 a 500',
    withoutAi: 'R$ 2.690',
    withAi: 'R$ 3.690',
    miaReplies: '2.000',
    popular: true,
  },
  {
    alunos: '501 a 1.000',
    withoutAi: 'R$ 3.990',
    withAi: 'R$ 5.290',
    miaReplies: '3.000',
    popular: false,
  },
]

const INCLUDED_IN_ALL = [
  'Usuários ilimitados',
  'Acadêmico, Secretaria e Portaria',
  'Eventos e Maskot Drive',
  'Maskot Pay e contratos',
  'Portal da Família e do Aluno',
  'Implantação guiada e LGPD',
]

export default function EduPreviewPricing() {
  const [withAi, setWithAi] = useState(true)
  const openContact = () => window.dispatchEvent(new Event('open-contact-modal'))

  return (
    <Section id="planos">
      <Container>
        <SectionHeader $maxWidth="760px">
          <Eyebrow>Planos e Preços</Eyebrow>
          <SectionTitle>
            Valor simples, por <GradientText>faixa de alunos</GradientText>
          </SectionTitle>
          <SectionSubtitle>
            Escolha se deseja incluir a Inteligência Artificial (Mia) no atendimento e na rotina da escola. Sem cobrança extra por professor ou funcionário.
          </SectionSubtitle>
        </SectionHeader>

        <ToggleRow>
          <ToggleTrack role="tablist" aria-label="Modalidade do plano">
            <ToggleBtn
              role="tab"
              type="button"
              aria-selected={withAi}
              $active={withAi}
              onClick={() => setWithAi(true)}
            >
              <Sparkles size={15} color={withAi ? '#EA580C' : '#64748B'} />
              Com IA (Mia)
            </ToggleBtn>
            <ToggleBtn
              role="tab"
              type="button"
              aria-selected={!withAi}
              $active={!withAi}
              onClick={() => setWithAi(false)}
            >
              Sem IA
            </ToggleBtn>
          </ToggleTrack>
        </ToggleRow>

        <CardsGrid>
          {TIERS.map(tier => (
            <Card key={tier.alunos} $popular={tier.popular}>
              {tier.popular && <PopularTag>Mais escolhido</PopularTag>}
              <TierLabel>Alunos ativos</TierLabel>
              <TierName>{tier.alunos}</TierName>
              <PriceValue>
                {withAi ? tier.withAi : tier.withoutAi}
                <span>/mês</span>
              </PriceValue>
              <MiaPill $active={withAi}>
                {withAi ? (
                  <>
                    <Sparkles size={13} /> {tier.miaReplies} respostas da Mia/mês
                  </>
                ) : (
                  'Sem respostas da Mia'
                )}
              </MiaPill>
              <CTA type="button" $primary={tier.popular} onClick={openContact}>
                Quero este plano <ArrowRight size={15} aria-hidden="true" />
              </CTA>
            </Card>
          ))}
        </CardsGrid>

        <TableCard>
          <TableHeader>
            <h4>Tabela completa</h4>
            <span>Valores mensais por faixa de alunos</span>
          </TableHeader>
          <TableScroll>
            <Table>
              <thead>
                <tr>
                  <th>Alunos</th>
                  <th>Sem IA</th>
                  <th className="with-ai-col">Com IA</th>
                  <th>Respostas da Mia</th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map(tier => (
                  <tr key={tier.alunos}>
                    <td>
                      <strong>{tier.alunos}</strong>
                    </td>
                    <td>{tier.withoutAi}</td>
                    <td className="with-ai-col">{tier.withAi}</td>
                    <td className="mia-col">{tier.miaReplies}</td>
                  </tr>
                ))}
                <tr>
                  <td>
                    <strong>Acima de 1.000</strong>
                  </td>
                  <td>Sob consulta</td>
                  <td className="with-ai-col">Sob consulta</td>
                  <td>Sob medida</td>
                </tr>
              </tbody>
            </Table>
          </TableScroll>
        </TableCard>

        <IncludedStrip>
          <StripLabel>Em todas as faixas</StripLabel>
          {INCLUDED_IN_ALL.map(item => (
            <StripItem key={item}>
              <Check aria-hidden="true" /> {item}
            </StripItem>
          ))}
        </IncludedStrip>

        <MultiUnitBanner>
          <div>
            <strong>
              <Sparkles size={16} color="#2563EB" />
              Acima de 1.000 alunos ou mais de uma unidade?
            </strong>
            <p>
              Montamos uma proposta sob medida para grandes colégios e grupos escolares.
            </p>
          </div>
          <SmallOutlineBtn type="button" onClick={openContact}>
            Falar com consultor
          </SmallOutlineBtn>
        </MultiUnitBanner>

        <Disclaimer>
          Usuários ilimitados em todas as faixas. Valores sujeitos a condição especial no lançamento do Maskot Edu.
        </Disclaimer>
      </Container>
    </Section>
  )
}
