"use client";

import { AudienceSectionProps } from "./types";
import AudienceCard from "./AudienceCard";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function AudienceSection({
  title,
  classes,
  subtitle,
  audience,
}: AudienceSectionProps) {
  return (
    <Section id="target" classes={classes}>
      <div className="container flex flex-col items-center justify-center">
        <SectionTitle as="h2">{title}</SectionTitle>
        <SectionTitle as="h3">{subtitle}</SectionTitle>

        <div className="text-lg font-semibold mb-4 text-neutral-800">
          {audience.map((audienceItem, index) => (
            <AudienceCard key={index} target={audienceItem} />
          ))}
        </div>
      </div>
    </Section>
  );
}
