import Section from "../common/Section/Section";
import Column from "./Column";
import { ColumnsSectionProps } from "./types";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function ColumnsSection({
  id,
  title,
  subtitle,
  classes,
  columns,
}: ColumnsSectionProps) {
  return (
    <Section id={id} classes={classes}>
      <div className="container">
        {title && <SectionTitle as="h2">{title}</SectionTitle>}
        {subtitle && <p>{subtitle}</p>}
        <div className="flex flex-col md:flex-row gap-4 md:gap-12 ">
          {columns.map((column, index) => (
            <Column key={index} title={column.title} content={column.content} />
          ))}
        </div>
      </div>
    </Section>
  );
}
