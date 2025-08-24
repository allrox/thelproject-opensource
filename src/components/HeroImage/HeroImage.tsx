"use client";

import { HeroImageProps } from "./types";
import { RocketLaunch } from "phosphor-react";
import Section from "../common/Section/Section";
import Navbar from "../NavBar/Navbar";
import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import SectionTitle from "../SectionTitle/SectionTitle";
import MediumButton from "../common/Button/MediumButton";

export default function HeroImage({
  id,
  classes,
  navbar,
  title,
  subtitle,
  buttonLabel,
}: HeroImageProps) {
  return (
    <Section
      id={id}
      classes={`relative !py-0 min-h-screen bg-[url(/hero-dark.webp)] bg-cover bg-center bg-bottom ${classes}`}
    >
      <div
        id="overlay"
        className="absolute inset-0 bg-[var(--foreground-hero-overlay)] backdrop-blur-[3px] !z-10"
      />
      <div
        className="relative !z-20 min-h-dvh flex flex-col justify-center"
        data-aos={defaultAnimation}
      >
        {navbar && <Navbar />}
        <SectionTitle as="h1" className="!text-5xl lg:!text-8xl">
          {title}
        </SectionTitle>
        <SectionTitle as="h3">{subtitle}</SectionTitle>
        <MediumButton
          label={buttonLabel}
          trailIcon={<RocketLaunch size={32} />}
          pulse={true}
          url="#plan"
          classes="mx-auto"
        />
      </div>
    </Section>
  );
}
