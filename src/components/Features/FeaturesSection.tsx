"use client";

import { FeatureSectionProps } from "./types";
import FeatureCard from "./FeatureCard";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";
import MediumButton from "../common/Button/MediumButton";

export default function FeaturesSection({
  id,
  classes,
  title,
  subtitle,
  features,
  label,
  url,
  leadIcon,
  trailIcon,
}: FeatureSectionProps) {
  return (
    <Section id={id} classes={classes}>
      <div className="container flex flex-col items-center">
        <SectionTitle as="h2">{title}</SectionTitle>
        {subtitle && <SectionTitle as="h3">{subtitle}</SectionTitle>}

        <div className="grid default-gap sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>

        <MediumButton
          classes="mt-10"
          url={url}
          label={label}
          leadIcon={leadIcon}
          trailIcon={trailIcon}
        />
      </div>
    </Section>
  );
}
