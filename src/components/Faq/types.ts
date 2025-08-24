export type Faq = {
    question: string;
    answer: string;
  };
  
  export type FaqCardProps = {
    faq: Faq;
    animate: boolean
      isOpen: boolean;
  onToggle: () => void;
  };
  
  export type FaqSectionProps = {
    title: string;
    classes?:string;
    subtitle?: string;
    faqs: Faq[];
    initialOpenIndex?: number | null;
  };
  