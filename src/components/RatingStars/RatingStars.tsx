import { Star } from "phosphor-react";
import { RatingStarsProps } from "./types";

export default function StarsRating({ stars, classes }: RatingStarsProps) {
  return (
    <div
      className={`flex items-center justify-center md:justify-start gap-1 my-2 ${classes}`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={16}
          weight={index < stars ? "fill" : "regular"}
          className="text-[var(--star-rating)]"
        />
      ))}
    </div>
  );
}
