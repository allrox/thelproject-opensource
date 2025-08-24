"use client";

import Image from "next/image";
import StarsRating from "../RatingStars/RatingStars";
import { FeedbackCardProps } from "./types";

export default function FeedbackCard({ testimonial }: FeedbackCardProps) {
  return (
    <div
      className="bg-[var(--bg-neutral-300)] p-6 radius-md text-center md:text-left"
      data-aos="fade-up"
    >
      {testimonial.avatarUrl && (
        <Image
          src={testimonial.avatarUrl}
          alt={testimonial.name}
          width={80}
          height={80}
          className="w-18 h-18 rounded-full mb-4 mx-auto md:mx-0"
        />
      )}
      <StarsRating stars={testimonial.stars} />
      <div className="flex flex-col gap-2 text-[var(--text-neutral)]">
        <p className="italic">&quot;{testimonial.message}&quot;</p>
        <span className="text-sm font-semibold">{testimonial.name}</span>
      </div>
    </div>
  );
}
