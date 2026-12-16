'use client'

import { useState } from 'react'
import styled from 'styled-components'
import { Plus, Minus } from 'lucide-react'
import { faqs } from '@/lib/faqs'
import { Container } from '@/components/ui/Container'
import { SectionHeader, Eyebrow, SectionTitle, SectionSubtitle } from '@/components/ui/SectionHeading'

const Section = styled.section`
    padding: 4.5rem 0;
    background: #F8FAFC;
`

const List = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
`

const Item = styled.div<{ $open: boolean }>`
    border: 1px solid ${props => props.$open ? props.theme.colors.primary + '40' : props.theme.colors.borderLight};
    border-radius: 12px;
    background: ${props => props.theme.colors.white};
    box-shadow: ${props => props.$open ? props.theme.shadows.sm : 'none'};
    overflow: hidden;
    transition: all 0.25s ease;
`

const Question = styled.button`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    text-align: left;
    background: none;
    border: none;
    cursor: pointer;
    padding: 1.15rem 1.25rem;
    font-size: 1rem;
    font-weight: 700;
    color: ${props => props.theme.colors.textDark};
    font-family: inherit;

    .icon {
        flex-shrink: 0;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: ${props => props.theme.colors.primary}10;
        color: ${props => props.theme.colors.primary};
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
    }

    &:hover .icon {
        background: ${props => props.theme.colors.primary}20;
    }
`

const Answer = styled.div<{ $open: boolean }>`
    display: grid;
    grid-template-rows: ${props => props.$open ? '1fr' : '0fr'};
    transition: grid-template-rows 0.3s ease;

    .inner {
        overflow: hidden;
    }

    p {
        padding: 0 1.25rem 1.15rem;
        margin: 0;
        font-size: 0.95rem;
        color: ${props => props.theme.colors.textMedium};
        line-height: 1.6;
    }
`

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <Section id="faq">
            <Container $maxWidth="820px">
                <SectionHeader $maxWidth="100%" $marginBottom="3.5rem">
                    <Eyebrow>Dúvidas frequentes</Eyebrow>
                    <SectionTitle>Ainda com dúvidas?</SectionTitle>
                    <SectionSubtitle>
                        As perguntas que todo diretor faz antes de organizar a captação da escola.
                    </SectionSubtitle>
                </SectionHeader>

                <List>
                    {faqs.map((faq, i) => {
                        const open = openIndex === i
                        return (
                            <Item key={faq.q} $open={open}>
                                <Question
                                    onClick={() => setOpenIndex(open ? null : i)}
                                    aria-expanded={open}
                                >
                                    {faq.q}
                                    <span className="icon">
                                        {open ? <Minus size={18} /> : <Plus size={18} />}
                                    </span>
                                </Question>
                                <Answer $open={open}>
                                    <div className="inner">
                                        <p>{faq.a}</p>
                                    </div>
                                </Answer>
                            </Item>
                        )
                    })}
                </List>
            </Container>
        </Section>
    )
}
