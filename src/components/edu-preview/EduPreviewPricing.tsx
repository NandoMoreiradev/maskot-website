'use client'

import React from 'react'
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  align-items: stretch;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`

const Card = styled.div<{ $popular?: boolean }>`
  background: ${props => props.theme.colors.white};
  border-radius: 18px;
  padding: 1.75rem 1.5rem;
  border: ${props =>
    props.$popular
      ? `2px solid ${props.theme.colors.primary}`
      : `1px solid ${props.theme.colors.borderLight}`};
  box-shadow: ${props =>
    props.$popular
      ? '0 14px 32px -12px rgba(37, 99, 235, 0.22)'
      : props.theme.shadows.sm};
  position: relative;
  display: flex;
  flex-direction: column;

  ${props =>
    props.$popular &&
    css`
      background: linear-gradient(180deg, #f4faff 0%, #ffffff 28%);
    `}

  @media (max-width: 640px) {
    padding: 1.5rem 1.25rem;
  }
`

const PopularTag = styled.span`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: ${props => props.theme.gradients.primary};
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.28rem 0.9rem;
  border-radius: 9999px;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);
`

const PlanName = styled.h3`
  font-size: 1.2rem;
  font-weight: 800;
  color: ${props => props.theme.colors.textDark};
  margin: 0 0 0.3rem;
  text-align: center;
`

const PlanFor = styled.p`
  font-size: 0.86rem;
  color: ${props => props.theme.colors.textMedium};
  margin: 0 0 1.25rem;
  text-align: center;
  min-height: 2.3rem;
`

const PriceBox = styled.div`
  text-align: center;
  padding-bottom: 1.25rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid ${props => props.theme.colors.borderLight};

  strong {
    display: block;
    font-size: 1.5rem;
    font-weight: 800;
    color: ${props => props.theme.colors.textDark};
    letter-spacing: -0.02em;
  }

  span {
    display: block;
    font-size: 0.82rem;
    color: ${props => props.theme.colors.textMedium};
    margin-top: 0.25rem;
  }
`

const Inherits = styled.p`
  font-size: 0.82rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  margin: 0 0 0.65rem;
`

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  flex: 1;
`

const ListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: ${props => props.theme.colors.text};
  line-height: 1.45;

  svg {
    width: 16px;
    height: 16px;
    color: ${props => props.theme.colors.success};
    flex-shrink: 0;
    margin-top: 2px;
  }
`

const CTA = styled.button<{ $primary?: boolean }>`
  width: 100%;
  padding: 0.85rem 1.2rem;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

  ${props =>
    props.$primary
      ? css`
          background: ${props.theme.gradients.primary};
          color: #ffffff;
          border: none;
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.28);

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 22px rgba(37, 99, 235, 0.35);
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

const IncludedStrip = styled.div`
  margin-top: 1.5rem;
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
  padding: 0.65rem 1.2rem;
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
  margin: 1.35rem auto 0;
  max-width: 720px;
`

const PLANS = [
  {
    name: 'Essencial',
    for: 'Escolas em estruturação que querem sair das planilhas',
    price: 'Sob consulta',
    detail: 'Proposta de acordo com o número de alunos',
    features: [
      'Acadêmico completo (séries, turmas, diário e boletim)',
      'Secretaria, documentos verificáveis e carteirinha digital',
      'Portal e App da Família + chat por setor',
      'Funil de matrícula e rematrícula',
      'Suporte por chat na plataforma',
    ],
    cta: 'Solicitar proposta',
    popular: false,
  },
  {
    name: 'Crescimento',
    for: 'Colégios que querem unir gestão, eventos, Maskot Pay e IA',
    price: 'Sob consulta',
    detail: 'O plano mais completo para a maioria das escolas',
    inherits: 'Tudo do Essencial +',
    features: [
      'Maskot Pay (Pix, boleto, cartão e nota fiscal de serviço)',
      'Módulo completo de Eventos + álbum no Maskot Drive',
      'Portaria inteligente com leitura de QR Code',
      'Inteligência Artificial (Mia) no atendimento e na rotina',
      'Relatórios avançados e resumo financeiro do mês',
    ],
    cta: 'Quero este plano',
    popular: true,
  },
  {
    name: 'Escala',
    for: 'Grandes colégios e grupos com múltiplas unidades',
    price: 'Sob consulta',
    detail: 'Condições sob medida para grandes operações',
    inherits: 'Tudo do Crescimento +',
    features: [
      'Franquias ampliadas de IA e armazenamento no Drive',
      'Gestão multi-unidades e permissões avançadas',
      'RH básico com exportação para a contabilidade',
      'Gerente de sucesso dedicado',
      'Suporte prioritário na implantação e operação',
    ],
    cta: 'Falar com consultor',
    popular: false,
  },
]

const INCLUDED_IN_ALL = [
  'Usuários ilimitados',
  'Implantação guiada',
  'Segurança e LGPD',
  'Portal do Aluno seguro',
  'Atualizações contínuas',
]

export default function EduPreviewPricing() {
  const openContact = () => window.dispatchEvent(new Event('open-contact-modal'))

  return (
    <Section id="planos">
      <Container>
        <SectionHeader $maxWidth="760px">
          <Eyebrow>Planos e Preços</Eyebrow>
          <SectionTitle>
            Um plano que acompanha o <GradientText>tamanho da sua escola</GradientText>
          </SectionTitle>
          <SectionSubtitle>
            Sem surpresas por quantidade de professores ou funcionários: montamos a proposta de acordo com o porte e os módulos que fazem sentido para a sua realidade.
          </SectionSubtitle>
        </SectionHeader>

        <Grid>
          {PLANS.map(plan => (
            <Card key={plan.name} $popular={plan.popular}>
              {plan.popular && <PopularTag>Mais escolhido</PopularTag>}
              <PlanName>{plan.name}</PlanName>
              <PlanFor>{plan.for}</PlanFor>
              <PriceBox>
                <strong>{plan.price}</strong>
                <span>{plan.detail}</span>
              </PriceBox>
              {plan.inherits && <Inherits>{plan.inherits}</Inherits>}
              <List>
                {plan.features.map(feature => (
                  <ListItem key={feature}>
                    <Check aria-hidden="true" />
                    <span>{feature}</span>
                  </ListItem>
                ))}
              </List>
              <CTA type="button" $primary={plan.popular} onClick={openContact}>
                {plan.cta} <ArrowRight size={16} aria-hidden="true" />
              </CTA>
            </Card>
          ))}
        </Grid>

        <IncludedStrip>
          <StripLabel>Em todos os planos</StripLabel>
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
              Sua escola tem mais de uma unidade?
            </strong>
            <p>
              Adicione filiais e acompanhe todas as unidades do grupo em um só painel com condição especial.
            </p>
          </div>
          <SmallOutlineBtn type="button" onClick={openContact}>
            Cotar para grupo escolar
          </SmallOutlineBtn>
        </MultiUnitBanner>

        <Disclaimer>
          Os valores variam conforme o porte da escola, o número de alunos ativos e os módulos opcionais escolhidos. Usuários ilimitados em todos os planos e implantação guiada pela nossa equipe.
        </Disclaimer>
      </Container>
    </Section>
  )
}
