"use client";

import { Crosshair } from "phosphor-react";
import { AudienceCardProps } from "./types";

export default function AudienceCard({ target }: AudienceCardProps) {
  return (
    <div
      className="flex flex-row items-center gap-4 mb-4 px-8 py-4 radius-md bg-[var(--primary)] text-[var(--primary-content)] md:text-neutral-700 md:bg-neutral-300 hover:bg-[var(--primary)] hover:text-[var(--primary-content)] hover:scale-106"
      data-aos="zoom-out-right"
    >
      <Crosshair size={32} weight="light" className="min-w-[32px]" />
      <p className="!text-sm sm:!text-lg text-left">{target.description}</p>
    </div>
  );
}
