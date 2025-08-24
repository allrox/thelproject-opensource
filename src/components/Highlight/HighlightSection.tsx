"use client";
import Image from "next/image";
import { HighlightSectionProps } from "./types";
import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";
import MediumButton from "../common/Button/MediumButton";

export default function HighlightSection({
  id,
  classes,
  title,
  subtitle,
  imageUrl,
  content,
  ctaLabel,
  animate,
  url,
  leadIcon,
  trailIcon,
  pulse,
}: HighlightSectionProps) {
  return (
    <Section id={id} classes={classes}>
      <div className="container flex flex-col items-center">
        <SectionTitle as="h2">{title}</SectionTitle>
        <SectionTitle as="h3">{subtitle}</SectionTitle>
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={title}
            width={200}
            height={200}
            className="mb-6 rounded-full mx-auto"
            data-aos={animate ? defaultAnimation : undefined}
          />
        )}
        <p className="text-base mb-6 text-[var(--text-neutral)]">{content}</p>
        {ctaLabel && (
          <MediumButton
            label={ctaLabel}
            url={url}
            leadIcon={leadIcon}
            trailIcon={trailIcon}
            pulse={pulse}
          />
        )}
      </div>
    </Section>
  );
}
