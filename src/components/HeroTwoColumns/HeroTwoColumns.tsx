import Image from "next/image";
import Navbar from "../NavBar/Navbar";
import { HeroSectionProps } from "./types";
import { Rocket } from "phosphor-react";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";
import MediumButton from "../common/Button/MediumButton";

export default function HeroTwoColumns({
  id,
  buttonId,
  url,
  classes,
  navbar,
  imageFirst,
  title,
  subtitle,
  label,
  image,
  alt,
  pulse,
}: HeroSectionProps) {
  return (
    <Section
      id={id}
      classes={`relative h-auto bg-[var(--bg-neutral-300)] !py-0 ${classes}`}
    >
      {navbar && (
        <div className="sm:pb-8">
          <Navbar />
        </div>
      )}

      <div className="max-w-7xl mx-auto pt-24">
        <div
          className={`grid grid-cols-1 ${
            imageFirst ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"
          } gap-0 lg:gap-8 md:px-8`}
        >
          <div
            className={`flex flex-col h-auto justify-center text-center lg:text-left lg:items-start ${
              imageFirst ? "lg:order-2" : "order-1"
            }`}
          >
            <SectionTitle
              as="h1"
              dataAOS="fade-right"
              className="!text-4xl md:!text-6xl font-bold text-[var(--primary)]"
            >
              {title}
            </SectionTitle>
            {subtitle && <SectionTitle as="h3">{subtitle}</SectionTitle>}
            {label && url && (
              <MediumButton
                id={buttonId}
                label={label}
                url={url}
                pulse={pulse}
                trailIcon={<Rocket size={28} weight="regular" />}
                classes="hidden lg:flex"
              />
            )}
          </div>

          <div
            className={`flex flex-col h-auto items-center lg:items-end justify-end ${
              imageFirst ? "lg:order-1" : "order-2"
            }`}
          >
            <Image
              src={image}
              alt={alt}
              width={600}
              height={600}
              priority={true}
              data-aos="fade-left"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
