"use client";

import { useState } from "react";
import { FaqSectionProps } from "./types";
import FaqCard from "./FaqCard";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function FaqSection({
  classes,
  title,
  subtitle,
  faqs,
  initialOpenIndex = null, // ← valor padrão
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpenIndex);

  const handleToggle = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <Section id="faq" classes={classes}>
      <div className="container">
        <SectionTitle as="h2">{title}</SectionTitle>
        {subtitle && <SectionTitle as="h3">{subtitle}</SectionTitle>}

        <div className="flex flex-col gap-4 max-w-3xl mx-auto">
          {faqs.map((faqItem, index) => (
            <FaqCard
              key={index}
              faq={faqItem}
              animate={true}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
