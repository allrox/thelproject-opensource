import { PortfolioSectionProps } from "./types";
import PortfolioCard from "./PortfolioCard";
import SectionTitle from "../SectionTitle/SectionTitle";
import Section from "../common/Section/Section";

export default function PortfolioSection({
  id,
  title,
  subtitle,
  classes,
  portfolio: projects,
}: PortfolioSectionProps) {
  return (
    <Section id={id} classes={classes}>
      <div className="container">
        <SectionTitle as="h2">{title}</SectionTitle>

        {subtitle && <SectionTitle as="h3">{subtitle}</SectionTitle>}

        <div className="grid default-gap grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((projectItem, index) => (
            <PortfolioCard
              key={index}
              portfolioItem={projectItem}
              animate={true}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
