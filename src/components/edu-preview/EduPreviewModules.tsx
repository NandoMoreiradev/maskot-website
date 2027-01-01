'use client'

import React, { useState } from 'react'
import styled from 'styled-components'
import {
  BookOpen,
  Building2,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  FileBadge2,
  FileCheck2,
  FolderOpen,
  GraduationCap,
  HeartPulse,
  Image as ImageIcon,
  LineChart,
  MessageSquare,
  QrCode,
  ReceiptText,
  Send,
  Shield,
  Smartphone,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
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

const TabsWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-bottom: 2.25rem;

  @media (max-width: 768px) {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding: 0.15rem 0 0.6rem;
    margin-bottom: 1.5rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`

const TabButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.7rem 1.15rem;
  border-radius: 9999px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  border: 1px solid
    ${props => (props.$active ? props.theme.colors.primary : props.theme.colors.borderLight)};
  background: ${props => (props.$active ? props.theme.colors.primary : '#F8FAFC')};
  color: ${props => (props.$active ? '#FFFFFF' : props.theme.colors.text)};
  transition: all 0.2s ease;
  box-shadow: ${props =>
    props.$active ? '0 6px 16px rgba(37, 99, 235, 0.24)' : 'none'};

  &:hover {
    border-color: ${props => props.theme.colors.primary};
    color: ${props => (props.$active ? '#FFFFFF' : props.theme.colors.primary)};
  }
`

const Panel = styled.div`
  background: #f8fafc;
  border: 1px solid ${props => props.theme.colors.borderLight};
  border-radius: 20px;
  padding: 2.25rem;

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`

const PanelHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
`

const PanelTitleBlock = styled.div`
  max-width: 680px;

  h3 {
    font-size: 1.55rem;
    font-weight: 800;
    color: ${props => props.theme.colors.textDark};
    margin: 0 0 0.4rem;
  }

  p {
    font-size: 0.98rem;
    color: ${props => props.theme.colors.textMedium};
    margin: 0;
    line-height: 1.6;
  }
`

const AudienceBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  font-size: 0.8rem;
  font-weight: 700;
  padding: 0.4rem 0.85rem;
  border-radius: 9999px;
`

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.15rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const FeatureCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`

const CardIcon = styled.div<{ $color: string }>`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${props => `${props.$color}14`};
  color: ${props => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
`

const CardTitle = styled.h4`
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

const NoteBanner = styled.div`
  margin-top: 1.35rem;
  background: #ffffff;
  border: 1px dashed #cbd5e1;
  border-radius: 12px;
  padding: 0.9rem 1.1rem;
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.86rem;
  color: #475569;
  line-height: 1.5;

  svg {
    color: #2563eb;
    flex-shrink: 0;
    margin-top: 2px;
  }
`

type ModuleFeature = {
  icon: React.ComponentType<{ size?: number }>
  color: string
  title: string
  text: string
}

type ModuleTab = {
  id: string
  label: string
  icon: React.ComponentType<{ size?: number }>
  title: string
  subtitle: string
  audience: string
  features: ModuleFeature[]
  note?: string
}

const MODULES: ModuleTab[] = [
  {
    id: 'academico',
    label: 'Acadêmico',
    icon: GraduationCap,
    title: 'Acadêmico e Pedagógico',
    subtitle:
      'Da matriz curricular ao boletim escolar, com menos digitação para o professor e mais visão pedagógica para a coordenação.',
    audience: 'Coordenação & Professores',
    features: [
      {
        icon: BookOpen,
        color: '#2563EB',
        title: 'Estrutura curricular completa',
        text: 'Séries, níveis, turmas, disciplinas e matriz curricular organizadas de forma clara para Infantil, Fundamental e Médio.',
      },
      {
        icon: CalendarDays,
        color: '#0EA5E9',
        title: 'Calendário letivo inteligente',
        text: 'Controle de datas, feriados, eventos e contagem de dias letivos em um único calendário integrado à rotina da escola.',
      },
      {
        icon: CalendarRange,
        color: '#7C3AED',
        title: 'Grade horária + Assistente de grade',
        text: 'Montagem manual com alerta de conflitos e assistente que sugere horários sem choques de turma, professor ou sala.',
      },
      {
        icon: ClipboardCheck,
        color: '#16A34A',
        title: 'Diário de classe digital e BNCC',
        text: 'Chamada, conteúdo ministrado, códigos da BNCC e planejamento de aulas com a ação prática “Usar no diário”.',
      },
      {
        icon: FileCheck2,
        color: '#EA580C',
        title: 'Avaliações, notas e boletim',
        text: 'Lançamento de avaliações, cálculo e fechamento de períodos com emissão direta do boletim escolar.',
      },
      {
        icon: HeartPulse,
        color: '#DC2626',
        title: 'Ficha de saúde criptografada',
        text: 'Dados de saúde estruturados e criptografados, além de contatos de emergência e retirada com prioridade e validade.',
      },
    ],
  },
  {
    id: 'secretaria',
    label: 'Secretaria & Portaria',
    icon: QrCode,
    title: 'Secretaria, Documentos e Portaria',
    subtitle:
      'Agilidade no atendimento, documentos com autenticidade verificável e controle seguro de entrada e saída com aviso para a família.',
    audience: 'Secretaria & Portaria',
    features: [
      {
        icon: Users,
        color: '#2563EB',
        title: 'Alunos, responsáveis e vínculos',
        text: 'Cadastro completo de alunos e responsáveis com vínculos pedagógicos e financeiros bem definidos por família.',
      },
      {
        icon: FileBadge2,
        color: '#0F766E',
        title: 'Declarações e histórico verificáveis',
        text: 'Emissão de declarações e histórico escolar com código único de verificação e página pública para conferir autenticidade.',
      },
      {
        icon: QrCode,
        color: '#7C3AED',
        title: 'Carteirinha escolar com QR Code',
        text: 'Versão impressa e digital no app com foto do aluno e QR Code para uso na portaria e em eventos escolares.',
      },
      {
        icon: UserCheck,
        color: '#16A34A',
        title: 'Portaria inteligente pelo celular',
        text: 'Leitura do QR Code da carteirinha, conferência visual da foto, registro de entrada/saída e aviso automático à família.',
      },
      {
        icon: MessageSquare,
        color: '#EA580C',
        title: 'Pedidos e justificativa de falta',
        text: 'Solicitações à secretaria e envio de justificativa de falta diretamente pela família, com histórico organizado.',
      },
      {
        icon: CheckCircle2,
        color: '#0284C7',
        title: 'Autorizações e ocorrências',
        text: 'Aceite digital ou registro em papel para autorizações. Ocorrências compartilhadas exibem apenas o que a escola liberar, com recado próprio.',
      },
    ],
  },
  {
    id: 'eventos',
    label: 'Eventos & Drive',
    icon: Sparkles,
    title: 'Módulo de Eventos Escolares (completo)',
    subtitle:
      'Organize passeios, reuniões, feiras, esportivos, formaturas e palestras do convite ao álbum de fotos — tudo conectado.',
    audience: 'Toda a escola & Famílias',
    features: [
      {
        icon: Users,
        color: '#2563EB',
        title: 'Público-alvo, vagas e lista de espera',
        text: 'Defina escola toda, séries, turmas ou alunos específicos, com limite de vagas e lista de espera automática.',
      },
      {
        icon: CalendarCheckIcon,
        color: '#0F766E',
        title: 'Integrado ao calendário e autorizações',
        text: 'Criação conectada ao Calendário Letivo e às autorizações dos responsáveis, evitando retrabalho da coordenação.',
      },
      {
        icon: CheckCircle2,
        color: '#16A34A',
        title: 'Confirmação de presença',
        text: 'As famílias confirmam pela web ou app, e a secretaria também pode registrar autorizações em papel.',
      },
      {
        icon: QrCode,
        color: '#7C3AED',
        title: 'Entrada, saída e lista exportável',
        text: 'Controle de presença no dia do evento via QR Code da carteirinha (ou manual), com exportação da lista para planilha.',
      },
      {
        icon: ReceiptText,
        color: '#EA580C',
        title: 'Eventos gratuitos e pagos',
        text: 'Geração de cobrança avulsa pelo Maskot Pay, baixa automática ao pagar, opção de isenção e nota fiscal de serviço integrada.',
      },
      {
        icon: ImageIcon,
        color: '#DB2777',
        title: 'Álbum no Drive + LGPD',
        text: 'Fotos integradas ao armazenamento da escola no Maskot Drive, com controle de liberação para famílias e aviso LGPD de uso de imagem.',
      },
    ],
    note: 'Notificações configuráveis por escola (automáticas na publicação, lembretes agendados e envio manual) em 4 canais: aviso no app, WhatsApp, e-mail (com mensagens e horários personalizáveis) e mensagem interna Escola ↔ Família.',
  },
  {
    id: 'financeiro',
    label: 'Maskot Pay & Financeiro',
    icon: Wallet,
    title: 'Maskot Pay, Financeiro e Contratos',
    subtitle:
      'Fluxo de caixa previsível, cobrança automatizada pelo Maskot Pay e visão clara do resultado mensal sem depender de planilhas paralelas.',
    audience: 'Mantenedores & Financeiro',
    features: [
      {
        icon: Wallet,
        color: '#16A34A',
        title: 'Mensalidades, extras e inadimplência',
        text: 'Gestão completa de títulos, mensalidades, serviços extras e acompanhamento estruturado da inadimplência.',
      },
      {
        icon: CreditCard,
        color: '#2563EB',
        title: 'Pix, boleto e cartão pelo Maskot Pay',
        text: 'Emissão e baixa automática de cobranças em Pix, boleto e cartão diretamente pelo Maskot Pay.',
      },
      {
        icon: ReceiptText,
        color: '#EA580C',
        title: 'Nota fiscal de serviço integrada',
        text: 'Emissão de nota fiscal de serviço eletrônica conectada ao fluxo financeiro da escola.',
      },
      {
        icon: LineChart,
        color: '#7C3AED',
        title: 'Resumo financeiro do mês',
        text: 'Acompanhe receitas, despesas pagas, resultado do mês, valores em aberto e divisão por categoria em Contas a pagar.',
      },
      {
        icon: FileCheck2,
        color: '#0F766E',
        title: 'Contratos com assinatura eletrônica',
        text: 'Envio e assinatura eletrônica de contratos com lembrete automático para contratos pendentes.',
      },
      {
        icon: Shield,
        color: '#334155',
        title: 'Automação sem conciliação manual',
        text: 'O Maskot Pay já automatiza as baixas de pagamento, dispensando conferência bancária manual.',
      },
    ],
  },
  {
    id: 'comunicacao',
    label: 'Comunicação & Portais',
    icon: Smartphone,
    title: 'Portal da Família e Portal do Aluno',
    subtitle:
      'Experiência web e mobile pensada para aproximar famílias e escola com organização por setor e proteção ao estudante.',
    audience: 'Famílias & Alunos',
    features: [
      {
        icon: Smartphone,
        color: '#2563EB',
        title: 'Portal e App da Família',
        text: 'Boletim, frequência, agenda, tarefas, horário, comunicados, pedidos, autorizações, eventos, ocorrências, financeiro, contratos e carteirinha.',
      },
      {
        icon: Send,
        color: '#16A34A',
        title: 'Chat separado por setor',
        text: 'Comunicação Escola ↔ Família direcionada para Secretaria, Financeiro, Coordenação ou Direção — sem mensagens perdidas.',
      },
      {
        icon: Shield,
        color: '#0F766E',
        title: 'Portal do Aluno em ambiente seguro',
        text: 'Espaço exclusivo de consulta (boletim, agenda, comunicados, carteirinha e eventos/fotos liberadas), sem financeiro, contratos ou chat.',
      },
    ],
    note: 'O Portal do Aluno foi projetado com autorização parental obrigatória e trilha de consentimento, alinhado ao art. 14 da LGPD e ao ECA Digital (Lei 15.211/2025).',
  },
  {
    id: 'captacao-rh',
    label: 'Rematrícula, BI & RH',
    icon: TrendingUp,
    title: 'Captação, Rematrícula, Relatórios e RH',
    subtitle:
      'Cresça com previsibilidade unindo CRM de matrículas, indicadores escolares, gestão básica de pessoas e arquivos centralizados.',
    audience: 'Direção, Comercial & RH',
    features: [
      {
        icon: TrendingUp,
        color: '#2563EB',
        title: 'Funil de matrícula e rematrícula',
        text: 'Gestão por família com etapas, metas, indicadores, orçamento e fluxo de rematrícula em lote.',
      },
      {
        icon: LineChart,
        color: '#7C3AED',
        title: 'Análise de dados e relatórios',
        text: 'Indicadores e relatórios escolares reunidos para Secretaria, Pedagógico e Financeiro.',
      },
      {
        icon: Building2,
        color: '#0F766E',
        title: 'RH básico e exportação contábil',
        text: 'Cadastro de colaboradores, documentos, férias, afastamentos, lançamentos da folha e exportação para a contabilidade.',
      },
      {
        icon: FolderOpen,
        color: '#EA580C',
        title: 'Maskot Drive integrado',
        text: 'Central de arquivos da escola com pastas e controle de armazenamento, incluindo os álbuns de fotos dos eventos.',
      },
    ],
  },
]

function CalendarCheckIcon({ size = 18 }: { size?: number }) {
  return <CalendarDays size={size} />
}

export default function EduPreviewModules() {
  const [activeId, setActiveId] = useState(MODULES[0].id)
  const current = MODULES.find(m => m.id === activeId) ?? MODULES[0]

  return (
    <Section id="modulos">
      <Container>
        <SectionHeader $maxWidth="760px">
          <Eyebrow>Módulos integrados</Eyebrow>
          <SectionTitle>
            Tudo o que sua escola precisa em <GradientText>um único fluxo</GradientText>
          </SectionTitle>
          <SectionSubtitle>
            Navegue pelos pilares do Maskot Edu e veja como cada equipe ganha produtividade enquanto a família acompanha tudo com clareza.
          </SectionSubtitle>
        </SectionHeader>

        <TabsWrap role="tablist" aria-label="Módulos do Maskot Edu">
          {MODULES.map(tab => {
            const Icon = tab.icon
            const isActive = tab.id === activeId
            return (
              <TabButton
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                $active={isActive}
                onClick={() => setActiveId(tab.id)}
              >
                <Icon size={16} />
                {tab.label}
              </TabButton>
            )
          })}
        </TabsWrap>

        <Panel role="tabpanel">
          <PanelHeader>
            <PanelTitleBlock>
              <h3>{current.title}</h3>
              <p>{current.subtitle}</p>
            </PanelTitleBlock>
            <AudienceBadge>{current.audience}</AudienceBadge>
          </PanelHeader>

          <CardsGrid>
            {current.features.map(feature => {
              const Icon = feature.icon
              return (
                <FeatureCard key={feature.title}>
                  <CardIcon $color={feature.color}>
                    <Icon size={18} />
                  </CardIcon>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardText>{feature.text}</CardText>
                </FeatureCard>
              )
            })}
          </CardsGrid>

          {current.note && (
            <NoteBanner>
              <CheckCircle2 size={18} />
              <span>{current.note}</span>
            </NoteBanner>
          )}
        </Panel>
      </Container>
    </Section>
  )
}
