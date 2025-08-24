import { WarrantySectionProps } from "./types";
import { quaternaryAnimation } from "../AosAnimate/AnimationConfig";
import Image from "next/image";
import LargeButton from "../common/Button/LargeButton";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function Warranty({
  url,
  target,
  label,
  leadIcon,
  trailIcon,
  classes,
  title,
  subtitle,
  id,
}: WarrantySectionProps) {
  return (
    <Section id="warranty" classes={classes}>
      <div className="container flex flex-col items-center">
        <Image
          src="/stamp.webp"
          alt="Warranty stamp"
          width={250}
          height={250}
          className="max-w-[250px] hover:scale-110 mb-6 rounded-full mx-auto"
          data-aos={quaternaryAnimation}
        />
        <SectionTitle as="h2">{title}</SectionTitle>
        <SectionTitle as="h3">{subtitle}</SectionTitle>

        <LargeButton
          id={id}
          url={url}
          target={target}
          label={label}
          leadIcon={leadIcon}
          trailIcon={trailIcon}
          pulse={true}
        />
      </div>
    </Section>
  );
}
