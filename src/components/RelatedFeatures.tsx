'use client'

import Link from 'next/link'
import styled from 'styled-components'
import { Container } from '@/components/ui/Container'

export type RelatedLink = { href: string; label: string; text: string }

const Section = styled.section`
    padding: 3.5rem 0;
    background: #F8FAFC;
`

const Title = styled.h2`
    font-size: 1.5rem;
    font-weight: 800;
    margin: 0 0 1.5rem;
    color: ${props => props.theme.colors.textDark};
    text-align: center;
`

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1rem;
`

const Card = styled(Link)`
    display: block;
    padding: 1.25rem;
    background: ${props => props.theme.colors.white};
    border: 1px solid ${props => props.theme.colors.borderLight};
    border-radius: 12px;
    text-decoration: none;
    transition: all 0.2s ease;

    strong {
        display: block;
        color: ${props => props.theme.colors.primary};
        margin-bottom: 0.35rem;
    }

    span {
        font-size: 0.9rem;
        line-height: 1.5;
        color: ${props => props.theme.colors.textMedium};
    }

    &:hover {
        border-color: ${props => props.theme.colors.primary}60;
        box-shadow: ${props => props.theme.shadows.sm};
    }
`

export default function RelatedFeatures({ links }: { links: RelatedLink[] }) {
    return (
        <Section aria-labelledby="related-features">
            <Container>
                <Title id="related-features">Veja também no CRM para escolas</Title>
                <Grid>
                    {links.map(link => (
                        <Card key={link.href} href={link.href}>
                            <strong>{link.label}</strong>
                            <span>{link.text}</span>
                        </Card>
                    ))}
                </Grid>
            </Container>
        </Section>
    )
}
