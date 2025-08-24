"use client";

import { PlanCardProps } from "./types";
import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import Image from "next/image";
import LargeButton from "../common/Button/LargeButton";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function PlanCard({ card }: PlanCardProps) {
  return (
    <div
      className="flex flex-col items-center border-1 border-solid border-[var(--primary)]/20 radius-md p-12 transition"
      data-aos={defaultAnimation}
      data-aos-anchor-placement="bottom-bottom"
    >
      <div className="flex-1">
        {card.image && (
          <Image
            src={card.image}
            alt={card.title}
            width={500}
            height={500}
            className="max-w-[180px] object-cover mb-4 mx-auto hover:scale-110 transition duration-100"
          />
        )}
        <SectionTitle
          as="h3"
          className="!text-4xl !font-bold !mb-4 !text-[var(--primary)]"
        >
          {card.title}
        </SectionTitle>
        <p className="text-base mb-4 text-[var(--text-neutral)]">
          {card.subtitle}
        </p>
        {card.oldPrice && (
          <p className="text-sm line-through text-red-500">
            from {card.oldPrice}
          </p>
        )}
        {card.newPrice && (
          <p className="!text-5xl !font-bold text-[var(--text-neutral)]">
            {card.newPrice}
          </p>
        )}
        <p className="text-base my-8">{card.description}</p>
      </div>

      <LargeButton
        id={card.ctaId}
        url={card.url}
        target={card.target}
        label={card.label}
        leadIcon={card.leadIcon}
        trailIcon={card.trailIcon}
        pulse={card.pulse}
      />
    </div>
  );
}
