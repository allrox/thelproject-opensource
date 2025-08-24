import { SectionProps } from "./types";

export default function Section({ children, classes, id }: SectionProps) {
  return (
    <section id={id} className={`section overflow-clip ${classes}`}>
      <div className="container">{children}</div>
    </section>
  );
}
