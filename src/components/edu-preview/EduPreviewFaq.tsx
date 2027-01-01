'use client'

import React, { useState } from 'react'
import styled from 'styled-components'
import { ChevronDown } from 'lucide-react'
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
`

const List = styled.div`
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`

const Item = styled.div<{ $open: boolean }>`
  background: ${props => (props.$open ? '#F8FAFC' : '#FFFFFF')};
  border: 1px solid
    ${props => (props.$open ? '#BFDBFE' : props.theme.colors.borderLight)};
  border-radius: 14px;
  overflow: hidden;
  transition: border-color 0.2s ease, background 0.2s ease;
`

const Trigger = styled.button`
  width: 100%;
  background: none;
  border: none;
  padding: 1.15rem 1.35rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  text-align: left;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
`

const ChevronWrap = styled.span<{ $open: boolean }>`
  display: inline-flex;
  color: #64748b;
  transform: rotate(${props => (props.$open ? '180deg' : '0deg')});
  transition: transform 0.2s ease;
  flex-shrink: 0;
`

const Answer = styled.div`
  padding: 0 1.35rem 1.25rem;
  font-size: 0.94rem;
  line-height: 1.65;
  color: #475569;
`

const FAQS = [
  {
    q: 'Como funciona a implantação na escola?',
    a: 'O Maskot Edu conta com importação de dados escolares para acelerar a transição das planilhas ou do sistema anterior. Nossa equipe apoia a configuração de séries, turmas, permissões por setor, calendário letivo e ativação dos portais.',
  },
  {
    q: 'As famílias precisam baixar um aplicativo separado para cada função?',
    a: 'Não. O Portal e App da Família centralizam boletim, frequência, agenda, tarefas, horários, comunicados, pedidos, autorizações, eventos, ocorrências compartilhadas, financeiro, contratos, carteirinha digital e chat por setor em um único lugar.',
  },
  {
    q: 'Como funcionam as cobranças e a emissão de notas fiscais?',
    a: 'Pelo Maskot Pay, a escola emite e recebe cobranças via Pix, boleto e cartão com baixa automática e emissão integrada de nota fiscal de serviço. Isso vale tanto para mensalidades e serviços extras quanto para eventos pagos.',
  },
  {
    q: 'Como o Maskot Edu protege os dados de crianças e adolescentes?',
    a: 'Cada escola opera em ambiente isolado e protegido, com criptografia para CPF e ficha de saúde, controle de acesso por cargo/setor, ferramentas LGPD e Portal do Aluno separado com autorização obrigatória dos responsáveis, conforme o art. 14 da LGPD e o ECA Digital (Lei 15.211/2025).',
  },
  {
    q: 'O Educacenso já está incluído?',
    a: 'O Maskot Edu já oferece importação de dados escolares e cadastros estruturados de identificação e infraestrutura, com a exportação do Educacenso em evolução contínua dentro do produto.',
  },
]

export default function EduPreviewFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <Section>
      <Container>
        <SectionHeader $maxWidth="700px">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <SectionTitle>
            Perguntas <GradientText>essenciais</GradientText>
          </SectionTitle>
          <SectionSubtitle>
            Respostas diretas sobre implantação, uso no dia a dia das famílias, financeiro e segurança.
          </SectionSubtitle>
        </SectionHeader>

        <List>
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <Item key={item.q} $open={isOpen}>
                <Trigger
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronWrap $open={isOpen}>
                    <ChevronDown size={18} />
                  </ChevronWrap>
                </Trigger>
                {isOpen && <Answer>{item.a}</Answer>}
              </Item>
            )
          })}
        </List>
      </Container>
    </Section>
  )
}
