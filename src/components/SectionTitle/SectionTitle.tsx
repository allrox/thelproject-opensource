import { SectionTitleProps } from "./types";

const definitions = {
  h1: "text-4xl md:text-7xl 2xl:text-8xl font-bold mb-8 text-[var(--primary)]",
  h2: "text-3xl sm:text-5xl font-bold mb-6 text-[var(--primary)]",
  h3: "text-xl mb-10 font-medium text-[var(--text-neutral)]",
  h4: "text-xl mb-4 text-[var(--primary)]",
  h5: "text-lg",
  h6: "text-base",
};

export default function SectionTitle({
  children,
  dataAOS,
  as: Tag = "h1",
  className = "",
}: SectionTitleProps) {
  const sizeClass = definitions[Tag] ?? definitions.h1;
  return (
    <Tag className={`${sizeClass} ${className}`} data-aos={dataAOS}>
      {children}
    </Tag>
  );
}
