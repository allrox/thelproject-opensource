"use client";

import Image from "next/image";
import StarsRating from "../RatingStars/RatingStars";
import { FeedbackCardProps } from "./types";

export default function FeedbackCard({ testimonial }: FeedbackCardProps) {
  return (
    <div
      className="p-6 radius-md text-center justify-items-center items-center"
      data-aos="fade-up"
    >
      {testimonial.avatarUrl && (
        <Image
          src={testimonial.avatarUrl}
          alt={testimonial.name}
          width={80}
          height={80}
          className="w-18 h-18 rounded-full mb-4 mx-auto"
        />
      )}
      <StarsRating stars={testimonial.stars} classes="w-fit mx-auto mb-8" />
      <div className="flex flex-col gap-2 text-center text-[var(--text-neutral)]">
        <p className="!text-2xl italic line-clamp-3">
          &quot;{testimonial.message}&quot;
        </p>
        <span className="text-sm font-semibold">{testimonial.name}</span>
      </div>
    </div>
  );
}
