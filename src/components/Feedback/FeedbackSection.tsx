"use client";

import { FeedbackSectionProps } from "./types";
import FeedbackCard from "./FeedbackCard";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function FeedbackSection({
  id,
  classes,
  title,
  subtitle,
  feedbacks,
}: FeedbackSectionProps) {
  return (
    <Section id={id} classes={classes}>
      <div className="container">
        <SectionTitle as="h2">{title}</SectionTitle>
        <SectionTitle as="h3">{subtitle}</SectionTitle>

        <div className="grid default-gap sm:grid-cols-2 lg:grid-cols-3">
          {feedbacks.map((feedbackItem, index) => (
            <FeedbackCard key={index} testimonial={feedbackItem} />
          ))}
        </div>
      </div>
    </Section>
  );
}
