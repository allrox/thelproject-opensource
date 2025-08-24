import { TeamProps } from "./types";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";
// import { map } from "zod";
import Member from "./Member";

export default function Team(members: TeamProps) {
  return (
    <Section id="team" classes="bg-[var(--bg-neutral-500)]">
      <SectionTitle as="h2">From Strategy to Code</SectionTitle>
      <SectionTitle as="h3" className="!mb-16">
        Here to help you achieve your business goals through a powerful
        combination of strategy, design and technology.{" "}
      </SectionTitle>
      <div className="flex flex-col lg:flex-row gap-8 items-center justify-center mx-auto">
        {members.members.map((member, index) => (
          <Member key={index} {...member} />
        ))}
      </div>
    </Section>
  );
}
