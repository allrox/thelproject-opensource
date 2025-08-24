export type Audience = {
  description: string;
};

export type AudienceCardProps = {
  target: Audience;
};

export type AudienceSectionProps = {
  title: string;
  classes?: string;
  subtitle: string;
  audience: Audience[];
};
