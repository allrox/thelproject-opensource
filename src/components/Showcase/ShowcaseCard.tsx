import { ShowcaseCardProps } from "./types";
import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import Image from "next/image";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function ShowcaseCard({ caseItem, animate }: ShowcaseCardProps) {
  return (
    <div
      className="bg-[var(--bg-neutral-200)] px-6 py-4 radius-md"
      data-aos={animate ? defaultAnimation : undefined}
    >
      <SectionTitle as="h4" className="mb-4">
        {caseItem.name}
      </SectionTitle>

      <div className="grid grid-cols-2 gap-2 text-[var(--text-neutral)]">
        <div>
          <Image
            src={caseItem.imageBefore || "/model-placeholder.webp"}
            alt={caseItem.name}
            width={500}
            height={500}
            className="mb-4 radius-sm hover:scale-[1.025] transition duration-200"
          />
          <p className="text-sm">Before</p>
        </div>
        <div>
          <Image
            src={caseItem.imageAfter || "/model-placeholder.webp"}
            alt={caseItem.name}
            width={500}
            height={500}
            className="mb-4 radius-sm hover:scale-[1.025] transition duration-200"
          />
          <p className="text-sm">After</p>
        </div>
      </div>

      <p className="my-2">
        <span className="text-base italic text-[var(--text-neutral)]/50">
          {caseItem.shortDescription}
        </span>
      </p>
    </div>
  );
}
