"use client";

import { FaqCardProps } from "./types";
import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import { CaretDown, CaretUp } from "phosphor-react";

export default function FaqCard({
  faq,
  animate,
  isOpen,
  onToggle,
}: FaqCardProps) {
  return (
    <div
      className="bg-[var(--bg-neutral-300)] hover:bg-[var(--bg-neutral-200)] p-6 radius-md shadow-xl"
      data-aos={animate ? defaultAnimation : undefined}
    >
      <button
        className="flex items-center justify-between w-full text-left"
        onClick={onToggle}
      >
        <p className="text-[var(--primary)]">{faq.question}</p>
        {isOpen ? (
          <CaretUp size={18} className="text-[var(--primary)]" />
        ) : (
          <CaretDown size={18} className="text-[var(--primary)]" />
        )}
      </button>

      {isOpen && (
        <p className="mt-2 text-[var(--text-neutral)] text-left">
          {faq.answer}
        </p>
      )}
    </div>
  );
}
