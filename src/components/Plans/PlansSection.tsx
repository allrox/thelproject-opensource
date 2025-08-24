"use client";

import { PlansSectionProps } from "./types";
import PlansCard from "./PlanCard";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function PlansSection({
  id,
  classes,
  title,
  subtitle,
  cards,
}: PlansSectionProps) {
  return (
    <Section id={id} classes={classes}>
      <div className="container">
        <SectionTitle as="h2">{title}</SectionTitle>
        <SectionTitle as="h3">{subtitle}</SectionTitle>

        <div
          className={`${
            cards.length === 1
              ? "flex justify-center"
              : "grid sm:grid-cols-2 lg:grid-cols-3"
          } gap-10 text-neutral-400`}
        >
          {cards.map((card, index) => (
            <PlansCard key={index} card={card} />
          ))}
        </div>
      </div>
    </Section>
  );
}
