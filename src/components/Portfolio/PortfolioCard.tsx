import { useState } from "react";
import { ProjectCardProps } from "./types";
import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import Image from "next/image";
import SectionTitle from "../SectionTitle/SectionTitle";

export default function PortfolioCard({
  portfolioItem: caseItem,
  animate,
}: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        className="bg-[var(--bg-neutral-300)] px-5 py-6 radius-md"
        data-aos={animate ? defaultAnimation : undefined}
      >
        <SectionTitle as="h4">{caseItem.name}</SectionTitle>
        <div className="text-[var(--text-neutral)]">
          <div>
            <button onClick={() => setIsOpen(true)} className="w-full">
              <Image
                src={caseItem.image || "/model-placeholder.webp"}
                alt={caseItem.name}
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto mb-0 radius-sm hover:scale-[1.025] transition duration-200"
              />
            </button>
            <a href={caseItem.projectUrl} target="_blank">
              <p className="mb !text-sm text-[var(--text-neutral)]/50">
                {caseItem.shortDescription}
              </p>
            </a>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-white text-2xl"
            >
              &times;
            </button>
            <Image
              src={caseItem.image || "/model-placeholder.webp"}
              alt={caseItem.name}
              width={1200}
              height={800}
              className="w-full h-auto rounded shadow-lg"
            />
          </div>
        </div>
      )}
    </>
  );
}
