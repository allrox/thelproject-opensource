import { ShowcaseSectionProps } from "./types";
import ShowcaseCard from "./ShowcaseCard";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function ShowcaseSection({
  id,
  classes,
  title,
  subtitle,
  cases,
}: ShowcaseSectionProps) {
  return (
    <Section id={id} classes={classes}>
      <div className="container">
        <SectionTitle as="h2">{title}</SectionTitle>

        {subtitle && <SectionTitle as="h3">{subtitle}</SectionTitle>}

        <div className="grid default-gap grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          {cases.map((caseItem, index) => (
            <ShowcaseCard key={index} caseItem={caseItem} animate={true} />
          ))}
        </div>
      </div>
    </Section>
  );
}
