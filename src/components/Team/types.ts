export type TeamMember = {
  name: string;
  role: string;
  image: string;
  description: React.ReactNode;
  linkedin?: string;
  instagram?: string;
  whatsapp?: string;
  github?: string;
};

export type TeamProps = {
  members: TeamMember[];
};
