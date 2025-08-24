'use client'

import MediumButton from '../common/Button/MediumButton'
import Section from '../common/Section/Section'
import type { CtaSectionProps } from './types'
import SectionTitle from '../SectionTitle/SectionTitle'

export default function CtaSectionProps({ id, classes, title, subtitle, label, url, target }: CtaSectionProps) {
    return (
        <Section id={id} classes={classes}>
            <div className="container flex flex-col items-center">
                <SectionTitle as="h2">
                    {title}
                </SectionTitle>
                <SectionTitle as="h3">
                    {subtitle}
                </SectionTitle>
                <MediumButton
                    label={label}
                    url={url}
                    target={target}
                    pulse={true}
                />

            </div>
        </Section>
    )
}