import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import { FeatureCardProps } from "./types";

export default function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div
      className="bg-[var(--bg-neutral-400)] hover:bg-[var(--primary)] group radius-md p-6 transition text-[var(--primary)]"
      data-aos={defaultAnimation}
    >
      <div className="mb-4 flex items-center justify-center group-hover:text-[var(--text-negative)]">
        {feature.icon && <feature.icon size={60} weight="thin" />}
      </div>
      <p className="text-xl font-semibold mb-2 group-hover:text-[var(--text-negative)]">
        {feature.title}
      </p>
      <p className="text-[var(--text-neutral)] text-base group-hover:text-[var(--text-negative)]">
        {feature.description}
      </p>
    </div>
  );
}
