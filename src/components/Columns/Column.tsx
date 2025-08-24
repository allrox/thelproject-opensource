import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import { TheColumn } from "./types";

export default function Column({ title, content }: TheColumn) {
  const paragraphs = content.split("\n").map((text, index) => (
    <p key={index} className="mb-2 text-base">
      {text}
    </p>
  ));

  return (
    <div
      className="text-[var(--text-neutral)] py-4 rounded-lg flex-1"
      data-aos={defaultAnimation}
    >
      {title && (
        <h4 className="text-xl font-medium mb-4 text-[var(--primary)]">
          {title}
        </h4>
      )}
      {paragraphs}
    </div>
  );
}
