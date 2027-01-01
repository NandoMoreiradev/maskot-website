'use client'

import React from 'react'
import styled, { keyframes } from 'styled-components'
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  MessageSquareText,
  QrCode,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import AuroraBackground from '@/components/AuroraBackground'
import { Container } from '@/components/ui/Container'

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const HeroSection = styled.section`
  position: relative;
  padding: 9.5rem 0 5rem;
  overflow: hidden;
  background: transparent;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 120px;
    background: linear-gradient(
      to bottom,
      transparent,
      ${props => props.theme.colors.pageBackground}
    );
    z-index: 1;
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 7.5rem 0 3.5rem;
  }
`

const HeroInner = styled(Container)`
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 3.5rem;
  align-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    text-align: center;
  }

  @media (max-width: 640px) {
    padding: 0 1.25rem;
  }
`

const ContentCol = styled.div`
  animation: ${fadeUp} 0.7s ease-out forwards;

  @media (max-width: 1024px) {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`

const PreviewBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: ${props => props.theme.colors.white};
  border: 1px solid ${props => props.theme.colors.borderLight};
  color: ${props => props.theme.colors.primaryDark};
  padding: 0.4rem 0.95rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 1.35rem;
  box-shadow: ${props => props.theme.shadows.sm};

  svg {
    color: ${props => props.theme.colors.accent};
  }
`

const HeroTitle = styled.h1`
  font-size: clamp(2.1rem, 4.2vw, 3.5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: ${props => props.theme.colors.textDark};
  margin-bottom: 1.25rem;
`

const Highlight = styled.span`
  background: ${props => props.theme.gradients.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`

const HeroSubtitle = styled.p`
  font-size: 1.1rem;
  line-height: 1.65;
  color: ${props => props.theme.colors.text};
  max-width: 560px;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    font-size: 0.98rem;
    margin-bottom: 1.5rem;
  }
`

const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-bottom: 1.75rem;

  @media (max-width: 1024px) {
    justify-content: center;
  }

  @media (max-width: 540px) {
    width: 100%;
    flex-direction: column;
  }
`

const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: none;
  background: ${props => props.theme.gradients.primary};
  color: #ffffff;
  font-size: 0.98rem;
  font-weight: 700;
  padding: 0.9rem 1.7rem;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.28);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 26px rgba(37, 99, 235, 0.35);
  }

  @media (max-width: 540px) {
    width: 100%;
  }
`

const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: ${props => props.theme.colors.white};
  color: ${props => props.theme.colors.textDark};
  border: 1px solid ${props => props.theme.colors.borderMedium};
  font-size: 0.98rem;
  font-weight: 600;
  padding: 0.9rem 1.5rem;
  border-radius: 10px;
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${props => props.theme.colors.primary};
    background: #f8fafc;
  }

  @media (max-width: 540px) {
    width: 100%;
  }
`

const TrustRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.15rem;
  font-size: 0.86rem;
  color: ${props => props.theme.colors.textMedium};
  font-weight: 500;

  @media (max-width: 1024px) {
    justify-content: center;
  }
`

const TrustItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;

  svg {
    color: ${props => props.theme.colors.success};
    flex-shrink: 0;
  }
`

/* --- Visual Mockup --- */
const MockupCol = styled.div`
  animation: ${fadeUp} 0.85s ease-out forwards;
  position: relative;
`

const MockupShell = styled.div`
  background: #ffffff;
  border: 1px solid ${props => props.theme.colors.borderLight};
  border-radius: 20px;
  box-shadow: 0 20px 45px -15px rgba(15, 23, 42, 0.12);
  overflow: hidden;

  @media (max-width: 768px) {
    box-shadow: 0 8px 22px -8px rgba(15, 23, 42, 0.1);
  }
`

const MockupTopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.15rem;
  background: #0f172a;
  color: #e2e8f0;
  font-size: 0.78rem;
  font-weight: 600;
`

const Dots = styled.div`
  display: flex;
  gap: 0.35rem;

  span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #475569;
  }
  span:first-child {
    background: #ef4444;
  }
  span:nth-child(2) {
    background: #fbbf24;
  }
  span:nth-child(3) {
    background: #22c55e;
  }
`

const MockupBody = styled.div`
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`

const MiniStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.65rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const MiniStatCard = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 0.75rem;
  text-align: left;

  small {
    display: block;
    font-size: 0.7rem;
    color: #64748b;
    font-weight: 600;
    margin-bottom: 0.25rem;
  }

  strong {
    font-size: 1.05rem;
    color: #0f172a;
    font-weight: 800;
  }
`

const ModuleStrip = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const ModulePill = styled.div<{ $accent: string }>`
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.75rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  text-align: left;

  .icon-box {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: ${props => `${props.$accent}14`};
    color: ${props => props.$accent};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  h4 {
    font-size: 0.8rem;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 0.15rem;
  }

  p {
    font-size: 0.72rem;
    color: #64748b;
    margin: 0;
    line-height: 1.35;
  }
`

const LiveFeedBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 12px;
  padding: 0.75rem 0.9rem;
  font-size: 0.78rem;
  color: #1e3a8a;
  font-weight: 600;
  text-align: left;

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
  }

  em {
    font-style: normal;
    background: #2563eb;
    color: #ffffff;
    font-size: 0.68rem;
    padding: 0.2rem 0.55rem;
    border-radius: 9999px;
    font-weight: 700;
    white-space: nowrap;
  }

  @media (max-width: 520px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
`

export default function EduPreviewHero() {
  const openModal = () => {
    window.dispatchEvent(new Event('open-contact-modal'))
  }

  return (
    <HeroSection>
      <AuroraBackground />
      <HeroInner>
        <ContentCol>
          <PreviewBadge>
            <Sparkles size={14} />
            Preview exclusivo • Maskot Edu
          </PreviewBadge>
          <HeroTitle>
            Gestão escolar completa com a <Highlight>família no centro</Highlight>
          </HeroTitle>
          <HeroSubtitle>
            Acadêmico, secretaria, portaria, eventos, financeiro, comunicação e captação/rematrícula no mesmo sistema — sem planilhas paralelas nem aplicativos desconectados.
          </HeroSubtitle>
          <ActionsRow>
            <PrimaryBtn type="button" onClick={openModal}>
              Quero conhecer o Maskot Edu
              <ArrowRight size={17} />
            </PrimaryBtn>
            <SecondaryBtn href="#modulos">
              Explorar módulos
            </SecondaryBtn>
          </ActionsRow>
          <TrustRow>
            <TrustItem>
              <CheckCircle2 size={16} /> Educação Infantil, Fundamental e Médio
            </TrustItem>
            <TrustItem>
              <CheckCircle2 size={16} /> LGPD e ECA Digital por padrão
            </TrustItem>
            <TrustItem>
              <CheckCircle2 size={16} /> Web + App da Família
            </TrustItem>
          </TrustRow>
        </ContentCol>

        <MockupCol>
          <MockupShell>
            <MockupTopBar>
              <Dots>
                <span />
                <span />
                <span />
              </Dots>
              <span>Maskot Edu • Painel Unificado</span>
              <span>2027</span>
            </MockupTopBar>
            <MockupBody>
              <MiniStats>
                <MiniStatCard>
                  <small>Chamada do dia</small>
                  <strong>96,4% presentes</strong>
                </MiniStatCard>
                <MiniStatCard>
                  <small>Autorizações</small>
                  <strong>42/45 aceitas</strong>
                </MiniStatCard>
                <MiniStatCard>
                  <small>Portaria QR</small>
                  <strong>Entrada avisada</strong>
                </MiniStatCard>
              </MiniStats>

              <ModuleStrip>
                <ModulePill $accent="#2563EB">
                  <div className="icon-box">
                    <GraduationCap size={16} />
                  </div>
                  <div>
                    <h4>Diário + BNCC</h4>
                    <p>Planejamento com ação “Usar no diário” e boletim</p>
                  </div>
                </ModulePill>
                <ModulePill $accent="#0F766E">
                  <div className="icon-box">
                    <QrCode size={16} />
                  </div>
                  <div>
                    <h4>Portaria inteligente</h4>
                    <p>QR Code da carteirinha + foto + aviso à família</p>
                  </div>
                </ModulePill>
                <ModulePill $accent="#EA580C">
                  <div className="icon-box">
                    <CalendarCheck size={16} />
                  </div>
                  <div>
                    <h4>Eventos completos</h4>
                    <p>Confirmação de presença, cobrança pelo Maskot Pay e álbum no Drive</p>
                  </div>
                </ModulePill>
                <ModulePill $accent="#16A34A">
                  <div className="icon-box">
                    <Wallet size={16} />
                  </div>
                  <div>
                    <h4>Maskot Pay & Financeiro</h4>
                    <p>Pix, boleto, cartão, contratos e contas a pagar</p>
                  </div>
                </ModulePill>
              </ModuleStrip>

              <LiveFeedBar>
                <span>
                  <MessageSquareText size={15} />
                  Chat por setor: Secretaria, Financeiro, Coordenação e Direção
                </span>
                <em>App Família</em>
              </LiveFeedBar>

              <LiveFeedBar
                style={{
                  background: '#F0FDF4',
                  borderColor: '#BBF7D0',
                  color: '#166534',
                }}
              >
                <span>
                  <HeartHandshake size={15} />
                  Portal do Aluno em ambiente seguro com autorização dos pais
                </span>
                <em style={{ background: '#16A34A' }}>
                  <ShieldCheck size={11} style={{ display: 'inline', marginRight: 3 }} />
                  ECA Digital
                </em>
              </LiveFeedBar>
            </MockupBody>
          </MockupShell>
        </MockupCol>
      </HeroInner>
    </HeroSection>
  )
}
