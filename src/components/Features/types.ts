import { IconProps } from "phosphor-react";

export type Feature = {
  icon?: React.ComponentType<IconProps>;
  title: string;
  description: string;
};

export type FeatureCardProps = {
  feature: Feature;
};

export type FeatureSectionProps = {
  id: string;
  classes?: string;
  title: string;
  subtitle?: string;
  label?: string;
  url: string;
  targetId?: string;
  leadIcon?: React.ReactNode;
  trailIcon?: React.ReactNode;
  features: Feature[];
};
