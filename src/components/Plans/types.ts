export type PlanCardType = {
    image?: string;
    title: string;
    subtitle: string;
    description: string;
    oldPrice?: string;
    newPrice?: string;
    label: string;
    url: string;
    leadIcon?:React.ReactNode
    trailIcon?:React.ReactNode
    target?: string
    ctaId?: string;
    pulse?: boolean; // Added pulse prop for glowing effect
  };
  
  export type PlanCardProps = {
    card: PlanCardType;
  };
  
  export type PlansSectionProps = {
    id?: string
    classes?: string;
    title: string;
    subtitle: string;
    cards: PlanCardType[];
  };
  